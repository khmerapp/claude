import { useState } from "react";
import CalendarDay from "./CalendarDay";
import { getCalendarDays, toDateString, monthLabel } from "./calendarUtils";
import EVENTS from "./events";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Today anchored to the requirement date
const TODAY = new Date(2026, 3, 1); // April 1 2026
const TODAY_STRING = toDateString(TODAY);

export default function Calendar() {
  const [year, setYear] = useState(TODAY.getFullYear());
  const [month, setMonth] = useState(TODAY.getMonth());

  const days = getCalendarDays(year, month);

  // Build a lookup map: dateString -> events[]
  const eventMap = {};
  EVENTS.forEach((evt) => {
    if (!eventMap[evt.date]) eventMap[evt.date] = [];
    eventMap[evt.date].push(evt);
  });

  function prevMonth() {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  }

  function goToToday() {
    setYear(TODAY.getFullYear());
    setMonth(TODAY.getMonth());
  }

  return (
    <div className="calendar">
      {/* Header */}
      <div className="calendar__header">
        <button className="cal-btn cal-btn--ghost" onClick={prevMonth} aria-label="Previous month">
          &#8249;
        </button>

        <div className="calendar__title-group">
          <h1 className="calendar__title">{monthLabel(year, month)}</h1>
          <button className="cal-btn cal-btn--today" onClick={goToToday}>
            Today
          </button>
        </div>

        <button className="cal-btn cal-btn--ghost" onClick={nextMonth} aria-label="Next month">
          &#8250;
        </button>
      </div>

      {/* Day-of-week labels */}
      <div className="calendar__dow-row">
        {DAY_NAMES.map((d) => (
          <div key={d} className="calendar__dow">
            {d}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="calendar__grid">
        {days.map((day) => {
          const ds = toDateString(day.date);
          return (
            <CalendarDay
              key={ds}
              day={day}
              events={eventMap[ds] || []}
              isToday={ds === TODAY_STRING}
            />
          );
        })}
      </div>
    </div>
  );
}
