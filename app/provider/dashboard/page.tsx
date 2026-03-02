"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { HomeButton } from "@/components/nav-buttons"
import { Loader2, CheckCircle2, LogOut, Fuel, Droplets } from "lucide-react"

interface StationSession {
  id: string
  branchName: string
  branchCode: string
  cityName: string
  benzeneAvailable: boolean
  gasAvailable: boolean
  password: string
}

export default function ProviderDashboard() {
  const router = useRouter()
  const [session, setSession] = useState<StationSession | null>(null)
  const [benzene, setBenzene] = useState(false)
  const [gas, setGas] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const stored = sessionStorage.getItem("provider_session")
    if (!stored) {
      router.replace("/provider/login")
      return
    }

    try {
      const parsed: StationSession = JSON.parse(stored)
      setSession(parsed)
      setBenzene(parsed.benzeneAvailable)
      setGas(parsed.gasAvailable)
    } catch {
      router.replace("/provider/login")
    }
  }, [router])

  async function handleUpdate() {
    if (!session) return
    setLoading(true)
    setError("")
    setSuccess(false)

    try {
      const res = await fetch("/api/provider/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stationId: session.id,
          branchCode: session.branchCode,
          password: session.password,
          benzeneAvailable: benzene,
          gasAvailable: gas,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Update failed")
        return
      }

      // Update session with new values
      const updatedSession = { ...session, benzeneAvailable: benzene, gasAvailable: gas }
      sessionStorage.setItem("provider_session", JSON.stringify(updatedSession))
      setSession(updatedSession)
      // Refresh server-side data so other pages re-fetch updated values
      router.refresh()
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("provider_session")
    router.replace("/provider/login")
  }

  if (!session) {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </main>
    )
  }

  return (
    <main className="min-h-dvh px-6 py-8">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <HomeButton />
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm transition-all hover:shadow-md hover:bg-secondary cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>

        <div className="rounded-2xl bg-card p-8 shadow-lg">
          <div className="mb-6">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Dashboard
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold tracking-tight text-card-foreground">
              {session.branchName}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {session.cityName} &middot; {session.branchCode}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <ToggleRow
              icon={<Droplets className="h-5 w-5" />}
              label="Benzene"
              checked={benzene}
              onChange={setBenzene}
            />
            <ToggleRow
              icon={<Fuel className="h-5 w-5" />}
              label="Gas"
              checked={gas}
              onChange={setGas}
            />
          </div>

          {error && (
            <div className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
              <CheckCircle2 className="h-4 w-4" />
              Status updated successfully!
            </div>
          )}

          <button
            onClick={handleUpdate}
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : null}
            {loading ? "Updating..." : "Update Status"}
          </button>
        </div>
      </div>
    </main>
  )
}

function ToggleRow({
  icon,
  label,
  checked,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-background px-4 py-4">
      <div className="flex items-center gap-3">
        <span className={checked ? "text-success" : "text-muted-foreground"}>
          {icon}
        </span>
        <span className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
          {label}
        </span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={`Toggle ${label} availability`}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
          checked ? "bg-success" : "bg-muted-foreground/30"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 rounded-full bg-card shadow-md transition-transform duration-200 ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  )
}
