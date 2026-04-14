export type User = {
  id: string
  name: string
  handle: string
  avatarColor: string
  initials: string
  followers: number
  following: number
  posts: number
  iFollow: boolean
  followsMe: boolean
  followedMeOn?: string
  iFollowedOn?: string
  unfollowedMeOn?: string
  blockedDetectedOn?: string
  viewedProfileOn?: string[]
  isNew: boolean
  isInactive: boolean
  lastActive: string
  whitelisted: boolean
  unfollowed: boolean
}

export type TabId =
  | 'followers'
  | 'following'
  | 'viewers'
  | 'blocked'
  | 'dontFollowBack'
  | 'newFollowers'
  | 'lostFollowers'
  | 'archived'
  | 'insights'

export type SortKey = 'name' | 'followers' | 'date' | 'inactive'
export type FilterMode = 'all' | 'mutuals' | 'nonMutuals' | 'inactive'
