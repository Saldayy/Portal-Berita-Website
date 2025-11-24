// src/Pages/Admin/LoginPage.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoginError("");
    setProgress(0);

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoading(false);
        setLoginError(data.message || "Login gagal");
        return;
      }

      // Optional: cek isi respons
      console.log("Login success:", data);

      // Proses loading bar
      let p = 0;
      const interval = setInterval(() => {
        p += 5;
        setProgress(p);
        if (p >= 100) {
          clearInterval(interval);

          // Simpan user dan arahkan ke dashboard
          localStorage.setItem("user", JSON.stringify(data.user));
          setTimeout(() => {
            navigate("/admin/dashboard");
          }, 500); // delay opsional untuk UX
        }
      }, 50);
    } catch (err) {
      setLoading(false);
      setLoginError("Terjadi kesalahan jaringan");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black">
      {loading ? (
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Memuat Dashboard...</h2>
          <p className="text-gray-400 mb-4">Menyiapkan workspace Anda</p>
          <div className="w-64 h-2 bg-gray-700 rounded-full mx-auto overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-3">
            {progress < 100 ? `Memuat... ${progress}%` : "Siap digunakan!"}
          </p>
        </div>
      ) : (
        <form
          className="bg-[#23263a] text-white rounded-2xl shadow-xl p-10 w-full max-w-2xl min-w-[350px] flex flex-col gap-1 text-center"
          onSubmit={handleLogin}
        >
          <h2 className="text-3xl font-extrabold mb-2">Admin Login</h2>
          <div className="text-left mb-2">
            <label htmlFor="email" className="font-medium mb-1 block">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={loginForm.email}
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
              className="w-full mb-4 p-3 bg-[#22253a] text-white border border-[#33375a] rounded-md"
              placeholder="admin@portal.com"
            />
          </div>
          <div className="text-left mb-4">
            <label htmlFor="password" className="font-medium mb-1 block">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={loginForm.password}
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              className="w-full p-3 bg-[#22253a] text-white border border-[#33375a] rounded-md"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-[#3452d6] text-white rounded-md font-bold text-lg mt-3"
          >
            Login
          </button>
          {loginError && (
            <div className="text-[#ff7070] mt-3 text-center">{loginError}</div>
          )}
        </form>
      )}
    </div>
  );
}
