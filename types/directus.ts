export interface NewsPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string | null
  category: 'Academic' | 'Sports' | 'Events' | 'General'
  status: 'draft' | 'review' | 'published' | 'archived'
  published_date: string
  author: string | DirectusUser | null
  date_created: string
  date_updated: string
}

export interface Event {
  id: string
  title: string
  slug: string
  description: string
  cover_image: string | null
  location: string
  start_date: string
  end_date: string | null
  status: 'draft' | 'published'
  date_created: string
}

export interface StaffMember {
  id: string
  full_name: string
  title: 'Mr' | 'Mrs' | 'Ms' | 'Dr' | 'Prof'
  position: string
  department: string
  bio: string | null
  photo: string | null
  email: string | null
  sort_order: number
  status: 'active' | 'inactive'
}

export interface GalleryAlbum {
  id: string
  name: string
  description: string | null
  cover_image: string | null
  year: number
  status: 'draft' | 'published'
}

export interface GalleryPhoto {
  id: string
  title: string | null
  image: string
  album: string | GalleryAlbum
  sort_order: number
}

export interface ContactEnquiry {
  id: string
  name: string
  email: string
  phone: string | null
  subject: string | null
  message: string
  type: 'admissions' | 'general' | 'alumni'
  status: 'unread' | 'read' | 'replied'
  date_created: string
}

export interface SiteSettings {
  school_name: string
  tagline: string
  principal_name: string
  principal_message: string
  principal_photo: string | null
  phone: string
  email: string
  address: string
  facebook_url: string | null
  twitter_url: string | null
  instagram_url: string | null
}

export interface DirectusUser {
  id: string
  first_name: string
  last_name: string
  email: string
  avatar: string | null
}
