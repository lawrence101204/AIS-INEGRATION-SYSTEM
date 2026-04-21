import jwt from "jsonwebtoken";

const tokenGenerator = (id) => {
  if (!process.env.SECRET) {
    const error = new Error("SECRET is not configured in the environment.");
    error.statusCode = 500;
    throw error;
  }

  return jwt.sign({ id }, process.env.SECRET, { expiresIn: "7d" });
};

export default tokenGenerator;
