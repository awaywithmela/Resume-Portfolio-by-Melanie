<script setup>
import { ref } from 'vue'
import { provideTheme } from '@/shared/composables/useTheme'
import { useVisibility } from '@/shared/composables/useVisibility'
import ClickSpark from '@/shared/components/effects/ClickSpark.vue'
import GradualBlur from '@/shared/components/effects/GradualBlur.vue'
import PortfolioBackground from './PortfolioBackground.vue'
import PortfolioFooter from './PortfolioFooter.vue'
const { isLightTheme, toggleTheme } = provideTheme()
const footerRef = ref(null)
const isFooterVisible = useVisibility(footerRef, { threshold: 0, rootMargin: '100px' })
</script>

<template>
<ClickSpark sparkColor="#bea7e5" :sparkSize="10" :sparkRadius="15" :sparkCount="8" :duration="400">
  <div class="portfolio-shell min-h-screen flex flex-col relative overflow-hidden transition-colors duration-500" :class="isLightTheme ? 'theme-light bg-slate-50' : 'bg-[#070312]'" :style="{ backgroundColor: isLightTheme ? '#f8fafc' : '#070312' }" @dblclick="toggleTheme">
    <PortfolioBackground />
    <main class="relative z-10 flex-1 w-full max-w-5xl mx-auto px-3 py-6 space-y-8 sm:px-5 sm:py-8 sm:space-y-10 md:px-8 md:py-10 md:space-y-12"><slot /></main>
    <div ref="footerRef" class="portfolio-footer relative z-[60] transition-colors duration-500"><PortfolioFooter /></div>
    <GradualBlur target="page" position="bottom" height="6rem" :strength="2" :divCount="5" :zIndex="50" class="fixed bottom-0 left-0 w-full pointer-events-none transition-opacity duration-300" :style="{ opacity: isLightTheme || isFooterVisible ? 0 : 1 }" />
  </div>
</ClickSpark>
</template>
