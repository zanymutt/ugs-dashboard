import DefaultTheme from "vitepress/theme";
import { useRoute, type Theme } from "vitepress";
import mediumZoom from "medium-zoom";
import { nextTick, onMounted, watch } from "vue";
import Layout from "./Layout.vue";
import Shot from "./Shot.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("Shot", Shot);
  },
  setup() {
    const route = useRoute();
    // Click a screenshot to enlarge it.
    const enableZoom = () =>
      mediumZoom(".vp-doc .shot img, .home-shot img", { background: "var(--vp-c-bg)", margin: 24 });
    onMounted(enableZoom);
    watch(() => route.path, () => nextTick(enableZoom));
  },
} satisfies Theme;
