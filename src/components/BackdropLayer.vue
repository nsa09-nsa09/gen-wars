<script setup lang="ts">
/**
 * The blurred artwork the glass floats on. Pure CSS by default; drop any image at
 * public/backdrop.jpg and the --backdrop-image layer takes over on top of the gradients.
 */
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="backdrop__photo" />
    <div class="bloom bloom--a" />
    <div class="bloom bloom--b" />
    <div class="bloom bloom--c" />

    <svg class="veins" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="rgba(190, 150, 60, 0.5)" stroke-width="1.1">
        <path d="M980 120 C 820 210, 700 300, 520 470" />
        <path d="M980 120 C 900 250, 860 360, 800 520" />
        <path d="M980 120 C 1040 260, 1060 380, 1030 540" />
        <path d="M900 210 C 800 260, 720 300, 640 330" />
        <path d="M940 300 C 860 350, 800 390, 730 430" />
        <path d="M965 400 C 900 450, 850 500, 800 560" />
        <path d="M120 620 C 240 560, 330 500, 420 400" />
        <path d="M120 620 C 200 660, 300 690, 420 700" />
        <path d="M200 590 C 260 620, 320 640, 390 650" />
      </g>
    </svg>

    <div class="grain" />
  </div>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(120% 80% at 78% 8%, #fff6e2 0%, transparent 62%),
    radial-gradient(90% 70% at 12% 92%, #e6ecdd 0%, transparent 66%),
    linear-gradient(168deg, #f3ecdf 0%, #e7e0d4 48%, #dfd8ca 100%);
}

/* optional user artwork — absent file simply renders nothing */
.backdrop__photo {
  position: absolute;
  inset: -6%;
  background-image: var(--backdrop-image);
  background-size: cover;
  background-position: center;
  filter: blur(26px) saturate(115%) brightness(1.06);
  opacity: 0.9;
}

.bloom {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  will-change: transform;
}

.bloom--a {
  width: 46vw;
  height: 46vw;
  top: -12vw;
  right: -6vw;
  background: rgba(245, 179, 31, 0.5);
  animation: drift 26s ease-in-out infinite alternate;
}

.bloom--b {
  width: 40vw;
  height: 40vw;
  bottom: -14vw;
  left: -8vw;
  background: rgba(255, 224, 150, 0.6);
  animation: drift 32s ease-in-out infinite alternate-reverse;
}

.bloom--c {
  width: 34vw;
  height: 34vw;
  top: 38%;
  left: 44%;
  background: rgba(190, 205, 170, 0.42);
  animation: drift 38s ease-in-out infinite alternate;
}

@keyframes drift {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(4vw, 3vw, 0) scale(1.12);
  }
}

.veins {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.22;
}

.grain {
  position: absolute;
  inset: 0;
  opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
}
</style>
