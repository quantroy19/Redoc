<script lang="ts">
  import { onMount } from 'svelte'
  import { itemsApi, type Item } from '../lib/api'
  import { formatPrice } from '../lib/utils'

  export let itemId: number
  export let onBack: () => void
  export let onEdit: (item: Item) => void

  let item: Item | null = null
  let loading = true
  let error = ''

  async function loadItem() {
    loading = true
    error = ''
    try {
      item = await itemsApi.getOne(itemId)
    } catch (err: any) {
      error = err.response?.data?.message || 'Failed to load item details'
    } finally {
      loading = false
    }
  }

  function handleEdit() {
    if (item) {
      onEdit(item)
      onBack()
    }
  }

  onMount(() => {
    loadItem()
  })
</script>

<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
  <div class="mb-6 flex items-center gap-4">
    <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Item Details</h2>
  </div>

  {#if loading}
    <div class="flex justify-center items-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  {:else if error}
    <div class="p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded-lg">
      <p class="text-red-700 dark:text-red-200">{error}</p>
      <button on:click={loadItem} class="mt-2 text-sm text-red-600 dark:text-red-300 underline hover:no-underline">
        Try again
      </button>
    </div>
  {:else if item}
    <div class="space-y-6">
      {#if item.image}
        <div>
          <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Image</span>
          <img
            src={item.image}
            alt={item.name}
            class="w-full max-w-md h-64 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
          />
        </div>
      {/if}

      <div>
        <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Name</span>
        <p class="text-lg font-semibold text-gray-900 dark:text-white">{item.name}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Type</span>
          <p class="text-gray-900 dark:text-white">{item.type}</p>
        </div>

        <div>
          <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Category</span>
          <p class="text-gray-900 dark:text-white">{item.category}</p>
        </div>
      </div>

      <div>
        <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Price</span>
        <p class="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatPrice(item.price)}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div>
          <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Created At</span>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            {new Date(item.createdAt).toLocaleString()}
          </p>
        </div>

        <div>
          <span class="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Updated At</span>
          <p class="text-sm text-gray-700 dark:text-gray-300">
            {new Date(item.updatedAt).toLocaleString()}
          </p>
        </div>
      </div>

      <div class="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
        <button
          on:click={handleEdit}
          class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Edit Item
        </button>
        <button
          on:click={onBack}
          class="flex-1 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
        >
          Back to List
        </button>
      </div>
    </div>
  {/if}
</div>
