"use client";
import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Users, ShoppingBag, DollarSign, Activity } from "lucide-react";

export default function Page() {
  const [data] = useState([
    { name: "Jan", sales: 400 },
    { name: "Feb", sales: 300 },
    { name: "Mar", sales: 500 },
    { name: "Apr", sales: 200 },
    { name: "May", sales: 450 },
  ]);

  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Users"
          value="1,024"
          icon={<Users className="text-blue-500" size={24} />}
        />
        <StatCard
          title="Orders"
          value="234"
          icon={<ShoppingBag className="text-green-500" size={24} />}
        />
        <StatCard
          title="Revenue"
          value="$12,340"
          icon={<DollarSign className="text-yellow-500" size={24} />}
        />
        <StatCard
          title="Active Sessions"
          value="89"
          icon={<Activity className="text-red-500" size={24} />}
        />
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Monthly Sales
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">
          Recent Activity
        </h3>
        <ul className="space-y-3">
          <ActivityItem text="New user registered" time="2 mins ago" />
          <ActivityItem text="Order #1234 completed" time="15 mins ago" />
          <ActivityItem text="Revenue target reached" time="1 hr ago" />
          <ActivityItem text="User feedback received" time="3 hrs ago" />
        </ul>
      </div>

      <div className="space-y-3 rounded-xl shadow p-5 hover:shadow-lg">
        <h2 className="">New features here!</h2>
      </div>
    </div>
  );
}

/* --- Subcomponents --- */

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
      <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
      <div>
        <h4 className="text-gray-500 text-sm">{title}</h4>
        <p className="text-xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}

function ActivityItem({ text, time }: { text: string; time: string }) {
  return (
    <li className="flex justify-between text-gray-600">
      <span>{text}</span>
      <span className="text-sm text-gray-400">{time}</span>
    </li>
  );
}
