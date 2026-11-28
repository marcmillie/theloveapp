import { useState } from 'react';
import ChoiceScreen from './components/ChoiceScreen';

function App() {
  const [choice, setChoice] = useState(null)
  const [minutes, setMinutes] = useState(3)
  return (
    <div>
      <h1>The Love App</h1>
      <p>Video speed dating - 3 to 5 minutes, then Friends or Next.</p>
      <ChoiceScreen 
        choice={choice}
        onChoose={setChoice}
        minutes={minutes}
        onChooseMinutes={setMinutes}
      />
      <p>You picked: {choice || 'choice yet'} - {minutes} minutes</p>
    </div>
  )
}

export default App