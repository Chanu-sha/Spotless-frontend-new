import React, { useState } from 'react';
import { LayoutDashboard, LogOut, Store, Users, CreditCard, TrendingUp, Star } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('approved');

  const stats = [
    {
      label: 'Total Vendors',
      value: 4,
      sublabel: '4 approved',
      sublabelColor: 'text-emerald-500',
      icon: Store,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
      borderColor: 'border-purple-500'
    },
    {
      label: 'Total Orders',
      value: 2,
      sublabel: '2 completed',
      sublabelColor: 'text-blue-500',
      icon: Users,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-500'
    },
    {
      label: 'Platform Revenue',
      value: '₹40',
      sublabel: 'From completed orders',
      sublabelColor: 'text-slate-400',
      icon: CreditCard,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      borderColor: 'border-emerald-500'
    },
    {
      label: 'Commission Rate',
      value: '15%',
      sublabel: '+ ₹5 platform fee',
      sublabelColor: 'text-slate-400',
      icon: TrendingUp,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-500'
    }
  ];

  const vendors = [
    {
      name: 'SparkleClean Laundry',
      location: 'Bhubaneswar, Kharavel Nagar',
      rating: 4.8,
      services: 6,
      hasDelivery: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZcDY_B4E4uMOFmjNdOXYyUso-0X2QIiFlIkLQqb1997flwf7tyHU3uWNtbSz3oN9JLf3Y3ztduDNVPAL7sDlJvF7paCUysb1xPkikulZuNeljl9pur0RcvkRA78zfTqgSHBvDvxFgBmvXQWxScGXhF1dkMVHjaSVGHuQ6qwPeKSD6nxD0yZntG6IgLH3MjAOf00gvR8Ai4_aoHqPTs8APFaz29Qxb--8EmNM-7NR0q4m6gnnaWntC8d5NqV7ZZfsmUwdrn8ghDHS5'
    },
    {
      name: 'FreshWash Express',
      location: 'Bhubaneswar, Saheed Nagar',
      rating: 4.6,
      services: 8,
      hasDelivery: false,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAwRqtA1BWj4eBxP66d6xNrJ0euhzk_wY1lunxNubE-KXT8RAQQo92kSYGaUaKCscLJ1c20Kkvto3swnLAYN5NPAD7I7OFfiXNZhRoNkvJjg12NyKidHGZhxvD3mUFmTomkj824DipnrQ5xdwOA_5c3AeD0B8lSgkgMDHjhbZvmfW90uAESqp4g1TMDLiE5-fjD_427ot9DmyW-cSXl7gIKNJR8kbXEzmUUpiNZIJB051JTwl7HxZavDNT54wuebOEVmXkM44_H7XIM'
    },
    {
      name: 'QuickDry Laundry Service',
      location: 'Bhubaneswar, Jayadev Vihar',
      rating: 4.9,
      services: 6,
      hasDelivery: true,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv16DIdENB2pnB_dNkUzwTVSl4lkSuZwyHlYWFTdO17cgx9u0MG81Obq6N15QGLaBvt2fTA2xtOOuWJ2-kZqL-2ot-n0sgA8TMNZpBQMQKBPHa_Ve_wzXX0kVlIpor4n8KarUeDrB84TJb_Jqcvj2aFnwQMQhWCiSntgnmAiqbmggxtbWml7ifqe-uQy6kn3gmDDviMEEp7O7quAQq07Euh0S9aIXBpsrrWJQO4drH3mWVKuj8tNygLQNfdxA4j_BZCAdmWZstF_4Y'
    }
  ];

  const orders = [
    {
      id: 'ORD1704567890123',
      vendor: 'SparkleClean Laundry',
      customer: 'Rahul Kumar',
      paid: '₹120',
      vendorAmount: '₹100',
      platformAmount: '₹20'
    },
    {
      id: 'ORD1704567123456',
      vendor: 'FreshWash Express',
      customer: 'Priya Singh',
      paid: '₹160',
      vendorAmount: '₹140',
      platformAmount: '₹20'
    }
  ];

  return (
    <div className="bg-[#F8F9FD] min-h-screen pb-10">
      {/* Header */}
      <header className="bg-[#D91E8B] pt-12 pb-6 px-5  shadow-lg sticky top-0 z-50">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <img src="/SpotlessWashAppIcon.png" alt="SpotlessWashAppIcon" />
            </div>
            <div>
              <h1 className="text-white font-bold text-xl leading-tight">Admin Dashboard</h1>
              <p className="text-white/80 text-xs font-medium uppercase tracking-wider">Platform Management</p>
            </div>
          </div>
          <button className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:bg-white/30 transition-colors">
            <LogOut size={20} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 mt-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`bg-white p-4 rounded-2xl border-l-4 ${stat.borderColor} shadow-sm flex justify-between items-center`}
              >
                <div>
                  <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
                  <p className={`${stat.sublabelColor} text-xs font-semibold mt-1`}>{stat.sublabel}</p>
                </div>
                <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center ${stat.iconColor}`}>
                  <Icon size={24} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Revenue Breakdown */}
        <section className="bg-white p-5 rounded-[24px] shadow-sm">
          <h2 className="text-slate-800 font-bold text-lg mb-4">Revenue Breakdown</h2>
          <div className="space-y-3">
            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="text-purple-700 text-sm font-semibold">Hidden Commission</p>
              <p className="text-2xl font-bold text-purple-800">₹30</p>
              <p className="text-purple-600/70 text-[10px] mt-1">15% on vendor services (not visible to users)</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-blue-700 text-sm font-semibold">Platform Fees</p>
              <p className="text-2xl font-bold text-blue-800">₹10</p>
              <p className="text-blue-600/70 text-[10px] mt-1">₹5 per order (visible to customers)</p>
            </div>
            <div className="bg-emerald-50 p-4 rounded-xl">
              <p className="text-emerald-700 text-sm font-semibold">Total Platform Revenue</p>
              <p className="text-2xl font-bold text-emerald-800">₹40</p>
              <p className="text-emerald-600/70 text-[10px] mt-1">Commission + Fees</p>
            </div>
          </div>
        </section>

        {/* Vendor Management */}
        <section className="bg-white p-5 rounded-[24px] shadow-sm">
          <h2 className="text-slate-800 font-bold text-lg mb-4">Vendor Management</h2>
          <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
            <button
              onClick={() => setActiveTab('approved')}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
                activeTab === 'approved'
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Approved (4)
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex-1 py-2 text-sm font-medium transition-all ${
                activeTab === 'pending'
                  ? 'bg-white text-slate-800 shadow-sm'
                  : 'text-slate-500'
              }`}
            >
              Pending (0)
            </button>
          </div>
          <div className="space-y-4">
            {vendors.map((vendor, index) => (
              <div key={index} className="p-4 border border-slate-100 rounded-2xl">
                <div className="flex gap-4">
                  <img
                    alt={vendor.name}
                    className="w-16 h-16 rounded-xl object-cover bg-slate-100"
                    src={vendor.image}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 leading-tight">{vendor.name}</h3>
                    <p className="text-slate-400 text-xs font-medium">{vendor.location}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="bg-yellow-50 text-yellow-600 text-[10px] px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                        <Star size={12} fill="currentColor" /> {vendor.rating}
                      </span>
                      <span className="bg-slate-50 text-slate-500 text-[10px] px-2 py-0.5 rounded-full font-medium">
                        {vendor.services} services
                      </span>
                      {vendor.hasDelivery && (
                        <span className="bg-slate-50 text-slate-500 text-[10px] px-2 py-0.5 rounded-full font-medium">
                          Pickup & Delivery
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 py-2 text-xs font-bold text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    View Details
                  </button>
                  <button className="flex-1 py-2 text-xs font-bold text-red-500 border border-red-100 rounded-lg bg-red-50/50 hover:bg-red-50 transition-colors">
                    Suspend
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}