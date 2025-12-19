<script lang="ts">
  export let searchQuery: string
  export let typeFilter: string
  export let categoryFilter: string
  export let total: number
  export let onSearch: () => void
  export let onClear: () => void
</script>

<div class="mb-6 space-y-3">
  <div class="flex flex-wrap gap-3">
    <input
      type="text"
      bind:value={searchQuery}
      on:keypress={(e) => e.key === 'Enter' && onSearch()}
      placeholder="Search items..."
      class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
    />
    <input
      type="text"
      bind:value={typeFilter}
      on:keypress={(e) => e.key === 'Enter' && onSearch()}
      placeholder="Filter by type..."
      class="flex-1 min-w-[150px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
    />
    <input
      type="text"
      bind:value={categoryFilter}
      on:keypress={(e) => e.key === 'Enter' && onSearch()}
      placeholder="Filter by category..."
      class="flex-1 min-w-[150px] px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
    />
  </div>
  <div class="flex gap-3">
    <button
      on:click={onSearch}
      class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      Search
    </button>
    <button
      on:click={onClear}
      class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
    >
      Clear Filters
    </button>
    <div class="ml-auto text-sm text-gray-600 dark:text-gray-400 flex items-center">
      Total: {total} items
    </div>
  </div>
</div>
