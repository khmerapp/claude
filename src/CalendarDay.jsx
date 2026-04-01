import PropTypes from "prop-types";

export default function CalendarDay({ day, events, isToday }) {
  return (
    <div
      className={[
        "cal-day",
        day.inMonth ? "" : "cal-day--outside",
        isToday ? "cal-day--today" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="cal-day__number">{day.date.getDate()}</span>
      <ul className="cal-day__events">
        {events.map((evt) => (
          <li
            key={evt.id}
            className="cal-event"
            style={{ "--event-color": evt.color }}
            title={evt.title}
          >
            {evt.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

CalendarDay.propTypes = {
  day: PropTypes.shape({
    date: PropTypes.instanceOf(Date).isRequired,
    inMonth: PropTypes.bool.isRequired,
  }).isRequired,
  events: PropTypes.array.isRequired,
  isToday: PropTypes.bool.isRequired,
};
