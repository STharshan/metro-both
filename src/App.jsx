import { useEffect, useMemo, useState } from "react";

const BLUE = "#080d83";
const GOLD = "#eea508";

const NEGOMBO_TIMETABLE = [
  { bus: "NE 6554", start: "05:10" }, { bus: "NE 6490", start: "05:40" },
  { bus: "NE 6591", start: "06:10" }, { bus: "NE 6560", start: "06:30" },
  { bus: "NE 6569", start: "06:50" }, { bus: "NE 6530", start: "07:10" },
  { bus: "NE 6514", start: "07:30" }, { bus: "NE 6503", start: "07:50" },
  { bus: "NE 6554", start: "09:15" }, { bus: "NE 6490", start: "10:15" },
  { bus: "NE 6591", start: "10:45" }, { bus: "NE 6560", start: "11:15" },
  { bus: "NE 6569", start: "12:15" }, { bus: "NE 6530", start: "13:15" },
  { bus: "NE 6514", start: "14:00" }, { bus: "NE 6503", start: "14:40" },
  { bus: "NE 6554", start: "15:15" }, { bus: "NE 6490", start: "15:40" },
  { bus: "NE 6591", start: "16:15" }, { bus: "NE 6560", start: "16:40" },
  { bus: "NE 6569", start: "17:15" },
];

const MAKUMBURA_TIMETABLE = [
  { bus: "NE 5234", start: "05:00" }, { bus: "NE 5232", start: "05:30" },
  { bus: "NE 6501", start: "06:00" }, { bus: "NE 6593", start: "06:20" },
  { bus: "NE 5208", start: "06:40" }, { bus: "NE 6492", start: "07:00" },
  { bus: "NE 6540", start: "07:20" }, { bus: "NE 5236", start: "07:40" },
  { bus: "NE 5234", start: "09:30" }, { bus: "NE 5232", start: "10:00" },
  { bus: "NE 6501", start: "11:00" }, { bus: "NE 6593", start: "12:00" },
  { bus: "NE 5208", start: "13:00" }, { bus: "NE 6492", start: "13:30" },
  { bus: "NE 6540", start: "15:30" }, { bus: "NE 5236", start: "16:30" },
  { bus: "NE 5234", start: "17:00" }, { bus: "NE 5232", start: "17:30" },
  { bus: "NE 6501", start: "18:00" },
];

const pad = (n) => String(n).padStart(2, "0");
const minutes = (time) => {
  const [hours, mins] = time.split(":").map(Number);
  return hours * 60 + mins;
};

function CalendarIcon() {
  return <svg viewBox="0 0 64 64" fill="none" stroke={GOLD} strokeWidth="5" aria-hidden="true">
    <rect x="5" y="8" width="43" height="43" rx="5" />
    <path d="M5 20h43M17 4v9M36 4v9M13 29h7M25 29h7M13 38h7" strokeLinecap="round" />
    <circle cx="46" cy="46" r="13" fill="#171717" /><path d="M46 38v9l6 4" strokeLinecap="round" />
  </svg>;
}

function Chevrons() {
  return <svg viewBox="0 0 32 32" fill="none" stroke={GOLD} strokeWidth="3.5" aria-hidden="true">
    <path d="M5 6l10 10-10 10M17 6l10 10-10 10" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function Board({ route, destination, schedule, now, clock }) {
  const upcoming = useMemo(() => [...schedule].sort((a, b) => minutes(a.start) - minutes(b.start)).filter((trip) => minutes(trip.start) > now.getHours() * 60 + now.getMinutes()), [schedule, now]);
  const current = upcoming[0];
  const next = upcoming[1];

  return <article className="terminal-display" aria-label={`${destination} departure display`}>
    <header className="terminal-header">
      <div className="logo-block"><img src="/lanka-metro-logo.png" alt="Lanka Metro Transit" /></div>
      <div className="header-details">
        <div className="header-field route-field"><span className="label">Route</span><strong>{route}</strong></div>
        <div className="header-field destination-field"><span className="label">Destination</span><strong>{destination}</strong></div>
      <div className="header-field bus-field"><span className="label">Bus No</span><strong className="bus-number">{current?.bus.replace(" ", "-") ?? "—"}</strong></div>
      </div>
    </header>
    <section className="terminal-bottom">
      <div className="calendar-icon"><CalendarIcon /></div>
      <div className="time-field departure-field"><span className="label">Departure</span><strong>{current?.start ?? "--:--"}</strong></div>
      <div className="chevrons"><Chevrons /></div>
      <div className="time-field next-field"><span className="label">Next Bus</span><strong className="next-time">{next?.start ?? "--:--"}</strong></div>
      <div className="time-field clock-field"><span className="label">Time</span><strong>{clock}</strong></div>
    </section>
  </article>;
}

export default function TerminalDisplay() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const clock = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  return <main className="terminal-shell"><div className="boards">
    <Board route="CM03" destination="Makumbura" schedule={MAKUMBURA_TIMETABLE} now={now} clock={clock} />
    <Board route="SPR01" destination="Negombo" schedule={NEGOMBO_TIMETABLE} now={now} clock={clock} />
  </div></main>;
}
