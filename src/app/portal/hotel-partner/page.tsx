"use client";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge, PrimaryButton } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import {
  Building2, LayoutDashboard, Package, BookOpen,
  BarChart2, DollarSign, Settings, ChevronRight,
  TrendingUp, Star, Users, BedDouble, Plus
} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard",           href: "/portal/hotel-partner" },
  { icon: Building2,       label: "Property Registration", href: "/portal/hotel-partner/register" },
  { icon: Package,         label: "Inventory Management", href: "/portal/hotel-partner/inventory" },
  { icon: BookOpen,        label: "Booking Management",   href: "/portal/hotel-partner/bookings" },
  { icon: DollarSign,      label: "Revenue Dashboard",   href: "/portal/hotel-partner/revenue" },
  { icon: Settings,        label: "Pricing Management",  href: "/portal/hotel-partner/pricing" },
  { icon: BarChart2,       label: "Analytics Dashboard", href: "/portal/hotel-partner/analytics" },
];

const BOOKINGS = [
  { guest:"Amit Sharma",   room:"Deluxe Suite",   checkin:"Dec 28", checkout:"Dec 31", status:"Confirmed", amount:"₹18,000", color:"#16a34a", bg:"#f0fdf4" },
  { guest:"Priya Mehta",   room:"Standard Room",  checkin:"Jan 2",  checkout:"Jan 5",  status:"Pending",   amount:"₹9,500",  color:"#d97706", bg:"#fffbeb" },
  { guest:"Raj Patel",     room:"Ocean View",     checkin:"Jan 8",  checkout:"Jan 12", status:"Confirmed", amount:"₹32,000", color:"#16a34a", bg:"#f0fdf4" },
  { guest:"Sara Khan",     room:"Family Suite",   checkin:"Jan 15", checkout:"Jan 18", status:"Confirmed", amount:"₹22,500", color:"#16a34a", bg:"#f0fdf4" },
  { guest:"Tom Wilson",    room:"Penthouse",      checkin:"Feb 1",  checkout:"Feb 5",  status:"Processing",amount:"₹75,000", color:"#2563eb", bg:"#eff6ff" },
];

export default function HotelPartnerPortal() {
  const displayName = useAuthDisplayName("Manager");

  return (
    <PortalShell portalName="Hotel Partner" portalColor="#059669" portalBg="#ECFDF5" portalIcon={Building2} navItems={NAV} userName={displayName} userRole="Property Manager">

      {/* Header Banner */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#059669,#10b981)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Hotel Partner Dashboard</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8, letterSpacing:"-0.02em" }}>{displayName}</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>Mumbai, Maharashtra · 4 ⭐ · 142 Rooms</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <PrimaryButton label="Add New Room" color="rgba(255,255,255,0.25)" icon={Plus} />
          <PrimaryButton label="View Analytics" color="rgba(255,255,255,0.15)" icon={BarChart2} />
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={BedDouble}   label="Total Rooms"      value="142"     color="#059669" bg="#ECFDF5" delay={0.05} />
        <StatCard icon={Users}       label="Guests Today"     value="87"      change="+12"  color="#1677FF" bg="#EFF6FF" delay={0.10} />
        <StatCard icon={DollarSign}  label="Revenue (Month)"  value="₹8.4L"   change="+18%" color="#D97706" bg="#FFFBEB" delay={0.15} />
        <StatCard icon={Star}        label="Avg. Rating"      value="4.7"     change="+0.2" color="#7C3AED" bg="#F5F3FF" delay={0.20} />
        <StatCard icon={TrendingUp}  label="Occupancy Rate"   value="78%"     change="+5%"  color="#059669" bg="#ECFDF5" delay={0.25} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20 }}>

        {/* Bookings Table */}
        <div>
          <SectionHeader title="Recent Bookings" subtitle="Manage incoming reservations"
            action={<PrimaryButton label="View All" color="#059669" icon={ChevronRight} />}
          />
          <Card>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ background:"#f9fafb", borderBottom:"1px solid #f0f0f0" }}>
                    {["Guest","Room","Check-in","Check-out","Amount","Status"].map(h => (
                      <th key={h} style={{ padding:"11px 16px", textAlign:"left", fontSize:11, fontWeight:700, color:"#9ca3af", letterSpacing:"0.06em", textTransform:"uppercase", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BOOKINGS.map((b, i) => (
                    <tr key={i} style={{ borderBottom:"1px solid #f9fafb" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background="#f9fafb")}
                      onMouseLeave={(e) => (e.currentTarget.style.background="transparent")}>
                      <td style={{ padding:"12px 16px", fontSize:13, fontWeight:600, color:"#111", whiteSpace:"nowrap" }}>{b.guest}</td>
                      <td style={{ padding:"12px 16px", fontSize:12, color:"#6B7280", whiteSpace:"nowrap" }}>{b.room}</td>
                      <td style={{ padding:"12px 16px", fontSize:12, color:"#6B7280", whiteSpace:"nowrap" }}>{b.checkin}</td>
                      <td style={{ padding:"12px 16px", fontSize:12, color:"#6B7280", whiteSpace:"nowrap" }}>{b.checkout}</td>
                      <td style={{ padding:"12px 16px", fontSize:13, fontWeight:700, color:"#111", whiteSpace:"nowrap" }}>{b.amount}</td>
                      <td style={{ padding:"12px 16px" }}><Badge label={b.status} color={b.color} bg={b.bg} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Occupancy + Quick Actions */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:16 }}>Room Occupancy</p>
            {[
              { type:"Deluxe Suite",  total:20, booked:18, color:"#059669" },
              { type:"Standard Room", total:80, booked:55, color:"#1677FF" },
              { type:"Ocean View",    total:30, booked:22, color:"#D97706" },
              { type:"Penthouse",     total:12, booked:8,  color:"#7C3AED" },
            ].map((r) => (
              <div key={r.type} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{r.type}</span>
                  <span style={{ fontSize:11, color:"#9ca3af" }}>{r.booked}/{r.total}</span>
                </div>
                <div style={{ height:6, background:"#f0f0f0", borderRadius:999, overflow:"hidden" }}>
                  <motion.div initial={{ width:0 }} animate={{ width:`${(r.booked/r.total)*100}%` }} transition={{ duration:0.8, delay:0.3 }}
                    style={{ height:"100%", background:r.color, borderRadius:999 }} />
                </div>
              </div>
            ))}
          </Card>

          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:14 }}>Quick Actions</p>
            {[
              { label:"Update Pricing",     icon:"💰" },
              { label:"Block Rooms",        icon:"🚫" },
              { label:"View Reviews",       icon:"⭐" },
              { label:"Download Report",    icon:"📊" },
            ].map((a) => (
              <button key={a.label} style={{ display:"flex", alignItems:"center", gap:10, width:"100%", background:"#f9fafb", border:"1px solid #f0f0f0", borderRadius:10, padding:"10px 12px", marginBottom:8, cursor:"pointer", fontSize:12, fontWeight:600, color:"#374151", transition:"all 0.15s" }}
                onMouseEnter={(e) => { e.currentTarget.style.background="#ECFDF5"; e.currentTarget.style.borderColor="#059669"; e.currentTarget.style.color="#059669"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background="#f9fafb"; e.currentTarget.style.borderColor="#f0f0f0"; e.currentTarget.style.color="#374151"; }}>
                <span>{a.icon}</span> {a.label}
              </button>
            ))}
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
