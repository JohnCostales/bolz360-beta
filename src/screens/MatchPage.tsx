import { useParams } from 'react-router'
import { ButtonLink } from '../components/Button.tsx'

/** Placeholder. The real Match page (kick-off, Corners with free seats) is Sprint 1 task ENG-7. */
export function MatchPage() {
  const { matchId } = useParams()
  return (
    <div className="border-2 border-tarmac bg-chalk p-5">
      <h1 className="font-display text-title uppercase">Match</h1>
      <p className="mt-2">The Corners for this match go here. This screen is not built yet.</p>
      <p className="mt-2 text-small break-all">Match: {matchId}</p>
      <ButtonLink variant="outline" className="mt-6" to="/matches">
        Back to matches
      </ButtonLink>
    </div>
  )
}
