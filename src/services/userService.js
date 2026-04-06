const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const { AppError } = require("../errors/AppError");
const { toUserDTO } = require("../dtos/userDto");

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET;
const VALID_REGISTER_ROLES = ["coordinator", "principal", "co-researcher"];

async function register(body) {
  const { name, email, password, role } = body || {};

  if (
    name === undefined ||
    email === undefined ||
    password === undefined ||
    String(name).trim() === "" ||
    String(email).trim() === "" ||
    String(password) === ""
  ) {
    throw new AppError(400, "Name, email, and password are required.");
  }

  if (role !== undefined && role !== null && !VALID_REGISTER_ROLES.includes(role)) {
    throw new AppError(400, `Role must be one of: ${VALID_REGISTER_ROLES.join(", ")}.`);
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new AppError(409, "User already exists with this email.");
  }

  const hashedPassword = await bcrypt.hash(String(password), SALT_ROUNDS);

  try {
    await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      ...(role !== undefined && role !== null && { role }),
    });
  } catch (err) {
    if (err.code === 11000) {
      throw new AppError(409, "User already exists with this email.");
    }
    throw err;
  }
}

async function login(body) {
  const { email, password } = body || {};

  if (
    email === undefined ||
    password === undefined ||
    String(email).trim() === "" ||
    String(password) === ""
  ) {
    throw new AppError(400, "Email and password are required.");
  }

  const normalizedEmail = String(email).trim().toLowerCase();
  const user = await User.findOne({ email: normalizedEmail });
  if (!user) {
    throw new AppError(401, "Invalid email or password.");
  }

  const isMatch = await bcrypt.compare(String(password), user.password);
  if (!isMatch) {
    throw new AppError(401, "Invalid email or password.");
  }

  if (!JWT_SECRET) {
    throw new AppError(500, "Server configuration error");
  }

  const token = jwt.sign({ userId: user._id.toString() }, JWT_SECRET, {
    expiresIn: "7d",
  });

  return { token, user: toUserDTO(user) };
}

module.exports = { register, login };
