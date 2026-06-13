import { useState, useContext, useEffect } from "react";
import { NGOContext } from "../context/NGOContext";
import API from "../services/api";

function Events() {
  const [eventName, setEventName] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [requiredVolunteers, setRequiredVolunteers] = useState("");

  const { events, setEvents } = useContext(NGOContext);
  useEffect(() => {
  fetchEvents();
}, []);

const fetchEvents = async () => {
  try {
    const response = await API.get("/events");
    setEvents(response.data);
  } catch (error) {
    console.error(error);
  }
};

  const createEvent = async(e: React.FormEvent) => {
    e.preventDefault();

    if (
      !eventName ||
      !description ||
      !date ||
      !location ||
      !requiredVolunteers
    ) {
      alert("Please fill all fields");
      return;
    }

  
    await API.post("/events", {
  eventName,
  description,
  date,
  location,
  requiredVolunteers,
  joinedVolunteers: 0,
  status: "Upcoming",
});

fetchEvents();

    setEventName("");
    setDescription("");
    setDate("");
    setLocation("");
    setRequiredVolunteers("");
  };

  const deleteEvent = async (id: number) => {
  try {
    await API.delete(`/events/${id}`);
    fetchEvents();
  } catch (error) {
    console.error(error);
  }
};

  const joinEvent = (id: number) => {
    setEvents(
      events.map((event) =>
        event.id === id
          ? {
              ...event,
              joinedVolunteers: event.joinedVolunteers + 1,
            }
          : event
      )
    );
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Events</h1>

      {/* Create Event Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Create Event
        </h2>

        <form onSubmit={createEvent} className="grid gap-4">
          <input
            type="text"
            placeholder="Event Name"
            className="border p-3 rounded"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="border p-3 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="date"
            className="border p-3 rounded"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <input
            type="text"
            placeholder="Location"
            className="border p-3 rounded"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />

          <input
            type="number"
            placeholder="Required Volunteers"
            className="border p-3 rounded"
            value={requiredVolunteers}
            onChange={(e) =>
              setRequiredVolunteers(e.target.value)
            }
          />

          <button
            type="submit"
            className="bg-green-600 text-white p-3 rounded hover:bg-green-700"
          >
            Create Event
          </button>
        </form>
      </div>

      {/* Event Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {events.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow">
            No events created yet.
          </div>
        ) : (
          events.map((event) => (
            <div
              key={event.id}
              className="bg-white p-5 rounded-lg shadow"
            >
              <h2 className="text-2xl font-bold mb-2">
                {event.eventName}
              </h2>

              <p>{event.description}</p>

              <p className="mt-2">
                📅 {event.date}
              </p>

              <p>
                📍 {event.location}
              </p>

              <p>
                👥 {event.joinedVolunteers} /{" "}
                {event.requiredVolunteers}
              </p>

              <p className="mt-2 font-semibold">
                Status: {event.status}
              </p>
              <select
  value={event.status}
  onChange={(e) =>
    setEvents(
      events.map((ev) =>
        ev.id === event.id
          ? { ...ev, status: e.target.value }
          : ev
      )
    )
  }
  className="border p-2 rounded mt-2"
>
  <option>Upcoming</option>
  <option>Ongoing</option>
  <option>Completed</option>
  <option>Cancelled</option>
</select>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => joinEvent(event.id)}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Join
                </button>

                <button
                  onClick={() => deleteEvent(event.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Events;