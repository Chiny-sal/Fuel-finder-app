import { createClient } from "@/lib/supabase/server"
import { CityCard } from "@/components/city-card"
import { HomeButton } from "@/components/nav-buttons"

export default async function CitiesPage() {
  const supabase = await createClient()
  const { data: cities, error } = await supabase
    .from("cities")
    .select("*")
    .order("name")

  if (error) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-6">
        <p className="text-destructive">Failed to load cities. Please try again.</p>
      </main>
    )
  }

  return (
    <main className="min-h-dvh px-6 py-8">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8">
          <HomeButton />
        </div>

        <h1 className="mb-8 font-serif text-3xl font-bold tracking-tight text-foreground text-balance">
          Choose Your City
        </h1>

        <div className="grid grid-cols-2 gap-4">
          {cities?.map((city) => (
            <CityCard
              key={city.id}
              id={city.id}
              name={city.name}
              imageUrl={city.image_url}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
