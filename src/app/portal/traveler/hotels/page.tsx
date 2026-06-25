"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge, PrimaryButton } from "@/components/portal/DashboardWidgets";
import BookingModal from "@/components/portal/BookingModal";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Star, CheckCircle, Tag, ArrowRight, Search, Loader2 } from "lucide-react";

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

export default function HotelSearchPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [hotels, setHotels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchHotels();
  }, []);

  const fetchHotels = async (query = "") => {
    setLoading(true);
    try {
      const url = query ? `/api/search/hotels?dest=${encodeURIComponent(query)}` : "/api/search/hotels";
      const response = await fetch(url);
      const data = await response.json();
      setHotels(data.hotels || []);
    } catch (error) {
      console.error("Failed to fetch hotels:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHotels(searchQuery);
  };

  const handleBook = (hotel: any) => {
    setSelectedHotel(hotel);
    setIsModalOpen(true);
  };

  const filteredHotels = hotels.filter(h =>
    h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Hotel Search</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Find the best stays for your next trip.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Hotel} label="Hotels Found" value={String(hotels.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Star} label="Top Rating" value={hotels.length > 0 ? Math.max(...hotels.map(h => h.rating)).toFixed(1) : "0"} color="#D97706" bg="#FFFBEB" delay={0.1} />
        <StatCard icon={ArrowRight} label="Fast Booking" value="Instant" color="#059669" bg="#ECFDF5" delay={0.15} />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 12, padding: "16px 18px" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search by destination or hotel name..."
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
        <SectionHeader title="Available Hotels" subtitle="Choose your ideal stay" />
        <div style={{ padding: "0 18px 18px" }}>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
              <Loader2 size={32} color="#1677FF" className="animate-spin" />
            </div>
          ) : filteredHotels.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "#6b7280" }}>
              No hotels found. Try a different search.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {filteredHotels.map((hotel) => (
                <div key={hotel.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 18px", background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>{hotel.name}</p>
                    <p style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{hotel.location}</p>
                    {hotel.description && <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>{hotel.description}</p>}
                  </div>
                  <div style={{ textAlign: "right", minWidth: 100 }}>
                    <p style={{ fontSize: 15, fontWeight: 900, color: "#111" }}>₹{hotel.nightlyRate}</p>
                    <Badge label={`${hotel.rating} ★`} color="#f59e0b" bg="#fffbeb" />
                    <button
                      onClick={() => handleBook(hotel)}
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
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {selectedHotel && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          itemType="hotel"
          itemId={selectedHotel.id}
          itemName={selectedHotel.name}
          price={`₹${selectedHotel.nightlyRate}`}
          onSuccess={() => fetchHotels(searchQuery)}
        />
      )}
    </PortalShell>
  );
}
