<template>
  <div class="flex items-center gap-2 py-1">
    <span
      v-if="widget.label || widget.name"
      class="text-xs text-gray-400 truncate"
      style="min-width: 60px"
    >
      {{ widget.label ?? widget.name }}
    </span>
    <div
      class="flex-1 rounded overflow-hidden cursor-pointer"
      :class="{ 'opacity-50 cursor-not-allowed': widget.options?.disabled }"
      style="height: 20px; background: #374151; position: relative"
      @click="handleClick"
    >
      <div
        class="rounded"
        :style="{
          width: `${percentage}%`,
          height: '100%',
          background: 'linear-gradient(to right, #3b82f6, #a855f7)',
          transition: 'width 0.2s'
        }"
      />
      <span
        class="text-xs font-medium"
        :style="{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: percentage > 50 ? '#fff' : '#d1d5db'
        }"
      >
        {{ percentage }}%
      </span>
    </div>
  </div>
</template>

<script setup>
const Vue = window.Vue
const computed = Vue.computed

const props = defineProps({
  widget: {
    type: Object,
    required: true
  }
})

const modelValue = defineModel({ default: 0 })

const percentage = computed(() => Math.round(modelValue.value * 100))

function handleClick(event) {
  if (props.widget.options?.disabled) return
  const rect = event.currentTarget.getBoundingClientRect()
  const x = event.clientX - rect.left
  const newValue = Math.max(0, Math.min(1, x / rect.width))
  modelValue.value = Math.round(newValue * 100) / 100
}
</script>
