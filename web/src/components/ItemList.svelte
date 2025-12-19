<script lang="ts">
  import { onMount } from 'svelte'
  import { itemsApi, type Item, type QueryItemsParams } from '../lib/api'
  import { formatPrice } from '../lib/utils'
  import ConfirmDialog from './ConfirmDialog.svelte'
  import SearchFilterControls from './SearchFilterControls.svelte'
  import PaginationControls from './PaginationControls.svelte'

  export let onEdit: (item: Item) => void
  export let onDelete: (itemId: number) => void
  export let onView: (itemId: number) => void

  let items: Item[] = []
  let loading = true
  let error = ''
  let showDeleteDialog = false
  let itemToDelete: Item | null = null

  // Pagination and query state
  let currentPage = 1
  let totalPages = 1
  let total = 0
  let limit = 5
  let sortBy: QueryItemsParams['sortBy'] = 'createdAt'
  let sortOrder: 'asc' | 'desc' = 'desc'
  let searchQuery = ''
  let typeFilter = ''
  let categoryFilter = ''

  async function loadItems() {
    loading = true
    error = ''
    try {
      const params: QueryItemsParams = {
        page: currentPage,
        limit,
        sortBy,
        sortOrder,
      }

      if (searchQuery.trim()) {
        params.search = searchQuery.trim()
      }

      if (typeFilter.trim()) {
        params.type = typeFilter.trim()
      }

      if (categoryFilter.trim()) {
        params.category = categoryFilter.trim()
      }

      const response = await itemsApi.getAll(params)
      items = response.items
      currentPage = response.pagination.page
      totalPages = response.pagination.totalPages
      total = response.pagination.total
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
      await loadItems()
    } catch (err: any) {
      error = err.response?.data?.message || 'Failed to delete item'
    } finally {
      itemToDelete = null
    }
  }

  function cancelDelete() {
    itemToDelete = null
  }

  function handleSearch() {
    currentPage = 1
    loadItems()
  }

  function handleSort(field: QueryItemsParams['sortBy']) {
    if (sortBy === field) {
      sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'
    } else {
      sortBy = field
      sortOrder = 'asc'
    }
    currentPage = 1
    loadItems()
  }

  function clearFilters() {
    searchQuery = ''
    typeFilter = ''
    categoryFilter = ''
    currentPage = 1
    loadItems()
  }

  function goToPage(page: number) {
    if (page >= 1 && page <= totalPages) {
      currentPage = page
      loadItems()
    }
  }

  onMount(() => {
    loadItems()
  })

  export function addItem() {
    loadItems() // Reload to update pagination
  }

  export function updateItem(updatedItem: Item) {
    items = items.map(item => (item.id === updatedItem.id ? updatedItem : item))
  }

  export function removeItem(itemId: number) {
    items = items.filter(item => item.id !== itemId)
  }

  function getSortIcon(field: string) {
    if (sortBy !== field) return '↕'
    return sortOrder === 'asc' ? '↑' : '↓'
  }
</script>

<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
  <h2 class="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Items List</h2>

  <!-- Search and Filter Controls -->
  <SearchFilterControls
    bind:searchQuery
    bind:typeFilter
    bind:categoryFilter
    {total}
    onSearch={handleSearch}
    onClear={clearFilters}
  />

  {#if loading}
    <div class="flex justify-center items-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  {:else if error}
    <div class="p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded-lg">
      <p class="text-red-700 dark:text-red-200">{error}</p>
      <button on:click={loadItems} class="mt-2 text-sm text-red-600 dark:text-red-300 underline hover:no-underline">
        Try again
      </button>
    </div>
  {:else if items.length === 0}
    <div class="text-center py-8 text-gray-500 dark:text-gray-400">
      <p class="text-lg">No items found</p>
      {#if searchQuery || typeFilter || categoryFilter}
        <p class="text-sm mt-2">Try clearing filters or adjusting your search</p>
      {:else}
        <p class="text-sm mt-2">Create your first item using the form above</p>
      {/if}
    </div>
  {:else}
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead class="bg-gray-50 dark:bg-gray-900">
          <tr>
            <th
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
            >
              Image
            </th>
            <th
              on:click={() => handleSort('name')}
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Name {getSortIcon('name')}
            </th>
            <th
              on:click={() => handleSort('type')}
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Type {getSortIcon('type')}
            </th>
            <th
              on:click={() => handleSort('category')}
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Category {getSortIcon('category')}
            </th>
            <th
              on:click={() => handleSort('price')}
              class="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              Price {getSortIcon('price')}
            </th>
            <th
              class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {#each items as item (item.id)}
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <td class="px-6 py-4 whitespace-nowrap">
                {#if item.image}
                  <img
                    src={item.image}
                    alt={item.name}
                    class="h-12 w-12 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
                  />
                {:else}
                  <div class="h-12 w-12 bg-gray-200 dark:bg-gray-900 rounded-lg flex items-center justify-center">
                    <span class="text-gray-400 dark:text-gray-500 text-[10px]">No image</span>
                  </div>
                {/if}
              </td>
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
                  on:click={() => onView(item.id)}
                  class="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 mr-4"
                >
                  View
                </button>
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

    <!-- Pagination Controls -->
    <PaginationControls {currentPage} {totalPages} onPageChange={goToPage} />
  {/if}
</div>

<ConfirmDialog
  bind:isOpen={showDeleteDialog}
  title="Delete Item"
  message={itemToDelete ? `Are you sure you want to delete '${itemToDelete.name}'?` : 'Are you sure?'}
  onConfirm={handleDelete}
  onCancel={cancelDelete}
/>
