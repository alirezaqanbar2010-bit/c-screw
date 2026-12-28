import React from 'react'

import { Shell } from '../shared/screw/Shell'
import { routes, type RouteId } from '../shared/screw/routes'
import { SCREW_BACKGROUND, SCREW_LOGO } from '../shared/screw/brand'

type Props = Partial<typeof args>

/** Stands in for any page that has no screen of its own yet. */
export default function EmptyPage(props: Props) {
  const { page } = { ...args, ...props }
  const route: RouteId = page in routes ? (page as RouteId) : 'store'
  return (
    <Shell route={route}>
      <div
        className="flex min-h-full flex-col items-center justify-center bg-page bg-cover bg-center px-6 py-10 text-center"
        style={{ backgroundImage: `url(${SCREW_BACKGROUND})` }}
      >
        <img src={SCREW_LOGO} alt="" className="size-20" />
        <h1 className="mt-6 text-2xl font-semibold text-bright">{routes[route].title}</h1>
        <p className="mt-2 max-w-sm text-sm text-body">There’s nothing here yet.</p>
      </div>
    </Shell>
  )
}

export const args = {
  page: 'store',
}

export const argTypes = {
  page: {
    control: 'select',
    options: ['store', 'library', 'community', 'profile', 'friends', 'downloads'],
  },
}
