<template>
  <div>
      <ClientOnly>
          <NuxtLayout>
              <NuxtPage />
          </NuxtLayout>
      </ClientOnly>
  </div>
</template>

<style>

  body.transparent {
    background-color: transparent;
  }
  html, body { min-height: 100vh; }
  body { margin: 0; font-family: Roboto, "Helvetica Neue", sans-serif; }
</style>