"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { HomeButton, BackButton } from "@/components/nav-buttons"
import { Loader2, LogIn } from "lucide-react"

export default function ProviderLoginPage() {
  const router = useRouter()
  const [branchCode, setBranchCode] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const res = await fetch("/api/provider/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branchCode, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Login failed")
        return
      }

      // Store session in sessionStorage for the provider dashboard
      sessionStorage.setItem(
        "provider_session",
        JSON.stringify({ ...data.station, password })
      )
      router.push("/provider/dashboard")
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-dvh px-6 py-8">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <HomeButton />
          <BackButton />
        </div>

        <div className="rounded-2xl bg-card p-8 shadow-lg">
          <h1 className="mb-2 font-serif text-2xl font-bold tracking-tight text-card-foreground">
            Service Provider
          </h1>
          <p className="mb-8 text-sm text-muted-foreground">
            Enter your branch credentials to update station status.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="branchCode"
                className="text-sm font-medium text-card-foreground"
              >
                Branch Code
              </label>
              <input
                id="branchCode"
                type="text"
                placeholder="e.g. AA-LAPHTO"
                value={branchCode}
                onChange={(e) => setBranchCode(e.target.value.toUpperCase())}
                required
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-card-foreground"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md transition-all duration-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
