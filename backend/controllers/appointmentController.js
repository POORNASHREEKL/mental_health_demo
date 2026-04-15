const Appointment = require("../models/Appointment");




// BOOK APPOINTMENT
const bookAppointment = async (req, res) => {
  try {
    const { date, time, issue } = req.body;

    const appointment = await Appointment.create({
      student: req.user.id,
      date,
      time,
      issue,
    });

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET MY APPOINTMENTS (student)
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      student: req.user.id,
    });

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// COUNSELOR - GET ALL APPOINTMENTS
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate(
      "student",
      "name email"
    );

    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// COUNSELOR - UPDATE STATUS
const updateAppointmentStatus = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = req.body.status;
    await appointment.save();

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


module.exports = {
  bookAppointment,
  getMyAppointments,
  getAllAppointments,
  updateAppointmentStatus,
};
