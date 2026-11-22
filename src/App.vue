<script setup>
// To add/remove a section: add/delete its import and its tag below. Order = page order.
import AppBar from './components/AppBar.vue'
import HeroSection from './components/HeroSection.vue'
import InteractiveSandbox from './components/InteractiveSandbox.vue'
import HowItWorks from './components/HowItWorks.vue'
import GuardrailsGrid from './components/GuardrailsGrid.vue'
import UseCases from './components/UseCases.vue'
import IntegrationsSection from './components/IntegrationsSection.vue'
import FaqSection from './components/FaqSection.vue'
import CtaFooter from './components/CtaFooter.vue'
</script>

<template>
  <v-app id="top">
    <AppBar />
    <v-main>
      <HeroSection />
      <InteractiveSandbox />
      <HowItWorks />
      <GuardrailsGrid />
      <UseCases />
      <IntegrationsSection />
      <FaqSection />
      <CtaFooter />
    </v-main>
  </v-app>
</template>
