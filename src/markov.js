// Simple word-based Markov chain over a text corpus.

const NL = '\n' // line-break token (kept out of regular text)
const MAX_LINE_WORDS = 14
const MAX_TOTAL_STEPS = 400

export function buildChain(lines, order = 2) {
  // Each lyric line becomes a sequence: [NL, ...words, NL]. The NL tokens
  // let the chain both start new lines and know when to end them.
  const chain = new Map() // key: "w1 w2 ... wN" -> [next, ...]
  const seeds = new Set() // states that begin a line: "NL word ..."

  for (const line of lines) {
    const tokens = [NL, ...tokenize(line), NL]
    for (let i = 0; i + order < tokens.length; i++) {
      const key = tokens.slice(i, i + order).join(' ')
      const next = tokens[i + order]
      if (!chain.has(key)) chain.set(key, [])
      chain.get(key).push(next)
      if (i === 0) seeds.add(key)
    }
  }

  return { chain, seeds: [...seeds], order }
}

export function generate(model, maxLines = 5) {
  const { chain, seeds, order } = model
  if (seeds.length === 0) return ''

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]
  const lines = []
  let steps = 0

  while (lines.length < maxLines && steps < MAX_TOTAL_STEPS) {
    // Start a new line from a random seed state.
    const current = pick(seeds).split(' ')
    let out = ''

    while (steps < MAX_TOTAL_STEPS) {
      const key = current.slice(-order).join(' ')
      const options = chain.get(key)
      if (!options) break
      const next = pick(options)
      steps++
      if (next === NL) break
      current.push(next)
      out += (out ? ' ' : '') + next
      if (out.split(' ').length >= MAX_LINE_WORDS) break // soft line limit
    }

    const text = out.trim()
    if (text.split(' ').length >= 2) lines.push(capitalize(text))
  }

  return lines.join('\n')
}

function tokenize(line) {
  return line
    .replace(/[^A-Za-z0-9'\s-]/g, '')
    .split(/\s+/)
    .filter(Boolean)
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}