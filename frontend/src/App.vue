<template>
  <div id="app">
    <el-container>
      <el-header>
        <h1>Supply Chain Visibility Platform</h1>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>

<script setup>
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.el-header {
  background-color: #0076dd;
  color: white;
  display: flex;
  align-items: center;
}

.el-main {
  padding: 20px;
}
</style>
