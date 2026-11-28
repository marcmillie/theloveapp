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
      <h1>The Love App</h1>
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