import React, { useState } from "react";
import {
  Settings,
  LogOut,
  Clock,
  Package,
  CheckCircle,
  TrendingUp,
  FileText,
  Plus,
} from "lucide-react";

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("pending");

  const stats = [
    {
      label: "Pending Orders",
      value: 1,
      color: "orange",
      icon: Clock,
      bgColor: "bg-orange-50",
      textColor: "text-orange-500",
      borderColor: "border-orange-500",
    },
    {
      label: "Active Orders",
      value: 1,
      color: "blue",
      icon: Package,
      bgColor: "bg-blue-50",
      textColor: "text-blue-500",
      borderColor: "border-blue-500",
    },
    {
      label: "Completed",
      value: 0,
      color: "green",
      icon: CheckCircle,
      bgColor: "bg-green-50",
      textColor: "text-green-500",
      borderColor: "border-green-500",
    },
    {
      label: "Total Earnings",
      value: "₹0",
      color: "amber",
      icon: TrendingUp,
      bgColor: "bg-amber-50",
      textColor: "text-amber-600",
      borderColor: "border-amber-100",
    },
  ];

  const services = [
    { name: "Shirt (Wash & Iron)", price: "₹20" },
    { name: "Trouser (Wash & Iron)", price: "₹30" },
    { name: "T-Shirt (Wash & Iron)", price: "₹15" },
    { name: "Jeans (Wash & Iron)", price: "₹40" },
  ];

  return (
    <div className="bg-[#FDFCF6] min-h-screen">
      {/* Header */}
      <header className="bg-[#FBBF24] px-6 pt-8 pb-8 mb-20 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <img src="/SpotlessWashAppIcon.png" alt="SpotlessWashAppIcon" />
            </div>
            <div>
              <h1 className="text-white text-xl font-bold leading-tight">
                Vendor Dashboard
              </h1>
              <p className="text-white/80 text-sm">SparkleClean Laundry</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
              <Settings size={24} />
            </button>
            <button className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors">
              <LogOut size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 -mt-6 pb-8 space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`bg-white p-4 rounded-2xl shadow-sm border-l-4 ${stat.borderColor} flex justify-between items-center`}
              >
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    {stat.label}
                  </p>
                  <p className={`text-3xl font-bold ${stat.textColor} mt-1`}>
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center`}
                >
                  <Icon className={stat.textColor} size={24} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Management */}
        <section className="bg-white p-5 rounded-3xl shadow-sm">
          <h2 className="text-gray-800 font-bold mb-4">Order Management</h2>
          <div className="flex p-1 bg-gray-100 rounded-xl">
            <button
              onClick={() => setActiveTab("pending")}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "pending"
                  ? "bg-white shadow-sm text-gray-800"
                  : "text-gray-500"
              }`}
            >
              Pending (1)
            </button>
            <button
              onClick={() => setActiveTab("active")}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "active"
                  ? "bg-white shadow-sm text-gray-800"
                  : "text-gray-500"
              }`}
            >
              Active (1)
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === "completed"
                  ? "bg-white shadow-sm text-gray-800"
                  : "text-gray-500"
              }`}
            >
              Completed (0)
            </button>
          </div>
          <div className="mt-4 flex flex-col items-center justify-center py-8 border-2 border-dashed border-gray-100 rounded-2xl">
            <FileText className="text-gray-300 mb-2" size={48} />
            <p className="text-gray-400 text-sm">Select a tab to view orders</p>
          </div>
        </section>

        {/* My Services */}
        <section className="bg-white p-5 rounded-3xl shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-gray-800 font-bold">My Services</h2>
            <button className="flex items-center bg-[#FBBF24] text-white px-3 py-1.5 rounded-xl text-sm font-semibold shadow-sm hover:bg-[#F59E0B] active:scale-95 transition-transform">
              <Plus size={16} className="mr-1" />
              Add Service
            </button>
          </div>
          <div className="space-y-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    {service.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    Your price:{" "}
                    <span className="font-semibold text-gray-700">
                      {service.price}
                    </span>
                  </p>
                </div>
                <button className="px-4 py-1.5 border border-gray-200 text-xs font-bold text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                  Edit
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
