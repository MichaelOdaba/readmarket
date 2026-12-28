import { Request, Response, NextFunction } from "express";
import admin from "firebase-admin";
import { AuthenticatedUser } from "../types/user.types.js";

const SESSION_MAX_AGE_SECONDS = 3 * 24 * 60 * 60;

export async function verifyFirebaseToken(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer "))
    return res.status(401).json({ error: "Missing token" });

  const idToken = authHeader.split(" ")[1];
  try {
    const decoded = await admin.auth().verifyIdToken(idToken);
    const authTime =
      typeof decoded.auth_time === "number" ? decoded.auth_time : null;

    if (
      authTime === null ||
      Date.now() / 1000 - authTime > SESSION_MAX_AGE_SECONDS
    ) {
      return res.status(401).json({
        code: "SESSION_EXPIRED",
        error: "Session expired",
      });
    }

    // log("Decoded token:", decoded); // Log the decoded token for debugging
    // // attach as needed
    (req as AuthenticatedUser).user = decoded;
    return next();
  } catch (err) {
    console.error("Error verifying Firebase token:", err); // Log the error for debugging

    return res.status(401).json({ error: "Invalid token" });
  }
}
