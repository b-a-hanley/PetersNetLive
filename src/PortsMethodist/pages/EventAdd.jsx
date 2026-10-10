// EventAdder.jsx

import { useState } from "react";
import { RRule } from "rrule";
import { Page } from "../../components/Section";
import { Banner } from "../sections/Banner";

export default function EventAdd() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");

  const [frequency, setFrequency] = useState("MONTHLY");
  const [weekday, setWeekday] = useState("SU");
  const [position, setPosition] = useState(2);

  const [jsonPreview, setJsonPreview] = useState("");

  const weekdayMap = {
    MO: RRule.MO,
    TU: RRule.TU,
    WE: RRule.WE,
    TH: RRule.TH,
    FR: RRule.FR,
    SA: RRule.SA,
    SU: RRule.SU,
  };

  const createEvent = async () => {
    if (!title || !startDate) return;

    const dtstart = new Date(`${startDate}T${startTime}`);

    const rule = new RRule({
      freq:
        frequency === "MONTHLY"
          ? RRule.MONTHLY
          : RRule.WEEKLY,

      dtstart,

      byweekday: [weekdayMap[weekday]],

      bysetpos:
        frequency === "MONTHLY"
          ? Number(position)
          : undefined,
    });

    const event = {
      id: crypto.randomUUID(),

      title,
      location,

      startTime,
      endTime,

      startDate,

      rrule: rule.toString(),

      createdAt: new Date().toISOString(),
    };

    setJsonPreview(JSON.stringify(event, null, 2));

    // save to backend
    await fetch("/api/events", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(event),
    });

    alert("Saved");
  };

  return (
    <Page>
      <Banner>Add Events</Banner>
      <div className="px-6 gap-1">
      <input
        className="w-full rounded border p-2"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full rounded border p-2"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <input
        className="w-full rounded border p-2"
        type="date"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-3">
        <input
          className="rounded border p-2"
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <input
          className="rounded border p-2"
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />
      </div>

      <select
        className="w-full rounded border p-2"
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
      >
        <option value="MONTHLY">
          Monthly
        </option>

        <option value="WEEKLY">
          Weekly
        </option>
      </select>

      <select
        className="w-full rounded border p-2"
        value={weekday}
        onChange={(e) => setWeekday(e.target.value)}
      >
        <option value="MO">Monday</option>
        <option value="TU">Tuesday</option>
        <option value="WE">Wednesday</option>
        <option value="TH">Thursday</option>
        <option value="FR">Friday</option>
        <option value="SA">Saturday</option>
        <option value="SU">Sunday</option>
      </select>

      {frequency === "MONTHLY" && (
        <select
          className="w-full rounded border p-2"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        >
          <option value={1}>First</option>
          <option value={2}>Second</option>
          <option value={3}>Third</option>
          <option value={4}>Fourth</option>
          <option value={-1}>Last</option>
        </select>
      )}

      <button
        onClick={createEvent}
        className="rounded-xl bg-black px-4 py-3 text-white"
      >
        Save Event
      </button>

      {jsonPreview && (
        <pre className="overflow-auto rounded-xl bg-zinc-100 p-4 text-sm">
          {jsonPreview}
        </pre>
      )}
      </div>
    </Page>
  );
}