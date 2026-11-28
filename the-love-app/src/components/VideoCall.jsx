function VideoCall({ person, time}) {
  return (
    <div>
      <p>{person.name} - simulated video</p>
      <span className="timer-badge">{time}</span>
    </div>
  )
}

export default VideoCall