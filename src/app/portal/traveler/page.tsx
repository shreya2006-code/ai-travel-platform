"use client";
import { useState, useEffect } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName, useAuthUser, getAuthToken } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import {
  User, Plane, Train, Hotel, Map, Globe, Shield, Zap,
  Calendar, Clock, MapPin, Star, ChevronRight, Bot, FileText, Mail, Phone, Loader2
} from "lucide-react";

const NAV = [
  { icon: Globe,    label: "Dashboard",          href: "/portal/traveler" },
  { icon: Train,    label: "Destination Discovery", href: "/portal/traveler/destinations" },
  { icon: Hotel,    label: "Hotel Search",        href: "/portal/traveler/hotels" },
  { icon: Plane,    label: "Flight Search",       href: "/portal/traveler/flights" },
  { icon: Map,      label: "Package Booking",     href: "/portal/traveler/packages" },
  { icon: Calendar, label: "Activity Booking",    href: "/portal/traveler/activities" },
  { icon: FileText, label: "Visa Assistance",     href: "/portal/traveler/visa" },
  { icon: Shield,   label: "Travel Insurance",    href: "/portal/traveler/insurance" },
  { icon: Bot,      label: "AI Travel Planner",   href: "/portal/traveler/ai-planner", badge: "NEW" },
  { icon: Zap,      label: "AI Travel Assistant", href: "/portal/traveler/ai-assistant", badge: "NEW" },
];

export default function TravelerPortal() {
  const displayName = useAuthDisplayName("Traveler");
  const authUser = useAuthUser();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
  
  // Reward points calculation (mock logic: 10 points per booking)
  const rewardPoints = confirmedBookings * 10;

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">

      {/* Welcome */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#1677FF 0%,#0ea5e9 100%)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <div style={{ position:"absolute", right:60, bottom:-40, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Welcome back 👋</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8, letterSpacing:"-0.02em" }}>{displayName}</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>
          {pendingBookings > 0 ? `You have ${pendingBookings} pending booking${pendingBookings > 1 ? 's' : ''}` : "All your bookings are confirmed!"}
        </p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          {[{ icon:Train, t:"Book Train", href:"/portal/traveler" },{ icon:Plane, t:"Book Flight", href:"/portal/traveler/flights" },{ icon:Hotel, t:"Find Hotels", href:"/portal/traveler/hotels" },{ icon:Bot, t:"AI Planner", href:"/portal/traveler/ai-planner" }].map(({icon:I,t,href}) => (
            <button key={t} onClick={() => (window.location.href = href)} style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.18)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)" }}>
              <I size={13} /> {t}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={Train}  label="Total Bookings"   value={String(totalBookings)}  color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Star}   label="Reward Points"     value={String(rewardPoints)}     color="#D97706" bg="#FFFBEB" delay={0.10} />
        <StatCard icon={Shield} label="Confirmed"        value={String(confirmedBookings)} color="#059669" bg="#ECFDF5" delay={0.15} />
        <StatCard icon={MapPin} label="Pending"          value={String(pendingBookings)} color="#7C3AED" bg="#F5F3FF" delay={0.20} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>

        {/* Recent Bookings */}
        <div>
          <SectionHeader title="Recent Bookings" subtitle="Your latest travel bookings"
            action={<button onClick={() => (window.location.href = "/portal/traveler/bookings")} style={{ fontSize:12, fontWeight:600, color:"#1677FF", background:"none", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4 }}>View All <ChevronRight size={13} /></button>}
          />
          <Card>
            <div style={{ padding:"0 4px" }}>
              {loading ? (
                <div style={{ display:"flex", justifyContent:"center", padding:40 }}>
                  <Loader2 size={32} color="#1677FF" className="animate-spin" />
                </div>
              ) : bookings.length === 0 ? (
                <div style={{ textAlign:"center", padding:40, color:"#6b7280" }}>
                  No bookings yet. Start exploring!
                </div>
              ) : (
                bookings.slice(0, 5).map((b, i) => {
                  const statusStyle = getStatusColor(b.status);
                  return (
                    <motion.div key={b.id} initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.07 }}
                      style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"14px 18px", borderBottom: i<bookings.slice(0, 5).length-1 ? "1px solid #f9fafb" : "none", gap:12 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:12, flex:1, minWidth:0 }}>
                        <div style={{ width:36, height:36, borderRadius:10, background:"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                          <span style={{ fontSize:16 }}>{getItemIcon(b.itemType)}</span>
                        </div>
                        <div style={{ minWidth:0 }}>
                          <p style={{ fontSize:13, fontWeight:700, color:"#111", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", textTransform:"capitalize" }}>{b.itemType} Booking</p>
                          <p style={{ fontSize:11, color:"#9ca3af" }}>{b.id.slice(0, 8)}... · {new Date(b.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <Badge label={b.status} color={statusStyle.color} bg={statusStyle.bg} />
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </Card>
        </div>

        {/* Profile Info + AI Planner Promo */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {/* Profile Card */}
          <Card style={{ padding:18 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#9ca3af", letterSpacing:"0.08em", textTransform:"uppercase", marginBottom:12 }}>PROFILE INFO</p>
            {authUser && (
              <>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                  <div style={{ width:40, height:40, borderRadius:12, background:"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <User size={20} color="#1677FF" />
                  </div>
                  <div>
                    <p style={{ fontSize:14, fontWeight:700, color:"#111" }}>{authUser.name}</p>
                    <p style={{ fontSize:11, color:"#9ca3af" }}>{authUser.portal.toUpperCase()}</p>
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                  <Mail size={13} color="#9ca3af" />
                  <span style={{ fontSize:12, color:"#6B7280" }}>{authUser.email}</span>
                </div>
              </>
            )}
          </Card>

          {/* AI Card */}
          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
            style={{ background:"linear-gradient(135deg,#7C3AED,#EC4899)", borderRadius:16, padding:"20px", color:"#fff", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", right:-10, bottom:-10, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,0.1)" }} />
            <Bot size={28} color="#fff" style={{ marginBottom:10 }} />
            <h3 style={{ fontSize:16, fontWeight:800, marginBottom:6 }}>AI Travel Planner</h3>
            <p style={{ fontSize:12, opacity:0.8, marginBottom:14, lineHeight:1.5 }}>Plan your perfect trip in seconds with our AI assistant</p>
            <button onClick={() => (window.location.href = "/portal/traveler/ai-planner")} style={{ background:"#fff", color:"#7C3AED", border:"none", borderRadius:999, padding:"8px 16px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
              Start Planning →
            </button>
          </motion.div>
        </div>
      </div>
    </PortalShell>
  );
}
