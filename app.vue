<script setup lang="ts">
const { fetchUser } = useAuth()

onMounted(async () => {
  try {
    await fetchUser()
  } catch (error) {
    console.log('Not authenticated')
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
