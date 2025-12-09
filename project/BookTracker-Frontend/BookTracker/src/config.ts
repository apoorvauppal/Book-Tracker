import { Platform } from "react-native";

const LOCALHOST =
  Platform.OS === "android"
    ? "http://10.0.2.2:3000"
    : "http://192.168.1.159:3000";

export const BASE_URL =
"https://legendary-cod-69rjj457j44r3r9p4-4040.app.github.dev/";