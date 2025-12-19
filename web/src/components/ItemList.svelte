<script lang="ts">
  import { onMount } from 'svelte'
  import { itemsApi, type Item } from '../lib/api'
  import { formatPrice } from '../lib/utils'
  import ConfirmDialog from './ConfirmDialog.svelte'

  export let onEdit: (item: Item) => void
  export let onDelete: (itemId: number) => void

  let items: Item[] = []
  let loading = true
  let error = ''
  let showDeleteDialog = false
  let itemToDelete: Item | null = null

  async function loadItems() {
    loading = true
    error = ''
    try {
      items = await itemsApi.getAll()
    } catch (err: any) {
      error = err.response?.data?.message || 'Failed to load items'
    } finally {
      loading = false
    }
  }

  function handleEdit(item: Item) {
    onEdit(item)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function confirmDelete(item: Item) {
    itemToDelete = item
    showDeleteDialog = true
  }

  async function handleDelete() {
    if (!itemToDelete) return

    try {
      await itemsApi.delete(itemToDelete.id)
      onDelete(itemToDelete.id)
    } catch (err: any) {
      error = err.response?.data?.message || 'Failed to delete item'
    } finally {
      itemToDelete = null
    }
  }

  function cancelDelete() {
    itemToDelete = null
  }

  onMount(() => {
    loadItems()
  })

  export function addItem(item: Item) {
    items = [item, ...items]
  }

  export function updateItem(updatedItem: Item) {
    items = items.map(item => item.id === updatedItem.id ? updatedItem : item)
  }

  export function removeItem(itemId: number) {
    items = items.filter(item => item.id !== itemId)
  }
</script>

<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
  <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Items List</h2>

  {#if loading}
    <div class="flex justify-center items-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  {:else if error}
    <div class="p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded-lg">
      <p class="text-red-700 dark:text-red-200">{error}</p>
      <button
        on:click={loadItems}
        class="mt-2 text-sm text-red-600 dark:text-red-300 underline hover:no-underline"
      >
        Try again
      </button>
    </div>
  {:else if items.length === 0}
    <div class="text-center py-8 text-gray-500 dark:text-gray-400">
      <p class="text-lg">No items found</p>
      <p class="text-sm mt-2">Create your first item using the form above</p>
    </div>
  {:else}
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Name
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Type
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Category
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Price
            </th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {#each items as item (item.id)}
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                {item.name}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                {item.type}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                {item.category}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 font-medium">
                {formatPrice(item.price)}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button
                  on:click={() => handleEdit(item)}
                  class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mr-4"
                >
                  Edit
                </button>
                <button
                  on:click={() => confirmDelete(item)}
                  class="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300"
                >
                  Delete
                </button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>

<ConfirmDialog
  bind:isOpen={showDeleteDialog}
  title="Delete Item"
  message={itemToDelete ? `Are you sure you want to delete '${itemToDelete.name}'?` : 'Are you sure?'}
  onConfirm={handleDelete}
  onCancel={cancelDelete}
/>
