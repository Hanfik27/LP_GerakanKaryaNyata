import * as Icons from 'lucide-react'

const colorMap = {
  merah: 'bg-merah-50 text-merah-600 group-hover:bg-merah-600 group-hover:text-white',
  biru: 'bg-biru-50 text-biru-600 group-hover:bg-biru-600 group-hover:text-white',
  emas: 'bg-emas-50 text-emas-600 group-hover:bg-gold-gradient group-hover:text-white',
}

/**
 * IconBadge
 * Renders a Lucide icon (looked up by string name) inside a styled
 * rounded container. Falls back gracefully if the icon name is invalid.
 */
export default function IconBadge({
  icon,
  color = 'merah',
  size = 'md',
  className = '',
}) {
  const LucideIcon = Icons[icon] || Icons.Sparkles

  const sizeMap = {
    sm: 'h-10 w-10',
    md: 'h-14 w-14',
    lg: 'h-16 w-16',
  }

  const iconSizeMap = {
    sm: 18,
    md: 24,
    lg: 28,
  }

  return (
    <div
      className={`flex items-center justify-center rounded-2xl transition-all duration-300 ${sizeMap[size]} ${colorMap[color]} ${className}`}
      aria-hidden="true"
    >
      <LucideIcon size={iconSizeMap[size]} strokeWidth={2.2} />
    </div>
  )
}
