import type { SortKey, FilterMode } from '../types/user'

interface Props {
  search: string
  onSearchChange: (v: string) => void
  sort: SortKey
  onSortChange: (v: SortKey) => void
  filter: FilterMode
  onFilterChange: (v: FilterMode) => void
}

export function FilterBar({ search, onSearchChange, sort, onSortChange, filter, onFilterChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <div className="relative flex-1 min-w-[200px]">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search by name or handle..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
        />
      </div>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value as SortKey)}
        className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-gray-100"
      >
        <option value="name">Sort: Name</option>
        <option value="followers">Sort: Followers</option>
        <option value="date">Sort: Date</option>
        <option value="inactive">Sort: Inactive</option>
      </select>

      <div className="flex rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        {(['all', 'mutuals', 'nonMutuals', 'inactive'] as FilterMode[]).map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-3 py-2 text-xs font-medium transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            {f === 'all' ? 'All' : f === 'mutuals' ? 'Mutuals' : f === 'nonMutuals' ? 'Non-mutual' : 'Inactive'}
          </button>
        ))}
      </div>
    </div>
  )
}
