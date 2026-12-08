
import { useEffect, useState } from "react";
import Travora from "./Travora";
import { checkBackend } from "./api";
import "./App.css";

function App() {
  const [backendStatus, setBackendStatus] = useState("checking");

  useEffect(() => {
    checkBackend()
      .then((data) => setBackendStatus(data.status))
      .catch(() => setBackendStatus("error"));
  }, []);

  return (
    <>
      <Travora />

      <div
        style={{
          position: "fixed",
          bottom: "12px",
          right: "12px",
          padding: "8px 12px",
          borderRadius: "8px",
          background: backendStatus === "ok" ? "#dcfce7" : "#f3f4f6",
          color: "#111827",
          fontSize: "12px",
          zIndex: 9999,
        }}
      >
        Backend:{" "}
        {backendStatus === "checking"
          ? "Checking..."
          : backendStatus === "ok"
            ? "Connected"
            : "Connection failed"}
      </div>
    </>
  );
}

export default App;
