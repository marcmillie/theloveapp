import { useState, useEffect } from 'react';
import VideoCall from './VideoCall';
import SafetyShield from './SafetyShield';

function MatchScreen ({ person, minutes, onFriend, onNext }) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60)

  useEffect(() => {
    if (secondsLeft <= 0) return

    const timer = setInterval(() => {
      setSecondsLeft((s) => s - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [secondsLeft])

  const mins = Math.floor(secondsLeft / 60)
  const secs = secondsLeft % 60
  const time = `${mins}:${secs.toString().padStart(2, '0')}`

  return (
    <div className="card profile-card">
      <div>
        <h2>You're matched with {person.name}, {person.age}</h2>
        <p>{person.bio}</p>
        <div className="tag-row">
          {person.tags.map((tag) => (

            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
        <VideoCall person={person} time={time} />
        <SafetyShield onBlock={onNext} />
        <p>Time left: {time}</p>
        {secondsLeft <= 0 && (
          <div>
            <button onClick={onFriend}>Add as friend</button>
            <button onClick={onNext}>Next person</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default MatchScreen