import React, { useState, useRef, useEffect } from "react";
import {
  FileText,
  Search,
  LayoutGrid,
  List,
  User,
  ChevronDown,
  Mail,
  Hash,
  Calendar,
  LogOut,
} from "lucide-react";

export default function Navbar({
  user,
  onLogout,
  searchQuery = "",
  onSearchChange = () => {},
  viewMode = "grid",
  onViewModeChange = () => {},
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking anywhere outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FAF8F5]/90 backdrop-blur-md border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
            <FileText size={20} />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-800">
            Pastel<span className="text-violet-600">Notes</span>
          </span>
        </div>

        {/* Center: Pill Search Bar */}
        <div className="flex-1 max-w-md hidden sm:block">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search your notes..."
              className="w-full pl-10 pr-10 py-2 text-sm text-slate-800 bg-white border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300 transition placeholder:text-slate-400"
            />
            <span className="absolute right-3 text-xs text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded-md">
              /
            </span>
          </div>
        </div>

        {/* Right: View Toggle + Profile Dropdown */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Grid / List Toggle */}
          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1">
            <button
              type="button"
              onClick={() => onViewModeChange("grid")}
              title="Grid view"
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                viewMode === "grid"
                  ? "bg-violet-100 text-violet-700"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("list")}
              title="List view"
              className={`p-1.5 rounded-lg transition cursor-pointer ${
                viewMode === "list"
                  ? "bg-violet-100 text-violet-700"
                  : "text-slate-400 hover:text-slate-700"
              }`}
            >
              <List size={16} />
            </button>
          </div>

          {/* Profile Icon & Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 p-1 rounded-full hover:bg-violet-50 transition cursor-pointer"
              aria-label="Open profile menu"
            >
              <div className="w-9 h-9 rounded-full bg-violet-100 border border-violet-200 text-violet-700 flex items-center justify-center">
                <User size={18} />
              </div>
              <ChevronDown
                size={14}
                className={`text-slate-500 transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-4 z-50">
                {/* User Header */}
                <div className="flex items-center gap-3 pb-3 mb-3 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
                    <User size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-slate-800 truncate">
                      {user.user_name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2.5 mb-4 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Hash size={14} className="text-violet-500 shrink-0" />
                    <span>
                      User ID:{" "}
                      <strong className="text-slate-800">{user.userId}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Mail size={14} className="text-violet-500 shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Calendar size={14} className="text-violet-500 shrink-0" />
                    <span>
                      Joined:{" "}
                      <strong className="text-slate-800">
                        {new Date(user.created_at).toLocaleDateString()}
                      </strong>
                    </span>
                  </div>
                </div>

                {/* Logout */}
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-900 rounded-xl transition cursor-pointer"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}