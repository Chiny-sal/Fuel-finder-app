"use client"

import * as React from "react"
import { CheckCircle2, XCircle } from "lucide-react"

interface StationCardProps {
  branchName: string
  cityName: string
  cityImageUrl: string
  benzeneAvailable: boolean
  gasAvailable: boolean
  updatedAt: string
}

function StatusBadge({ available, label }: { available: boolean; label: string }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-background px-4 py-3">
      <span className="font-serif text-sm font-semibold uppercase tracking-wider text-foreground">
        {label}
      </span>
      {available ? (
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <span className="text-sm font-medium text-success">Available</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <XCircle className="h-5 w-5 text-destructive" />
          <span className="text-sm font-medium text-destructive">Unavailable</span>
        </div>
      )}
    </div>
  )
}

export function StationCard({
  branchName,
  cityName,
  cityImageUrl,
  benzeneAvailable,
  gasAvailable,
  updatedAt,
}: StationCardProps) {
  const [timeAgo, setTimeAgo] = React.useState(() => getTimeAgo(updatedAt))

  React.useEffect(() => {
    setTimeAgo(getTimeAgo(updatedAt))
  }, [updatedAt])

  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-300 hover:shadow-lg">
      <div className="relative h-32 overflow-hidden">
        <img
          src={cityImageUrl}
          alt={`${cityName} station`}
          className="h-full w-full object-cover"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
        <div className="absolute bottom-3 left-4">
          <p className="text-xs font-medium text-primary-foreground/80 uppercase tracking-wider">
            Branch
          </p>
          <h3 className="font-serif text-lg font-bold text-primary-foreground tracking-wide">
            {branchName}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-4">
        <StatusBadge label="Benzene" available={benzeneAvailable} />
        <StatusBadge label="Gas" available={gasAvailable} />
        <p className="mt-1 text-center text-xs text-muted-foreground">
          Updated {timeAgo}
        </p>
      </div>
    </div>
  )
}

function getTimeAgo(dateString: string): string {
  const now = new Date()
  const date = new Date(dateString)
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (seconds < 60) return "just now"
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}
