import { useState } from 'react'
import type { User, TabId } from '../types/user'
import { formatDate, formatDateTime } from '../utils/dateHelpers'

interface Props {
  user: User
  tab: TabId
  selected?: boolean
  onSelect?: (id: string) => void
  onUnfollow?: (id: string) => void
  onFollowBack?: (id: string) => void
  onRestore?: (id: string) => void
  onWhitelist?: (id: string) => void
  showCheckbox?: boolean
}

export function UserRow({
  user,
  tab,
  selected,
  onSelect,
  onUnfollow,
  onFollowBack,
  onRestore,
  onWhitelist,
  showCheckbox,
}: Props) {
  const [showContextMenu, setShowContextMenu] = useState(false)
  const [removing, setRemoving] = useState(false)

  const isMutual = user.iFollow && user.followsMe
  const isBlocked = !!user.blockedDetectedOn
  const isLost = !!user.unfollowedMeOn

  function getDateLabel(): string | null {
    switch (tab) {
      case 'followers':
      case 'newFollowers':
        return user.followedMeOn ? `Followed on ${formatDate(user.followedMeOn)}` : null
      case 'following':
      case 'dontFollowBack':
        return user.iFollowedOn ? `Following since ${formatDate(user.iFollowedOn)}` : null
      case 'viewers':
        return user.viewedProfileOn?.length
          ? `Viewed ${formatDateTime(user.viewedProfileOn[0])}`
          : null
      case 'blocked':
        return user.blockedDetectedOn ? `Blocked detected ${formatDate(user.blockedDetectedOn)}` : null
      case 'lostFollowers':
        return user.unfollowedMeOn ? `Unfollowed on ${formatDate(user.unfollowedMeOn)}` : null
      case 'archived':
        return user.iFollowedOn ? `Was following since ${formatDate(user.iFollowedOn)}` : null
      default:
        return null
    }
  }

  function handleAction() {
    if (tab === 'archived' && onRestore) {
      onRestore(user.id)
    } else if ((tab === 'viewers' || tab === 'newFollowers') && !user.iFollow && onFollowBack) {
      onFollowBack(user.id)
    } else if (onUnfollow && user.iFollow) {
      setRemoving(true)
      setTimeout(() => onUnfollow(user.id), 300)
    }
  }

  function getActionButton() {
    if (tab === 'archived') return { label: 'Restore', style: 'bg-blue-500 hover:bg-blue-600 text-white' }
    if (tab === 'blocked') return null
    if ((tab === 'viewers' || tab === 'newFollowers') && !user.iFollow) return { label: 'Follow back', style: 'bg-green-500 hover:bg-green-600 text-white' }
    if (user.iFollow && tab !== 'followers') return { label: 'Unfollow', style: 'bg-red-500 hover:bg-red-600 text-white' }
    if (user.iFollow && tab === 'followers') return { label: 'Unfollow', style: 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white' }
    return null
  }

  const dateLabel = getDateLabel()
  const action = getActionButton()

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 group
        ${removing ? 'opacity-0 -translate-x-4 h-0 p-0 overflow-hidden' : 'opacity-100'}
        hover:bg-gray-50 dark:hover:bg-gray-800/50
        ${selected ? 'bg-blue-50 dark:bg-blue-950/30' : ''}
      `}
      onContextMenu={(e) => {
        e.preventDefault()
        setShowContextMenu(!showContextMenu)
      }}
    >
      {showCheckbox && (
        <input
          type="checkbox"
          checked={selected || false}
          onChange={() => onSelect?.(user.id)}
          className="w-4 h-4 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
        />
      )}

      {/* Avatar */}
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0"
        style={{ backgroundColor: user.avatarColor, color: '#333' }}
      >
        {user.initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-900 dark:text-gray-100 truncate">{user.name}</span>
          <span className="text-sm text-gray-400 dark:text-gray-500 truncate">{user.handle}</span>
          {/* Badges */}
          {isMutual && !isBlocked && !isLost && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300">
              Mutual
            </span>
          )}
          {isBlocked && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300">
              Blocked
            </span>
          )}
          {user.isNew && !isBlocked && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
              New
            </span>
          )}
          {isLost && !isBlocked && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300">
              Lost
            </span>
          )}
          {user.isInactive && !isBlocked && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
              Inactive 90d+
            </span>
          )}
          {user.whitelisted && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300" title="Protected">
              🔒
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 mt-0.5">
          {dateLabel && <span className="text-xs text-gray-400 dark:text-gray-500">{dateLabel}</span>}
          <span className="text-xs text-gray-400 dark:text-gray-500">{user.followers.toLocaleString()} followers</span>
        </div>
      </div>

      {/* Action button */}
      <div className="flex items-center gap-2 shrink-0 relative">
        {action && (
          <button
            onClick={handleAction}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${action.style}`}
          >
            {action.label}
          </button>
        )}

        {/* Context menu for whitelist */}
        {showContextMenu && (
          <div className="absolute right-0 top-full mt-1 z-20 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg py-1 min-w-[180px]">
            <button
              onClick={() => {
                onWhitelist?.(user.id)
                setShowContextMenu(false)
              }}
              className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {user.whitelisted ? '🔓 Remove protection' : '🔒 Protect this account'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
