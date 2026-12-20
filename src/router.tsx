import { createBrowserRouter } from 'react-router'
import type { LoaderFunctionArgs } from 'react-router'
import { AppShell } from './components/AppShell.tsx'
import { Loading } from './components/Logo.tsx'
import { SHELL, onboardingLoader, shellLoader, welcomeLoader } from './lib/guards.ts'
import type { FanData } from './lib/guards.ts'
import { ComingSoon } from './screens/ComingSoon.tsx'
import { matchLoader, matchesLoader } from './lib/loaders.ts'
import { MatchPage } from './screens/MatchPage.tsx'
import { Matches } from './screens/Matches.tsx'
import { NotFound, RouteError } from './screens/NotFound.tsx'
import { PickClub } from './screens/PickClub.tsx'
import { Profile } from './screens/Profile.tsx'
import { Welcome } from './screens/Welcome.tsx'

export const router = createBrowserRouter([
  {
    // Pathless root: one loading state and one error screen for every route.
    HydrateFallback: Loading,
    ErrorBoundary: RouteError,
    children: [
      { path: '/', loader: welcomeLoader, Component: Welcome },
      { path: '/onboarding/club', loader: onboardingLoader, Component: PickClub },
      {
        id: SHELL,
        loader: shellLoader,
        Component: AppShell,
        children: [
          {
            path: '/matches',
            // Runs alongside the shell's own loader; the two share one session and profile lookup (guards.ts).
            loader: async () => matchesLoader((await shellLoader()) as FanData),
            Component: Matches,
          },
          {
            path: '/matches/:matchId',
            loader: ({ params }: LoaderFunctionArgs) => matchLoader(params.matchId!),
            Component: MatchPage,
          },
          { path: '/profile', Component: Profile },
          // Stage 2 screens. Placeholders until they are built.
          {
            path: '/chats',
            element: <ComingSoon title="Chats" line="Club chat and one-to-ones with fans of your club." />,
          },
          {
            path: '/news',
            element: <ComingSoon title="News" line="Corners that open when a big story breaks." />,
          },
          {
            path: '/pods',
            element: <ComingSoon title="Pods" line="Football podcasts worth a listen, and a Corner to talk them over." />,
          },
          {
            path: '/watch',
            element: <ComingSoon title="Watch" line="Where each match is on, and the pubs showing it." />,
          },
        ],
      },
      { path: '*', Component: NotFound },
    ],
  },
])
