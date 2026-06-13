import { useState, useContext, useEffect } from "react";
import { NGOContext } from "../context/NGOContext";
import API from "../services/api";
function Volunteers() {
  const { volunteers, setVolunteers } = useContext(NGOContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [skills, setSkills] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  useEffect(() => {
  fetchVolunteers();
}, []);

const fetchVolunteers = async () => {
  try {
    const response = await API.get("/volunteers");
    setVolunteers(response.data);
  } catch (error) {
    console.error(error);
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!name || !email || !mobile || !city || !skills) {
    alert("Please fill all fields");
    return;
  }

  try {
    if (editingId !== null) {
      await API.put(`/volunteers/${editingId}`, {
        name,
        email,
        mobile,
        city,
        skills,
      });

      setEditingId(null);
    } else {
      await API.post("/volunteers", {
        name,
        email,
        mobile,
        city,
        skills,
      });
    }

    fetchVolunteers();

    setName("");
    setEmail("");
    setMobile("");
    setCity("");
    setSkills("");
  } catch (error) {
    console.error(error);
  }
};

const deleteVolunteer = async (id: number) => {
  try {
    await API.delete(`/volunteers/${id}`);
    fetchVolunteers();
  } catch (error) {
    console.error(error);
  }
};

  const editVolunteer = (id: number) => {
    const volunteer = volunteers.find((v) => v.id === id);

    if (!volunteer) return;

    setName(volunteer.name);
    setEmail(volunteer.email);
    setMobile(volunteer.mobile);
    setCity(volunteer.city);
    setSkills(volunteer.skills);

    setEditingId(id);
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Volunteers
      </h1>

      {/* Form */}
      <div className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-2xl font-semibold mb-4">
          Volunteer Registration
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="border p-3 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="border p-3 rounded"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          <input
            type="text"
            placeholder="City"
            className="border p-3 rounded"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Skills / Interests"
            className="border p-3 rounded"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
          />

          <button
            type="submit"
            className={`text-white p-3 rounded ${
              editingId !== null
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {editingId !== null
              ? "Update Volunteer"
              : "Add Volunteer"}
          </button>
        </form>
      </div>

      {/* Volunteer Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {volunteers.length === 0 ? (
          <div className="bg-white p-6 rounded-lg shadow">
            No volunteers registered yet.
          </div>
        ) : (
          volunteers.map((volunteer) => (
            <div
              key={volunteer.id}
              className="bg-white p-5 rounded-lg shadow"
            >
              <h3 className="text-xl font-bold mb-2">
                {volunteer.name}
              </h3>

              <p>
                <strong>Email:</strong> {volunteer.email}
              </p>

              <p>
                <strong>Mobile:</strong> {volunteer.mobile}
              </p>

              <p>
                <strong>City:</strong> {volunteer.city}
              </p>

              <p>
                <strong>Skills:</strong> {volunteer.skills}
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() =>
                    editVolunteer(volunteer.id)
                  }
                  className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteVolunteer(volunteer.id)
                  }
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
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

export default Volunteers;