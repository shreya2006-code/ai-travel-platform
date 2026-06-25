"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import {
  Shield, Users, Building2, BookOpen, BarChart2,
  FileText, AlertTriangle, ChevronRight,
  DollarSign, TrendingUp, Activity, CheckCircle2,
  XCircle, Clock, Eye, Loader2, Search, Filter, MapPin, Star, Bed
} from "lucide-react";

const NAV = [
  { icon: BarChart2,     label: "Dashboard",         href: "/portal/admin" },
  { icon: Users,         label: "User Management",   href: "/portal/admin/users" },
  { icon: Building2,     label: "Hotel Approval",    href: "/portal/admin/hotels", badge: "8" },
  { icon: BookOpen,      label: "Booking Monitoring", href: "/portal/admin/bookings" },
  { icon: DollarSign,    label: "Revenue Analytics", href: "/portal/admin/revenue" },
  { icon: FileText,      label: "Content Management",href: "/portal/admin/content" },
  { icon: AlertTriangle, label: "Fraud Detection",   href: "/portal/admin/fraud", badge: "3" },
];

// Mock hotel approval data
const HOTEL_REQUESTS = [
  { id: 1, name: "Sea Pearl Resort", city: "Goa", rooms: 85, owner: "Raj Mehta", status: "Pending", submitted: "Dec 20", rating: 4.2, amenities: ["Pool", "Spa", "Restaurant"] },
  { id: 2, name: "Mountain View Inn", city: "Manali", rooms: 32, owner: "Anita Singh", status: "Review", submitted: "Dec 21", rating: 4.5, amenities: ["WiFi", "Restaurant", "Parking"] },
  { id: 3, name: "City Grand Hotel", city: "Delhi", rooms: 220, owner: "Vikram Co.", status: "Pending", submitted: "Dec 22", rating: 3.8, amenities: ["Gym", "Conference", "Restaurant"] },
  { id: 4, name: "Beachside Villa", city: "Chennai", rooms: 48, owner: "Priya Nair", status: "Approved", submitted: "Dec 18", rating: 4.7, amenities: ["Beach Access", "Pool", "Restaurant"] },
  { id: 5, name: "Heritage Palace", city: "Jaipur", rooms: 150, owner: "Royal Trust", status: "Pending", submitted: "Dec 23", rating: 4.6, amenities: ["Garden", "Restaurant", "Spa"] },
  { id: 6, name: "Lake View Resort", city: "Udaipur", rooms: 65, owner: "Lakeside Hospitality", status: "Rejected", submitted: "Dec 15", rating: 3.2, amenities: ["Lake View", "Restaurant"] },
  { id: 7, name: "Hilltop Retreat", city: "Munnar", rooms: 40, owner: "Tea Garden Estates", status: "Pending", submitted: "Dec 24", rating: 4.3, amenities: ["Tea Garden", "Restaurant", "WiFi"] },
  { id: 8, name: "Desert Camp", city: "Jaisalmer", rooms: 25, owner: "Rajasthan Tours", status: "Review", submitted: "Dec 25", rating: 4.4, amenities: ["Desert Safari", "Tents", "Restaurant"] },
];

export default function HotelApprovalPage() {
  const displayName = useAuthDisplayName("Administrator");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedHotel, setSelectedHotel] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState<number | null>(null);

  const filteredHotels = HOTEL_REQUESTS.filter(hotel => {
    const matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hotel.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          hotel.owner.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || hotel.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "approved":
        return { color: "#16a34a", bg: "#f0fdf4" };
      case "pending":
        return { color: "#d97706", bg: "#fffbeb" };
      case "rejected":
        return { color: "#dc2626", bg: "#fef2f2" };
      case "review":
        return { color: "#1677FF", bg: "#eff6ff" };
      default:
        return { color: "#6b7280", bg: "#f3f4f6" };
    }
  };

  const handleApprove = (hotelId: number) => {
    setUpdatingStatus(hotelId);
    setTimeout(() => {
      setUpdatingStatus(null);
      alert(`Hotel ${hotelId} approved successfully`);
    }, 1000);
  };

  const handleReject = (hotelId: number) => {
    setUpdatingStatus(hotelId);
    setTimeout(() => {
      setUpdatingStatus(null);
      alert(`Hotel ${hotelId} rejected`);
    }, 1000);
  };

  const handleViewDetails = (hotel: any) => {
    setSelectedHotel(hotel);
    setIsModalOpen(true);
  };

  return (
    <PortalShell portalName="Administration" portalColor="#DC2626" portalBg="#FEF2F2" portalIcon={Shield} navItems={NAV} userName={displayName} userRole="Administrator">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#DC2626,#ef4444)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Administration Portal</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Hotel Approval</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>{HOTEL_REQUESTS.filter(h => h.status === "Pending").length} hotels pending approval</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button style={{ background:"rgba(255,255,255,0.22)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", gap:6 }}>
            <Building2 size={14} /> Review All
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={Building2} label="Total Requests" value={String(HOTEL_REQUESTS.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Clock} label="Pending" value={String(HOTEL_REQUESTS.filter(h => h.status === "Pending").length)} color="#D97706" bg="#FFFBEB" delay={0.10} />
        <StatCard icon={CheckCircle2} label="Approved" value={String(HOTEL_REQUESTS.filter(h => h.status === "Approved").length)} color="#059669" bg="#ECFDF5" delay={0.15} />
        <StatCard icon={XCircle} label="Rejected" value={String(HOTEL_REQUESTS.filter(h => h.status === "Rejected").length)} color="#DC2626" bg="#FEF2F2" delay={0.20} />
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, padding: "16px 18px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search hotels..."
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
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["All", "Pending", "Approved", "Rejected", "Review"].map(status => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 20,
                  border: selectedStatus === status ? "1px solid #DC2626" : "1px solid #e5e7eb",
                  background: selectedStatus === status ? "#FEF2F2" : "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  color: selectedStatus === status ? "#DC2626" : "#6b7280",
                  cursor: "pointer"
                }}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Hotel List */}
      <Card>
        <SectionHeader title="Hotel Requests" subtitle={`Found ${filteredHotels.length} hotels`} />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                {["Property", "City", "Rooms", "Owner", "Rating", "Submitted", "Status", "Action"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredHotels.map((hotel) => {
                const statusStyle = getStatusColor(hotel.status);
                return (
                  <tr key={hotel.id} style={{ borderBottom: "1px solid #f9fafb" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafb")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 600, color: "#111" }}>{hotel.name}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#6B7280" }}>{hotel.city}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#6B7280" }}>{hotel.rooms}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#6B7280" }}>{hotel.owner}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <Star size={12} color="#D97706" fill="#D97706" />
                        <span style={{ fontSize: 12, fontWeight: 700, color: "#111" }}>{hotel.rating}</span>
                      </div>
                    </td>
                    <td style={{ padding: "11px 14px", fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" }}>{hotel.submitted}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <Badge label={hotel.status} color={statusStyle.color} bg={statusStyle.bg} />
                    </td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                        <button 
                          onClick={() => handleViewDetails(hotel)}
                          style={{ background: "#EFF6FF", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#1677FF" }}>
                          <Eye size={11} /> View
                        </button>
                        {hotel.status === "Pending" && (
                          <>
                            <button 
                              onClick={() => handleApprove(hotel.id)}
                              disabled={updatingStatus === hotel.id}
                              style={{ background: "#f0fdf4", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#16a34a" }}>
                              {updatingStatus === hotel.id ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle2 size={11} />} Approve
                            </button>
                            <button 
                              onClick={() => handleReject(hotel.id)}
                              disabled={updatingStatus === hotel.id}
                              style={{ background: "#fef2f2", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#dc2626" }}>
                              <XCircle size={11} /> Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedHotel && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsModalOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 50 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "#fff",
              borderRadius: 16,
              padding: 28,
              width: "90%",
              maxWidth: 500,
              zIndex: 51,
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111" }}>Hotel Details</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <ChevronRight size={20} color="#6b7280" style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>

            <div style={{ background: "#f8fafc", borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Building2 size={24} color="#1677FF" />
                </div>
                <div>
                  <p style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>{selectedHotel.name}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    <MapPin size={12} color="#9ca3af" />
                    <span style={{ fontSize: 12, color: "#6b7280" }}>{selectedHotel.city}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 4 }}>Rooms</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{selectedHotel.rooms}</p>
                </div>
                <div>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 4 }}>Rating</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Star size={14} color="#D97706" fill="#D97706" />
                    <span style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{selectedHotel.rating}</span>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 4 }}>Owner</p>
                <p style={{ fontSize: 13, color: "#6B7280" }}>{selectedHotel.owner}</p>
              </div>

              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 4 }}>Amenities</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {selectedHotel.amenities.map((amenity: string, idx: number) => (
                    <Badge key={idx} label={amenity} color="#1677FF" bg="#EFF6FF" />
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#374151",
                  cursor: "pointer"
                }}
              >
                Close
              </button>
              {selectedHotel.status === "Pending" && (
                <button
                  onClick={() => {
                    handleApprove(selectedHotel.id);
                    setIsModalOpen(false);
                  }}
                  style={{
                    flex: 1,
                    padding: 12,
                    borderRadius: 10,
                    border: "none",
                    background: "#16a34a",
                    fontSize: 14,
                    fontWeight: 600,
                    color: "#fff",
                    cursor: "pointer"
                  }}
                >
                  Approve
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </PortalShell>
  );
}
