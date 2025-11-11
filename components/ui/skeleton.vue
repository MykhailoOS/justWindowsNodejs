<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

interface Props {
  class?: string
}

const props = defineProps<Props>()

const skeletonClass = computed(() =>
  cn('skeleton rounded-md bg-muted', props.class)
)
</script>

<template>
  <div :class="skeletonClass" />
</template>
