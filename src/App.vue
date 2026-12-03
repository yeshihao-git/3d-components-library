<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue';
import { Engine } from './core/engine';

let engine: Engine | null = null;

onMounted(() => {
  const container: HTMLElement | null = document.getElementById('container');
  if (!container) {
    throw new Error("container 为空");
  }

  engine = new Engine(container) 
  engine.init();
  const cone = engine.createCone();
  engine.add(cone);
  engine.start();
});

onBeforeUnmount(() => {
  engine?.dispose();
  engine = null;
});

</script>

<template>
  <div id="container"></div>
</template>

<style scoped>
#container {
  width: 100%;
  height: 100vh;
}
</style>
