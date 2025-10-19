"use client";

import { Search } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      {/* Search bar */}
      <div className="relative w-1/4">
        <Search className="absolute left-2 top-2.5 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full pl-8 pr-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring focus:ring-blue-300"
        />
      </div>

      {/* Right section (User avatar / buttons) */}
      <div className="flex items-center gap-4">
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          + Add New
        </button>
        <div className="w-8 h-8 rounded-full bg-gray-300" />
      </div>
      
    </header>
  );
}
