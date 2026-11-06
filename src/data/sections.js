/**
 * Sections of the kit: single source of truth for the contents list, the
 * floating menu and the generated routes.
 *
 * `slug` becomes the URL, `title` is the visible copy and `color` is used
 * for the handwritten number in both the list and the menu.
 */
export const sections = [
  { slug: 'calm-down', title: 'Necesito Calmarme', color: '#7fbf9c', tape: 'green' },
  {
    slug: 'something-happened',
    title: 'Un encuentro / situación me afectó',
    color: '#e0a269',
    tape: 'orange',
  },
  { slug: 'exhausted', title: 'Estoy agotado', color: '#a895e0', tape: 'purple' },
  {
    slug: 'prevent-burnout',
    title: 'Quiero cuidarme antes de llegar al límite',
    color: '#e48da5',
    tape: 'pink',
  },
  { slug: 'wellbeing-kit', title: 'Mi kit de bienestar', color: '#a8ba5f', tape: 'beige' },
]
