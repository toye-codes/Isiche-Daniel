import { SendByte } from "@sendbyte/node";

const apiKey = process.env.SENDBYTE_API_KEY;

if (!apiKey) {
  throw new Error("SENDBYTE_API_KEY is not configured.");
}

export const sendbyte = new SendByte(apiKey);
