import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Admin() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({});
  const [moodData, setMoodData] = useState([]);
  const [riskStudents, setRiskStudents] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [students, setStudents] = useState([]);
  const [counselors, setCounselors] = useState([]);

  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  /* ================= FETCH ================= */
  const fetchAll = async () => {
    try {
      const s = await axios.get("http://localhost:5000/api/admin/stats");
      const m = await axios.get(
        "http://localhost:5000/api/admin/mood-distribution"
      );
      const r = await axios.get(
        "http://localhost:5000/api/admin/risk-students"
      );
      const a = await axios.get(
        "http://localhost:5000/api/admin/appointments"
      );
      const st = await axios.get("http://localhost:5000/api/admin/students");
      const co = await axios.get("http://localhost:5000/api/admin/counselors");

      setStats(s.data);
      setMoodData(m.data);
      setRiskStudents(r.data);
      setAppointments(a.data);
      setStudents(st.data);
      setCounselors(co.data);

      setLoading(false);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 8000);
    return () => clearInterval(interval);
  }, []);

  /* ================= OUTSIDE CLICK ================= */
  useEffect(() => {
    const handler = (e) => {
      if (!menuRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  /* ================= APPOINTMENT UPDATE ================= */
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/appointments/${id}`, {
        status,
      });
      fetchAll();
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="p-10 text-xl font-semibold">
        Loading dashboard...
      </div>
    );
  }

  /* ================= PIE CHART ================= */
  const pieData = {
    labels: moodData.map((m) => m._id),
    datasets: [
      {
        data: moodData.map((m) => m.count),
        backgroundColor: [
          "#22c55e",
          "#3b82f6",
          "#f59e0b",
          "#ef4444",
          "#8b5cf6",
        ],
      },
    ],
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* ================= HEADER ================= */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-3 bg-white px-3 py-2 rounded-lg shadow"
          >
            <img
              src={`https://ui-avatars.com/api/?name=Admin&background=6366f1&color=fff`}
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />
            <span>Admin</span>
            <span>▾</span>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow border">
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                Profile
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">
                Settings
              </button>
              <button
                onClick={logout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid md:grid-cols-6 gap-4 mb-6">
        <StatCard title="Students" value={stats.students} />
        <StatCard title="Counselors" value={stats.counselors} />
        <StatCard title="Moods" value={stats.moods} />
        <StatCard title="Journals" value={stats.journals} />
        <StatCard title="Appointments" value={stats.appointments} />
        <StatCard title="High Risk" value={stats.riskyChats} danger />
      </div>

      {/* ================= CHART + RISK ================= */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold mb-4">Mood Distribution</h2>
          <Pie data={pieData} />
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="font-semibold text-red-600 mb-4">
            High Risk Students
          </h2>

          {riskStudents.length === 0 ? (
            <p>No risky students 🎉</p>
          ) : (
            riskStudents.map((s, i) => (
              <div
                key={i}
                className="mb-3 p-3 rounded bg-red-50 border border-red-200"
              >
                <p className="font-semibold">
                  {s.user?.name || "Unknown"}
                </p>
                <p className="text-sm">{s.user?.email}</p>
                <p className="italic">"{s.message}"</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ================= APPOINTMENTS ================= */}
      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="font-semibold mb-4">Appointments</h2>

        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-left">Student</th>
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
                <td className="py-2">
                  {a.student?.name || "N/A"}
                </td>
                <td>{a.student?.email || "N/A"}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.issue || "Not provided"}</td>
                <td>
                  <span className="px-2 py-1 rounded bg-yellow-100">
                    {a.status}
                  </span>
                </td>
                <td className="space-x-2">
                  <button
                    disabled={a.status === "approved"}
                    onClick={() => updateStatus(a._id, "approved")}
                    className="bg-green-500 disabled:bg-gray-400 text-white px-2 py-1 rounded"
                  >
                    Approve
                  </button>
                  <button
                    disabled={a.status === "rejected"}
                    onClick={() => updateStatus(a._id, "rejected")}
                    className="bg-red-500 disabled:bg-gray-400 text-white px-2 py-1 rounded"
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= STUDENTS ================= */}
      <h2 className="text-xl font-bold mt-8 mb-3">Students</h2>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id} className="border-t">
                <td className="p-3">{s.name}</td>
                <td className="p-3">{s.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= COUNSELORS ================= */}
      <h2 className="text-xl font-bold mt-8 mb-3">Counselors</h2>
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
            </tr>
          </thead>
          <tbody>
            {counselors.map((c) => (
              <tr key={c._id} className="border-t">
                <td className="p-3">{c.name}</td>
                <td className="p-3">{c.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ================= SMALL CARD ================= */
function StatCard({ title, value, danger }) {
  return (
    <div
      className={`p-4 rounded-xl shadow text-center ${
        danger ? "bg-red-100" : "bg-white"
      }`}
    >
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-bold">{value || 0}</p>
    </div>
  );
}

export default Admin;
