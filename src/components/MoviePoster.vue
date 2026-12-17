<script setup lang="ts">
import { iconPicture } from '@sit-onyx/icons'
import { OnyxIcon } from 'sit-onyx'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

/**
 * A movie poster. Posters are hotlinked from Wikimedia (D-009); when one can't be loaded, a
 * placeholder with the same label and size is shown instead. Size, aspect ratio and corners come
 * from the parent's class on the root element.
 */
const props = withDefaults(
  defineProps<{
    /** Poster image URL. */
    src: string
    /** Movie title, used for the accessible label. */
    title: string
    /** Load the image only when it scrolls into view (for long lists). */
    lazy?: boolean
  }>(),
  { lazy: false },
)

const { t } = useI18n()

const failed = ref(false)
watch(
  () => props.src,
  () => (failed.value = false),
)

const label = computed(() => t('movie.posterAlt', { title: props.title }))
</script>

<template>
  <img
    v-if="!failed"
    class="movie-poster"
    :src="src"
    :alt="label"
    width="400"
    height="600"
    :loading="lazy ? 'lazy' : 'eager'"
    referrerpolicy="no-referrer"
    @error="failed = true"
  />
  <div v-else class="movie-poster movie-poster--missing" role="img" :aria-label="label">
    <OnyxIcon :icon="iconPicture" size="48px" />
  </div>
</template>

<style scoped>
.movie-poster--missing {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 2 / 3;
  background-color: var(--onyx-color-base-background-tinted);
  color: var(--onyx-color-text-icons-neutral-soft);
}
</style>
