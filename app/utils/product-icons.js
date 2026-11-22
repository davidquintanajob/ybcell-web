const iconDefinitions = [
  {
    name: 'phone',
    label: 'Teléfono',
    shapes: [
      { tag: 'rect', attrs: { x: '7.5', y: '2.25', width: '9', height: '19.5', rx: '2' } },
      { tag: 'path', attrs: { d: 'M11 18.5h2' } }
    ]
  },
  {
    name: 'camera',
    label: 'Cámara',
    shapes: [
      { tag: 'path', attrs: { d: 'M3 8.25A2.25 2.25 0 0 1 5.25 6h1.386c.31 0 .604-.13.814-.357l.75-.81A2.25 2.25 0 0 1 9.85 4.1h4.3a2.25 2.25 0 0 1 1.65.733l.75.81c.21.227.503.357.813.357h1.387A2.25 2.25 0 0 1 21 8.25v9a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 17.25v-9Z' } },
      { tag: 'circle', attrs: { cx: '12', cy: '12.75', r: '3.25' } }
    ]
  },
  {
    name: 'battery',
    label: 'Batería',
    shapes: [
      { tag: 'rect', attrs: { x: '3.75', y: '7.5', width: '16.5', height: '9', rx: '2' } },
      { tag: 'path', attrs: { d: 'M21 10.5v3M7.5 12h6' } }
    ]
  },
  {
    name: 'wifi',
    label: 'Wi-Fi',
    shapes: [
      { tag: 'path', attrs: { d: 'M2.25 8.25a15.75 15.75 0 0 1 19.5 0M5.25 11.25a10.875 10.875 0 0 1 13.5 0M8.25 14.25a6 6 0 0 1 7.5 0' } },
      { tag: 'circle', attrs: { cx: '12', cy: '18', r: '1' } }
    ]
  },
  {
    name: 'bluetooth',
    label: 'Bluetooth',
    shapes: [
      { tag: 'path', attrs: { d: 'm7.5 7.5 9 9-4.5 4.5V3l4.5 4.5-9 9' } }
    ]
  },
  {
    name: 'charging',
    label: 'Carga rápida',
    shapes: [
      { tag: 'path', attrs: { d: 'm13.5 2.25-9 11.25h6.75l-.75 8.25 9-11.25h-6.75l.75-8.25Z' } }
    ]
  },
  {
    name: 'shield',
    label: 'Protección',
    shapes: [
      { tag: 'path', attrs: { d: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z' } },
      { tag: 'path', attrs: { d: 'm9 12 2 2 4-4' } }
    ]
  },
  {
    name: 'check',
    label: 'Verificado',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9' } },
      { tag: 'path', attrs: { d: 'm8 12 2.5 2.5L16 9' } }
    ]
  },
  {
    name: 'star',
    label: 'Estrella',
    shapes: [
      { tag: 'path', attrs: { d: 'm12 3 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.03l-5.5 2.89 1.05-6.12L3.1 9.47l6.15-.9L12 3Z' } }
    ]
  },
  {
    name: 'globe',
    label: 'Conectividad',
    shapes: [
      { tag: 'circle', attrs: { cx: '12', cy: '12', r: '9' } },
      { tag: 'path', attrs: { d: 'M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18' } }
    ]
  }
]

export const DESCRIPTION_ICONS = Object.freeze(iconDefinitions)

export const getDescriptionIcon = (name) => (
  DESCRIPTION_ICONS.find((icon) => icon.name === name)
)

export const getDescriptionIconSvg = (name, className = 'h-5 w-5') => {
  const icon = getDescriptionIcon(name)
  if (!icon) return ''

  const shapes = icon.shapes.map(({ tag, attrs }) => (
    `<${tag} ${Object.entries(attrs).map(([key, value]) => `${key}="${value}"`).join(' ')} />`
  )).join('')

  return `<svg xmlns="http://www.w3.org/2000/svg" data-product-icon="${icon.name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${className}" role="img" aria-label="${icon.label}">${shapes}</svg>`
}
