// ================================
// src/components/UserDashboard.jsx
// ================================
import React from "react";
import {
  Search,
  Filter,
  MapPin,
  Star,
  Truck,
  WashingMachine,
  ShoppingBag,
  User,
  LogOut,
  Info,
} from "lucide-react";

import "../animations/userdashboard-animations.css";

const vendors = [
  {
    id: 1,
    name: "SparkleClean Laundry",
    rating: 4.8,
    reviews: 245,
    distance: "0.8 km away",
    area: "Kharavel Nagar",
    price: 17,
    tags: ["Pickup & Delivery", "Self Service"],
    badge: "Free Pickup & Delivery",
    image: "https://images.unsplash.com/photo-1581579185169-1c7d1c2f7c55",
  },
  {
    id: 2,
    name: "FreshWash Express",
    rating: 4.6,
    reviews: 189,
    distance: "1.2 km away",
    area: "Saheed Nagar",
    price: 14,
    tags: ["Delivery Only"],
    image: "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1",
  },
  {
    id: 3,
    name: "QuickDry Laundry Service",
    rating: 4.9,
    reviews: 312,
    distance: "2.1 km away",
    area: "Jayadev Vihar",
    price: 18,
    tags: ["Pickup & Delivery"],
    badge: "Free Pickup & Delivery",
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60",
  },
  {
    id: 4,
    name: "BlueSky Cleaners",
    rating: 4.5,
    reviews: 156,
    distance: "1.5 km away",
    area: "Patia",
    price: 16,
    tags: ["Self Service"],
    image: "https://images.unsplash.com/photo-1582738412145-bb1d0dbf7a65",
  },
];

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 animate-dashboard-fade-in">
      {/* Header */}
      <header className="relative bg-blue-600 text-white p-6 overflow-hidden animate-dashboard-slide-down">
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-blue-400 rounded-full opacity-30 animate-dashboard-float" />
        <div className="absolute -bottom-24 -left-12 w-40 h-40 bg-blue-500 rounded-full opacity-20 animate-dashboard-float" />

        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div className="bg-white p-2 w-14  animate-dashboard-bounce-in">
              <img src="/SpotlessWashAppIcon.png" alt="SpotlessWashAppIcon" />
            </div>
            <div className="flex gap-4">
              <ShoppingBag />
              <User />
              <LogOut />
            </div>
          </div>

          <h1 className="text-3xl font-bold">Compare. Choose. Wash Smart.</h1>
          <p className="text-blue-200 mt-1">
            Your City. Your Laundry. Your Choice.
          </p>

          <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-blue-500/40 animate-dashboard-pulse">
            <MapPin size={16} /> Bhubaneswar, Odisha
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="-mt-10 p-6 bg-slate-100  rounded-t-3xl">
        {/* Search */}
        <div className="flex gap-3 mb-6 bg-white shadow-2xl border-1 border-gray-300 py-3 px-5 rounded-xl animate-dashboard-slide-up">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              placeholder="Search laundry services..."
              className="w-full pl-10 pr-4 py-3 rounded-lg border-1 border-gray-300 bg-gray-100 "
            />
          </div>
          <button className="p-3 rounded-lg border-1 border-gray-300 bg-white ">
            <Filter />
          </button>
        </div>

        {/* Transparent Pricing Info */}
        <div
          className="relative mb-6 overflow-hidden rounded-2xl 
          bg-gradient-to-r from-yellow-50 to-yellow-100
          shadow-xl"
        >
          {/* Left accent border */}
          <div className="absolute left-0 top-0 h-full w-2 bg-yellow-400 " />

          <div className="flex items-start gap-4 p-5 pl-8">
            {/* Icon */}
            <div
              className="flex-shrink-0 w-9 h-9 rounded-3xl 
             bg-yellow-400  
              flex items-center justify-center"
            >
              <Info className="w-5 h-5 text-white" />
            </div>

            {/* Text */}
            <div>
              <h2 className="font-semibold text-blue-700 ">
                Transparent Pricing
              </h2>
              <p className="text-sm mt-1 text-gray-700  leading-snug">
                All prices include service charges. Only a small platform fee of
                ₹5 is added at checkout. No hidden costs!
              </p>
            </div>
          </div>
        </div>

        {/* Vendors */}
        <div className="space-y-6">
          {vendors.map((v, i) => (
            <div
              key={v.id}
              className={`bg-white  rounded-xl overflow-hidden border-1 border-gray-300 shadow-sm animate-dashboard-card-enter dashboard-delay-${
                (i + 1) * 100
              } dashboard-hover-lift`}
            >
              <div className="relative">
                <img src={v.image} className="h-40 w-full object-cover" />
                {v.badge && (
                  <span className="absolute top-3 right-3 px-3 py-1 text-xs font-semibold bg-yellow-400 rounded-full animate-dashboard-glow">
                    {v.badge}
                  </span>
                )}
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">{v.name}</h3>
                  <div className="flex items-center gap-1 text-sm bg-slate-100  px-2 py-1 rounded">
                    <Star
                      size={14}
                      className="text-yellow-500 fill-yellow-500"
                    />
                    <span>{v.rating}</span>
                    <span className="text-slate-400">({v.reviews})</span>
                  </div>
                </div>

                <p className="flex items-center gap-1 text-sm text-slate-500">
                  <MapPin size={14} /> {v.distance}
                </p>
                <p className="text-sm text-slate-500 mb-3">
                  Bhubaneswar, {v.area}
                </p>

                <div className="flex gap-2 flex-wrap mb-4">
                  {v.tags.map((t) => (
                    <span
                      key={t}
                      className="flex items-center gap-1 text-xs px-3 py-1 rounded-full border"
                    >
                      {t.includes("Delivery") ? (
                        <Truck size={12} />
                      ) : (
                        <WashingMachine size={12} />
                      )}
                      {t}
                    </span>
                  ))}
                </div>

                <p className="mb-4 text-sm">
                  Starting from{" "}
                  <span className="font-bold text-blue-600">₹{v.price}</span> /
                  piece
                </p>

                <button className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold dashboard-hover-glow">
                  View Prices & Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
