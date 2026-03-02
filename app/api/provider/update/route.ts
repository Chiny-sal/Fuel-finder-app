import { createClient } from "@/lib/supabase/server"
import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { stationId, branchCode, password, benzeneAvailable, gasAvailable } =
      await request.json()

    if (!stationId || !branchCode || !password) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Re-authenticate the provider
    const { data: station, error } = await supabase
      .from("gas_stations")
      .select("id, password_hash")
      .eq("id", stationId)
      .eq("branch_code", branchCode)
      .single()

    if (error || !station) {
      return NextResponse.json(
        { error: "Authentication failed" },
        { status: 401 }
      )
    }

    const passwordMatch = await bcrypt.compare(password, station.password_hash)
    if (!passwordMatch) {
      return NextResponse.json(
        { error: "Authentication failed" },
        { status: 401 }
      )
    }

    // Update station status
    const { error: updateError } = await supabase
      .from("gas_stations")
      .update({
        benzene_available: benzeneAvailable,
        gas_available: gasAvailable,
        updated_at: new Date().toISOString(),
      })
      .eq("id", stationId)

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to update status" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred" },
      { status: 500 }
    )
  }
}
