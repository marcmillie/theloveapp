function ChoiceScreen({ choice, onChoose, minutes, onChooseMinutes }) {
  return (
    <div>
      <h2>Who do you want to meet?</h2>
      <button onClick={() => onChoose('Women')}>Women</button>
      <button onClick={() => onChoose('Men')}>Men</button>
      <button onClick={() => onChoose('Everyone')}>Everyone</button>

      <h2>How long?</h2>
      <button onClick={() => onChooseMinutes('3')}>3 minutes</button>
      <button onClick={() => onChooseMinutes('4')}>4 minutes</button>
      <button onClick={() => onChooseMinutes('5')}>5 minutes</button>
    </div>
  )
}

export default ChoiceScreen