import type { User } from '../types/user'

const PASTEL_COLORS = [
  '#FFB3BA', '#FFDFBA', '#FFFFBA', '#BAFFC9', '#BAE1FF',
  '#D4A5FF', '#FFC3A0', '#FF9AA2', '#B5EAD7', '#C7CEEA',
]

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function parseCSV(csvText: string): User[] {
  const lines = csvText.trim().split('\n')
  if (lines.length < 2) return []

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase())
  const users: User[] = []

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map((v) => v.trim())
    const row: Record<string, string> = {}
    headers.forEach((h, idx) => {
      row[h] = values[idx] || ''
    })

    const name = row['name'] || `User ${i}`
    const handle = row['handle'] || `@user${i}`

    const user: User = {
      id: `imported-${Date.now()}-${i}`,
      name,
      handle: handle.startsWith('@') ? handle : `@${handle}`,
      avatarColor: PASTEL_COLORS[i % PASTEL_COLORS.length],
      initials: getInitials(name),
      followers: parseInt(row['followers']) || 0,
      following: parseInt(row['following']) || 0,
      posts: 0,
      iFollow: row['i_follow'] === 'true' || row['i_follow'] === '1',
      followsMe: row['follows_me'] === 'true' || row['follows_me'] === '1',
      followedMeOn: row['followed_me_on'] || undefined,
      viewedProfileOn: row['viewed_profile_on'] ? [row['viewed_profile_on']] : undefined,
      blockedDetectedOn: row['blocked'] === 'true' || row['blocked'] === '1' ? new Date().toISOString() : undefined,
      isNew: false,
      isInactive: row['last_active'] ? isInactiveFromString(row['last_active']) : false,
      lastActive: row['last_active'] || 'Unknown',
      whitelisted: false,
      unfollowed: false,
    }

    users.push(user)
  }

  return users
}

function isInactiveFromString(lastActive: string): boolean {
  const lower = lastActive.toLowerCase()
  if (lower.includes('mo') || lower.includes('month') || lower.includes('year') || lower.includes('y ago')) {
    return true
  }
  const match = lower.match(/(\d+)d/)
  if (match && parseInt(match[1]) >= 90) return true
  return false
}

export function exportToCSV(users: User[]): string {
  const headers = [
    'name', 'handle', 'followers', 'following', 'i_follow', 'follows_me',
    'followed_me_on', 'viewed_profile_on', 'blocked', 'last_active',
  ]

  const rows = users.map((u) => [
    u.name,
    u.handle,
    u.followers,
    u.following,
    u.iFollow,
    u.followsMe,
    u.followedMeOn || '',
    u.viewedProfileOn?.join(';') || '',
    u.blockedDetectedOn ? 'true' : 'false',
    u.lastActive,
  ].join(','))

  return [headers.join(','), ...rows].join('\n')
}
