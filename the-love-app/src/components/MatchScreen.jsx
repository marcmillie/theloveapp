import { useState, useEffect } from 'react'

function MatchScreen ({ person, minutes }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60)

  useEffect(() => {
    if (secondsLeft <= 0) return

    const timer = setInterval(() => {
      setSecondsLefts((s) => s - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [secondsLeft])

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60
  const time = `${mins}:${secs.toString().padStart(2, '0')}`

  return (
    <div>
      <h2>You're matched with {person.name}, {person.age}</h2>
      <p>{person.bio}</p>
      <p>Time left: {time}</p>
      {secondsLeft <= 0 && <p>Time's up!</p>}
    </div>
  )
}

export default MatchScreen