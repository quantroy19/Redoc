<script lang="ts">
  import ItemForm from './components/ItemForm.svelte'
  import ItemList from './components/ItemList.svelte'
  import type { Item } from './lib/api'

  let editingItem: Item | null = null
  let itemListRef: any

  function handleEdit(item: Item) {
    editingItem = item
  }

  function handleSuccess(item: Item, isUpdate: boolean) {
    editingItem = null
    if (itemListRef) {
      if (isUpdate) {
        itemListRef.updateItem(item)
      } else {
        itemListRef.addItem(item)
      }
    }
  }

  function handleDelete(itemId: number) {
    if (itemListRef) {
      itemListRef.removeItem(itemId)
    }
  }
</script>

<main class="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4">
  <div class="mx-auto min-w-[70%]">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">
        Items Management
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Create, update, and manage your items
      </p>
    </div>

    <ItemForm bind:editingItem onSuccess={handleSuccess} />
    <ItemList bind:this={itemListRef} onEdit={handleEdit} onDelete={handleDelete} />
  </div>
</main>
