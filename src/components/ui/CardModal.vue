<template>
  <Teleport to="body">
    <Transition name="card-modal" @after-leave="restoreFocus">
      <div
        v-if="open"
        class="card-modal-overlay"
        @click.self="closeModal"
        @keydown.esc.window="closeModal"
      >
        <div
          class="card-modal-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Fenêtre modale"
        >
          <button
            ref="closeButton"
            class="close-btn"
            type="button"
            aria-label="Fermer"
            @click="closeModal"
          >
            <img src="/assets/icons/croix.png" alt="" />
          </button>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'

const open = defineModel<boolean>('open', { required: true })
const closeButton = ref<HTMLButtonElement | null>(null)
let previouslyFocusedElement: HTMLElement | null = null

watch(open, async (isOpen) => {
  if (!isOpen) return

  previouslyFocusedElement = document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null
  await nextTick()
  closeButton.value?.focus()
})

function closeModal() {
  open.value = false
}

function restoreFocus() {
  previouslyFocusedElement?.focus()
  previouslyFocusedElement = null
}
</script>

<style scoped>
.card-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-overlay);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.card-modal-panel {
  position: relative;
  display: flex;
  width: min(90vw, 480px);
  max-height: 80vh;
  flex-direction: column;
  overflow-y: auto;
  border-radius: 4px;
  border: var(--border);
  background-color: var(--gray-500);
  box-shadow: var(--box-shadow);
}

.close-btn {
  position: absolute;
  top: 1rem;
  right: 2rem;
  padding: 0;
  margin: 15px;
  border: 0;
  background-color: transparent;
}

.close-btn img {
  width: 12px;
  height: 12px;
}

.card-modal-enter-active,
.card-modal-leave-active {
  transition: opacity 180ms ease;
}

.card-modal-enter-from,
.card-modal-leave-to {
  opacity: 0;
}
</style>
