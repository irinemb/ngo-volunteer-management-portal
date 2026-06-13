import { useEffect, useContext } from "react";
import { NGOContext } from "../context/NGOContext";

function Dashboard() {
  const { volunteers, events } = useContext(NGOContext);

  const upcomingEvents = events.filter(
    (event) => event.status === "Upcoming"
  ).length;

  const ongoingEvents = events.filter(
    (event) => event.status === "Ongoing"
  ).length;

  const completedEvents = events.filter(
    (event) => event.status === "Completed"
  ).length;

  const cancelledEvents = events.filter(
    (event) => event.status === "Cancelled"
  ).length;

  useEffect(() => {
    console.log("Dashboard Updated");
  }, [volunteers, events]);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Total Volunteers</h2>
          <p className="text-4xl font-bold">{volunteers.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Total Events</h2>
          <p className="text-4xl font-bold">{events.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Upcoming Events</h2>
          <p className="text-4xl font-bold">{upcomingEvents}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Ongoing Events</h2>
          <p className="text-4xl font-bold">{ongoingEvents}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Completed Events</h2>
          <p className="text-4xl font-bold">{completedEvents}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Cancelled Events</h2>
          <p className="text-4xl font-bold">{cancelledEvents}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;