"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import BookingModal from "@/components/portal/BookingModal";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, MapPin, ArrowRight, HeartPulse, Sparkles, Loader2 } from "lucide-react";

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

export default function PackageBookingPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [packages, setPackages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/search/packages");
      const data = await response.json();
      setPackages(data.packages || []);
    } catch (error) {
      console.error("Failed to fetch packages:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBook = (pkg: any) => {
    setSelectedPackage(pkg);
    setIsModalOpen(true);
  };

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Package Booking</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Select curated packages with everything planned for you.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={HeartPulse} label="Popular Packages" value={String(packages.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Sparkles} label="Best Sellers" value="5" color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={ArrowRight} label="Instant Booking" value="Yes" color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card>
        <SectionHeader title="Top Packages" subtitle="Travel packages ready to book" />
        <div style={{ padding: "0 18px 18px" }}>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
              <Loader2 size={32} color="#1677FF" className="animate-spin" />
            </div>
          ) : packages.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40, color: "#6b7280" }}>
              No packages available at the moment.
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {packages.map((pkg) => (
                <div key={pkg.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 18px", background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>{pkg.name}</p>
                    <p style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{pkg.durationDays} days · {pkg.perks}</p>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 100 }}>
                    <p style={{ fontSize: 15, fontWeight: 900, color: "#111" }}>₹{pkg.price}</p>
                    <Badge label="Book Now" color="#2563eb" bg="#eff6ff" />
                    <button
                      onClick={() => handleBook(pkg)}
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

      {selectedPackage && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          itemType="package"
          itemId={selectedPackage.id}
          itemName={selectedPackage.name}
          price={`₹${selectedPackage.price}`}
          onSuccess={() => fetchPackages()}
        />
      )}
    </PortalShell>
  );
}
