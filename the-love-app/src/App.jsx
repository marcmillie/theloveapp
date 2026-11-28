import { useState } from 'react';
import ChoiceScreen from './components/ChoiceScreen';
import MatchScreen from './components/MatchScreen';
import { people } from './data/people';

function App() {
  const [choice, setChoice] = useState(null)
  const [minutes, setMinutes] = useState(3)
  const [screen, setScreen] = useState('choice')

  return (
    <div>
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
          < button 
           onClick={() => setScreen('match')}
            disabled={!choice}
          >
            Start Matching
          </button>
        </>
      )}

      {screen === 'match' && (
        <MatchScreen
          person={people[0]}
          minutes={minutes}
        />
      )}
          
    </div>
  )
}

export default App