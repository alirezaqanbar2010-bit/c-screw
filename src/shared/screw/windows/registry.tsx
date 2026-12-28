import type { ComponentType } from 'react'

import type { WindowData, WindowId } from '../context'

export type WindowProps = {
  data: WindowData
  onClose: () => void
}

/**
 * The component each window id opens. Add one here and every menu item and
 * button that opens that id uses it. An id with none shows a plain message.
 *
 * A window draws inside a layer covering the whole launcher and places itself
 * with `absolute`: a floating window at its own spot, a dialog with an
 * `absolute inset-0` scrim. Give its outermost element `pointer-events-auto`;
 * the layer lets clicks through everywhere else. Pressing on a window brings it
 * to the front, and Escape closes the front one.
 */
export const windowComponents: Partial<Record<WindowId, ComponentType<WindowProps>>> = {}
