import connectDB from "../../../lib/db";
import User from "../../../models/User";
import bcrypt from "bcrypt";

export default async function handler(req, res) {
  await connectDB();
  if (req.method !== "POST") return res.status(405).end();

  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ email, password: hashed });
    res.status(201).json({ message: "Registered", userId: user._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
