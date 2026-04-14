interface StatsProps {
  totalFollowers: number
  totalFollowing: number
  profileViews: number
  newFollowersCount: number
  lostFollowersCount: number
  blockedCount: number
}

const cards = [
  { key: 'totalFollowers', label: 'Total Followers', icon: '👥', color: 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800' },
  { key: 'totalFollowing', label: 'Total Following', icon: '➡️', color: 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' },
  { key: 'profileViews', label: 'Profile Views (30d)', icon: '👁️', color: 'bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800' },
  { key: 'newFollowersCount', label: 'New Followers (7d)', icon: '🆕', color: 'bg-cyan-50 dark:bg-cyan-950 border-cyan-200 dark:border-cyan-800' },
  { key: 'lostFollowersCount', label: 'Lost Followers (7d)', icon: '📉', color: 'bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800' },
  { key: 'blockedCount', label: 'Blocked You', icon: '🚫', color: 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800' },
] as const

export function Dashboard({ stats }: { stats: StatsProps }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
      {cards.map((card) => {
        const value = stats[card.key as keyof StatsProps]
        const isBlocked = card.key === 'blockedCount'
        return (
          <div
            key={card.key}
            className={`rounded-xl border p-4 ${card.color} transition-all hover:scale-[1.02]`}
          >
            <div className="text-2xl mb-1">{card.icon}</div>
            <div className={`text-2xl font-bold ${isBlocked && value > 0 ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
              {value.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{card.label}</div>
          </div>
        )
      })}
    </div>
  )
}
