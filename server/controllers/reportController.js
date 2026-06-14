const Volunteer = require("../models/Volunteer");

async function getSummary(req, res) {
  try {
    const [total, pending, approved, rejected, byArea, recent] = await Promise.all([
      Volunteer.countDocuments(),
      Volunteer.countDocuments({ status: "Pending" }),
      Volunteer.countDocuments({ status: "Approved" }),
      Volunteer.countDocuments({ status: "Rejected" }),
      Volunteer.aggregate([{ $group: { _id: "$interestArea", count: { $sum: 1 } } }]),
      Volunteer.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.json({ total, pending, approved, rejected, byArea, recent });
  } catch (error) {
    res.status(500).json({ message: "Unable to generate report" });
  }
}

async function exportCsv(req, res) {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    const header = [
      "Full Name",
      "Email",
      "Phone",
      "City",
      "Availability",
      "Skills",
      "Interest Area",
      "Status",
      "Registered At",
    ];

    const rows = volunteers.map((volunteer) => [
      volunteer.fullName,
      volunteer.email,
      volunteer.phone,
      volunteer.city,
      volunteer.availability,
      volunteer.skills,
      volunteer.interestArea,
      volunteer.status,
      volunteer.createdAt.toISOString(),
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\n");

    res.header("Content-Type", "text/csv");
    res.attachment("volunteer-report.csv");
    res.send(csv);
  } catch (error) {
    res.status(500).json({ message: "Unable to export report" });
  }
}

module.exports = { getSummary, exportCsv };
