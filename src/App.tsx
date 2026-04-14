import { useState, useCallback } from 'react'
import type { TabId } from './types/user'
import { useUsers } from './hooks/useUsers'
import { useToast } from './hooks/useToast'
import { Dashboard } from './components/Dashboard'
import { TabPanel } from './components/TabPanel'
import { InsightsPanel } from './components/InsightsPanel'
import { ImportExport } from './components/ImportExport'
import { Toast } from './components/Toast'
import { useLocalStorage } from './hooks/useLocalStorage'

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'followers', label: 'Followers', icon: '👥' },
  { id: 'following', label: 'Following', icon: '➡️' },
  { id: 'viewers', label: 'Profile Viewers', icon: '👁️' },
  { id: 'blocked', label: 'Who Blocked Me', icon: '🚫' },
  { id: 'dontFollowBack', label: "Don't Follow Back", icon: '💔' },
  { id: 'newFollowers', label: 'New Followers', icon: '🆕' },
  { id: 'lostFollowers', label: 'Lost Followers', icon: '📉' },
  { id: 'archived', label: 'Archived', icon: '📦' },
  { id: 'insights', label: 'Insights', icon: '📊' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('followers')
  const [darkMode, setDarkMode] = useLocalStorage('followiq-dark', false)
  const {
    users, followers, following, viewers, blocked, dontFollowBack,
    newFollowers, lostFollowers, archived, stats,
    unfollow, bulkUnfollow, followBack, restore, toggleWhitelist,
    restoreSnapshot, importUsers, resetData,
  } = useUsers()
  const { toast, showToast, dismissToast, handleUndo } = useToast()

  const handleUnfollow = useCallback((id: string) => {
    const user = users.find((u) => u.id === id)
    const snapshot = unfollow(id)
    showToast(`Unfollowed ${user?.name || 'user'} — Undo`, () => restoreSnapshot(snapshot))
  }, [users, unfollow, showToast, restoreSnapshot])

  const handleBulkUnfollow = useCallback((ids: string[]) => {
    const nonWhitelisted = ids.filter((id) => {
      const u = users.find((usr) => usr.id === id)
      return u && !u.whitelisted
    })
    if (nonWhitelisted.length === 0) return
    const snapshot = bulkUnfollow(nonWhitelisted)
    showToast(`Unfollowed ${nonWhitelisted.length} accounts — Undo`, () => restoreSnapshot(snapshot))
  }, [users, bulkUnfollow, showToast, restoreSnapshot])

  const handleFollowBackAll = useCallback(() => {
    const fans = users.filter((u) => !u.iFollow && u.followsMe && !u.unfollowed && !u.blockedDetectedOn && !u.unfollowedMeOn)
    fans.forEach((u) => followBack(u.id))
  }, [users, followBack])

  function getTabUsers(tab: TabId) {
    switch (tab) {
      case 'followers': return followers
      case 'following': return following
      case 'viewers': return viewers
      case 'blocked': return blocked
      case 'dontFollowBack': return dontFollowBack
      case 'newFollowers': return newFollowers
      case 'lostFollowers': return lostFollowers
      case 'archived': return archived
      default: return []
    }
  }

  function getTabCount(tab: TabId): number {
    return getTabUsers(tab).length
  }

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              FollowIQ
            </h1>
            <div className="flex items-center gap-3">
              <ImportExport users={getTabUsers(activeTab)} onImport={importUsers} onReset={resetData} />
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-9 h-9 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <Dashboard stats={stats} />

          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-800 mb-6 overflow-x-auto scrollbar-hide">
            <nav className="flex gap-1 min-w-max">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.id !== 'insights' && (
                    <span className={`ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      activeTab === tab.id
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                    }`}>
                      {getTabCount(tab.id)}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          {activeTab === 'insights' ? (
            <InsightsPanel
              users={users}
              followers={followers}
              following={following}
              dontFollowBack={dontFollowBack}
              blocked={blocked}
              newFollowers={newFollowers}
              onBulkUnfollow={handleBulkUnfollow}
              onFollowBackAll={handleFollowBackAll}
            />
          ) : (
            <TabPanel
              tab={activeTab}
              users={getTabUsers(activeTab)}
              onUnfollow={handleUnfollow}
              onFollowBack={followBack}
              onRestore={restore}
              onWhitelist={toggleWhitelist}
              onBulkUnfollow={handleBulkUnfollow}
            />
          )}
        </main>

        {toast && <Toast toast={toast} onDismiss={dismissToast} onUndo={handleUndo} />}
      </div>
    </div>
  )
}
