import { onMounted, onUnmounted, ref } from 'vue'

export function useVisibility(target, options = {}) {
  const visible = ref(false)
  let observer
  onMounted(() => {
    if (!('IntersectionObserver' in window)) { visible.value = true; return }
    observer = new IntersectionObserver(([entry]) => { visible.value = entry.isIntersecting }, options)
    if (target.value) observer.observe(target.value)
  })
  onUnmounted(() => observer?.disconnect())
  return visible
}
