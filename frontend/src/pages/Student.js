import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  LayoutDashboard,
  Smile,
  BookOpen,
  Calendar,
  MessageCircle,
} from "lucide-react";

import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Student() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ================= PROFILE =================
  const [showMenu, setShowMenu] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [profileName, setProfileName] =
    useState(localStorage.getItem("name") || "");
  const [photo, setPhoto] = useState(localStorage.getItem("photo"));

  const saveProfile = () => {
    localStorage.setItem("name", profileName);
    setEditMode(false);
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      localStorage.setItem("photo", reader.result);
      setPhoto(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  // ================= ACTIVE =================
  const [active, setActive] = useState("dashboard");

  // ================= MOOD =================
  const [mood, setMood] = useState("");
  const [moods, setMoods] = useState([]);

  // ================= JOURNAL =================
  const [text, setText] = useState("");
  const [journals, setJournals] = useState([]);

  // ================= APPOINTMENT =================
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [issue, setIssue] = useState("");


  // ================= CHAT =================
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);

  // ================= REFS =================
  const moodRef = useRef(null);
  const journalRef = useRef(null);
  const appointmentRef = useRef(null);
  const chatRef = useRef(null);

  const scrollToRef = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  // ================= FETCH =================
  const fetchMoods = async () => {
    const res = await axios.get("http://localhost:5000/api/moods", {
      headers: { Authorization: "Bearer " + token },
    });
    setMoods(res.data);
  };

  const fetchJournals = async () => {
    const res = await axios.get("http://localhost:5000/api/journals", {
      headers: { Authorization: "Bearer " + token },
    });
    setJournals(res.data);
  };

  const fetchAppointments = async () => {
    const res = await axios.get("http://localhost:5000/api/appointments", {
      headers: { Authorization: "Bearer " + token },
    });
    setAppointments(res.data);
  };

  const fetchChats = async () => {
    const res = await axios.get("http://localhost:5000/api/chat", {
      headers: { Authorization: "Bearer " + token },
    });
    setChats(res.data);
  };

  useEffect(() => {
    fetchMoods();
    fetchJournals();
    fetchAppointments();
    fetchChats();
    // eslint-disable-next-line
  }, []);

  // ================= ACTIONS =================
  const submitMood = async () => {
    if (!mood) return alert("Select mood");

    await axios.post(
      "http://localhost:5000/api/moods",
      { mood },
      { headers: { Authorization: "Bearer " + token } }
    );

    setMood("");
    fetchMoods();
  };

  const submitJournal = async () => {
    if (!text) return alert("Write something");

    await axios.post(
      "http://localhost:5000/api/journals",
      { text },
      { headers: { Authorization: "Bearer " + token } }
    );

    setText("");
    fetchJournals();
  };

  const bookAppointment = async () => {
    if (!date || !time) return alert("Select date & time");

    await axios.post(
      "http://localhost:5000/api/appointments",
      { date, time, issue},
      { headers: { Authorization: "Bearer " + token } }
    );

    setDate("");
    setTime("");
    setIssue("");
    fetchAppointments();
  };

  const sendMessage = async () => {
    if (!message) return alert("Type something");

    await axios.post(
      "http://localhost:5000/api/chat",
      { message },
      { headers: { Authorization: "Bearer " + token } }
    );

    setMessage("");
    fetchChats();
  };

  const getEmoji = (m) => {
    if (m === "happy") return "😊";
    if (m === "sad") return "😢";
    if (m === "angry") return "😡";
    if (m === "calm") return "😌";
    return "🙂";
  };

  // ================= ANALYTICS =================
  const moodData = () => {
    const count = {};
    moods.forEach((m) => {
      count[m.mood] = (count[m.mood] || 0) + 1;
    });

    return Object.keys(count).map((key) => ({
      name: key,
      value: count[key],
    }));
  };

  const COLORS = ["#22c55e", "#3b82f6", "#ef4444", "#a855f7"];

  // ================= UI =================
  return (
    <div className="min-h-screen flex bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-white shadow-lg p-5">
        <h2 className="text-xl font-bold mb-6">MindCare</h2>

        {/* PROFILE */}
        <div className="mb-6 relative">
          <div className="flex items-center gap-3">
            <div className="relative">
              {photo ? (
                <img src={photo} alt="profile" className="w-14 h-14 rounded-full object-cover" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center text-lg font-bold">
                  {profileName ? profileName.charAt(0).toUpperCase() : "U"}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
            </div>

            <div className="flex-1">
              {editMode ? (
                <>
                  <input className="border p-1 rounded w-full" value={profileName} onChange={(e) => setProfileName(e.target.value)} />
                  <button onClick={saveProfile} className="text-xs text-blue-600 mt-1">Save</button>
                </>
              ) : (
                <>
                  <h3 className="font-semibold">{profileName}</h3>
                  <p className="text-xs text-gray-400 capitalize">{role}</p>
                </>
              )}
            </div>

            <button onClick={() => setShowMenu(!showMenu)}>⋮</button>
          </div>

          {showMenu && (
            <div className="absolute right-0 mt-2 bg-white border shadow rounded w-40 text-sm">
              <label className="block px-3 py-2 cursor-pointer hover:bg-gray-100">
                Upload Photo
                <input type="file" hidden onChange={handlePhoto} />
              </label>

              <div
                onClick={() => {
                  setEditMode(true);
                  setShowMenu(false);
                }}
                className="px-3 py-2 cursor-pointer hover:bg-gray-100"
              >
                Edit Name
              </div>

              <div
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                className="px-3 py-2 text-red-500 cursor-pointer hover:bg-red-50"
              >
                Logout
              </div>
            </div>
          )}
        </div>

        {/* NAVIGATION */}
        <ul className="space-y-2">
          <li onClick={() => setActive("dashboard")} className={`flex items-center gap-2 p-2 rounded cursor-pointer ${active === "dashboard" ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`}>
            <LayoutDashboard size={18} /> Dashboard
          </li>

          <li onClick={() => { setActive("mood"); scrollToRef(moodRef); }} className={`flex items-center gap-2 p-2 rounded cursor-pointer ${active === "mood" ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`}>
            <Smile size={18} /> Mood
          </li>

          <li onClick={() => { setActive("journal"); scrollToRef(journalRef); }} className={`flex items-center gap-2 p-2 rounded cursor-pointer ${active === "journal" ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`}>
            <BookOpen size={18} /> Journal
          </li>

          <li onClick={() => { setActive("appointments"); scrollToRef(appointmentRef); }} className={`flex items-center gap-2 p-2 rounded cursor-pointer ${active === "appointments" ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`}>
            <Calendar size={18} /> Appointments
          </li>

          <li onClick={() => { setActive("chat"); scrollToRef(chatRef); }} className={`flex items-center gap-2 p-2 rounded cursor-pointer ${active === "chat" ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`}>
            <MessageCircle size={18} /> AI Chat
          </li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-6 space-y-6 overflow-y-auto">

        {/* ANALYTICS */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4">Mood Analytics</h3>
          <PieChart width={350} height={250}>
            <Pie data={moodData()} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
              {moodData().map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </div>

        {/* MOOD */}
        <div ref={moodRef} className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Select Mood</h3>
          <div className="flex gap-3 text-3xl">
            <button onClick={() => setMood("happy")}>😊</button>
            <button onClick={() => setMood("sad")}>😢</button>
            <button onClick={() => setMood("angry")}>😡</button>
            <button onClick={() => setMood("calm")}>😌</button>
          </div>

          <button onClick={submitMood} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
            Save Mood
          </button>

          <h4 className="mt-4 font-medium">Mood History</h4>
          {moods.map((m, i) => (
            <p key={i}>{getEmoji(m.mood)} - {new Date(m.createdAt).toLocaleString()}</p>
          ))}
        </div>

        {/* JOURNAL */}
        <div ref={journalRef} className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Write Journal</h3>
          <textarea className="w-full border p-2 rounded" rows="4" value={text} onChange={(e) => setText(e.target.value)} />
          <button onClick={submitJournal} className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
            Save Journal
          </button>

          <h4 className="mt-4 font-medium">Journal History</h4>
          {journals.map((j, i) => (
            <p key={i}>{j.text} - {new Date(j.createdAt).toLocaleString()}</p>
          ))}
        </div>

        {/* APPOINTMENT */}
        <div ref={appointmentRef} className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">Book Appointment</h3>
          <input type="date" className="w-full border p-2 rounded mb-2" value={date} onChange={(e) => setDate(e.target.value)} />
          <input type="time" className="w-full border p-2 rounded mb-2" value={time} onChange={(e) => setTime(e.target.value)} />
          <textarea
  placeholder="Describe your issue..."
  value={issue}
  onChange={(e) => setIssue(e.target.value)}
  className="w-full border rounded p-2 mt-2"
/>

          <button onClick={bookAppointment} className="bg-purple-600 text-white px-4 py-2 rounded">
            Book
          </button>

          <h4 className="mt-4 font-medium">My Appointments</h4>
          {appointments.map((a, i) => (
            <p key={i}>📅 {a.date} ⏰ {a.time} ({a.status})</p>
          ))}
        </div>

        {/* CHAT */}
        <div ref={chatRef} className="bg-white p-5 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-3">AI Support Chat</h3>
          <div className="h-48 overflow-y-auto border p-2 rounded mb-2">
            {chats.map((c, i) => (
              <div key={i}>
                <p><b>You:</b> {c.message}</p>
                <p><b>Bot:</b> {c.response} ({c.risk})</p>
              </div>
            ))}
          </div>

          <input className="w-full border p-2 rounded mb-2" value={message} onChange={(e) => setMessage(e.target.value)} />
          <button onClick={sendMessage} className="bg-indigo-600 text-white px-4 py-2 rounded">
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default Student;
