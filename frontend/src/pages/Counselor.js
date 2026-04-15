import { useEffect, useState } from "react";
import axios from "axios";

function Counselor() {
  const [appointments, setAppointments] = useState([]);
  const [riskStudents, setRiskStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [moods, setMoods] = useState([]);
  const [journals, setJournals] = useState([]);

  /* ================= FETCH INITIAL DATA ================= */
  const fetchAll = async () => {
    try {
      const a = await axios.get(
        "http://localhost:5000/api/counselor/appointments"
      );

      const r = await axios.get(
        "http://localhost:5000/api/counselor/risk-students"
      );

      setAppointments(a.data);
      setRiskStudents(r.data);
      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* ================= UPDATE STATUS ================= */
  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/counselor/appointments/${id}`,
      { status }
    );
    fetchAll();
  };

  /* ================= VIEW STUDENT PROFILE ================= */
  const viewStudent = async (studentId) => {
    setSelectedStudent(studentId);

    const m = await axios.get(
      `http://localhost:5000/api/counselor/student/${studentId}/moods`
    );

    const j = await axios.get(
      `http://localhost:5000/api/counselor/student/${studentId}/journals`
    );

    setMoods(m.data);
    setJournals(j.data);
  };

  if (loading)
    return <div className="p-10 text-xl">Loading counselor panel...</div>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Counselor Dashboard</h1>

      {/* ================= HIGH RISK ================= */}
      <div className="bg-white p-5 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold text-red-600 mb-4">
          🚨 High Risk Students
        </h2>

        {riskStudents.length === 0 ? (
          <p>No high risk students 🎉</p>
        ) : (
          riskStudents.map((r, i) => (
            <div
              key={i}
              className="p-3 mb-3 rounded bg-red-50 border border-red-200"
            >
              <p className="font-semibold">{r.user?.name}</p>
              <p className="text-sm">{r.user?.email}</p>
              <p className="italic mt-1">"{r.message}"</p>
            </div>
          ))
        )}
      </div>

      {/* ================= APPOINTMENTS ================= */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Appointments</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2">Student</th>
              <th>Email</th>
              <th>Date</th>
              <th>Time</th>
              <th>Issue</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} className="border-b">
                <td className="py-2">{a.student?.name}</td>
                <td>{a.student?.email}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.issue || "Not provided"}</td>
                <td>
                  <span className="px-2 py-1 bg-yellow-100 rounded">
                    {a.status}
                  </span>
                </td>
                <td className="space-x-2">
                  <button
                    onClick={() => viewStudent(a.student._id)}
                    className="bg-blue-500 text-white px-2 py-1 rounded"
                  >
                    View Profile
                  </button>

                  <button
                    disabled={a.status === "completed"}
                    onClick={() =>
                      updateStatus(a._id, "completed")
                    }
                    className="bg-green-500 disabled:bg-gray-400 text-white px-2 py-1 rounded"
                  >
                    Mark Completed
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= STUDENT PROFILE ================= */}
      {selectedStudent && (
        <div className="mt-8 bg-white p-6 rounded-xl shadow">
          <h2 className="text-2xl font-bold mb-4">
            Student Mental Health Overview
          </h2>

          {/* MOOD HISTORY */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">
              Mood History
            </h3>

            {moods.length === 0 ? (
              <p>No mood records.</p>
            ) : (
              moods.map((m, i) => (
                <div
                  key={i}
                  className="border-b py-2 flex justify-between"
                >
                  <span className="capitalize">
                    {m.mood}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(
                      m.createdAt
                    ).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* JOURNAL ENTRIES */}
          <div>
            <h3 className="text-lg font-semibold mb-2">
              Journal Entries
            </h3>

            {journals.length === 0 ? (
              <p>No journal entries.</p>
            ) : (
              journals.map((j, i) => (
                <div
                  key={i}
                  className="mb-3 p-3 bg-gray-50 rounded"
                >
                  <p>{j.text}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(
                      j.createdAt
                    ).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Counselor;