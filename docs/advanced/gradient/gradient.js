export const presets = [
  { id: 'aurora', name: '极光', colors: '#30196d, #6352ea, #13cbb0' },
  { id: 'sunset', name: '落日', colors: '#681763, #de416d, #ffad48' },
  { id: 'ocean', name: '深海', colors: '#0a265c, #0864db, #1bd5fa' },
  { id: 'mint', name: '薄荷', colors: '#073a42, #00877e, #94e379' },
  { id: 'berry', name: '莓果', colors: '#4e1878, #ab43da, #ff86ba' }
]

export const initial = { preset: 'aurora', angle: 120 }

export function background({ preset, angle } = initial) {
  const item = presets.find(p => p.id === preset) ?? presets[0]
  return `linear-gradient(${angle}deg, ${item.colors})`
}
