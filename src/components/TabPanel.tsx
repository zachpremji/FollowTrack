import { useState, useMemo } from 'react'
import type { User, TabId, SortKey, FilterMode } from '../types/user'
import { UserRow } from './UserRow'
import { FilterBar } from './FilterBar'
import { BulkActionsBar } from './BulkActionsBar'
import { filterUsers, sortUsers } from '../hooks/useUsers'
import { isToday, isThisWeek } from '../utils/dateHelpers'

interface Props {
  tab: TabId
  users: User[]
  onUnfollow: (id: string) => void
  onFollowBack: (id: string) => void
  onRestore: (id: string) => void
  onWhitelist: (id: string) => void
  onBulkUnfollow: (ids: string[]) => void
}

const BULK_TABS: TabId[] = ['followers', 'following', 'dontFollowBack', 'lostFollowers']

export function TabPanel({ tab, users, onUnfollow, onFollowBack, onRestore, onWhitelist, onBulkUnfollow }: Props) {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<SortKey>('name')
  const [filter, setFilter] = useState<FilterMode>('all')
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const filtered = useMemo(() => sortUsers(filterUsers(users, search, filter), sort), [users, search, filter, sort])
  const hasBulk = BULK_TABS.includes(tab)

  function toggleSelect(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function selectAll() {
    setSelected(new Set(filtered.filter((u) => !u.whitelisted).map((u) => u.id)))
  }

  function deselectAll() {
    setSelected(new Set())
  }

  function handleBulkUnfollow() {
    const ids = Array.from(selected)
    onBulkUnfollow(ids)
    setSelected(new Set())
  }

  // Group new followers by today / this week / earlier
  if (tab === 'newFollowers') {
    const today = filtered.filter((u) => u.followedMeOn && isToday(u.followedMeOn))
    const thisWeek = filtered.filter((u) => u.followedMeOn && !isToday(u.followedMeOn) && isThisWeek(u.followedMeOn))
    const earlier = filtered.filter((u) => u.followedMeOn && !isThisWeek(u.followedMeOn))

    return (
      <div>
        <FilterBar search={search} onSearchChange={setSearch} sort={sort} onSortChange={setSort} filter={filter} onFilterChange={setFilter} />
        {today.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 mt-4">Today</h3>
            {today.map((u) => (
              <UserRow key={u.id} user={u} tab={tab} onFollowBack={onFollowBack} onWhitelist={onWhitelist} />
            ))}
          </>
        )}
        {thisWeek.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 mt-4">This Week</h3>
            {thisWeek.map((u) => (
              <UserRow key={u.id} user={u} tab={tab} onFollowBack={onFollowBack} onWhitelist={onWhitelist} />
            ))}
          </>
        )}
        {earlier.length > 0 && (
          <>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2 mt-4">Earlier</h3>
            {earlier.map((u) => (
              <UserRow key={u.id} user={u} tab={tab} onFollowBack={onFollowBack} onWhitelist={onWhitelist} />
            ))}
          </>
        )}
        {filtered.length === 0 && <EmptyState tab={tab} />}
      </div>
    )
  }

  return (
    <div>
      <FilterBar search={search} onSearchChange={setSearch} sort={sort} onSortChange={setSort} filter={filter} onFilterChange={setFilter} />
      {hasBulk && (
        <BulkActionsBar
          selectedCount={selected.size}
          totalCount={filtered.length}
          allSelected={selected.size === filtered.filter((u) => !u.whitelisted).length && filtered.length > 0}
          onSelectAll={selectAll}
          onDeselectAll={deselectAll}
          onBulkUnfollow={handleBulkUnfollow}
        />
      )}
      <div className="space-y-0.5">
        {filtered.map((u) => (
          <UserRow
            key={u.id}
            user={u}
            tab={tab}
            selected={selected.has(u.id)}
            onSelect={hasBulk ? toggleSelect : undefined}
            onUnfollow={onUnfollow}
            onFollowBack={onFollowBack}
            onRestore={onRestore}
            onWhitelist={onWhitelist}
            showCheckbox={hasBulk}
          />
        ))}
      </div>
      {filtered.length === 0 && <EmptyState tab={tab} />}
    </div>
  )
}

function EmptyState({ tab }: { tab: TabId }) {
  const messages: Record<string, string> = {
    followers: 'No followers found',
    following: 'Not following anyone',
    viewers: 'No recent profile viewers',
    blocked: 'No one has blocked you',
    dontFollowBack: 'Everyone you follow follows you back!',
    newFollowers: 'No new followers recently',
    lostFollowers: 'No lost followers recently',
    archived: 'No archived accounts',
  }
  return (
    <div className="text-center py-12 text-gray-400 dark:text-gray-500">
      <div className="text-4xl mb-3">📭</div>
      <p className="text-sm">{messages[tab] || 'Nothing here'}</p>
    </div>
  )
}
