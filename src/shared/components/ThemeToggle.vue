<script setup>
import { useTheme } from '@/shared/composables/useTheme'
const { isLightTheme, toggleTheme } = useTheme()
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="isLightTheme"
    class="theme-toggle-btn theme-switch relative z-20 inline-flex items-center rounded-full border shadow-lg backdrop-blur-md cursor-pointer"
    :class="{ 'is-light': isLightTheme }"
    :aria-label="isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'"
    :title="isLightTheme ? 'Switch to dark theme' : 'Switch to light theme'"
    @click.stop="toggleTheme"
    @dblclick.stop
  >
    <span class="theme-switch-track-icons" aria-hidden="true">
      <svg class="track-icon" viewBox="0 0 24 24" fill="none">
        <path d="M20.7 15.2A8.5 8.5 0 0 1 8.8 3.3 8.5 8.5 0 1 0 20.7 15.2Z" />
      </svg>
      <svg class="track-icon" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
      </svg>
    </span>

    <span class="theme-switch-thumb" aria-hidden="true">
      <svg v-if="isLightTheme" class="theme-toggle-icon" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
      </svg>
      <svg v-else class="theme-toggle-icon" viewBox="0 0 24 24" fill="none">
        <path d="M20.7 15.2A8.5 8.5 0 0 1 8.8 3.3 8.5 8.5 0 1 0 20.7 15.2Z" />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.theme-switch {
  width: 56px;
  height: 30px;
  padding: 3px;
}

.theme-switch-track-icons {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7px;
  pointer-events: none;
}

.track-icon {
  width: 12px;
  height: 12px;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.45;
}

.theme-switch-thumb {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 9999px;
  background: rgb(168 85 247 / 32%);
  border: 1px solid rgb(216 180 254 / 45%);
  box-shadow: 0 2px 6px rgb(0 0 0 / 35%);
  transform: translateX(0);
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, border-color 200ms ease;
}

.theme-switch.is-light .theme-switch-thumb {
  transform: translateX(26px);
  background: #f3e8ff;
  border-color: #c084fc;
  box-shadow: 0 2px 6px rgb(88 28 135 / 18%);
}

.theme-switch .theme-toggle-icon {
  width: 13px;
  height: 13px;
}
</style>
