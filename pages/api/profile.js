// pages/api/profile.js
import connectDB from "../../lib/db";
import UserProfile from "../../models/UserProfile";

export default async function handler(req, res) {
  await connectDB();

  if (req.method === "POST") {
    try {
      const data = req.body;
      const profile = await UserProfile.create(data);
      res.status(201).json(profile);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  } else if (req.method === "GET") {
    try {
      const profiles = await UserProfile.find({});
      res.status(200).json(profiles);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  } else {
    res.status(405).end(); // Method not allowed
  }
}
