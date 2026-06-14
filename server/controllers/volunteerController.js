const Volunteer = require("../models/Volunteer");

async function createVolunteer(req, res) {
  try {
    const volunteer = await Volunteer.create(req.body);
    res.status(201).json({ message: "Registration submitted", volunteer });
  } catch (error) {
    res.status(400).json({ message: "Please complete all required fields correctly" });
  }
}

async function getVolunteers(req, res) {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { fullName: new RegExp(search, "i") },
        { email: new RegExp(search, "i") },
        { city: new RegExp(search, "i") },
        { interestArea: new RegExp(search, "i") },
      ];
    }

    const volunteers = await Volunteer.find(filter).sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: "Unable to load volunteers" });
  }
}

async function getVolunteer(req, res) {
  try {
    const volunteer = await Volunteer.findById(req.params.id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: "Unable to load volunteer" });
  }
}

async function updateVolunteer(req, res) {
  try {
    const volunteer = await Volunteer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    res.json({ message: "Volunteer updated", volunteer });
  } catch (error) {
    res.status(400).json({ message: "Unable to update volunteer" });
  }
}

async function deleteVolunteer(req, res) {
  try {
    const volunteer = await Volunteer.findByIdAndDelete(req.params.id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    res.json({ message: "Volunteer deleted" });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete volunteer" });
  }
}

module.exports = {
  createVolunteer,
  getVolunteers,
  getVolunteer,
  updateVolunteer,
  deleteVolunteer,
};
