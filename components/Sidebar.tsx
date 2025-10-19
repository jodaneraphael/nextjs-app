"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  Settings,
  User,
  Menu,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false); // For dropdown "Products"
  const [collapsed, setCollapsed] = useState(false); // For sidebar collapse

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } bg-white shadow-lg p-4 flex flex-col transition-width duration-300`}
    >
      {/* Top: toggle button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mb-6 p-2 rounded hover:bg-gray-100 flex items-center justify-center"
      >
        <Menu size={20} />
      </button>

      {/* Sidebar Title */}
      {!collapsed && (
        <h1 className="text-2xl font-bold mb-6 text-blue-600">My Dashboard</h1>
      )}

      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        <Link
          href="/dashboard"
          className="flex items-center text-gray-500 gap-2 p-2 rounded hover:bg-gray-100"
        >
          <LayoutDashboard size={20} />
          {!collapsed && "Dashboard"}
        </Link>

        <Link
          href="/dashboard/settings"
          className="flex items-center text-gray-500 gap-2 p-2 rounded hover:bg-gray-100"
        >
          <Settings size={20} />
          {!collapsed && "Settings"}
        </Link>

        <Link
          href="/dashboard/profile"
          className="flex items-center text-gray-500 gap-2 p-2 rounded hover:bg-gray-100"
        >
          <User size={20} />
          {!collapsed && "Profile"}
        </Link>

        {/* Products Dropdown */}
        <div>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center text-gray-500 justify-between w-full p-2 rounded hover:bg-gray-100"
          >
            <span className="flex items-center gap-2">
              🛒
              {!collapsed && "Products"}
            </span>
            {!collapsed &&
              (open ? <ChevronDown size={16} /> : <ChevronRight size={16} />)}
          </button>

          {open && !collapsed && (
            <div className="ml-4 space-y-2">
              <Link
                href="/dashboard/products/pet"
                className="text-sm block p-2 text-gray-500 rounded hover:bg-gray-100"
              >
                🐶 Pet
              </Link>
              <Link
                href="/dashboard/products/fruit"
                className="text-sm block p-2 text-gray-500 rounded hover:bg-gray-100"
              >
                🍎 Fruit
              </Link>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}
