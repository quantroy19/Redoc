<script lang="ts">
  export let currentPage: number
  export let totalPages: number
  export let onPageChange: (page: number) => void
</script>

{#if totalPages > 1}
  <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
    <div class="text-sm text-gray-600 dark:text-gray-400">
      Page {currentPage} of {totalPages}
    </div>
    <div class="flex gap-2">
      <button
        on:click={() => onPageChange(1)}
        disabled={currentPage === 1}
        class="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
      >
        First
      </button>
      <button
        on:click={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        class="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
      >
        Previous
      </button>
      
      {#each Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
        const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - 4))
        return startPage + i
      }) as page}
        {#if page <= totalPages}
          <button
            on:click={() => onPageChange(page)}
            class="px-3 py-1 rounded border {currentPage === page ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white'}"
          >
            {page}
          </button>
        {/if}
      {/each}

      <button
        on:click={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        class="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
      >
        Next
      </button>
      <button
        on:click={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        class="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white"
      >
        Last
      </button>
    </div>
  </div>
{/if}
