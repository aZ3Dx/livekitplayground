import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function encodeMessage<T>(msg: T): Uint8Array {
  return textEncoder.encode(JSON.stringify(msg));
}

export function decodeMessage<T>(data: Uint8Array): T {
  return JSON.parse(textDecoder.decode(data)) as T;
}
