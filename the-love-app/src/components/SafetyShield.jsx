import { useState } from 'react'

function SafetyShield({ onBlock }) {
  const [reported, setReported] = useState(false)

  return (
    <div>
      <p>Safety Shield is on - no nudity, no harassment. Break the rules and you're cut.</p>
      <button onClick={() => setReported(true)}>Report</button>
      <button onClick={onBlock}>Block - end this match now</button>
      {reported && <p>Reported. This person will be reviewed.</p>}
    </div>
  )
}

export default SafetyShield