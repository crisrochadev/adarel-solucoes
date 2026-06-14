<template>
  <div class="flex items-center brand">
    <img src="/logo.svg" />
    <div class="">
      <div class="text-uppercase title">Adarel</div>
      <div class="subtitle">soluções</div>
    </div>
  </div>
</template>

<script setup></script>

<style lang="scss" scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  img {
    width: 100px;
  }
  .title {
    font-weight: 900;
    font-family: $title-font;
    color: $primary;
    font-size: 40px;
  }
  .subtitle {
    font-size: 25px;
    font-weight: 300;
    line-height: 40px;
    color: $accent;
    text-align: right;
    margin-top: -25px;
    text-shadow: 2px 2px 2px $primary;
    font-family: $emmend-font !important;
  }
}
</style>
