<script setup>
import { onMounted, ref } from 'vue'
import rawCorpus from './corpus.txt?raw'
import { buildChain, generate } from './markov'

const model = ref(null)
const lyric = ref('')
const spinning = ref(false)
const copied = ref(false)

async function copyLyric() {
  if (!lyric.value) return
  try {
    await navigator.clipboard.writeText(lyric.value)
  } catch {
    // Fallback for older browsers / non-secure contexts
    const ta = document.createElement('textarea')
    ta.value = lyric.value
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1500)
}

onMounted(() => {
  const lines = rawCorpus
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.includes('corpus'))
  model.value = buildChain(lines, 2)
  lyric.value = generate(model.value)
})

function spin() {
  spinning.value = true
  setTimeout(() => {
    if (model.value) lyric.value = generate(model.value)
    spinning.value = false
  }, 450)
}
</script>

<template>
  <main class="stage">
    <div class="card">
      <p class="eyebrow">BotSeger</p>
      <h1>Bob Seger Lyric Machine</h1>
      <p class="tagline">Markov-generated Seger, powered by a corpus of rock and roll.</p>

      <div class="lyric-box">
        <pre>{{ lyric || '…' }}</pre>
      </div>

      <div class="actions">
        <button :class="{ spinning }" :disabled="!model || spinning" @click="spin">
          {{ spinning ? "Rockin'…" : 'Give me a lyric' }}
        </button>
        <button class="secondary" :disabled="!lyric" @click="copyLyric">
          {{ copied ? 'Copied!' : 'Copy lyrics' }}
        </button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.stage {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
  background: radial-gradient(circle at 20% 10%, #2b1b3d 0%, #120b1d 55%, #0a0611 100%);
}

.card {
  width: min(640px, 100%);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 18px;
  padding: 2.5rem;
  text-align: center;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
  color: #f4eefc;
}

.eyebrow {
  letter-spacing: 0.35em;
  text-transform: uppercase;
  font-size: 0.75rem;
  color: #ff8a5c;
  margin: 0 0 0.5rem;
}

h1 {
  margin: 0 0 0.25rem;
  font-size: 2rem;
}

.tagline {
  color: #b9a8cf;
  margin: 0 0 1.5rem;
}

.lyric-box {
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  min-height: 160px;
  display: grid;
  place-items: center;
  margin-bottom: 1.5rem;
}

pre {
  margin: 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.1rem;
  line-height: 1.7;
  white-space: pre-wrap;
}

.actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

button {
  font: inherit;
  padding: 0.8rem 2rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  color: #120b1d;
  background: linear-gradient(135deg, #ffb057, #ff6b6b);
  font-weight: 700;
  transition: transform 0.15s ease, filter 0.15s ease;
}

button:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: brightness(1.1);
}

button:disabled {
  opacity: 0.7;
  cursor: wait;
}

button.secondary {
  background: transparent;
  color: #f4eefc;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

button.secondary:hover:not(:disabled) {
  border-color: rgba(255, 255, 255, 0.6);
}

.spinning {
  animation: pulse 0.45s ease;
}

@keyframes pulse {
  50% {
    transform: scale(0.96);
  }
}
</style>