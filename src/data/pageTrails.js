/**
 * Breadcrumb trails shared by the notebook pages.
 *
 * Each trail lists the ancestor pages, outermost first, so the current page
 * never points at itself and every step keeps a working link back. Reusing
 * the steps keeps the navigation labels identical across pages.
 */

const home = { label: 'Página principal', to: '/' }
const welcome = { label: 'Bienvenida', to: '/welcome' }
const calmDown = { label: 'Necesito calmarme', to: '/calm-down' }
const somethingHappened = {
  label: 'Una situación me afectó',
  to: '/something-happened',
}
const exhausted = { label: 'Estoy agotado/a', to: '/exhausted' }
const preventBurnout = {
  label: 'Quiero cuidarme antes de llegar al límite',
  to: '/prevent-burnout',
}

/** Ancestors of the welcome page. */
export const welcomeTrail = [home]

/** Ancestors shared by every kit section. */
export const sectionTrail = [home, welcome]

/** Ancestors of the calm-down exercises. */
export const calmDownExerciseTrail = [home, welcome, calmDown]

/** Ancestors of the "something happened" exercises. */
export const somethingHappenedExerciseTrail = [home, welcome, somethingHappened]

/** Ancestors of the "exhausted" exercises. */
export const exhaustedExerciseTrail = [home, welcome, exhausted]

/** Ancestors of the "prevent burnout" exercises. */
export const preventBurnoutExerciseTrail = [home, welcome, preventBurnout]
