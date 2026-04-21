import connect from "../../config/db.js";
import * as UserModel from "../../Auth_System/Models/UserModel.js";
import { createLegacyStudent } from "../adapters/authAdapter.js";

const normalizeProfile = (body = {}) => {
  const firstName = body.firstName?.trim?.() || body.firstname?.trim?.() || "";
  const lastName = body.lastName?.trim?.() || body.lastname?.trim?.() || "";

  const name =
    body.name?.trim?.() ||
    `${firstName} ${lastName}`.trim();

  const birthdate = body.birthdate || body.dob || null;

  const address = body.address?.trim?.() || "";

  const program =
    body.program?.trim?.() ||
    `${body.course?.trim?.() || ""} ${body.major?.trim?.() || ""}`.trim();

  const studentStatus =
    body.studentStatus?.trim?.() ||
    body.studentstatus?.trim?.() ||
    body.status?.trim?.() ||
    "";

  return {
    name,
    birthdate,
    address,
    program,
    studentStatus,
  };
};

export const registerUser = async (body = {}) => {
  const email = body.email?.trim?.().toLowerCase() || "";
  const password = body.password?.trim?.() || "";
  const userProfile = normalizeProfile(body);

  let conn;

  try {
    conn = await connect();

    const user = await UserModel.createUser(
      userProfile,
      email,
      password,
      conn
    );

    let legacySync = {
      success: false,
      payload: null,
      result: null,
      error: null,
    };

    try {
      const legacyResult = await createLegacyStudent({
        ...body,
        ...userProfile,
      });

      legacySync = {
        success: true,
        payload: legacyResult.payload,
        result: legacyResult.result,
        error: null,
      };
    } catch (error) {
      legacySync = {
        success: false,
        payload: null,
        result: null,
        error: error.message,
      };

      console.warn("Legacy sync failed:", error.message);
    }

    return {
      user,
      legacySync,
    };
  } finally {
    if (conn) conn.release();
  }
};

export const loginUser = async (body = {}) => {
  const email = body.email?.trim?.().toLowerCase() || "";
  const password = body.password?.trim?.() || "";

  let conn;

  try {
    conn = await connect();
    const token = await UserModel.login(email, password, conn);

    return { token };
  } finally {
    if (conn) conn.release();
  }
};