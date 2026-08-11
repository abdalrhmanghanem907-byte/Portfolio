import { cn } from '../lib/classNames'
import { techTag, techTagInteractive } from '../lib/styles'

interface TagListProps {
  items: readonly string[]
  label: string
  className?: string
  /** Adds the group-hover treatment used by cards that highlight on hover. */
  interactive?: boolean
}

function TagList({ items, label, className, interactive = false }: TagListProps) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label={label}>
      {items.map((item) => (
        <li key={item}>
          <span className={interactive ? techTagInteractive : techTag}>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default TagList
