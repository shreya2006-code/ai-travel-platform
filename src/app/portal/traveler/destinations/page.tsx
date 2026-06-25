"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Sparkles, MapPin, ArrowRight, Search, Star, DollarSign, Thermometer } from "lucide-react";

const NAV = [
  { icon: Globe, label: "Dashboard", href: "/portal/traveler" },
  { icon: Train, label: "Destination Discovery", href: "/portal/traveler/destinations" },
  { icon: Hotel, label: "Hotel Search", href: "/portal/traveler/hotels" },
  { icon: Plane, label: "Flight Search", href: "/portal/traveler/flights" },
  { icon: Map, label: "Package Booking", href: "/portal/traveler/packages" },
  { icon: Calendar, label: "Activity Booking", href: "/portal/traveler/activities" },
  { icon: FileText, label: "Visa Assistance", href: "/portal/traveler/visa" },
  { icon: Shield, label: "Travel Insurance", href: "/portal/traveler/insurance" },
  { icon: Bot, label: "AI Travel Planner", href: "/portal/traveler/ai-planner", badge: "NEW" },
  { icon: Zap, label: "AI Travel Assistant", href: "/portal/traveler/ai-assistant", badge: "NEW" },
];

const DESTINATIONS = [
  { id: 1, name: "Goa", description: "Beach escapes and nightlife", tag: "Beach", rating: 4.5, avgPrice: "₹15,000", bestTime: "Nov-Feb", image: "🏖️" },
  { id: 2, name: "Jaipur", description: "Heritage palaces and forts", tag: "Culture", rating: 4.7, avgPrice: "₹12,000", bestTime: "Oct-Mar", image: "🏛️" },
  { id: 3, name: "Manali", description: "Mountain retreats and adventure", tag: "Hills", rating: 4.6, avgPrice: "₹18,000", bestTime: "Apr-Jun", image: "🏔️" },
  { id: 4, name: "Udaipur", description: "Romantic lake city", tag: "Luxury", rating: 4.8, avgPrice: "₹25,000", bestTime: "Sep-Mar", image: "🌅" },
  { id: 5, name: "Kerala", description: "Backwaters and tea plantations", tag: "Nature", rating: 4.9, avgPrice: "₹20,000", bestTime: "Sep-Mar", image: "🌴" },
  { id: 6, name: "Delhi", description: "Historical monuments and food", tag: "City", rating: 4.4, avgPrice: "₹10,000", bestTime: "Oct-Mar", image: "🕌" },
  { id: 7, name: "Rishikesh", description: "Adventure and spirituality", tag: "Adventure", rating: 4.5, avgPrice: "₹8,000", bestTime: "Feb-May", image: "🧘" },
  { id: 8, name: "Andaman", description: "Islands and coral reefs", tag: "Beach", rating: 4.7, avgPrice: "₹30,000", bestTime: "Oct-May", image: "🏝️" },
];

export default function DestinationDiscoveryPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const filteredDestinations = DESTINATIONS.filter(d => {
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          d.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || d.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  const tags = ["Beach", "Culture", "Hills", "Luxury", "Nature", "City", "Adventure"];

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Destination Discovery</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Explore curated destinations for your next adventure.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Sparkles} label="Curated Destinations" value={String(DESTINATIONS.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={MapPin} label="Top Trending" value="Goa" color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={Star} label="Highest Rated" value="Kerala" color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, padding: "16px 18px" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 12px 10px 40px",
                borderRadius: 10,
                border: "1px solid #e5e7eb",
                fontSize: 14,
                outline: "none",
                background: "#f8fafc"
              }}
            />
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, padding: "0 18px 16px", flexWrap: "wrap" }}>
          <button
            onClick={() => setSelectedTag("")}
            style={{
              padding: "6px 12px",
              borderRadius: 20,
              border: selectedTag === "" ? "1px solid #1677FF" : "1px solid #e5e7eb",
              background: selectedTag === "" ? "#EFF6FF" : "#fff",
              fontSize: 12,
              fontWeight: 600,
              color: selectedTag === "" ? "#1677FF" : "#6b7280",
              cursor: "pointer"
            }}
          >
            All
          </button>
          {tags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              style={{
                padding: "6px 12px",
                borderRadius: 20,
                border: selectedTag === tag ? "1px solid #1677FF" : "1px solid #e5e7eb",
                background: selectedTag === tag ? "#EFF6FF" : "#fff",
                fontSize: 12,
                fontWeight: 600,
                color: selectedTag === tag ? "#1677FF" : "#6b7280",
                cursor: "pointer"
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </Card>

      <Card>
        <SectionHeader title="Recommended Destinations" subtitle={`Found ${filteredDestinations.length} destinations`} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16, padding: "0 18px 18px" }}>
          {filteredDestinations.map((destination) => (
            <div key={destination.id} style={{ background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb", overflow: "hidden" }}>
              <div style={{ height: 120, background: "linear-gradient(135deg,#1677FF,#0ea5e9)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48 }}>
                {destination.image}
              </div>
              <div style={{ padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>{destination.name}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Star size={14} color="#D97706" fill="#D97706" />
                    <span style={{ fontSize: 12, fontWeight: 700, color: "#111" }}>{destination.rating}</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>{destination.description}</p>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <Badge label={destination.tag} color="#2563eb" bg="#eff6ff" />
                  <Badge label={destination.bestTime} color="#059669" bg="#ECFDF5" />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid #e5e7eb" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <DollarSign size={14} color="#6b7280" />
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{destination.avgPrice}</span>
                  </div>
                  <button
                    onClick={() => (window.location.href = "/portal/traveler/hotels")}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 8,
                      border: "none",
                      background: "#1677FF",
                      color: "#fff",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PortalShell>
  );
}
