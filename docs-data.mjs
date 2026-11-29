import { startSections } from './docs-content/start.mjs'
import { workSections } from './docs-content/work.mjs'
import { flowSections } from './docs-content/flow.mjs'
import { referenceSections } from './docs-content/reference.mjs'

export const updatedFor = '2.1.17'
export const sections = [...startSections, ...workSections, ...flowSections, ...referenceSections]
