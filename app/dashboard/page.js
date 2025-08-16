"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", skills: "", github: "" });
  const [showPopup, setShowPopup] = useState(false);
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    if (token) {
      axios.get("/api/profile", { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setProfile(res.data));
    }
  }, [token]);

  const saveProfile = async () => {
    const res = await axios.post("/api/profile", form, { headers: { Authorization: `Bearer ${token}` } });
    setProfile(res.data);
    setShowPopup(true);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center p-6 flex justify-center items-start"
      style={{ backgroundImage: "url(https://wallpapers.com/images/hd/solid-grey-background-with-lighting-5syi2eo8uj4gmvry.jpg)" }}
    >
      {/* Card with bigger size, white bg, black text */}
      <div className="w-full max-w-5xl bg-white p-10 rounded-lg shadow-2xl border-2 border-black text-black mt-10">

        <h1 className="text-4xl font-bold mb-6 text-center">CREATE YOUR RESUME</h1>

        {/* Form */}
        <div className="space-y-4">
          <input
            className="border p-4 w-full rounded text-black"
            placeholder="Name"
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="border p-4 w-full rounded text-black"
            placeholder="Email"
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
          <input
            className="border p-4 w-full rounded text-black"
            placeholder="Skills (comma separated)"
            onChange={e => setForm({ ...form, skills: e.target.value.split(",") })}
          />
          <input
            className="border p-4 w-full rounded text-black"
            placeholder="GitHub Link"
            onChange={e => setForm({ ...form, github: e.target.value })}
          />
          <button
            className="bg-black text-white px-8 py-4 rounded mt-3 w-full font-bold text-lg"
            onClick={saveProfile}
          >
            Save
          </button>
        </div>

        {/* Popup Preview */}
        {showPopup && profile && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-2/5 relative text-black">
              <button
                className="absolute top-2 right-2 text-black font-bold text-xl"
                onClick={() => setShowPopup(false)}
              >
                ✕
              </button>
              {profile.image && (
                <img
                  src={profile.image}
                  alt="Profile"
                  className="w-40 h-40 object-cover rounded-full border-2 border-black mb-4 mx-auto"
                />
              )}
              <h2 className="text-2xl font-bold text-center">{profile.name}</h2>
              <p className="text-center mt-2">Email: {profile.email}</p>
              <p className="text-center mt-2">Skills: {profile.skills?.join(", ")}</p>
              <a className="text-blue-600 block text-center mt-4" href={profile.github} target="_blank">GitHub</a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
