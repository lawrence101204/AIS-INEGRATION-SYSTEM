import validator from "validator";
import bcrypt from "bcryptjs";
import tokenGenerator from "../utils/tokenGenerator.js";
import generateException from "../utils/exceptionGenerator.js";

const getUser = async (id, conn) => {
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId < 1) {
    const error = new TypeError("Invalid id");
    error.statusCode = 400;
    throw error;
  }

  const [rows] = await conn.query("SELECT * FROM user WHERE id = ?", [userId]);
  return rows[0];
};

export const createUser = async (userProfile, email, password, conn) => {
  const name = userProfile?.name?.trim?.() || "";
  const normalizedEmail = email?.trim?.().toLowerCase() || "";
  const normalizedPassword = password?.trim?.() || "";

  const birthdate = userProfile?.birthdate || null;
  const address = userProfile?.address?.trim?.() || null;
  const program = userProfile?.program?.trim?.() || null;
  const studentstatus = userProfile?.studentStatus?.trim?.() || null;

  if (!name || !normalizedEmail || !normalizedPassword) {
    const error = new TypeError("Name, Email and Password are required.");
    error.statusCode = 400;
    throw error;
  }

  if (!validator.isEmail(normalizedEmail)) {
    const error = new TypeError("Invalid email address.");
    error.statusCode = 400;
    throw error;
  }

  if (normalizedPassword.length < 4) {
    const error = new TypeError("Password must be at least 4 characters.");
    error.statusCode = 400;
    throw error;
  }

  const [existingUser] = await conn.query(
    "SELECT email FROM user WHERE email = ?",
    [normalizedEmail]
  );

  if (existingUser.length > 0) {
    const error = new Error(`The email ${normalizedEmail} is already used.`);
    error.statusCode = 400;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(normalizedPassword, 10);

  const [result] = await conn.query(
    `INSERT INTO user (name, email, password, birthdate, address, program, studentstatus)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, normalizedEmail, hashedPassword, birthdate, address, program, studentstatus]
  );

  return {
    id: result.insertId,
    name,
    email: normalizedEmail,
    birthdate,
    address,
    program,
    studentstatus,
  };
};

export const login = async (email, password, conn) => {
  const normalizedEmail = email?.trim?.().toLowerCase() || "";
  const normalizedPassword = password?.trim?.() || "";

  if (!normalizedEmail || !normalizedPassword) {
    const error = new Error("Email and Password are required.");
    error.statusCode = 400;
    throw error;
  }

  const [rows] = await conn.query(
    "SELECT * FROM user WHERE email = ?",
    [normalizedEmail]
  );

  if (rows.length === 0) {
    const error = new Error(`An account with email: ${normalizedEmail} does not exist.`);
    error.statusCode = 404;
    throw error;
  }

  const user = rows[0];
  const isMatch = await bcrypt.compare(normalizedPassword, user.password);

  if (!isMatch) {
    const error = new Error("Incorrect password");
    error.statusCode = 401;
    throw error;
  }

  return tokenGenerator(user.id);
};

export const doesUserExist = async (id = -1, conn) => {
  const userId = Number(id);

  if (!Number.isInteger(userId) || userId < 1) {
    generateException("TypeError", "Invalid user id.", 400);
  }

  const user = await getUser(userId, conn);

  if (!user) {
    generateException("Error", "User not found.", 404);
  }

  return true;
};