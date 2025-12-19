<script lang="ts">
  import { itemsApi, uploadApi, type Item, type CreateItemDto, type UpdateItemDto } from '../lib/api'

  export let editingItem: Item | null = null
  export let onSuccess: (item: Item, isUpdate: boolean) => void

  let name = ''
  let type = ''
  let category = ''
  let price = null as number | null
  let image: string | null = null
  let imageFile: File | null = null
  let imagePreview: string | null = null
  let uploading = false
  let errors: { [key: string]: string } = {}
  let isSubmitting = false
  let lastEditingItemId: number | null = null

  $: if (editingItem && editingItem.id !== lastEditingItemId) {
    name = editingItem.name
    type = editingItem.type
    category = editingItem.category
    price = editingItem.price
    image = editingItem.image
    imagePreview = editingItem.image
    imageFile = null
    lastEditingItemId = editingItem.id
  } else if (!editingItem && lastEditingItemId !== null) {
    lastEditingItemId = null
  }

  function handleImageChange(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file) {
      imageFile = null
      imagePreview = image
      errors.image = ''
      return
    }

    // Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      errors.image = 'Only PNG, JPEG, JPG, and WEBP files are allowed'
      input.value = ''
      return
    }

    // Validate file size (3MB)
    const maxSize = 3 * 1024 * 1024
    if (file.size > maxSize) {
      errors.image = 'File size must be less than 3MB'
      input.value = ''
      return
    }

    imageFile = file
    errors.image = ''

    // Create preview
    const reader = new FileReader()
    reader.onload = e => {
      imagePreview = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  function validateForm(): boolean {
    errors = {}
    let isValid = true

    if (!name.trim()) {
      errors.name = 'Name is required'
      isValid = false
    }

    if (!type.trim()) {
      errors.type = 'Type is required'
      isValid = false
    }

    if (!category.trim()) {
      errors.category = 'Category is required'
      isValid = false
    }

    if (price !== null && price < 0) {
      errors.price = 'Price must be greater than or equal to 0'
      isValid = false
    }

    return isValid
  }

  async function handleSubmit() {
    if (!validateForm()) return

    isSubmitting = true
    errors = {}
    let uploadedImageUrl = image

    try {
      // Upload image first if a new file is selected
      if (imageFile) {
        uploading = true
        const uploadResponse = await uploadApi.uploadImage(imageFile)
        uploadedImageUrl = uploadResponse.url
        uploading = false
      }

      const data: CreateItemDto | UpdateItemDto = {
        name: name.trim(),
        type: type.trim(),
        category: category.trim(),
        price: price !== null ? Math.floor(price) : 0,
        image: uploadedImageUrl || undefined,
      }

      let resultItem: Item
      if (editingItem) {
        resultItem = await itemsApi.update(editingItem.id, data)
      } else {
        resultItem = await itemsApi.create(data as CreateItemDto)
      }

      const isUpdate = !!editingItem
      resetForm()
      onSuccess(resultItem, isUpdate)
    } catch (error: any) {
      uploading = false
      if (error.response?.data?.message) {
        const messages = Array.isArray(error.response.data.message)
          ? error.response.data.message
          : [error.response.data.message]
        errors.submit = messages.join(', ')
      } else {
        errors.submit = 'An error occurred. Please try again.'
      }
    } finally {
      isSubmitting = false
    }
  }

  function resetForm() {
    name = ''
    type = ''
    category = ''
    price = 0
    image = null
    imageFile = null
    imagePreview = null
    errors = {}
    editingItem = null
  }

  function handleCancel() {
    resetForm()
  }

  function handlePriceFocus() {
    if (price === 0) {
      price = null
    }
  }
</script>

<div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
  <h2 class="text-2xl text-center font-bold mb-4 text-gray-900 dark:text-white">
    {editingItem ? 'Edit Item' : 'Create New Item'}
  </h2>

  <form on:submit|preventDefault={handleSubmit} class="space-y-4">
    <div>
      <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"> Name </label>
      <input
        id="name"
        type="text"
        bind:value={name}
        disabled={isSubmitting}
        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
        placeholder="Enter item name"
      />
      {#if errors.name}
        <p class="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
      {/if}
    </div>

    <div>
      <label for="type" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"> Type </label>
      <input
        id="type"
        type="text"
        bind:value={type}
        disabled={isSubmitting}
        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
        placeholder="Enter item type"
      />
      {#if errors.type}
        <p class="mt-1 text-sm text-red-600 dark:text-red-400">{errors.type}</p>
      {/if}
    </div>

    <div>
      <label for="category" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"> Category </label>
      <input
        id="category"
        type="text"
        bind:value={category}
        disabled={isSubmitting}
        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
        placeholder="Enter item category"
      />
      {#if errors.category}
        <p class="mt-1 text-sm text-red-600 dark:text-red-400">{errors.category}</p>
      {/if}
    </div>

    <div>
      <label for="price" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"> Price (VND) </label>
      <input
        id="price"
        type="number"
        bind:value={price}
        on:focus={handlePriceFocus}
        disabled={isSubmitting}
        min="0"
        step="1"
        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
        placeholder="Enter price"
      />
      {#if errors.price}
        <p class="mt-1 text-sm text-red-600 dark:text-red-400">{errors.price}</p>
      {/if}
    </div>

    <div>
      <label for="image" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
        Image (Optional)
      </label>
      <input
        id="image"
        type="file"
        on:change={handleImageChange}
        disabled={isSubmitting || uploading}
        accept="image/png,image/jpeg,image/jpg,image/webp"
        class="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:opacity-50"
      />
      <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">Max size: 3MB. Formats: PNG, JPEG, JPG, WEBP</p>
      {#if errors.image}
        <p class="mt-1 text-sm text-red-600 dark:text-red-400">{errors.image}</p>
      {/if}
      {#if uploading}
        <p class="mt-2 text-sm text-blue-600 dark:text-blue-400">Uploading image...</p>
      {/if}
      {#if imagePreview}
        <div class="mt-3 relative inline-block">
          <img
            src={imagePreview}
            alt="Preview"
            class="h-32 w-32 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
          />
        </div>
      {/if}
    </div>

    {#if errors.submit}
      <div class="p-3 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 rounded-lg">
        <p class="text-sm text-red-700 dark:text-red-200">{errors.submit}</p>
      </div>
    {/if}

    <div class="flex gap-3">
      <button
        type="submit"
        disabled={isSubmitting}
        class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isSubmitting ? 'Saving...' : editingItem ? 'Update Item' : 'Create Item'}
      </button>
      {#if editingItem}
        <button
          type="button"
          on:click={handleCancel}
          disabled={isSubmitting}
          class="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50 transition-colors"
        >
          Cancel
        </button>
      {/if}
    </div>
  </form>
</div>
