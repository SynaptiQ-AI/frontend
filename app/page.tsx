"use client";

import { useEffect, useState } from "react";
import { fetchStatus } from "./lib/api";

export default function Home() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetchStatus().then((data) => {
      setStatus(data.status);
    });
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Synapti-Q Frontend</h1>
        <p className="text-xl">
          Backend status: <span className="text-green-400">{status}</span>
        </p>
      </div>
    </main>
  );
}
