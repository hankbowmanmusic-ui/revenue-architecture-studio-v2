import { TRACKS } from '../data/store'

export default function TrackBadge({ track }) {
  const meta = TRACKS[track] || TRACKS.D
  const colorMap = {
    trackA: 'text-trackA bg-[#1A2E44]',
    trackD: 'text-trackD bg-[#301A44]',
  }
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-mono ${colorMap[meta.color]}`}>
      {track}
    </span>
  )
}
