import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";
import { rooms, euro, available } from "./data";
import { Photo, Crest } from "./ui";

const day = 86400000;
// Local civil dates represented by UTC day indices to avoid DST arithmetic.
function today() {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / day;
}
const format = (
  n: number,
  options: Intl.DateTimeFormatOptions = { dateStyle: "medium" },
) =>
  new Date(n * day).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
const monthOf = (n: number, offset = 0) => {
  const d = new Date(n * day);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1) / day;
};
function Calendar({
  min,
  start,
  end,
  choose,
}: {
  min: number;
  start: number;
  end: number;
  choose: (d: number) => void;
}) {
  const [month, set] = useState(monthOf(Math.max(min, start)));
  return (
    <div className="cal">
      <div className="between">
        <button
          aria-label="Previous month"
          disabled={month <= monthOf(min)}
          onClick={() => set(monthOf(month, -1))}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {format(month, { month: "long", year: "numeric" })}
        </span>
        <button aria-label="Next month" onClick={() => set(monthOf(month, 1))}>
          <ChevronRight />
        </button>
      </div>
      <div className="days">
        {"MTWTFSS".split("").map((v, i) => (
          <small key={i}>{v}</small>
        ))}
        {Array.from({ length: monthOf(month, 1) - month }, (_, i) => {
          const n = month + i;
          return (
            <button
              key={n}
              style={i ? {} : { gridColumnStart: ((month + 3) % 7) + 1 }}
              aria-label={format(n, { dateStyle: "full" })}
              aria-pressed={n === start || n === end}
              className={n > start && n < end ? "range" : ""}
              disabled={n < min}
              onClick={() => choose(n)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
export function Booking({
  table = false,
  initial = -1,
}: {
  table?: boolean;
  initial?: number;
}) {
  const [arrival, a] = useState(0),
    [departure, d] = useState(0),
    [checkout, c] = useState(false);
  const [guests, g] = useState(2),
    [selected, s] = useState(initial),
    [time, t] = useState("");
  const [step, go] = useState(0);
  // Reset the scroll position only when the keyed step heading mounts.
  const focusStep = useCallback((el: HTMLHeadingElement | null) => {
    if (el) {
      el.closest("dialog")!.scrollTop = 0;
      el.focus({ preventScroll: true });
    }
  }, []);
  const room = rooms[selected],
    nights = departure - arrival,
    max = table ? 8 : 4;
  const fits = (i: number) =>
    guests <= rooms[i].max && available(i, arrival, departure);
  const ready =
    arrival >= today() &&
    (table ? !!time : nights > 0 && !!room && fits(selected));
  const change = (v: number) => {
    g(v);
    if (room && v > room.max) s(-1);
  };
  const summary = (
    <div className="summary">
      <h3>{table ? "La Terrazza" : room?.name}</h3>
      <p>
        {format(arrival)} {table ? "at " + time : " – " + format(departure)}
        <br />
        {guests} {guests === 1 ? "guest" : "guests"}
      </p>
      {!table && room && (
        <div className="between">
          <span>
            {nights} night{nights !== 1 ? "s" : ""} × {euro(room.rate)}
          </span>
          <strong>{euro(nights * room.rate)}</strong>
        </div>
      )}
    </div>
  );
  return (
    <div className="booking">
      <small>{table ? "La Terrazza" : "Rooms & suites"} · Demo</small>
      <h2
        tabIndex={-1}
        key={step}
        ref={focusStep}
      >
        {step === 2
          ? "Demo complete"
          : step
            ? "Your reservation"
            : table
              ? "Reserve a table"
              : "Reserve a stay"}
      </h2>
      {step === 0 ? (
        <>
          <div className="dates">
            <button aria-pressed={!checkout} onClick={() => c(false)}>
              <small>{table ? "Date" : "Arrival"}</small>
              {arrival ? format(arrival) : "Select date"}
            </button>
            {!table && (
              <button
                disabled={!arrival}
                aria-pressed={checkout}
                onClick={() => c(true)}
              >
                <small>Departure</small>
                {departure ? format(departure) : "Select date"}
              </button>
            )}
          </div>
          <Calendar
            key={String(checkout)}
            min={checkout ? arrival + 1 : today()}
            start={arrival}
            end={departure}
            choose={(v) => {
              if (checkout) {
                d(v);
              } else {
                a(v);
                d(0);
                c(!table);
              }
            }}
          />
          <div className="between count">
            Guests{" "}
            <div>
              <button
                aria-label="Remove guest"
                disabled={guests <= 1}
                onClick={() => change(guests - 1)}
              >
                <Minus />
              </button>
              {guests}
              <button
                aria-label="Add guest"
                disabled={guests >= max}
                onClick={() => change(guests + 1)}
              >
                <Plus />
              </button>
            </div>
          </div>
          {table ? (
            <div className="times">
              {["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"].map(
                (v) => (
                  <button
                    key={v}
                    aria-pressed={time === v}
                    onClick={() => t(v)}
                  >
                    {v}
                  </button>
                ),
              )}
            </div>
          ) : (
            <>
              <small>
                Available for {guests} {guests === 1 ? "guest" : "guests"}
              </small>
              {rooms.map(
                (r, i) =>
                  fits(i) && (
                    <button
                      className="choice"
                      aria-pressed={i === selected}
                      key={i}
                      onClick={() => s(i)}
                    >
                      <Photo id={r.photos[0]} sizes="90px" />
                      <span>
                        {r.name}
                        <small>
                          {euro(r.rate)} / night · Up to {r.max}
                        </small>
                      </span>
                    </button>
                  ),
              )}
            </>
          )}
          {ready && summary}
          <p aria-live="polite">
            {!arrival
              ? "Select a date"
              : table
                ? !time
                  ? "Choose a time"
                  : ""
                : !departure
                  ? "Select departure"
                  : !rooms.some((_, i) => fits(i))
                    ? "No rooms available for these dates. Please change your stay."
                    : !room || !fits(selected)
                      ? "Choose an available room"
                      : ""}
          </p>
          <button disabled={!ready} className="solid" onClick={() => go(1)}>
            Review reservation
          </button>
        </>
      ) : (
        <>
          {summary}
          <p>
            {step === 2
              ? "This demonstration is complete. No reservation was made."
              : "Portfolio demonstration only. No booking, payment or personal data will be sent."}
          </p>
          {step === 1 && (
            <button className="solid" disabled={!ready} onClick={() => go(2)}>
              Confirm demo reservation
            </button>
          )}
          {step === 1 ? (
            <button className="link" onClick={() => go(0)}>
              Edit selection
            </button>
          ) : (
            <Crest />
          )}
        </>
      )}
    </div>
  );
}
