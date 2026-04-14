import { useCallback, useMemo } from 'react'
import type { User, SortKey, FilterMode } from '../types/user'
import { useLocalStorage } from './useLocalStorage'
import { generateMockUsers } from '../utils/mockData'
import { isWithinDays } from '../utils/dateHelpers'

export function useUsers() {
  const [users, setUsers] = useLocalStorage<User[]>('followiq-users', generateMockUsers())

  const unfollow = useCallback((userId: string): User[] => {
    let snapshot: User[] = []
    setUsers((prev) => {
      snapshot = prev
      return prev.map((u) =>
        u.id === userId ? { ...u, iFollow: false, unfollowed: true } : u
      )
    })
    return snapshot
  }, [setUsers])

  const bulkUnfollow = useCallback((userIds: string[]): User[] => {
    let snapshot: User[] = []
    setUsers((prev) => {
      snapshot = prev
      return prev.map((u) =>
        userIds.includes(u.id) && !u.whitelisted
          ? { ...u, iFollow: false, unfollowed: true }
          : u
      )
    })
    return snapshot
  }, [setUsers])

  const followBack = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, iFollow: true, iFollowedOn: new Date().toISOString().split('T')[0] } : u
      )
    )
  }, [setUsers])

  const restore = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, unfollowed: false, iFollow: true } : u
      )
    )
  }, [setUsers])

  const toggleWhitelist = useCallback((userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, whitelisted: !u.whitelisted } : u
      )
    )
  }, [setUsers])

  const restoreSnapshot = useCallback((snapshot: User[]) => {
    setUsers(snapshot)
  }, [setUsers])

  const importUsers = useCallback((newUsers: User[]) => {
    setUsers((prev) => {
      const existingHandles = new Set(prev.map((u) => u.handle))
      const unique = newUsers.filter((u) => !existingHandles.has(u.handle))
      return [...prev, ...unique]
    })
  }, [setUsers])

  const resetData = useCallback(() => {
    setUsers(generateMockUsers())
  }, [setUsers])

  // Derived lists
  const followers = useMemo(() => users.filter((u) => u.followsMe && !u.unfollowed && !u.blockedDetectedOn && !u.unfollowedMeOn), [users])
  const following = useMemo(() => users.filter((u) => u.iFollow && !u.unfollowed && !u.blockedDetectedOn), [users])
  const viewers = useMemo(() => users.filter((u) => u.viewedProfileOn && u.viewedProfileOn.length > 0 && !u.unfollowed), [users])
  const blocked = useMemo(() => users.filter((u) => !!u.blockedDetectedOn), [users])
  const dontFollowBack = useMemo(() => users.filter((u) => u.iFollow && !u.followsMe && !u.unfollowed && !u.blockedDetectedOn), [users])
  const newFollowers = useMemo(() => users.filter((u) => u.followsMe && u.followedMeOn && isWithinDays(u.followedMeOn, 30) && !u.unfollowed && !u.blockedDetectedOn && !u.unfollowedMeOn), [users])
  const lostFollowers = useMemo(() => users.filter((u) => !!u.unfollowedMeOn && !u.unfollowed), [users])
  const archived = useMemo(() => users.filter((u) => u.unfollowed), [users])

  // Stats
  const stats = useMemo(() => {
    const totalFollowers = followers.length
    const totalFollowing = following.length
    const profileViews = viewers.reduce((sum, u) => sum + (u.viewedProfileOn?.length || 0), 0)
    const newFollowersCount = newFollowers.filter((u) => u.followedMeOn && isWithinDays(u.followedMeOn, 7)).length
    const lostFollowersCount = lostFollowers.filter((u) => u.unfollowedMeOn && isWithinDays(u.unfollowedMeOn, 7)).length
    const blockedCount = blocked.length

    return { totalFollowers, totalFollowing, profileViews, newFollowersCount, lostFollowersCount, blockedCount }
  }, [followers, following, viewers, newFollowers, lostFollowers, blocked])

  return {
    users,
    followers,
    following,
    viewers,
    blocked,
    dontFollowBack,
    newFollowers,
    lostFollowers,
    archived,
    stats,
    unfollow,
    bulkUnfollow,
    followBack,
    restore,
    toggleWhitelist,
    restoreSnapshot,
    importUsers,
    resetData,
  }
}

export function filterUsers(users: User[], search: string, filter: FilterMode): User[] {
  let result = users

  if (search) {
    const q = search.toLowerCase()
    result = result.filter((u) => u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q))
  }

  if (filter === 'mutuals') result = result.filter((u) => u.iFollow && u.followsMe)
  if (filter === 'nonMutuals') result = result.filter((u) => !(u.iFollow && u.followsMe))
  if (filter === 'inactive') result = result.filter((u) => u.isInactive)

  return result
}

export function sortUsers(users: User[], sort: SortKey): User[] {
  const sorted = [...users]
  switch (sort) {
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name))
    case 'followers':
      return sorted.sort((a, b) => b.followers - a.followers)
    case 'date':
      return sorted.sort((a, b) => {
        const da = a.followedMeOn || a.iFollowedOn || a.unfollowedMeOn || a.blockedDetectedOn || ''
        const db = b.followedMeOn || b.iFollowedOn || b.unfollowedMeOn || b.blockedDetectedOn || ''
        return db.localeCompare(da)
      })
    case 'inactive':
      return sorted.sort((a, b) => {
        if (a.isInactive && !b.isInactive) return -1
        if (!a.isInactive && b.isInactive) return 1
        return 0
      })
    default:
      return sorted
  }
}
