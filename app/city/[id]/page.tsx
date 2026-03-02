import { createClient } from "@/lib/supabase/server"
import { StationCard } from "@/components/station-card"
import { HomeButton, BackButton } from "@/components/nav-buttons"
import { notFound } from "next/navigation"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function CityStationsPage({ params }: PageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: city, error: cityError } = await supabase
    .from("cities")
    .select("*")
    .eq("id", id)
    .single()

  if (cityError || !city) {
    notFound()
  }

  const { data: stations, error: stationsError } = await supabase
    .from("gas_stations")
    .select("*")
    .eq("city_id", id)
    .order("branch_name")

  if (stationsError) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6">
        <p className="text-destructive">Failed to load stations. Please try again.</p>
      </main>
    )
  }

  return (
    <main className="min-h-dvh px-6 py-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <HomeButton />
          <BackButton />
        </div>

        <h1 className="mb-2 font-serif text-2xl font-bold tracking-tight text-foreground uppercase text-balance">
          Gas Stations in {city.name}
        </h1>
        <p className="mb-8 text-sm text-muted-foreground">
          {stations?.length ?? 0} station{(stations?.length ?? 0) !== 1 ? "s" : ""} found
        </p>

        <div className="flex flex-col gap-5">
          {stations?.map((station) => (
            <StationCard
              key={station.id}
              branchName={station.branch_name}
              cityName={city.name}
              cityImageUrl={city.image_url}
              benzeneAvailable={station.benzene_available}
              gasAvailable={station.gas_available}
              updatedAt={station.updated_at}
            />
          ))}

          {(!stations || stations.length === 0) && (
            <div className="rounded-2xl bg-card p-8 text-center shadow-sm">
              <p className="text-muted-foreground">
                No gas stations registered in {city.name} yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
