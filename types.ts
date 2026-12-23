export interface CosmicFile {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  modified_at?: string
  published_at?: string
}

export interface Service extends CosmicObject {
  metadata: {
    summary?: string
    description?: string
    image?: CosmicFile
  }
}

export interface TeamMember extends CosmicObject {
  metadata: {
    job_title?: string
    photo?: CosmicFile
    bio?: string
    services?: Service[] | Service
  }
}

export interface CaseStudy extends CosmicObject {
  metadata: {
    client_name?: string
    summary?: string
    story?: string
    featured_image?: CosmicFile
    service?: Service | Service[]
    team?: TeamMember[] | TeamMember
  }
}

export interface Testimonial extends CosmicObject {
  metadata: {
    quote?: string
    client_name?: string
    client_role?: string
    case_study?: CaseStudy | string
  }
}