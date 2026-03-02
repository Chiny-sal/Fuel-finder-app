import Link from "next/link"
import { Fuel, User, Settings } from "lucide-react"

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-12">
      <div className="flex flex-col items-center gap-8 text-center">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary shadow-lg">
            <Fuel className="h-7 w-7 text-primary-foreground" />
          </div>
          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-5xl text-balance">
            FuelFinder
          </h1>
        </div>

        <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty">
          Check real-time gas and benzene availability at stations in your city.
          Find fuel fast, skip the lines.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <Link
            href="/cities"
            className="flex items-center justify-center gap-3 rounded-2xl bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <User className="h-5 w-5" />
            Customer Login
          </Link>

          <Link
            href="/provider/login"
            className="flex items-center justify-center gap-3 rounded-2xl bg-card px-8 py-4 text-base font-semibold text-card-foreground shadow-md ring-1 ring-border transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Settings className="h-5 w-5" />
            Service Provider Login
          </Link>
        </div>
      </div>
    </main>
  )
}
