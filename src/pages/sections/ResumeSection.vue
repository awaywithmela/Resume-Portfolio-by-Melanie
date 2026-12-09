<script setup>
import ScrollReveal from '@/shared/components/effects/ScrollReveal.vue'
import WorkExperience from '@/features/experience/components/WorkExperience.vue'
import CommunityLeadership from '@/features/experience/components/CommunityLeadership.vue'
import EducationCard from '@/features/education/components/EducationCard.vue'
import Certifications from '@/features/education/components/Certifications.vue'
import CoreSkills from '@/features/skills/components/CoreSkills.vue'
</script>

<template>
<!-- Main Content Grid -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 items-start">

          <!-- Left Column -->
          <div class="space-y-6">


            <!-- Work Experience -->
            <ScrollReveal :delay="100">
              <WorkExperience />
            </ScrollReveal>

            <!-- Community & Leadership -->
            <ScrollReveal :delay="200">
              <CommunityLeadership />
            </ScrollReveal>
          </div>

          <!-- Right Column -->
          <div class="space-y-6">
            <!-- Education -->
            <ScrollReveal :delay="100">
              <EducationCard />
            </ScrollReveal>

            <!-- Certifications & Training -->
            <ScrollReveal :delay="200">
              <Certifications />
            </ScrollReveal>

            <!-- Skills -->
            <ScrollReveal :delay="300">
              <CoreSkills />
            </ScrollReveal>
          </div>
        </div>
</template>
