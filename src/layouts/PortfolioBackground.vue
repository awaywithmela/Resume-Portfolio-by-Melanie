<script setup>
import { useTheme } from '@/shared/composables/useTheme'
import SideRays from '@/shared/components/effects/SideRays.vue'
import LiquidEther from '@/shared/components/effects/LiquidEther.vue'
import PixelBlast from '@/shared/components/effects/PixelBlast.vue'
const { isLightTheme } = useTheme()
</script>

<template>
<!-- Global SideRays WebGL background -->
      <SideRays v-if="!isLightTheme" :speed="1.2" rayColor1="#FFFFFF" rayColor2="#96c8ff" :intensity="2.0" :spread="2.2"
        origin="top-right" :tilt="12" :saturation="1.5" :blend="0.7" :falloff="1.5" :opacity="0.8"
        class="fixed inset-0 z-0 pointer-events-none opacity-60 transition-opacity duration-500" />

      <LiquidEther v-if="!isLightTheme" :colors="['#4f1fff', '#FF9FFC', '#886bf2']" :mouseForce="20" :cursorSize="100"
        :isViscous="true" :viscous="30" :iterationsViscous="32" :iterationsPoisson="32" :resolution="0.5"
        :isBounce="true" :autoDemo="true" :autoSpeed="0.5" :autoIntensity="2.2" :takeoverDuration="0.25"
        :autoResumeDelay="3000" :autoRampDuration="0.6"
        class="fixed top-0 left-0 z-0 opacity-40 transition-opacity duration-500" />

      <!-- Global PixelBlast, constrained to the lower half of the viewport -->
      <div v-if="!isLightTheme"
        class="pixel-blast-layer fixed inset-x-0 bottom-0 h-[50vh] z-[1] pointer-events-none opacity-85 transition-opacity duration-500">
        <PixelBlast variant="square" :pixelSize="6" :color="isLightTheme ? '#ffffff' : '#B497CF'" :patternScale="3"
          :patternDensity="2.5" :pixelSizeJitter="0.5" :enableRipples="true" :rippleSpeed="0.4" :rippleThickness="0.12"
          :rippleIntensityScale="1.5" :liquid="false" :liquidStrength="0.12" :liquidRadius="1.2" :liquidWobbleSpeed="5"
          :speed="0.6" :edgeFade="0.25" :transparent="true" />
      </div>
</template>
