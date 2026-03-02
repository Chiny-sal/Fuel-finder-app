import Link from "next/link"

interface CityCardProps {
  id: string
  name: string
  imageUrl: string
}

export function CityCard({ id, name, imageUrl }: CityCardProps) {
  return (
    <Link href={`/city/${id}`} className="group block">
      <div className="relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 aspect-[4/3]">
        <img
          src={imageUrl}
          alt={`${name} city`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          crossOrigin="anonymous"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
        <div className="absolute inset-0 flex items-end p-5">
          <h3 className="font-serif text-xl font-bold tracking-wide text-primary-foreground uppercase">
            {name}
          </h3>
        </div>
      </div>
    </Link>
  )
}
