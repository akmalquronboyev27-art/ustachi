export type BadgeKind = 'top' | 'verified' | 'guarantee' | 'honored' | null

export interface Master {
  id: number
  name: string
  specialty: string
  location: string
  jobsDone: number
  rating: number
  reviews: number
  badgeKind: BadgeKind
  badgeLabel: string | null
  description: string
  tags: string[]
  photo: string
}

export interface CategoryOption {
  id: string
  label: string
}

export type SortOption = 'rating' | 'reviews' | 'priceAsc' | 'priceDesc'
