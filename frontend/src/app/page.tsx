"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import Login from "@/components/Login";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <main className="flex-grow">
      {isAuthenticated ? <Dashboard /> : <Login />}
    </main>
  );
}
