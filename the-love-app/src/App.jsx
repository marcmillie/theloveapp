import { useState } from 'react';
import ChoiceScreen from './components/ChoiceScreen';
import MatchScreen from './components/MatchScreen';
import { people } from './data/people';

function App() {
  const [choice, setChoice] = useState(null)
  const [minutes, setMinutes] = useState(3)
  const [screen, setScreen] = useState('choice')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [friends, setFriends] = useState([])

  const person = people[currentIndex]

  function handleNext() {
    setCurrentIndex((i) => (i + 1) % people.length)
  }

  function handleFriend() {
    if (!friends.find((f) => f.id === person.id)) {
      setFriends([...friends, person])
    }
    handleNext()
  }

  return (
    <div className="page">
      <header className="header">
        <span className="logo">The Love App</span>
        <nav className="nav">
          <span>Try the Room</span>
          <span>How it works</span>
          <span>Safety Shield</span>
        </nav>
        <button>Start a round</button>
      </header>

      <section className="hero">
        <span className="pill"> Concept demo fictional people, simulated video</span>
        <h1>Five minutes. <em>One real conversation.</em></h1>
        <p>Pick who you want to meet, have a real 3-5 minute video date, then add them as a friend or move on. No swiping, no endless texting.</p>
        <div>
          <button>Start a round</button>
          <button>How it work</button>
        </div>

        <div className="hero-card">
          <div className="avatar">M</div>
          <h2>Maya, 28 - Tampa</h2>
          <p>Loves live music and Sunday brunch.</p>
          <p>● LIVE &nbsp; 🛡️ Shield on &nbsp; 3:42 LEFT IN ROUND</p>
        </div>
      </section>
      <p>Video speed dating - 3 to 5 minutes, then Friends or Next.</p>

      {screen === 'choice' && (
        <>
          <ChoiceScreen 
            choice={choice}
            onChoose={setChoice}
            minutes={minutes}
            onChooseMinutes={setMinutes}
          />
          <button 
           onClick={() => setScreen('match')}
            disabled={!choice}
          >
            Start Matching
          </button>
        </>
      )}

      {screen === 'match' && (
        <MatchScreen
          key={person.id}
          person={person}
          minutes={minutes}
          onFriend={handleFriend}
          onNext={handleNext}
        />
      )}

      {friends.length > 0 && (
        <p>Your friends tonight: {friends.map((f) => f.name).join(', ')}</p>
      )}
          
    </div>
  )
}

export default App