import { NavLink } from 'react-router'

/* Order is fixed by the Spec: MATCHES · CHATS · NEWS · PODS · WATCH. Text only, no icons. */
const TABS = [
  { to: '/matches', label: 'Matches' },
  { to: '/chats', label: 'Chats' },
  { to: '/news', label: 'News' },
  { to: '/pods', label: 'Pods' },
  { to: '/watch', label: 'Watch' },
]

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 border-t-2 border-tarmac bg-chalk pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto flex max-w-app">
        {TABS.map((tab) => (
          <li key={tab.to} className="flex-1">
            <NavLink
              to={tab.to}
              className={({ isActive }) =>
                `label flex h-14 items-center justify-center border-t-4 -outline-offset-4 ${
                  isActive ? 'border-cone font-extrabold' : 'border-transparent'
                }`
              }
            >
              {tab.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
