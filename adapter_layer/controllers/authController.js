import * as AuthService from "../services/authService.js";

export const register = async (req, res, next) => {
  try {
    const body = req.body ?? {};

    if (!body.name && !(body.firstName || body.firstname)) {
      return res.status(400).json({
        success: false,
        message: "Name is required.",
      });
    }

    if (!body.email || !body.password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required.",
      });
    }

    const result = await AuthService.registerUser(body);

    return res.status(201).json({
      success: true,
      message: [{ result: "A new account has been created!" }],
      user: result.user,
      legacySync: {
        success: result.legacySync.success,
        result: {
          ...(result.legacySync.result || {}),
          status: result.legacySync.payload?.status ?? null,
        },
        error: result.legacySync.error,
      },
    });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const body = req.body ?? {};

    if (!body.email || !body.password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required.",
      });
    }

    const { token } = await AuthService.loginUser(body);

    return res.status(200).json({
      success: true,
      message: [{ result: "Login successful!" }, { token }],
    });
  } catch (error) {
    return next(error);
  }
};