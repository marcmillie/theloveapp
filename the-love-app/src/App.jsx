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
  const [violation, setViolation] = useState(false);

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

  const handleMeet = (p) => {
    setCurrentIndex(people.findIndex((x) => x.id === p.id));
    setScreen('match');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const handleStart = () => {
    setScreen('choice');
    setTimeout(() => {
      document.getElementById('room')?.scrollIntoView({ behavior: 'smooth'});
    }, 0);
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
        <button onClick={handleStart}>Start a round</button>
      </header>

      <section className="hero">
        <span className="pill"> Concept demo fictional people, simulated video</span>
        <h1>Five minutes. <em>One real conversation.</em></h1>
        <p>Pick who you want to meet, have a real 3-5 minute video date, then add them as a friend or move on. No swiping, no endless texting.</p>
        <div>
          <button onClick={handleStart}>Start a round</button>
          <button>How it work</button>
        </div>

        <div className="hero-card">
          <img className="avatar" src={people[0].image} alt="Maya" />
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
      
      <section className="section">
        <h2>How a night on The Love App works</h2>
        <div className="steps-grid">
          <div className="step-card">
            <h3>1. Pick who to meet</h3>
            <p>Choose Women, Men, or Everyone, and pick a 3, 4, or 5-minute round.</p>
          </div>
          <div className="step-card">
            <h3>2. Have a video date</h3>
            <p>Talk for real, with an icebreaker to get you started and a timer keeping it honest.</p>
          </div>
          <div className="step-card">
            <h3>3. Friend or Next</h3>
            <p>When time's up, add them as a friend or move on to the next person.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>In tonight's line-up</h2>
        <div className="lineup-grid">
          {people.map((p) => (
            <div key={p.id} className="lineup-card">
              <img className="profile-avatar" src={p.image} alt={p.name} />
              <h3>{p.name}, {p.age} - {p.city}</h3>
              <p>{p.bio}</p>
              <button onClick={() => handleMeet(p)}>Meet {p.name} in the room</button>
            </div>  
          ))}
        </div>
      </section>

      <section className="shield-section">
        <h2>🛡️ Safety Shield</h2>
        <p>18+ only. Simulated on-device scanning. Instant cut if rules are broken. Report or block any time - no nudity, no harassment.</p>
        <button onClick={() => setViolation(true)}>Simulate a Violation</button>
        {violation && (
          <div className="violation-box">
            <p>⛔Shield blocked this feed - violation detected. Feed cut, person reported.</p>
            <button onClick={() => setViolation(false)}>Reset demo</button>
          </div>
        )}
      </section>

      <section className="section" style={{ textAlign: 'center'}}>
        <h2>Less swiping. More talking.</h2>
        <button onClick={handleStart}>Start a round</button>
      </section>
    </div>
  )
}

export default App