import type { Project } from '../data/projects'
import { getProjectMedia, type ProjectMedia } from '../lib/projectAssets'

interface ProjectArtworkProps {
  project: Project
  media?: ProjectMedia | null
}

function ProjectArtwork({ project, media }: ProjectArtworkProps) {
  const projectMedia = getProjectMedia(project.slug)
  const artwork = media === undefined
    ? projectMedia.find((item) => item.group === 'thumbnail')
      ?? projectMedia.find((item) => item.group === 'screenshots')
      ?? projectMedia.find((item) => item.type === 'image')
    : media ?? undefined

  return (
    <div className="project-artwork">
      {artwork?.type === 'video' ? (
        <video
          src={artwork.url}
          aria-label={`${project.name} project preview`}
          controls
          autoPlay
          muted
          loop
          playsInline
        />
      ) : artwork ? (
        <img src={artwork.url} alt={`${project.name} project preview`} loading={media === undefined ? 'lazy' : 'eager'} />
      ) : (
        <div className="project-artwork__fallback">
          <span className="project-artwork__glyph">{project.name.slice(0, 2).toUpperCase()}</span>
          <span className="project-artwork__lines">{project.category}<br />{project.technology[0]}</span>
          <span className="project-artwork__corner" aria-hidden="true" />
        </div>
      )}
    </div>
  )
}

export default ProjectArtwork