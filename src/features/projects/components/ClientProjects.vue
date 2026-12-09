<script setup>
import { ref } from 'vue'
import { useTheme } from '@/shared/composables/useTheme'
import ScrollReveal from '@/shared/components/effects/ScrollReveal.vue'
import BorderGlow from '@/shared/components/effects/BorderGlow.vue'
import ChromaGrid from '@/shared/components/effects/ChromaGrid.vue'
import { ireachScreenshots, ireachTitles, surelifeProjectImage } from '../data/clientProjects'
const { isLightTheme } = useTheme()
const activeScreenshotIdx = ref(1)

</script>

<template>
<!-- Professional & Client Projects Section -->
        <ScrollReveal>
          <div class="professional-projects allow-xs w-full space-y-5 md:space-y-6">
            <h2 class="text-2xl font-bold text-white lowercase">Professional & Client Projects</h2>

              <ChromaGrid :radius="340" :damping="0.4" :fadeOut="0.5" ease="power3.out">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">

                  <!-- Project: Interviewer Self-Service Portal (iReach Timesheet) -->
                  <BorderGlow className="h-full rounded-xl overflow-hidden relative"
                    :backgroundColor="isLightTheme ? '#ffffff' : '#120F17'">
                    <div
                      class="group flex flex-col justify-between p-4 sm:p-6 transition-all hover:-translate-y-1 h-full text-slate-800">
                      <div class="flex-grow flex flex-col justify-between h-full">
                        <!-- Text Info -->
                        <div class="flex-grow flex flex-col justify-start">
                          <div class="mb-4 flex items-center justify-between text-purple-600">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                              stroke="currentColor" stroke-width="1.5">
                              <path stroke-linecap="round" stroke-linejoin="round"
                                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <div class="flex gap-3 items-center">
                              <span
                                class="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded tracking-wide uppercase">Sybergate
                                NZ Ltd</span>
                              <a href="https://timesheet.ipsos.co.nz" target="_blank" rel="noopener noreferrer"
                                class="text-purple-500 hover:text-purple-700 transition-colors" title="Visit Site">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                  stroke="currentColor" stroke-width="2">
                                  <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            </div>
                          </div>
                          <h3
                            class="mb-2 text-lg font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
                            Interviewer Self-Service Portal <br /> (iReach Timesheet)</h3>
                          <p class="mb-4 text-sm leading-relaxed text-slate-600">
                            A secure, responsive timesheet logging system built for Ipsos field interviewers. Features
                            offline-first entry, detailed time tracking (in-field, admin, travel), receipt uploads, and
                            real-time validation.
                          </p>
                        </div>

                        <!-- Interactive Image Preview Section with Borders -->
                        <div class="my-4 space-y-3 mt-auto">
                          <div
                            class="relative overflow-hidden rounded-lg border-2 border-white/10 bg-white/5 shadow-xs aspect-video">
                            <img :src="ireachScreenshots[activeScreenshotIdx]"
                              :alt="'iReach Timesheet screenshot - ' + ireachTitles[activeScreenshotIdx]"
                              class="w-full h-full object-cover transition-all duration-300" />
                            <div class="absolute bottom-0 inset-x-0 bg-black/60 px-3 py-1.5 text-center">
                              <span class="text-[11px] font-bold text-white tracking-wide uppercase">{{
                                ireachTitles[activeScreenshotIdx] }}</span>
                            </div>
                          </div>
                          <!-- Thumbnails with Borders -->
                          <div class="flex gap-2.5 justify-center">
                            <button v-for="(img, idx) in ireachScreenshots" :key="idx"
                              @click="activeScreenshotIdx = idx"
                              class="w-14 h-9 rounded-md border border-white/10 overflow-hidden transition-all duration-200 hover:scale-105 shadow-xs"
                              :class="activeScreenshotIdx === idx ? 'border-purple-600 ring-2 ring-purple-100/20 scale-105' : 'border-white/10 hover:border-white/20'"
                              :title="ireachTitles[idx]">
                              <img :src="img" :alt="ireachTitles[idx]" class="w-full h-full object-cover" />
                            </button>
                          </div>
                        </div>

                        <div class="flex flex-wrap gap-2 text-xs font-medium text-slate-500 mt-2">
                          <span>Flutter</span>
                          <span>Dart</span>
                          <span>RESTful APIs</span>
                          <span>Responsive Web</span>
                        </div>
                      </div>
                    </div>
                  </BorderGlow>

                  <!-- Project: SureLife Client Project -->
                  <BorderGlow className="h-full rounded-xl overflow-hidden relative"
                    :backgroundColor="isLightTheme ? '#ffffff' : '#120F17'">
                    <div
                      class="group flex flex-col justify-between p-4 sm:p-6 transition-all hover:-translate-y-1 h-full text-slate-800">
                      <div class="flex-grow flex flex-col justify-between h-full">
                        <!-- Text Info -->
                        <div class="flex-grow flex flex-col justify-start">
                          <div class="mb-4 flex items-center justify-between text-purple-600">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                              stroke="currentColor" stroke-width="1.5">
                              <path stroke-linecap="round" stroke-linejoin="round"
                                d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                            </svg>
                            <div class="flex gap-3 items-center">
                              <span
                                class="text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded tracking-wide uppercase border border-purple-800/30">Just
                                Click IT Solution</span>
                              <a href="https://surelifenetworkglobal.co/slc" target="_blank" rel="noopener noreferrer"
                                class="text-purple-400 hover:text-purple-300 transition-colors" title="Visit Site">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                                  stroke="currentColor" stroke-width="2">
                                  <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </a>
                            </div>
                          </div>
                          <h3
                            class="mb-2 text-lg font-bold text-slate-800 group-hover:text-purple-600 transition-colors">
                            SureLife Client Project</h3>
                          <p class="mb-4 text-sm leading-relaxed text-slate-600">
                            A professional healthcare and insurance administration system (SureLife) developed during my
                            time at
                            Just Click IT Solution in Cebu, delivering high-quality software solutions and technical
                            expertise.
                          </p>
                        </div>

                        <!-- Screenshot with Borders -->
                        <div class="my-4 space-y-3 mt-auto">
                          <div
                            class="relative overflow-hidden rounded-lg border-2 border-white/10 bg-white/5 shadow-xs aspect-video">
                            <img :src="surelifeProjectImage" alt="SureLife Project screenshot"
                              class="w-full h-full object-cover" />
                          </div>
                          <!-- Invisible thumbnail placeholders to align with left card -->
                          <div class="flex gap-2.5 justify-center invisible select-none pointer-events-none">
                            <div class="w-14 h-9 rounded-md border border-transparent"></div>
                          </div>
                        </div>

                        <div class="flex flex-wrap gap-2 text-xs font-medium text-slate-500 mt-2">
                          <span>C#</span>
                          <span>ASP.NET</span>
                          <span>ReactJS</span>
                          <span>Python</span>
                        </div>
                      </div>
                    </div>
                  </BorderGlow>

                </div>
            </ChromaGrid>
          </div>
        </ScrollReveal>
</template>
