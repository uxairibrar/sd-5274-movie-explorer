<script setup lang="ts">
import { OnyxEmpty, OnyxIcon } from 'sit-onyx'

/** Empty or idle state: an icon, a message, an optional description and an optional action. */
defineProps<{
  /** Main message, e.g. "No movies found". */
  message: string
  /** Optional supporting text below the message. */
  description?: string
  /** Optional icon from `@sit-onyx/icons`; onyx's default icon is used when omitted. */
  icon?: string
}>()

defineSlots<{
  /** Optional action, e.g. a link or button ("Search movies"). */
  action?: () => unknown
}>()
</script>

<template>
  <div class="empty-state">
    <OnyxEmpty>
      {{ message }}
      <template v-if="icon" #icon>
        <OnyxIcon :icon="icon" size="48px" aria-hidden="true" />
      </template>
      <template v-if="description" #description>{{ description }}</template>
      <template v-if="$slots.action" #buttons>
        <slot name="action" />
      </template>
    </OnyxEmpty>
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  justify-content: center;
  padding: var(--onyx-density-xl) var(--onyx-density-md);
}
</style>
