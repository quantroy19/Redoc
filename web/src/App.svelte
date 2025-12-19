<script lang="ts">
  import { onMount } from 'svelte'
  import axios from 'axios'

  let message: string = 'Loading...'
  let count: number = 0

  onMount(async () => {
    try {
      const response = await axios.get('http://localhost:3000/api')
      message = response.data
    } catch (error) {
      message = 'Error connecting to API'
      console.error('Error:', error)
    }
  })

  function increment() {
    count += 1
  }
</script>

<main>
  <div class="card">
    <h1 class="text-4xl font-bold mb-4">Welcome to Redoc</h1>
    
    <div class="mb-8">
      <p class="text-xl mb-2">API Response:</p>
      <p class="text-blue-500">{message}</p>
    </div>

    <button 
      on:click={increment}
      class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
    >
      Count is {count}
    </button>
  </div>
</main>

<style>
  .card {
    padding: 2em;
  }
</style>
