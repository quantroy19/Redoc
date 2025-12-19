<script lang="ts">
  export let isOpen = false
  export let title = 'Confirm'
  export let message = 'Are you sure?'
  export let onConfirm: () => void
  export let onCancel: () => void

  function handleConfirm() {
    onConfirm()
    isOpen = false
  }

  function handleCancel() {
    onCancel()
    isOpen = false
  }
</script>

{#if isOpen}
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 max-w-md w-full mx-4">
      <h3 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">{title}</h3>
      <p class="text-gray-700 dark:text-gray-300 mb-6">{message}</p>
      <div class="flex gap-3 justify-end">
        <button
          on:click={handleCancel}
          class="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Cancel
        </button>
        <button
          on:click={handleConfirm}
          class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
{/if}
