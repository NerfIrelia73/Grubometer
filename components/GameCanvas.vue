<template>
    <div class="game-overlay" v-if="showGame">
      <canvas ref="gameCanvas" id="gameCanvas" width="100%" height="auto"></canvas>
    </div>
  </template>

<script setup>
    import GameWorld from '../utils/GameWorld.js'

    const canvas = ref(null)
    const emit = defineEmits(['close']);
    let gameWorld = null
    let counter = -1

    const props = defineProps({
        showGame: Boolean
    })

    onMounted(() => {
      const allPlayers = []
      for (let i = 0; i < 70; i++) {
        allPlayers.push("");
      }
      for (let i = allPlayers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allPlayers[i], allPlayers[j]] = [allPlayers[j], allPlayers[i]];
      }
      setTimeout(function() {
        counter = -1
        gameWorld = new GameWorld('gameCanvas')
        addMultiPlayers(allPlayers)
      }, 500)
    })

    const addMultiPlayers = (allPlayers) => {
        setTimeout(function() {
            counter++;
            gameWorld.addPlayer(allPlayers[counter], allPlayers[counter], "GrubHappy")
            if (counter < allPlayers.length - 1) {
              addMultiPlayers(allPlayers);
            }
        }, 150)
    }

  const hideGame = () => {
    emit('close');
  }
  </script>

  <style scoped>
  .game-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: transparent;
    z-index: 10;
    display: flex;
    justify-content: center;
    align-items: center;
    pointer-events: auto;
    }

  canvas {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
  }

  .close-button {
    position: absolute;
    top: 20px;
    right: 30px;
    background: rgba(156, 39, 176, 0.8);
    border: none;
    color: white;
    font-size: 24px;
    padding: 5px 12px;
    border-radius: 50%;
    cursor: pointer;
    z-index: 10000;
  }

  .close-button:hover {
    background: rgba(156, 39, 176, 1);
  }
  </style>
