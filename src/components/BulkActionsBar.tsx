interface Props {
  selectedCount: number
  totalCount: number
  allSelected: boolean
  onSelectAll: () => void
  onDeselectAll: () => void
  onBulkUnfollow: () => void
}

export function BulkActionsBar({ selectedCount, totalCount, allSelected, onSelectAll, onDeselectAll, onBulkUnfollow }: Props) {
  return (
    <div className="flex items-center gap-3 mb-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
      <button
        onClick={allSelected ? onDeselectAll : onSelectAll}
        className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
      >
        {allSelected ? 'Deselect all' : 'Select all'}
      </button>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        {selectedCount} of {totalCount} selected
      </span>
      {selectedCount > 0 && (
        <button
          onClick={onBulkUnfollow}
          className="ml-auto px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          Unfollow ({selectedCount})
        </button>
      )}
    </div>
  )
}
