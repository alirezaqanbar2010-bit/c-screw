import React, { useContext, type ReactNode } from 'react'

import { ShellContext } from './context'
import type { RouteId } from './routes'
import { ShellProvider } from './ShellProvider'

/** Gives a screen opened on its own, outside the design, working launcher state. */
export function ShellBoundary({ route, children }: { route: RouteId; children: ReactNode }) {
  return useContext(ShellContext) ? <>{children}</> : <ShellProvider initialRoute={route}>{children}</ShellProvider>
}
