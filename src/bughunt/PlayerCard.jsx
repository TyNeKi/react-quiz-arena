import { useState } from 'react'

function NameField({ name, setName }) {
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Player name"
      className="rounded border px-3 py-1.5"
    />
  )
}

export default function PlayerCard() {
  const [name, setName] = useState('')
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState([])

  function giveBonus() {
    for (let i = 0; i < 5; i++) {
      setXp((x) => x + 1)
    }
  }

  function earnBadge() {
    setBadges([...badges, 'Starter'])
  }

  return (
    <div className="space-y-3 rounded-xl bg-white p-6 shadow">
      <NameField name={name} setName={setName} />
      <p>XP: {xp}</p>
      <button
        type="button"
        onClick={giveBonus}
        className="rounded bg-[#8B1C2C] px-3 py-1.5 text-white"
      >
        Bonus +5 XP
      </button>
      <button
        type="button"
        onClick={earnBadge}
        className="ml-2 rounded border px-3 py-1.5"
      >
        Earn badge
      </button>
      {badges.length > 0 && (
        <p>Badges: {badges.join(', ')}</p>
      )}
    </div>
  )
}