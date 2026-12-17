/** The host's list of players they removed from a lobby, each with a way back. */
export default function RemovedPlayers({ players, onLetBackIn }: {
  players: { id: string; name: string }[]
  onLetBackIn: (player: { id: string; name: string }) => void
}) {
  return (
    <div className="mb-5 rounded-lg border border-gray-200 bg-white p-3 text-sm dark:border-gray-700 dark:bg-gray-800">
      <p className="font-semibold text-gray-700 dark:text-gray-300">Removed</p>
      <ul>
        {players.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 py-1 text-gray-700 dark:text-gray-300">
            <span className="truncate">{p.name}</span>
            <button
              type="button"
              onClick={() => onLetBackIn(p)}
              aria-label={`Let ${p.name} back in`}
              className="shrink-0 px-2 py-1 font-medium text-blue-700 hover:underline dark:text-blue-400"
            >
              Let back in
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
