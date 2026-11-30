import {
  ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, CirclePlay, Database, FileText, Laptop,
  Layers3, Mail, Menu, ShieldCheck, Sprout, Target, Users, X,
} from 'lucide-react'

const icons = {
  arrowLeft: ArrowLeft, arrowRight: ArrowRight, external: ArrowUpRight, growth: BarChart3,
  play: CirclePlay, database: Database, file: FileText, laptop: Laptop, layers: Layers3,
  mail: Mail, menu: Menu, shield: ShieldCheck, sprout: Sprout, target: Target, users: Users, close: X,
}

export function Icon({ name, size = 24, className }) {
  if (name === 'github') {
    return (
      <svg aria-hidden="true" width={size} height={size} className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.12.68-3.78-1.32-3.78-1.32-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 .71 1.94.95 3.25.62.1-.73.39-1.24.71-1.52-2.49-.28-5.1-1.24-5.1-5.54 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.44.11-3 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.46 3.08-1.15 3.08-1.15.61 1.56.23 2.72.11 3 .71.79 1.15 1.79 1.15 3.02 0 4.31-2.62 5.26-5.12 5.54.4.35.76 1.02.76 2.07v3.4c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    )
  }

  const Glyph = icons[name]
  return <Glyph aria-hidden="true" className={className} size={size} strokeWidth={1.65} />
}
