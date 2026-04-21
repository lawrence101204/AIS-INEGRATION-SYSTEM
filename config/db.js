import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || process.env.HOST || "localhost",
  user: process.env.DB_USER || process.env.USER || "root",
  password: process.env.DB_PASSWORD || process.env.DBPASSWORD || "",
  database: process.env.DB_NAME || process.env.DATABASE,
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const connect = async () => pool.getConnection();
export { pool };
export default connect;
