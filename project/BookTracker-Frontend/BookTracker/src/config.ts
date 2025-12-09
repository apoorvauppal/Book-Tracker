import { Platform } from "react-native";

const LOCALHOST =
  Platform.OS === "android"
    ? "http://10.0.2.2:3000"
    : "http://192.168.1.159:3000";

export const BASE_URL =
  "https://ubiquitous-space-rotary-phone-v6gxxqr7xqjwcpq56-3000.app.github.dev";
