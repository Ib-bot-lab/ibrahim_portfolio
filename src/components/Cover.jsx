import { optimized } from '../lib/cloudinary'

/**
 * Project visual. Uses the uploaded cover image when there is one,
 * otherwise renders a generated gradient artwork from the accent hue.
 */
export default function Cover({ project, width = 1400, className = '' }) {
  if (project.cover) {
    return (
      <div className={`cover ${className}`}>
        <img src={optimized(project.cover, width)} alt={project.title} loading="lazy" />
      </div>
    )
  }
  const h = project.accent ?? 28
  return (
    <div
      className={`cover cover--art ${className}`}
      style={{
        '--h': h,
        background: `radial-gradient(120% 90% at 20% 10%, hsl(${h} 95% 58%) 0%, hsl(${h - 8} 90% 38%) 32%, hsl(${h - 14} 80% 12%) 62%, #070707 100%)`,
      }}
    >
      <div className="cover__grid" />
      <div className="cover__orb" />
      <span className="cover__title">{project.title}</span>
      <span className="cover__cat">{project.category}</span>
    </div>
  )
}
