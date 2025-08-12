<template>
  <v-container fluid>
    <v-row>
      <!-- Controls on the Left -->
      <v-col cols="3">
        <v-container>
          <v-text-field
            v-model.number="currentAmount"
            label="Current Amount Raised"
            variant="filled"
            bg-color="deep-purple"
            outlined
            type="number"
          />
          <v-text-field
            v-model.number="goalAmount"
            label="Goal Amount"
            variant="filled"
            bg-color="deep-purple"
            outlined
            type="number"
          />
          <v-text-field
            v-model="password"
            label="Password"
            variant="filled"
            bg-color="deep-purple"
            outlined
          />
          <v-btn color="primary" class="mt-2" @click="apply()">Apply</v-btn>
          <v-btn color="primary" class="mt-2" @click="setGrubify()" style="margin-left: 10px;">Goal Met! (Grubify the screen)</v-btn>
          <v-text-field
            v-model.number="progressBarRightOffset"
            label="Progress Bar Right Offset"
            variant="filled"
            bg-color="deep-purple"
            outlined
            style="margin-top: 20px;"
          />
          <v-text-field
            v-model.number="progressBarBottomOffset"
            label="Progress Bar Bottom Offset"
            variant="filled"
            bg-color="deep-purple"
            outlined
          />
          <v-checkbox v-model="bottomRight"
            color="primary"
            class="mt-2 text-white"
            label="Smoll Mode">
          </v-checkbox>
          <p style="color: white; margin-top: 20px;">If you want the background to be transparent, then add "?transparent=true" to the end of the URL.  It defaults to this color so the website doesn't blind your ass</p>
        </v-container>
      </v-col>

      <!-- Center "Screen" with 1080p Aspect -->
      <v-col cols="9">
        <div class="screen-container">
          <v-card class="screen-box">
            <GameCanvas :showGame="showGame" :key="canvasKey" @close="showGame = false" />
            <div class="progress-bar-container" :style="{ right: progressBarRightOffset + 'px', transform: 'translateY(' + progressBarBottomOffset + '%)' }">
              <div class="progress-bar" :class="{ 'bottom-right-bar': bottomRight }">
                <div
                  class="progress-fill"
                  :class="{ 'bottom-right-fill': bottomRight }"
                  :style="{ height: scaledPercentage + '%' }"
                ></div>
                <img src="/GrubBar3.png" class="progress-frame"/>
                <!-- Falling Grubs -->
                <div
                    v-for="grub in fallingGrubs"
                    :key="grub.id"
                    class="grub"
                    :style="{ left: grub.x + '%', animationDelay: grub.delay + 's' }"
                    >
                    <img src="/GrubHappy.png" :style="{ width: bottomRight ? 20 + 'px' : 30 + 'px' }" />
                </div>
                <div
                  v-for="grub in flyingGrubs"
                  :key="grub.id"
                  class="grub-fly"
                  :style="{ left: grub.x + '%', animationDelay: grub.delay + 's' }"
                >
                  <img src="/GrubHappy.png" :style="{ width: bottomRight ? 20 + 'px' : 30 + 'px' }"/>
                </div>
              </div>
            </div>
          </v-card>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
  import { ref } from 'vue'

  const { db, updateDoc, doc, onSnapshot } = useFirebase()
  const currentAmount = ref(0)
  const goalAmount = ref(1000)
  const password = ref("")
  const appliedPercentage = ref(0)
  const fallingGrubs = ref([])
  const flyingGrubs = ref([])
  const showGame = ref(false)
  const canvasKey = ref(0)
  const bottomRight = ref(false)
  const progressBarRightOffset = ref(1)
  const progressBarBottomOffset = ref(-50)

  let grubId = 0
  let lastAppliedAmount = 0

  onMounted(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('transparent') === 'true') {
      document.body.style.backgroundColor = 'transparent !important';
    } else {
      document.body.style.backgroundColor = 'rgb(5 27 85)';
    }
    const docRef = doc(db, 'bar', 'NhLWZRz71WGxX5G9v9Au')

    onSnapshot(docRef, async(docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data()
        currentAmount.value = data.currentValue
        if (!data.grubifyScreen) {
          updateBar()
        } else {
          grubifyScreen()
        }
      } else {
        console.log('No such document!')
      }
    })
  })

  const scaledPercentage = computed(() => {
  if (appliedPercentage.value <= 20) {
    return appliedPercentage.value
  } else {
    const scale = 0.925 // (94-20)/(100-20)
    return 20 + (appliedPercentage.value - 20) * scale
  }
})

  const apply = async() => {
    if (password.value == "GrubAdmin73") {
      const docRef = doc(db, 'bar', 'NhLWZRz71WGxX5G9v9Au')
      await updateDoc(docRef, {
        currentValue: currentAmount.value
      })
    }
  }

  const updateBar = () => {
    if (goalAmount.value <= 0) {
      appliedPercentage.value = 0
      return
    }

    const amountChange = currentAmount.value - lastAppliedAmount

    const percent = (currentAmount.value / goalAmount.value) * 100
    if (amountChange <= 0) {
      appliedPercentage.value = Math.min(percent, 100)
      lastAppliedAmount = currentAmount.value

      const fillEl = document.querySelector('.progress-fill')
      if (fillEl) {
        fillEl.style.transition = `height 1.5s ease`
      }
      return
    }

    const numGrubs = Math.max(5, Math.ceil(amountChange / 5))
    fallingGrubs.value = []

    for (let i = 0; i < numGrubs; i++) {
      fallingGrubs.value.push({
        id: grubId++,
        x: bottomRight.value ? Math.random() * 12 + 35 : Math.random() * 15 + 38,
        delay: i * 0.1,
      })
    }
    const totalAnimationTime = (numGrubs - 1) * 0.1 + 1.5

    // Start filling when first grub lands
    setTimeout(() => {
      appliedPercentage.value = Math.min(percent, 100)
      lastAppliedAmount = currentAmount.value

      // Set fill transition duration
      const fillEl = document.querySelector('.progress-fill')
      if (fillEl) {
        const fillDuration = (totalAnimationTime - 1.5)
        fillEl.style.transition = `height ${fillDuration}s ease`
      }
    }, 1500)

    // Remove grubs after animation
    setTimeout(() => {
      fallingGrubs.value.splice(0, fallingGrubs.value.length)
    }, (totalAnimationTime + 0.5) * 1000)
  }

  const setGrubify = async() => {
    if (appliedPercentage.value < 100 || password.value != "GrubAdmin73") {
      return
    }
    const docRef = doc(db, 'bar', 'NhLWZRz71WGxX5G9v9Au')
    await updateDoc(docRef, {
      grubifyScreen: true
    })
  }

  const grubifyScreen = async() => {
    if (appliedPercentage.value < 100) {
      return
    }

    const fillEl = document.querySelector('.progress-fill')
    if (fillEl) {
      fillEl.style.transition = 'height 2s ease'
    }

    appliedPercentage.value = 0

    // Launch grubs
    setTimeout(async() => {
      flyingGrubs.value = []

      const numFlyingGrubs = 50
      for (let i = 0; i < numFlyingGrubs; i++) {
        flyingGrubs.value.push({
          id: grubId++,
          x: bottomRight.value ? Math.random() * 12 + 35 : Math.random() * 15 + 38,
          delay: i * 0.12,
        })
      }

      // Refill the bar
      setTimeout(() => {
        if (fillEl) {
          fillEl.style.transition = 'height 5s ease'
        }
        appliedPercentage.value = 100
      }, 2000)

      setTimeout(async() => {
        showGame.value = false
        canvasKey.value++
        showGame.value = true
        const docRef = doc(db, 'bar', 'NhLWZRz71WGxX5G9v9Au')
        await updateDoc(docRef, {
            grubifyScreen: false
        })
      }, 7100)

      // Remove grubs after the animation
      setTimeout(() => {
        flyingGrubs.value.splice(0, flyingGrubs.value.length)
      }, (numFlyingGrubs * 0.1 + 2) * 1000)

    }, 2000)
  }
</script>

<style scoped>

.v-text-field .v-field__control {
  background-color: #f0f0f0 !important;
}

.screen-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.screen-box {
  position: relative;
  width: 90%;
  max-width: 1920px;
  aspect-ratio: 16 / 9;
  background: transparent !important;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 20px;
  border: 4px solid black
}

.progress-bar-container {
  position: absolute;
  top: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-bar {
  position: relative;
  width: 250px;
  height: 262px;
  overflow: hidden;
}

.progress-fill {
  position: absolute;
  bottom: 2px; /* 29, 79, 65 */
  left: 89px; /* fill area start */
  width: 75px;
  height: 0%;
  background-color: #01bd34;
  opacity: 1;
  transition: height 1.5s ease;
  z-index: 6;
}

.progress-frame {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  z-index: 5;
  pointer-events: none;
}

.grub {
  position: absolute;
  top: -50px;
  animation: fall 1.5s ease forwards;
  z-index: 1;
}

.grub img {
  width: 100%;
}

.grub-fly {
  position: absolute;
  bottom: -100px;
  animation: fly-up 2s ease forwards;
  z-index: 1;
}

.grub-fly img {
  width: 100%;
}

.bottom-right-bar {
  width: 165px;
  height: 180px;
}

.bottom-right-fill {
  bottom: 4px;
  left: 58px;
  width: 51px;
}

@keyframes fly-up {
  0% {
    bottom: -50px;
    opacity: 1;
  }
  100% {
    bottom: 310%;
    opacity: 1;
  }
}

@keyframes fall {
  0% {
    top: -50px;
    opacity: 1;
  }
  100% {
    top: calc(100%);
    opacity: 1;
  }
}
</style>
