function MentorCard({
  nama,
  keahlian,
  sesi,
  badge = "Mentor",
  className = "",
  style = {}
}) {
  return (
    <article className={`mentor-card ${className}`.trim()} style={style}>
      <div className="mentor-card__top">
        <span className="mentor-card__badge">{badge}</span>
        <span className="mentor-card__sesi">{sesi}</span>
      </div>
      <h2>{nama}</h2>
      <p className="mentor-card__keahlian">{keahlian}</p>
    </article>
  );
}

export default MentorCard;
