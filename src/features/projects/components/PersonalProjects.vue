<script setup>
import ScrollReveal from '@/shared/components/effects/ScrollReveal.vue'
import MagicBento from '@/shared/components/effects/MagicBento.vue'
import ProjectSpotlight from './ProjectSpotlight.vue'
import ProjectCard from './ProjectCard.vue'
import { personalProjects } from '../data/personalProjects'
</script>

<template>
<!-- School & Personal Projects Section -->
        <div class="space-y-6">
          <!-- Featured Project Spotlight -->
          <ScrollReveal>
            <ProjectSpotlight />
          </ScrollReveal>

          <!-- Bento Grid Showcase -->
          <ScrollReveal :delay="100">
            <MagicBento :textAutoHide="false" :enableStars="true" :enableSpotlight="true" :enableBorderGlow="true"
              :enableTilt="false" :enableMagnetism="true" :clickEffect="true" :spotlightRadius="290" :particleCount="12"
              glowColor="192, 132, 252" :disableAnimations="false">
              <!-- Card 1: Photozip (Small) -->
              <ProjectCard v-for="project in personalProjects" :key="project.id" :project="project" />
            </MagicBento>
          </ScrollReveal>
        </div>
</template>
