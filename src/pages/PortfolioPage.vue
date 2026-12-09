<script setup>
import PortfolioLayout from '@/layouts/PortfolioLayout.vue'
import ThemeToggle from '@/shared/components/ThemeToggle.vue'
import ProfileCard from '@/features/profile/components/ProfileCard.vue'
import ResumeSection from './sections/ResumeSection.vue'
import ClientProjects from '@/features/projects/components/ClientProjects.vue'
import PersonalProjects from '@/features/projects/components/PersonalProjects.vue'
import Highlights from '@/features/highlights/components/Highlights.vue'
import ScrollReveal from '@/shared/components/effects/ScrollReveal.vue'
</script>

<template>
<PortfolioLayout>
  <section aria-label="About Melanie" class="space-y-4">
    <div class="flex justify-start"><ThemeToggle /></div>
    <ProfileCard />
  </section>
  <ResumeSection />
  <ClientProjects />
  <PersonalProjects />
  <ScrollReveal :delay="200"><Highlights /></ScrollReveal>
</PortfolioLayout>
</template>
