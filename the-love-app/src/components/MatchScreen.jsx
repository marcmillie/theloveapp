function MatchScreen ({ person, minutes }) {
  return (
    <div>
      <h2>You're matched with {person.name}, {person.age}</h2>
      <p>{person.bio}</p>
      <p>Round: {minutes} minutes</p>
    </div>
  )
}

export default MatchScreen