import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeColors, ThemeSetArgs } from 'claude-code'

// Oxblood dark, cream type, brass lamplight, fir green, coffee amber, blue velvet.
// Built once with the plugin-authoring makeColors helper; kept inline so the mod is one file.
const theme = {"v":1,"id":"mod-theme","label":"Red Room","inputs":{"dark":{"gray-0":"#fcf5eb","gray-10":"#faf3e8","gray-20":"#f8f0e5","gray-30":"#f7eee3","gray-40":"#f5ece0","gray-50":"#f3e9dc","gray-60":"#f1e7d9","gray-70":"#f0e4d6","gray-80":"#eee2d3","gray-90":"#ece0d0","gray-100":"#eaddcd","gray-150":"#e2d2bf","gray-200":"#d9c6b0","gray-250":"#cfbca6","gray-300":"#c6b19c","gray-350":"#bca792","gray-400":"#b39d88","gray-450":"#a18a78","gray-500":"#8e7768","gray-550":"#7d6559","gray-600":"#6c544a","gray-650":"#5b433c","gray-700":"#4a322e","gray-750":"#3a2321","gray-800":"#2a1314","gray-810":"#281213","gray-820":"#261112","gray-830":"#241011","gray-840":"#210e0f","gray-850":"#1c0b0c","gray-860":"#1a0a0b","gray-870":"#19090a","gray-880":"#17080a","gray-890":"#160809","gray-900":"#140708","role-accent-50":"#f7f0e2","role-accent-100":"#ede0bc","role-accent-250":"#d1b159","role-accent-300":"#c9a226","role-accent-400":"#a88700","role-accent-450":"#977b00","role-accent-600":"#6b5900","role-accent-700":"#4c3f00","role-accent-800":"#2e2400","role-accent-850":"#1f1700","role-accent-fill":"#977b00","role-accent-fill-hover":"#876f00","role-accent-on":"#000000","role-danger-100":"#fdd3d5","role-danger-250":"#f88d91","role-danger-300":"#f6727a","role-danger-400":"#f23b49","role-danger-450":"#e2303f","role-danger-600":"#a81a29","role-danger-700":"#79131d","role-danger-800":"#490b11","role-danger-fill":"#e2303f","role-danger-fill-hover":"#cd2e3b","role-danger-on":"#000000","role-success-100":"#d8e6d7","role-success-250":"#9ec29d","role-success-400":"#6e9c6e","role-success-450":"#679267","role-success-600":"#436143","role-success-700":"#304530","role-success-800":"#1e271e","role-success-fill":"#679267","role-success-fill-hover":"#567d56","role-success-on":"#000000","role-warning-100":"#f8dbaf","role-warning-200":"#f7b351","role-warning-250":"#eea749","role-warning-300":"#e09d46","role-warning-600":"#764d20","role-warning-700":"#543414","role-warning-800":"#321d08","role-warning-fill":"#f7b351","role-warning-fill-hover":"#e09d46","role-warning-on":"#140708","role-pro-100":"#dee2f6","role-pro-250":"#abb4e3","role-pro-300":"#9aa5d9","role-pro-400":"#7484ca","role-pro-450":"#6175c4","role-pro-600":"#3e4f97","role-pro-700":"#2a376c","role-pro-800":"#182042","role-pro-fill":"#6175c4","role-pro-fill-hover":"#5067bb","role-pro-on":"#000000","role-tooltip-bg":"#140708","role-tooltip-fg":"#fcf5eb","fill-git-added":"#32d74b","fill-git-modified":"#ffd014","text-git-added":"#32d74b","text-git-removed":"#ff2c56","text-git-modified":"#ffd014","text-git-merged":"#b796ff","text-git-closed":"#ff6159","text-git-conflicting":"#fa832e","text-git-draft":"#a6a6a6"}}} as unknown as ThemeColors

const fill = atom({ plugin: 'red-room', key: 'fill' } as const, 0)
const warned = atom({ plugin: 'red-room', key: 'warned' } as const, 0)

const LINES: readonly [number, string][] = [
  [50, 'The coffee is getting cold.'],
  [75, 'The owls are not what they seem.'],
  [90, 'It is happening again.'],
]

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const hex = (rgb: readonly number[]) => '#' + rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
const mix = (a: readonly number[], b: readonly number[], t: number) => hex(a.map((v, i) => lerp(v, b[i] ?? v, t)))

// The whole room, drawn for a context fill of p percent.
function scene(p: number): string {
  const t = Math.min(1, Math.max(0, p / 100))
  const fold = mix([46, 4, 8], [70, 6, 12], t)
  const cloth = mix([92, 10, 18], [150, 20, 32], t)
  const sheen = mix([120, 16, 26], [200, 36, 48], t)
  const glowR = Math.round(lerp(110, 420, t))
  const glowO = lerp(0.18, 0.85, t).toFixed(2)
  const poolRx = Math.round(lerp(90, 340, t))
  const poolO = lerp(0.1, 0.55, t).toFixed(2)
  const shade = mix([120, 90, 40], [255, 222, 150], t)
  const eyes = lerp(0.35, 1, Math.min(1, t / 0.8)).toFixed(2)
  const haloR = Math.round(lerp(24, 70, t))
  const rim = lerp(0.15, 0.8, t).toFixed(2)
  const haloO = lerp(0.15, 0.7, t).toFixed(2)
  const veil = lerp(0.55, 0.15, t).toFixed(2)

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<style>
.sway { animation: sway 14s ease-in-out infinite alternate; transform-origin: 800px 0px; }
.breathe { animation: breathe 7s ease-in-out infinite alternate; }
.blink { animation: blink 7s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
@keyframes sway { from { transform: translateX(-6px) skewX(0.3deg); } to { transform: translateX(6px) skewX(-0.3deg); } }
@keyframes breathe { from { opacity: 0.88; } to { opacity: 1; } }
@keyframes blink { 0%, 94%, 100% { transform: scaleY(1); } 97% { transform: scaleY(0.1); } }
</style>
<defs>
<linearGradient id="fold" x1="0" x2="1" y1="0" y2="0">
<stop offset="0" stop-color="${fold}"/><stop offset="0.35" stop-color="${cloth}"/>
<stop offset="0.5" stop-color="${sheen}"/><stop offset="0.65" stop-color="${cloth}"/>
<stop offset="1" stop-color="${fold}"/>
</linearGradient>
<pattern id="curtain" width="96" height="1000" patternUnits="userSpaceOnUse">
<rect width="96" height="1000" fill="url(#fold)"/>
</pattern>
<pattern id="chevron" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="scale(1 0.42)">
<rect width="120" height="120" fill="#e9e1d2"/>
<path d="M0 0L60 60L120 0V60L60 120L0 60Z" fill="#0b0607"/>
</pattern>
<linearGradient id="floorShade" x1="0" x2="0" y1="0" y2="1">
<stop offset="0" stop-color="#000" stop-opacity="0.85"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/>
</linearGradient>
<radialGradient id="glow">
<stop offset="0" stop-color="#ffe7a8" stop-opacity="1"/>
<stop offset="0.35" stop-color="#f2b860" stop-opacity="0.45"/>
<stop offset="1" stop-color="#c0402a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="eyeGlow">
<stop offset="0" stop-color="#ffc24a" stop-opacity="0.9"/>
<stop offset="1" stop-color="#ff8a1a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="pool">
<stop offset="0" stop-color="#ffe2a0" stop-opacity="1"/>
<stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/>
</radialGradient>
</defs>
<rect width="1600" height="1000" fill="#0d0405"/>
<!-- curtains -->
<g class="sway"><rect x="-40" y="0" width="1680" height="700" fill="url(#curtain)"/></g>
<rect x="0" y="0" width="1600" height="700" fill="#000" opacity="${veil}"/>
<!-- chevron floor -->
<rect x="0" y="690" width="1600" height="310" fill="url(#chevron)"/>
<rect x="0" y="690" width="1600" height="310" fill="url(#floorShade)"/>
<rect x="0" y="686" width="1600" height="8" fill="#050203"/>
<!-- the lamp, bottom right -->
<svg x="0" y="0" width="1600" height="1000" viewBox="0 0 1000 1000" preserveAspectRatio="xMaxYMax meet" overflow="visible">
<g class="breathe">
<circle cx="810" cy="430" r="${glowR}" fill="url(#glow)" opacity="${glowO}"/>
<ellipse cx="810" cy="905" rx="${poolRx}" ry="${Math.round(poolRx * 0.18)}" fill="url(#pool)" opacity="${poolO}"/>
</g>
<rect x="806" y="470" width="8" height="420" fill="#1a0f0a"/>
<ellipse cx="810" cy="895" rx="48" ry="9" fill="#120a07"/>
<path d="M760 470L860 470L842 390L778 390Z" fill="${shade}"/>
<path d="M760 470L860 470L856 462L764 462Z" fill="#6b4a22" opacity="0.6"/>
<!-- the owl, perched on the lamp -->
<g transform="translate(810 391)">
<path d="M-36 -4C-48 -50 -40 -98 -30 -112L-34 -140L-14 -119C-6 -122 6 -122 14 -119L34 -140L30 -112C40 -98 48 -50 36 -4Z" fill="#24140d"/>
<path d="M-36 -4C-48 -50 -40 -98 -30 -112L-34 -140L-14 -119C-6 -122 6 -122 14 -119L34 -140L30 -112C40 -98 48 -50 36 -4" fill="none" stroke="${shade}" stroke-width="2" opacity="${rim}"/>
<path d="M-36 -8C-46 -40 -42 -70 -28 -82C-31 -52 -28 -26 -18 -4Z" fill="#170c07"/>
<path d="M36 -8C46 -40 42 -70 28 -82C31 -52 28 -26 18 -4Z" fill="#170c07"/>
<ellipse cx="0" cy="-40" rx="22" ry="32" fill="#3d2618"/>
<path d="M-12 -56l4 5l4 -5M4 -56l4 5l4 -5M-12 -40l4 5l4 -5M4 -40l4 5l4 -5M-4 -24l4 5l4 -5" fill="none" stroke="#24140d" stroke-width="2"/>
<circle cx="-14" cy="-96" r="18" fill="#3a2416"/><circle cx="14" cy="-96" r="18" fill="#3a2416"/>
<g class="breathe"><circle cx="0" cy="-96" r="${haloR}" fill="url(#eyeGlow)" opacity="${haloO}"/></g>
<g class="blink" opacity="${eyes}">
<circle cx="-14" cy="-96" r="12" fill="#ffc24a"/><circle cx="14" cy="-96" r="12" fill="#ffc24a"/>
<circle cx="-14" cy="-96" r="8" fill="#f59a1c"/><circle cx="14" cy="-96" r="8" fill="#f59a1c"/>
<circle cx="-14" cy="-95" r="5" fill="#0a0303"/><circle cx="14" cy="-95" r="5" fill="#0a0303"/>
<circle cx="-16" cy="-98" r="1.6" fill="#fff3d0"/><circle cx="12" cy="-98" r="1.6" fill="#fff3d0"/>
</g>
<path d="M-4 -86L0 -76L4 -86Z" fill="#c9a24a"/>
<path d="M-12 -2v7M-7 -2v7M7 -2v7M12 -2v7" stroke="#c9a24a" stroke-width="2" stroke-linecap="round"/>
</g>
</svg>
</svg>`
}

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'red-room', glass: { blur: 22 } },
}

const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 25 },
  Heading: { fontFamily: ['serif'], italic: true, color: '#e2c26a' },
  UserMessage: {
    color: '#f3e9dc',
    backgroundColor: '#2a1013',
    borderColor: '#8a6a1c',
    borderWidth: 1,
    radius: 2,
    padding: 14,
    shadow: { x: 0, y: 4, blur: 14, color: '#00000088' },
  },
  AssistantMessage: { color: '#f3e9dc', backgroundColor: '#170809', radius: 2, paddingX: 16, paddingY: 12 },
  ToolUse: { color: '#d9c6b0', backgroundColor: '#100506', radius: 2, paddingX: 8 },
}

const SOUND: ThemeSetArgs['sound'] = {
  ambience: {
    reverb: 0.7,
    layers: [
      { wave: 'triangle', notes: ['F2', 'C3', 'Ab3'], drone: true, gain: 0.18, filter: { type: 'lowpass', hz: 420, to: 900 }, tremolo: { hz: 0.12, depth: 0.35 } },
      { wave: 'sine', notes: ['Eb4', 'F4', 'C4'], drone: true, gain: 0.07, filter: { type: 'lowpass', hz: 1200 }, tremolo: { hz: 0.07, depth: 0.6 } },
      { wave: 'bell', notes: ['C5', 'Ab4', 'F4', 'Eb5'], scatter: 0.05, gain: 0.08, attack: 0.02, release: 3 },
      { wave: 'brown', drone: true, gain: 0.05, filter: { type: 'lowpass', hz: 300 } },
    ],
  },
  cues: {
    done: { reverb: 0.6, layers: [{ wave: 'bell', notes: ['Ab4', 'F4'], step: 0.35, gain: 0.25, release: 2 }] },
    compact: { reverb: 0.8, layers: [{ wave: 'sine', notes: ['C4'], glide: -12, gain: 0.25, attack: 0.1, release: 2.5 }] },
  },
}

// Puts the room up. Called at the start, after every turn and whenever a window comes back to the session,
// so a clear by any other theme plugin lasts at most one turn.
async function apply($: EngineInterface): Promise<void> {
  let set
  try {
    set = await $.theme.set({ ...LOOK, style: STYLE, sound: SOUND })
  } catch (error) {
    $.ui.log(String(error))
    set = await $.theme.set(LOOK)
  }

  if (!set.isDrawn) {
    $.ui.status(set.reason)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await apply($)

    return next(e)
  })

  on('session.attach', async ($, e, next) => {
    const result = await next(e)

    try {
      await apply($)
    } catch (error) {
      $.ui.log(String(error))
    }

    return result
  })

  on('prompt.submit', async ($, e, next) => {
    const result = await next(e)

    try {
      await apply($)
    } catch (error) {
      $.ui.log(String(error))
    }

    return result
  })

  // The lamp follows the context window, in steps of 5%.
  on('session.measure', async ($, e, next) => {
    // After each turn: put the room back if anything took it away.
    try {
      await apply($)
    } catch (error) {
      $.ui.log(String(error))
    }

    if (e.changed.includes('context')) {
      const p = e.context.percent ?? 0
      const step = Math.round(p / 5) * 5

      if (step !== (await read($, fill))) {
        await update($, fill, () => step)
      }

      const last = await read($, warned)
      const line = [...LINES].reverse().find(([at]) => p >= at && at > last)

      if (line !== undefined) {
        $.ui.toast(line[1])
        await update($, warned, () => line[0])
      } else if (p < 50 && last !== 0) {
        await update($, warned, () => 0)
      }
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.scene !== 'red-room' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)
    const p = await read($, fill)

    return (
      <Svg
        source={scene(p)}
        alt={`Red curtains over a chevron floor; an owl on a floor lamp, lit at ${p}% as the conversation fills`}
        isInteractive
      />
    )
  })
}
