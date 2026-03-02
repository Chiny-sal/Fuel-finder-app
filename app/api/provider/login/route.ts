import { createClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { branchCode, password } = await request.json()

    if (!branchCode || !password) {
      return NextResponse.json(
        { error: "Branch code and password are required" },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const { data: station, error } = await supabase
      .from("gas_stations")
      .select("id, branch_name, branch_code, password_hash, city_id, benzene_available, gas_available")
      .eq("branch_code", branchCode)
      .single()

    if (error || !station) {
      return NextResponse.json(
        { error: "Invalid branch code or password" },
        { status: 401 }
      )
    }

    const passwordMatch = await bcrypt.compare(password, station.password_hash)

    if (!passwordMatch) {
      return NextResponse.json(
        { error: "Invalid branch code or password" },
        { status: 401 }
      )
    }

    // Get city name for the dashboard
    const { data: city } = await supabase
      .from("cities")
      .select("name")
      .eq("id", station.city_id)
      .single()

    return NextResponse.json({
      station: {
        id: station.id,
        branchName: station.branch_name,
        branchCode: station.branch_code,
        cityName: city?.name ?? "Unknown",
        benzeneAvailable: station.benzene_available,
        gasAvailable: station.gas_available,
      },
    })
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    )
  }
}
