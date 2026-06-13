const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   Home Route
========================= */
app.get("/", (req, res) => {
  res.send("NGO Volunteer API Running 🚀");
});

/* =========================
   Volunteers Routes
========================= */

// Get All Volunteers
app.get("/volunteers", (req, res) => {
  db.all("SELECT * FROM volunteers", [], (err, rows) => {
    if (err) {
      res.status(500).json(err);
      return;
    }

    res.json(rows);
  });
});

// Add Volunteer
app.post("/volunteers", (req, res) => {
  const { name, email, mobile, city, skills } = req.body;

  db.run(
    `
    INSERT INTO volunteers
    (name,email,mobile,city,skills)
    VALUES (?,?,?,?,?)
    `,
    [name, email, mobile, city, skills],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        id: this.lastID,
        message: "Volunteer Added Successfully",
      });
    }
  );
});

// Update Volunteer
app.put("/volunteers/:id", (req, res) => {
  const { name, email, mobile, city, skills } = req.body;

  db.run(
    `
    UPDATE volunteers
    SET name=?,
        email=?,
        mobile=?,
        city=?,
        skills=?
    WHERE id=?
    `,
    [name, email, mobile, city, skills, req.params.id],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Volunteer Updated",
      });
    }
  );
});

// Delete Volunteer
app.delete("/volunteers/:id", (req, res) => {
  db.run(
    "DELETE FROM volunteers WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Volunteer Deleted",
      });
    }
  );
});

/* =========================
   Events Routes
========================= */

// Get All Events
app.get("/events", (req, res) => {
  db.all("SELECT * FROM events", [], (err, rows) => {
    if (err) {
      res.status(500).json(err);
      return;
    }

    res.json(rows);
  });
});

// Add Event
app.post("/events", (req, res) => {
  const {
    eventName,
    description,
    date,
    location,
    requiredVolunteers,
    joinedVolunteers,
    status,
  } = req.body;

  db.run(
    `
    INSERT INTO events
    (
      eventName,
      description,
      date,
      location,
      requiredVolunteers,
      joinedVolunteers,
      status
    )
    VALUES (?,?,?,?,?,?,?)
    `,
    [
      eventName,
      description,
      date,
      location,
      requiredVolunteers,
      joinedVolunteers || 0,
      status || "Upcoming",
    ],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        id: this.lastID,
        message: "Event Created",
      });
    }
  );
});

// Update Event
app.put("/events/:id", (req, res) => {
  const {
    eventName,
    description,
    date,
    location,
    requiredVolunteers,
    joinedVolunteers,
    status,
  } = req.body;

  db.run(
    `
    UPDATE events
    SET
      eventName=?,
      description=?,
      date=?,
      location=?,
      requiredVolunteers=?,
      joinedVolunteers=?,
      status=?
    WHERE id=?
    `,
    [
      eventName,
      description,
      date,
      location,
      requiredVolunteers,
      joinedVolunteers,
      status,
      req.params.id,
    ],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Event Updated",
      });
    }
  );
});

// Delete Event
app.delete("/events/:id", (req, res) => {
  db.run(
    "DELETE FROM events WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Event Deleted",
      });
    }
  );
});

/* =========================
   Start Server
========================= */

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});