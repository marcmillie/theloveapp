function ChoiceScreen() {
  return (
    <div>
      <h2>Who do you want to meet?</h2>
      <button onClick={() => onChoose('Women')}>Women</button>
      <button onClick={() => onChoose('Men')}>Men</button>
      <button onClick={() => onChoose('Everyone')}>Everyone</button>

      <h2>How long?</h2>
      <button onClick={() => onChoose('3')}>3 minutes</button>
      <button onClick={() => onChoose('4')}>4 minutes</button>
      <button onClick={() => onChoose('5')}>5 minutes</button>
    </div>
  )
}

export default ChoiceScreen