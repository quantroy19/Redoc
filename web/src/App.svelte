<script lang="ts">
  import ItemForm from './components/ItemForm.svelte'
  import ItemList from './components/ItemList.svelte'
  import ItemDetail from './components/ItemDetail.svelte'
  import type { Item } from './lib/api'

  let editingItem: Item | null = null
  let itemListRef: any
  let currentView: 'list' | 'detail' = 'list'
  let viewingItemId: number | null = null

  function handleEdit(item: Item) {
    editingItem = item
    currentView = 'list'
  }

  function handleView(itemId: number) {
    viewingItemId = itemId
    currentView = 'detail'
  }

  function handleBackToList() {
    currentView = 'list'
    viewingItemId = null
  }

  function handleSuccess(item: Item, isUpdate: boolean) {
    editingItem = null
    if (itemListRef) {
      if (isUpdate) {
        itemListRef.updateItem(item)
      } else {
        itemListRef.addItem()
      }
    }
  }

  function handleDelete(itemId: number) {
    if (itemListRef) {
      itemListRef.removeItem(itemId)
    }
  }
</script>

<main class="max-h-[120rem] overflow-hidden bg-gray-100 dark:bg-gray-900 py-8 px-4 rounded-lg">
  <div class="mx-auto min-w-[70%]">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Items Management</h1>
      <p class="text-gray-600 dark:text-gray-400">Create, update, and manage your items</p>
    </div>

    {#if currentView === 'list'}
      <ItemForm bind:editingItem onSuccess={handleSuccess} />
      <ItemList bind:this={itemListRef} onEdit={handleEdit} onDelete={handleDelete} onView={handleView} />
    {:else if currentView === 'detail' && viewingItemId}
      <ItemDetail itemId={viewingItemId} onBack={handleBackToList} onEdit={handleEdit} />
    {/if}
  </div>
</main>
