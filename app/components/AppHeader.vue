<template>
  <header class="app-header">
    <NuxtLink class="app-header__brand" to="/">Dev Interview Trainer</NuxtLink>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  align-items: center;
  background: transparent;
  border-bottom: vc(1) solid rgba(27, 27, 27, 0.16);
  box-shadow: 0 vc(6) vc(16) rgba(27, 27, 27, 0.08);
  display: flex;
  inset: 0 0 auto;
  justify-content: center;
  min-height: vc(64);
  padding: vc(16) vc(20);
  position: fixed;
  z-index: 10;

  &__brand {
    color: #1b1b1b;
    font-size: vc(18);
    letter-spacing: vc(0.4);
    text-decoration: none;
    text-transform: uppercase;
  }
}
</style>
