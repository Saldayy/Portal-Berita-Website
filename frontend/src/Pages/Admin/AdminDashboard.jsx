import { useState } from "react";
import KelolaArtikel from "./KelolaArtikel";
import TulisArtikel from "./TulisArtikel";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Dashboard() {
  const [activeSidebar, setActiveSidebar] = useState(0);
  const [activeAction, setActiveAction] = useState(0);
  const [page, setPage] = useState("dashboard");
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [artikelEdit, setArtikelEdit] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      navigate("/admin/login");
    }
  }, []);

  const menuItems = [
    {
      icon: (
        <span className="mr-2 flex items-center">
          <svg width="22" height="28" viewBox="0 0 24 24">
            <g>
              <rect x="3" y="13" width="4" height="6" rx="1" fill="#21D4FD" />
              <rect x="9" y="9" width="4" height="10" rx="1" fill="#3B82F6" />
              <rect x="15" y="6" width="4" height="13" rx="1" fill="#90A4B8" />
              <path
                d="M3 18C6 13 10 10 19 7"
                stroke="#6366f1"
                strokeWidth="2"
                fill="none"
              />
            </g>
          </svg>
        </span>
      ),
      label: "Dashboard",
    },
    { icon: <span className="mr-2">📁</span>, label: "Kelola Artikel" },
    { icon: <span className="mr-2">📝</span>, label: "Tulis Artikel" },
  ];

  const quickActions = [
    {
      icon: (
        <span className="mr-2 flex items-center">
          <img
            alt="Tulis Artikel Baru"
            width={24}
            height={24}
            src="https://img.icons8.com/color/48/news.png"
          />
        </span>
      ),
      label: "Tulis Artikel",
    },
    {
      icon: (
        <span className="mr-2 flex items-center">
          <img
            alt="Kelola Kategori"
            width={24}
            height={24}
            src="https://img.icons8.com/color/48/folder-invoices--v2.png"
          />
        </span>
      ),
      label: "Kelola Artikel",
    },
  ];

  function renderMainContent() {
    if (page === "kelola-artikel")
      return (
        <KelolaArtikel
          onEdit={(artikel) => {
            setArtikelEdit(artikel);
            setPage("tulis-artikel");
          }}
        />
      );

    if (page === "tulis-artikel")
      return <TulisArtikel dataEdit={artikelEdit} />;
    if (page === "pengguna") return <PenggunaPage />;

    return (
      <>
        <header className="flex justify-between items-center mb-6 relative">
          <div className="text-left">
            <h1 className="text-3xl font-bold text-left">Dashboard Overview</h1>
            <p className="text-[#90A4B8] text-left">
              Selamat datang kembali, Admin!
            </p>
          </div>

          {/* Admin User */}
          <div className="relative">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setShowProfileDropdown((prev) => !prev)}
            >
              {/* Avatar Gradient */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-400 flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              {/* Nama Admin */}
              <span className="font-semibold text-sm text-white">
                Admin Portal
              </span>
              {/* Panah ▼ */}
              <span className="text-white text-sm">▼</span>
            </div>
            {showProfileDropdown && <ProfileDropdown />}
          </div>
        </header>

        {/* Statistik */}
        <section className="grid grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={
              <img
                alt="Total Artikel"
                src="https://img.icons8.com/ios-filled/50/ffffff/news.png"
                width={40}
                height={40}
                className="opacity-80"
              />
            }
            label="Total Artikel"
            value="1,247"
            valueColor="text-blue-400"
            change="+12% dari bulan lalu"
            changeColor="text-green-400"
          />
          <StatCard
            icon={
              <img
                alt="Pengunjung Hari Ini"
                src="https://img.icons8.com/ios-filled/50/8b5cf6/conference-call.png"
                width={40}
                height={40}
                className="opacity-80"
              />
            }
            label="Pengunjung Hari Ini"
            value="8,432"
            valueColor="text-green-400"
            change="+5% dari kemarin"
            changeColor="text-green-400"
          />
          <StatCard
            icon={
              <img
                alt="Artikel Baru"
                src="https://img.icons8.com/color/48/news.png"
                width={40}
                height={40}
                className="opacity-80"
              />
            }
            label="Artikel Baru"
            value="156"
            valueColor="text-yellow-400"
            change="-3% dari kemarin"
            changeColor="text-red-400"
          />
          <StatCard
            icon={
              <img
                alt="Artikel Trending"
                src="https://img.icons8.com/ios-filled/50/fa814a/fire-element.png"
                width={40}
                height={40}
                className="opacity-80"
              />
            }
            label="Artikel Trending"
            value="23"
            valueColor="text-purple-400"
            change="+8% dari kemarin"
            changeColor="text-green-400"
          />
        </section>

        {/* Aksi Cepat & Artikel */}
        <section className="grid grid-cols-3 gap-6 flex-1 text-left">
          <div className="col-span-2 bg-[#232B3E] rounded-xl p-6 flex flex-col text-left">
            <h2 className="text-xl font-bold mb-4 text-left">
              Artikel Terbaru
            </h2>
            <ArticleItem
              iconBg="bg-blue-500"
              icon={<span className="text-2xl">📱</span>}
              title="Teknologi AI Terbaru Mengubah Industri"
              time="2 jam yang lalu"
              views="1,234"
            />
            <ArticleItem
              iconBg="bg-green-500"
              icon={<span className="text-2xl">🌍</span>}
              title="Perubahan Iklim dan Dampaknya"
              time="5 jam yang lalu"
              views="892"
            />
            <ArticleItem
              iconBg="bg-purple-500"
              icon={<span className="text-2xl">⚽</span>}
              title="Liga Champions: Hasil Pertandingan Tadi Malam"
              time="1 hari yang lalu"
              views="2,156"
            />
          </div>
          <div className="bg-[#232B3E] rounded-xl p-6 flex flex-col text-left">
            <h2 className="text-xl font-bold mb-4 text-left">Aksi Cepat</h2>
            <div className="flex flex-col gap-4">
              {quickActions.map((action, idx) => (
                <QuickActionButton
                  key={action.label}
                  icon={action.icon}
                  active={activeAction === idx}
                  onClick={() => {
                    setActiveAction(idx);
                    if (action.label === "Kelola Artikel")
                      setPage("kelola-artikel");
                    if (action.label === "Tulis Artikel")
                      setPage("tulis-artikel");
                    if (action.label === "Pengguna") setPage("pengguna");
                  }}
                >
                  {action.label}
                </QuickActionButton>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <div className="fixed inset-0 flex bg-[#181F2A] text-white font-sans text-left">
      <aside className="w-64 bg-[#232B3E] flex flex-col py-8 px-6 text-left">
        <div className="text-left">
          <h2 className="text-2xl font-bold mb-1 text-[#c3d3fa] text-left">
            News Admin
          </h2>
          <p className="text-xs text-[#90A4B8] mb-8 text-left">
            Portal Berita Dashboard
          </p>
        </div>
        <nav className="flex-1 space-y-2">
          {menuItems.map((item, idx) => (
            <NavItem
              key={item.label}
              icon={item.icon}
              active={activeSidebar === idx}
              onClick={() => {
                setActiveSidebar(idx);
                if (item.label === "Kelola Artikel") setPage("kelola-artikel");
                else if (item.label === "Dashboard") setPage("dashboard");
                else if (item.label === "Tulis Artikel")
                  setPage("tulis-artikel");
                else if (item.label === "Pengguna") setPage("pengguna");
              }}
            >
              {item.label}
            </NavItem>
          ))}
        </nav>
      </aside>
      <main className="flex-1 px-10 py-8 flex flex-col overflow-auto text-left">
        {renderMainContent()}
      </main>
    </div>
  );
}

// 🔽 Komponen Dropdown Profil
function ProfileDropdown() {
  return (
    <div className="absolute top-10 right-0 w-64 bg-[#232B3E] border border-[#334155] rounded-xl shadow-lg text-sm z-50 p-4 space-y-4">
      <div>
        <p className="font-bold text-white">Admin Portal</p>
        <p className="text-[#b6c6e3] text-xs">admin@portal.com</p>
        <p className="text-[#64748b] text-xs mt-1">Last login: Just now</p>
      </div>
      <div className="border-t border-[#334155] pt-4 space-y-3">
        <div className="flex items-center gap-2 cursor-pointer hover:text-white text-[#b6c6e3]">
          <span>🧑‍💼</span> <span>Profile Settings</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer hover:text-white text-[#b6c6e3]">
          <span>🔒</span> <span>Change Password</span>
        </div>
      </div>

      <div className="border-t border-[#334155] pt-4">
        <div className="flex items-center gap-2 text-red-500 cursor-pointer hover:underline">
          <span>🚪</span> <span>Logout</span>
        </div>
      </div>
    </div>
  );
}

// 🔸 Komponen Pendukung
function NavItem({ icon, children, active, onClick }) {
  return (
    <div
      className={`flex items-center gap-3 py-2 px-3 rounded-lg cursor-pointer transition font-medium ${
        active ? "bg-[#2563eb] text-white" : "text-[#b6c6e3] bg-transparent"
      }`}
      onClick={onClick}
      style={{ userSelect: "none" }}
      tabIndex={0}
    >
      {icon}
      <span className="truncate text-left">{children}</span>
    </div>
  );
}

function QuickActionButton({ icon, children, active, onClick }) {
  return (
    <button
      type="button"
      className={`w-full flex items-center gap-2 justify-start py-3 px-4 rounded-xl font-semibold transition ${
        active ? "bg-[#2563eb] text-white" : "text-[#b6c6e3] bg-[#334155]"
      }`}
      style={{ userSelect: "none" }}
      onClick={onClick}
      tabIndex={0}
    >
      <span className="flex-shrink-0">{icon}</span>
      <span className="text-left truncate">{children}</span>
    </button>
  );
}

function StatCard({
  icon,
  label,
  value,
  valueColor = "",
  change,
  changeColor,
}) {
  return (
    <div className="bg-[#232B3E] hover:bg-[#2d3a53] border border-transparent hover:border-[#3B82F6] transition-all duration-300 hover:shadow-xl rounded-2xl px-8 py-7 flex flex-col justify-between min-h-[170px] cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="text-lg text-[#b6c6e3] font-medium mb-1 text-left">
            {label}
          </div>
          <div
            className={`text-4xl font-extrabold leading-tight ${valueColor} text-left`}
          >
            {value}
          </div>
        </div>
        <div className="ml-4 flex items-center group-hover:scale-105 transition-transform duration-300">
          {icon}
        </div>
      </div>
      <div className={`text-base ${changeColor} font-medium mt-2 text-left`}>
        {change}
      </div>
    </div>
  );
}

function ArticleItem({ icon, iconBg, title, time, views }) {
  return (
    <div className="flex items-center gap-4 bg-[#293355] rounded-lg p-4 mb-3 text-left">
      <div
        className={`w-12 h-12 flex items-center justify-center rounded-lg ${iconBg}`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0 text-left">
        <div className="font-semibold truncate text-left">{title}</div>
        <div className="text-xs text-[#b6c6e3] truncate text-left">
          Dipublikasi {time} • {views} views
        </div>
      </div>
      <button className="text-blue-400 font-semibold hover:underline whitespace-nowrap text-left">
        Edit
      </button>
    </div>
  );
}
