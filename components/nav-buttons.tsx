"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Home, ArrowLeft } from "lucide-react"

export function HomeButton() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm transition-all hover:shadow-md hover:bg-secondary"
    >
      <Home className="h-4 w-4" />
      <span>Home</span>
    </Link>
  )
}

export function BackButton() {
  const router = useRouter()

  return (
    <button
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm transition-all hover:shadow-md hover:bg-secondary cursor-pointer"
    >
      <ArrowLeft className="h-4 w-4" />
      <span>Back</span>
    </button>
  )
}
