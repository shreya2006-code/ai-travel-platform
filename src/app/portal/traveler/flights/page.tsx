"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import BookingModal from "@/components/portal/BookingModal";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Clock, ArrowRight, Star, MapPin, Search, Loader2 } from "lucide-react";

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

export default function FlightSearchPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [flights, setFlights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [selectedFlight, setSelectedFlight] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async (fromQuery = "", toQuery = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (fromQuery) params.set("from", fromQuery);
      if (toQuery) params.set("to", toQuery);
      const url = `/api/search/flights?${params.toString()}`;
      const response = await fetch(url);
      const data = await response.json();
      setFlights(data.flights || []);
    } catch (error) {
      console.error("Failed to fetch flights:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchFlights(from, to);
  };

  const handleBook = (flight: any) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const filteredFlights = flights.filter(f =>
    f.origin.toLowerCase().includes(from.toLowerCase()) ||
    f.destination.toLowerCase().includes(to.toLowerCase())
  );

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Flight Search</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Compare fares and choose the best flight options.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Plane} label="Routes" value={String(flights.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Clock} label="Fastest Option" value={flights.length > 0 ? flights[0].duration : "N/A"} color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={ArrowRight} label="Lowest Fare" value={flights.length > 0 ? `₹${Math.min(...flights.map(f => f.price))}` : "N/A"} color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, padding: "16px 18px" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="From (e.g., DEL, BOM)"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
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
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="To (e.g., DXB, SIN)"
              value={to}
              onChange={(e) => setTo(e.target.value)}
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
          <button
            type="submit"
            style={{
              padding: "10px 20px",
              borderRadius: 10,
              border: "none",
              background: "#1677FF",
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            Search
          </button>
        </form>
      </Card>

      <Card>
        <SectionHeader title="Available Flights" subtitle="Best value options for your journey" />
        <div style={{ padding: "0 18px 18px" }}>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
              <Loader2 size={32} color="#1677FF" className="animate-spin" />
            </div>
          ) : filteredFlights.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "#6b7280" }}>
              No flights found. Try a different search.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {filteredFlights.map((flight) => (
                <div key={flight.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 18px", background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>{flight.origin} → {flight.destination}</p>
                    <p style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{flight.airline} · {flight.flightNumber} · {flight.duration}</p>
                    <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>Dep: {flight.departureTime} | Arr: {flight.arrivalTime}</p>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 100 }}>
                    <p style={{ fontSize: 15, fontWeight: 900, color: "#111" }}>₹{flight.price}</p>
                    <Badge label="Book Now" color="#2563eb" bg="#eff6ff" />
                    <button
                      onClick={() => handleBook(flight)}
                      style={{
                        marginTop: 8,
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
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {selectedFlight && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          itemType="flight"
          itemId={selectedFlight.id}
          itemName={`${selectedFlight.airline} ${selectedFlight.flightNumber}`}
          price={`₹${selectedFlight.price}`}
          onSuccess={() => fetchFlights(from, to)}
        />
      )}
    </PortalShell>
  );
}
