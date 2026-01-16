import React, { useState, useEffect } from "react";
import {
  ShoppingBag,
  Sparkles,
  Store,
  Shield,
  Zap,
  Search,
} from "lucide-react";
import "../animations/animations.css";

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* HERO */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-md text-center">
          <div className="animate-scale-in">
            <div className="w-24 h-24 mx-auto mb-6 bg-white shadow-xl flex items-center justify-center hover:scale-110 transition">
              <img
                src="/SpotlessWashAppIcon.png"
                alt="Spotless Wash Logo"
                className="w-20 h-20"
              />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4 animate-slide-up">
              Spotless Wash
            </h1>

            <p className="text-xl text-blue-700 mb-2 animate-slide-up animation-delay-200">
              Compare. Choose. Wash Smart.
            </p>

            <div className=" flex flex-row gap-2 justify-center items-center animate-slide-up animation-delay-400">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              <p className=" text-gray-500">
                Your City. Your Laundry. Your Choice.
              </p>
              <Sparkles className="w-5 h-5 text-yellow-400" />
            </div>
          </div>
        </div>
      </section>

      {/* CARDS */}
      <section className="px-4 pb-12">
        <div className="container mx-auto max-w-md space-y-6">
          {/* CUSTOMER */}
          <Card
            icon={<ShoppingBag size={32} />}
            title="I'm a Customer"
            text="Find the best laundry services near you. Compare prices and choose your favorite."
            button={
              <button className="w-full bg-gradient-to-br from-blue-600 via-blue-500 to-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition hover:scale-105">
                Browse Services
              </button>
            }
          />

          {/* VENDOR – PREMIUM GOLD GRADIENT */}
          <Card
            delay="animation-delay-200"
            icon={<Store size={32} />}
            iconBg="bg-yellow-500"
            title="I'm a Vendor"
            titleColor="text-yellow-400"
            text="Grow your laundry business digitally. Reach more customers easily."
            button={
              <button
                className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:scale-105
                bg-gradient-to-br from-yellow-500 via-yellow-300 to-yellow-500
                shadow-lg hover:shadow-yellow-400/50"
              >
                Start Selling
              </button>
            }
          />

          {/* ADMIN – PREMIUM PURPLE/PINK GRADIENT */}
          <Card
            delay="animation-delay-400"
            icon={<Shield size={32} />}
            iconBg="bg-gradient-to-br from-pink-500 to-purple-600"
            title="I'm an Admin"
            titleColor="text-purple-700"
            text="Manage platform, approve vendors & monitor transactions."
            button={
              <button
                className="w-full py-4 rounded-xl font-semibold text-white transition-all hover:scale-105
                bg-gradient-to-br from-purple-500 via-purple-500 to-pink-500
                shadow-lg hover:shadow-purple-500/50"
              >
                Admin Panel
              </button>
            }
          />
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="px-4 py-16 bg-gradient-to-b from-white to-blue-50">
        <div className="container mx-auto max-w-md">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12 animate-fade-in">
            Why Choose Spotless Wash?
          </h2>

          <div className="space-y-6">
            <Feature icon={<Search />} title="Compare Prices" />
            <Feature
              icon={<Shield />}
              title="Secure Payments"
              delay="animation-delay-200"
            />
            <Feature
              icon={<Zap />}
              title="Quick Service"
              delay="animation-delay-400"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

/* CARD COMPONENT */
const Card = ({
  icon,
  title,
  text,
  button,
  delay = "",
  iconBg = "bg-blue-600",
  titleColor = "text-blue-900",
}) => (
  <div
    className={`bg-white rounded-2xl shadow-lg p-8 hover:scale-105 transition animate-fade-in-up ${delay}`}
  >
    <div
      className={`w-16 h-16 mx-auto mb-4 ${iconBg} rounded-2xl flex items-center justify-center text-white`}
    >
      {icon}
    </div>
    <h2 className={`text-2xl font-bold text-center mb-2 ${titleColor}`}>
      {title}
    </h2>
    <p className="text-gray-600 text-center mb-6 text-sm">{text}</p>
    {button}
  </div>
);

/* FEATURE */
const Feature = ({ icon, title, delay = "" }) => (
  <div
    className={`bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 transition animate-fade-in-up ${delay}`}
  >
    <div className="w-14 h-14 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-blue-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm">
      High quality service with best vendors in your city
    </p>
  </div>
);

export default Home;
