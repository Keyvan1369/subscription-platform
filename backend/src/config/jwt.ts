import "dotenv/config";

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is not defined");
}

export const JWT_SECRET = jwtSecret;
export const JWT_EXPIRES_IN = "15m";