"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName, useAuthUser, getAuthToken } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Clock, CheckCircle, XCircle, AlertCircle, Loader2, Trash2 } from "lucide-react";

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

export default function BookingHistoryPage() {
  const displayName = useAuthDisplayName("Traveler");
  const authUser = useAuthUser();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const token = getAuthToken();
      const response = await fetch("/api/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setBookings(data.bookings || []);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    setCancelling(bookingId);
    try {
      const token = getAuthToken();
      const response = await fetch(`/api/bookings?id=${bookingId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        await fetchBookings();
      }
    } catch (error) {
      console.error("Failed to cancel booking:", error);
    } finally {
      setCancelling(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "confirmed":
        return { color: "#16a34a", bg: "#f0fdf4" };
      case "pending":
        return { color: "#d97706", bg: "#fffbeb" };
      case "cancelled":
        return { color: "#dc2626", bg: "#fef2f2" };
      case "processing":
        return { color: "#2563eb", bg: "#eff6ff" };
      default:
        return { color: "#6b7280", bg: "#f3f4f6" };
    }
  };

  const getItemIcon = (itemType: string) => {
    switch (itemType.toLowerCase()) {
      case "hotel":
        return "🏨";
      case "flight":
        return "✈️";
      case "package":
        return "🗺️";
      case "activity":
        return "🎯";
      case "visa":
        return "📄";
      default:
        return "📦";
    }
  };

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter(b => b.status.toLowerCase() === "confirmed").length;
  const pendingBookings = bookings.filter(b => b.status.toLowerCase() === "pending").length;

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Booking History</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>View and manage all your travel bookings.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Calendar} label="Total Bookings" value={String(totalBookings)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={CheckCircle} label="Confirmed" value={String(confirmedBookings)} color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={Clock} label="Pending" value={String(pendingBookings)} color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card>
        <SectionHeader title="Your Bookings" subtitle="Track and manage your reservations" />
        <div style={{ padding: "0 18px 18px" }}>
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: 40 }}>
              <Loader2 size={32} color="#1677FF" className="animate-spin" />
            </div>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: "center", padding: 40 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
              <p style={{ fontSize: 16, fontWeight: 700, color: "#111", marginBottom: 8 }}>No bookings yet</p>
              <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 20 }}>Start exploring and book your first trip!</p>
              <button
                onClick={() => (window.location.href = "/portal/traveler/hotels")}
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
                Browse Hotels
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {bookings.map((booking) => {
                const statusStyle = getStatusColor(booking.status);
                const canCancel = booking.status.toLowerCase() === "pending";
                
                return (
                  <div key={booking.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 18px", background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                        {getItemIcon(booking.itemType)}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <p style={{ fontSize: 14, fontWeight: 700, color: "#111", textTransform: "capitalize" }}>{booking.itemType} Booking</p>
                        <p style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>ID: {booking.id.slice(0, 8)}...</p>
                        <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>
                          {new Date(booking.createdAt).toLocaleDateString("en-IN", { 
                            year: "numeric", 
                            month: "short", 
                            day: "numeric" 
                          })}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <Badge label={booking.status} color={statusStyle.color} bg={statusStyle.bg} />
                      {canCancel && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          disabled={cancelling === booking.id}
                          style={{
                            padding: "6px 12px",
                            borderRadius: 8,
                            border: "1px solid #fecaca",
                            background: "#fff",
                            color: "#dc2626",
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: cancelling === booking.id ? "not-allowed" : "pointer",
                            display: "flex",
                            alignItems: "center",
                            gap: 4
                          }}
                        >
                          {cancelling === booking.id ? <Loader2 size={12} className="animate-spin" /> : <Trash2 size={12} />}
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Card>
    </PortalShell>
  );
}
