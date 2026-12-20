import { ButtonLink } from '../components/Button.tsx'

/** Stage 2 tabs (Chats, News, Pods, Watch) until they are built. */
export function ComingSoon({ title, line }: { title: string; line: string }) {
  return (
    <>
      <h1 className="font-display text-title uppercase">{title}</h1>
      <div className="mt-4 border-2 border-tarmac bg-chalk p-5">
        <p className="font-display text-card uppercase">Coming soon.</p>
        <p className="mt-2">{line}</p>
        <ButtonLink variant="outline" className="mt-6" to="/matches">
          Back to matches
        </ButtonLink>
      </div>
    </>
  )
}
