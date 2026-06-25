"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName, getAuthToken } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import {
  Shield, Users, Building2, BookOpen, BarChart2,
  FileText, AlertTriangle, ChevronRight,
  DollarSign, TrendingUp, Activity, CheckCircle2,
  XCircle, Clock, Eye, Loader2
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

export default function AdminPortal() {
  const displayName = useAuthDisplayName("Administrator");
  const [users, setUsers] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = getAuthToken();
      
      const [usersRes, bookingsRes] = await Promise.all([
        fetch("/api/users", { headers: { Authorization: `Bearer ${token}` } }),
        fetch("/api/bookings", { headers: { Authorization: `Bearer ${token}` } })
      ]);

      const usersData = await usersRes.json();
      const bookingsData = await bookingsRes.json();

      setUsers(usersData.users || []);
      setBookings(bookingsData.bookings || []);
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, newStatus: string) => {
    setUpdatingStatus(bookingId);
    try {
      const token = getAuthToken();
      const response = await fetch("/api/bookings", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: bookingId, status: newStatus }),
      });

      if (response.ok) {
        await fetchData();
      }
    } catch (error) {
      console.error("Failed to update booking status:", error);
    } finally {
      setUpdatingStatus(null);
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

  const totalUsers = users.length;
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status.toLowerCase() === "pending").length;
  const confirmedBookings = bookings.filter(b => b.status.toLowerCase() === "confirmed").length;

  return (
    <PortalShell portalName="Administration" portalColor="#DC2626" portalBg="#FEF2F2" portalIcon={Shield} navItems={NAV} userName={displayName} userRole="Administrator">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#DC2626,#ef4444)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Administration Portal</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Hello {displayName}</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>{pendingBookings} pending bookings · System status: Healthy ✅</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button onClick={() => (window.location.href = "/portal/admin/bookings")} style={{ background:"rgba(255,255,255,0.22)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)" }}>
            Manage Bookings
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={Users}      label="Total Users"       value={String(totalUsers)}  color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={BookOpen}   label="Total Bookings"  value={String(totalBookings)} color="#059669" bg="#ECFDF5" delay={0.10} />
        <StatCard icon={Clock}      label="Pending"          value={String(pendingBookings)} color="#D97706" bg="#FFFBEB" delay={0.15} />
        <StatCard icon={CheckCircle2}label="Confirmed"        value={String(confirmedBookings)} color="#DC2626" bg="#FEF2F2" delay={0.20} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>

        {/* Recent Bookings */}
        <div>
          <SectionHeader title="Recent Bookings" subtitle="Monitor and manage bookings"
            action={<button onClick={() => (window.location.href = "/portal/admin/bookings")} style={{ fontSize:12, fontWeight:600, color:"#DC2626", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4 }}>View All <ChevronRight size={13} /></button>}
          />
          <Card>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ background:"#f9fafb", borderBottom:"1px solid #f0f0f0" }}>
                    {["ID","Type","Status","Date","Action"].map(h => (
                      <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:"#9ca3af", letterSpacing:"0.06em", textTransform:"uppercase", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={5} style={{ padding:40, textAlign:"center" }}>
                        <Loader2 size={32} color="#DC2626" className="animate-spin" />
                      </td>
                    </tr>
                  ) : bookings.length === 0 ? (
                    <tr>
                      <td colSpan={5} style={{ padding:40, textAlign:"center", color:"#6b7280" }}>
                        No bookings found
                      </td>
                    </tr>
                  ) : (
                    bookings.slice(0, 10).map((b, i) => {
                      const statusStyle = getStatusColor(b.status);
                      return (
                        <tr key={b.id} style={{ borderBottom:"1px solid #f9fafb" }}
                          onMouseEnter={(e) => (e.currentTarget.style.background="#f9fafb")}
                          onMouseLeave={(e) => (e.currentTarget.style.background="transparent")}>
                          <td style={{ padding:"11px 14px", fontSize:12, fontWeight:600, color:"#111", whiteSpace:"nowrap" }}>{b.id.slice(0, 8)}...</td>
                          <td style={{ padding:"11px 14px", fontSize:12, color:"#6B7280", textTransform:"capitalize" }}>{b.itemType}</td>
                          <td style={{ padding:"11px 14px" }}>
                            <Badge label={b.status} color={statusStyle.color} bg={statusStyle.bg} />
                          </td>
                          <td style={{ padding:"11px 14px", fontSize:11, color:"#9ca3af", whiteSpace:"nowrap" }}>{new Date(b.createdAt).toLocaleDateString()}</td>
                          <td style={{ padding:"11px 14px" }}>
                            <div style={{ display:"flex", gap:4 }}>
                              {b.status.toLowerCase() === "pending" && (
                                <>
                                  <button 
                                    onClick={() => handleUpdateBookingStatus(b.id, "confirmed")}
                                    disabled={updatingStatus === b.id}
                                    style={{ background:"#f0fdf4", border:"none", borderRadius:6, padding:"4px 8px", cursor:"pointer", display:"flex", alignItems:"center", gap:3, fontSize:11, fontWeight:600, color:"#16a34a" }}>
                                    {updatingStatus === b.id ? <Loader2 size={10} className="animate-spin" /> : <CheckCircle2 size={11} />} Confirm
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateBookingStatus(b.id, "cancelled")}
                                    disabled={updatingStatus === b.id}
                                    style={{ background:"#fef2f2", border:"none", borderRadius:6, padding:"4px 8px", cursor:"pointer", display:"flex", alignItems:"center", gap:3, fontSize:11, fontWeight:600, color:"#dc2626" }}>
                                    <XCircle size={11} /> Reject
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Users + System Health */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* Users */}
          <Card style={{ padding:20 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
              <p style={{ fontSize:13, fontWeight:800, color:"#111" }}>� Recent Users</p>
              <Badge label={String(totalUsers)} color="#DC2626" bg="#FEF2F2" />
            </div>
            {loading ? (
              <div style={{ display:"flex", justifyContent:"center", padding:20 }}>
                <Loader2 size={24} color="#DC2626" className="animate-spin" />
              </div>
            ) : users.length === 0 ? (
              <div style={{ textAlign:"center", padding:20, color:"#6b7280" }}>
                No users found
              </div>
            ) : (
              users.slice(0, 5).map((user, i) => (
                <div key={user.id} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 0", borderBottom:i<users.slice(0, 5).length-1 ? "1px solid #f9fafb" : "none" }}>
                  <div style={{ width:32, height:32, borderRadius:8, background:"#FEF2F2", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Users size={16} color="#DC2626" />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:12, fontWeight:700, color:"#111", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</p>
                    <p style={{ fontSize:10, color:"#9ca3af" }}>{user.email}</p>
                  </div>
                  <Badge label={user.portal} color="#1677FF" bg="#EFF6FF" />
                </div>
              ))
            )}
          </Card>

          {/* System Health */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:14 }}>System Health</p>
            {[
              { service:"API Gateway",    status:"Healthy",  latency:"42ms",  uptime:"99.9%" },
              { service:"Database",       status:"Healthy",  latency:"8ms",   uptime:"100%" },
              { service:"Payment Gateway",status:"Healthy",  latency:"120ms", uptime:"99.7%" },
              { service:"Email Service",  status:"Warning",  latency:"890ms", uptime:"97.2%" },
            ].map((s) => (
              <div key={s.service} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:"1px solid #f9fafb" }}>
                <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background: s.status==="Healthy"?"#16a34a":"#d97706", boxShadow:`0 0 6px ${s.status==="Healthy"?"#16a34a":"#d97706"}` }} />
                  <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{s.service}</span>
                </div>
                <div style={{ textAlign:"right" }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"#111" }}>{s.latency}</p>
                  <p style={{ fontSize:10, color:"#9ca3af" }}>{s.uptime}</p>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
