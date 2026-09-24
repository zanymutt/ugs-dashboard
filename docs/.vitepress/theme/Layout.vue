<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { withBase } from "vitepress";

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <!-- A large screenshot directly under the home page hero. -->
    <template #home-hero-after>
      <div class="home-shot">
        <img
          :src="withBase('/img/dashboard-overview.webp')"
          alt="The UGS Dashboard: position readouts and jog pad on the left, a 3D toolpath and console in the middle, macros, spindle and overrides on the right."
          width="1600"
          height="900"
        />
      </div>
    </template>
  </Layout>
</template>
