import { useMemo } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid,
} from 'recharts'
import type { User } from '../types/user'
import { daysAgo } from '../utils/dateHelpers'

interface Props {
  users: User[]
  followers: User[]
  following: User[]
  dontFollowBack: User[]
  blocked: User[]
  newFollowers: User[]
  onBulkUnfollow: (ids: string[]) => void
  onFollowBackAll: () => void
}

export function InsightsPanel({ users, followers, following, dontFollowBack, blocked, newFollowers, onBulkUnfollow, onFollowBackAll }: Props) {
  const mutuals = useMemo(() => users.filter((u) => u.iFollow && u.followsMe && !u.unfollowed && !u.blockedDetectedOn), [users])
  const fans = useMemo(() => users.filter((u) => !u.iFollow && u.followsMe && !u.unfollowed && !u.blockedDetectedOn && !u.unfollowedMeOn), [users])
  const inactive = useMemo(() => users.filter((u) => u.isInactive && u.iFollow && !u.unfollowed), [users])

  const followBackRatio = following.length > 0
    ? Math.round((mutuals.length / following.length) * 100)
    : 0

  const ghostFollowers = followers.length > 0
    ? Math.round((followers.filter((u) => u.isInactive).length / followers.length) * 100)
    : 0

  const viewers = users.filter((u) => u.viewedProfileOn && u.viewedProfileOn.length > 0)
  const viewersThatFollow = viewers.filter((u) => u.followsMe)
  const conversionRate = viewers.length > 0
    ? Math.round((viewersThatFollow.length / viewers.length) * 100)
    : 0

  // Simulated follower growth data (last 30 days)
  const growthData = useMemo(() => {
    const data = []
    let base = followers.length - newFollowers.length
    for (let i = 29; i >= 0; i--) {
      const day = daysAgo(i)
      const gained = newFollowers.filter((u) => u.followedMeOn === day).length
      base += gained
      data.push({ day: day.slice(5), followers: base })
    }
    return data
  }, [followers, newFollowers])

  const breakdownData = [
    { name: 'Mutuals', count: mutuals.length, fill: '#22c55e' },
    { name: "Don't FB", count: dontFollowBack.length, fill: '#f59e0b' },
    { name: 'Fans', count: fans.length, fill: '#3b82f6' },
    { name: 'Blocked', count: blocked.length, fill: '#ef4444' },
  ]

  return (
    <div className="space-y-6">
      {/* Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard label="Follow-back Ratio" value={`${followBackRatio}%`} desc="of people you follow also follow you" color="text-green-600 dark:text-green-400" />
        <MetricCard label="Ghost Followers" value={`${ghostFollowers}%`} desc="of your followers are inactive 90d+" color="text-gray-500" />
        <MetricCard label="View → Follow Rate" value={`${conversionRate}%`} desc="of profile viewers follow you" color="text-blue-600 dark:text-blue-400" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Follower Growth (30d)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: 'var(--tooltip-bg, #fff)', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '12px' }}
              />
              <Line type="monotone" dataKey="followers" stroke="#3b82f6" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Relationship Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={breakdownData}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: 'var(--tooltip-bg, #fff)', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '12px' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onBulkUnfollow(dontFollowBack.filter((u) => !u.whitelisted).map((u) => u.id))}
            disabled={dontFollowBack.length === 0}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
          >
            Unfollow all non-followers ({dontFollowBack.length})
          </button>
          <button
            onClick={() => onBulkUnfollow(inactive.filter((u) => !u.whitelisted).map((u) => u.id))}
            disabled={inactive.length === 0}
            className="px-4 py-2 bg-gray-500 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
          >
            Unfollow inactive 90d+ ({inactive.length})
          </button>
          <button
            onClick={onFollowBackAll}
            disabled={fans.length === 0}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors"
          >
            Follow back all fans ({fans.length})
          </button>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ label, value, desc, color }: { label: string; value: string; desc: string; color: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{label}</div>
      <div className={`text-3xl font-bold mt-1 ${color}`}>{value}</div>
      <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{desc}</div>
    </div>
  )
}
