import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { createClient } from "next-sanity";

function getAuthToken() {
  try {
    const configPath = path.join(os.homedir(), ".config", "sanity", "config.json");
    if (fs.existsSync(configPath)) {
      const cfg = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      return cfg.authToken;
    }
  } catch (e) {
    console.error("Error reading token:", e.message);
  }
  return null;
}

const token = getAuthToken();
console.log("Found token:", Boolean(token));

if (token) {
  const client = createClient({
    projectId: "3stq5epp",
    dataset: "production",
    apiVersion: "2025-08-15",
    useCdn: false,
    token,
  });

  client.fetch('*[_type == "athlete"][0..1]{ _id, name }').then((res) => {
    console.log("Authenticated query success:", res);
  }).catch((err) => {
    console.error("Auth error:", err.message);
  });
}

