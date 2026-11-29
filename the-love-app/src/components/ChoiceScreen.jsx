function ChoiceScreen({ choice, onChoose, minutes, onChooseMinutes }) {
  return (
    <div className="room" id="room">
      <div className="shield-banner">🛡️ Safety Shield is always on</div>

      <h2>Who do you want to meet?</h2>
      <div className="segmented">
        <button className={choice === 'Women' ? 'selected' : ''} onClick={() => onChoose('Women')}>Women</button>
        <button className={choice === 'Men' ? 'selected' : ''} onClick={() => onChoose('Men')}>Men</button>
        <button className={choice === 'Everyone' ? 'selected' : ''} onClick={() => onChoose('Everyone')}>Everyone</button>
      </div>

      <h2>How long is a round?</h2>
      <div className="segmented">
        <button className={minutes === 3 ? 'selected' : ''} onClick={() => onChooseMinutes(3)}>3 minutes</button>
        <button className={minutes === 4 ? 'selected' : ''} onClick={() => onChooseMinutes(4)}>4 minutes</button>
        <button className={minutes === 5 ? 'selected' : ''} onClick={() => onChooseMinutes(5)}>5 minutes</button>
      </div>

      <label className="demo-speed">
        <input type="checkbox" /> Demo speed - play the round in ~40 seconds
      </label>
    </div>
    
  )
}

export default ChoiceScreen