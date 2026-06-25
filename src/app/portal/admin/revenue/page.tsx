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
  XCircle, Clock, Eye, Loader2, Calendar, ArrowUpRight, ArrowDownRight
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

// Mock revenue data
const REVENUE_DATA = {
  totalRevenue: 2845000,
  monthlyRevenue: 482000,
  dailyRevenue: 16000,
  growthRate: 12.5,
  bookings: 1240,
  averageOrderValue: 2294,
  conversionRate: 3.8,
};

const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 320000, bookings: 820 },
  { month: "Feb", revenue: 380000, bookings: 950 },
  { month: "Mar", revenue: 420000, bookings: 1050 },
  { month: "Apr", revenue: 390000, bookings: 980 },
  { month: "May", revenue: 450000, bookings: 1120 },
  { month: "Jun", revenue: 482000, bookings: 1240 },
];

const REVENUE_BY_CATEGORY = [
  { category: "Hotels", revenue: 1250000, percentage: 44, color: "#1677FF" },
  { category: "Flights", revenue: 890000, percentage: 31, color: "#059669" },
  { category: "Packages", revenue: 450000, percentage: 16, color: "#D97706" },
  { category: "Activities", revenue: 155000, percentage: 5, color: "#7C3AED" },
  { category: "Visa", revenue: 100000, percentage: 4, color: "#DC2626" },
];

export default function RevenueAnalyticsPage() {
  const displayName = useAuthDisplayName("Administrator");
  const [loading, setLoading] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  return (
    <PortalShell portalName="Administration" portalColor="#DC2626" portalBg="#FEF2F2" portalIcon={Shield} navItems={NAV} userName={displayName} userRole="Administrator">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#DC2626,#ef4444)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Administration Portal</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Revenue Analytics</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>Track financial performance and booking trends</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button 
            onClick={() => setSelectedPeriod("week")}
            style={{ background: selectedPeriod === "week" ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)" }}>
            This Week
          </button>
          <button 
            onClick={() => setSelectedPeriod("month")}
            style={{ background: selectedPeriod === "month" ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)" }}>
            This Month
          </button>
          <button 
            onClick={() => setSelectedPeriod("year")}
            style={{ background: selectedPeriod === "year" ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.15)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)" }}>
            This Year
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={DollarSign} label="Total Revenue" value={`₹${(REVENUE_DATA.totalRevenue / 100000).toFixed(1)}L`} change="+12.5%" color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={TrendingUp} label="Monthly Revenue" value={`₹${(REVENUE_DATA.monthlyRevenue / 1000).toFixed(0)}K`} change="+8.2%" color="#059669" bg="#ECFDF5" delay={0.10} />
        <StatCard icon={BookOpen} label="Total Bookings" value={String(REVENUE_DATA.bookings)} change="+15%" color="#D97706" bg="#FFFBEB" delay={0.15} />
        <StatCard icon={Activity} label="Avg Order Value" value={`₹${REVENUE_DATA.averageOrderValue}`} change="+3.1%" color="#DC2626" bg="#FEF2F2" delay={0.20} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>

        {/* Revenue Chart */}
        <div>
          <SectionHeader title="Monthly Revenue Trend" subtitle="Revenue over the last 6 months" />
          <Card>
            <div style={{ padding:20 }}>
              <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", height:200, gap:12 }}>
                {MONTHLY_REVENUE.map((item) => {
                  const maxRevenue = Math.max(...MONTHLY_REVENUE.map(m => m.revenue));
                  const height = (item.revenue / maxRevenue) * 160;
                  return (
                    <div key={item.month} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center" }}>
                      <div style={{ 
                        width:"100%", 
                        height:height, 
                        background:"linear-gradient(135deg,#DC2626,#ef4444)", 
                        borderRadius:8, 
                        position:"relative",
                        transition:"height 0.3s ease"
                      }}>
                        <div style={{ position:"absolute", top:-25, left:"50%", transform:"translateX(-50%)", fontSize:10, fontWeight:700, color:"#111" }}>
                          ₹{(item.revenue / 1000).toFixed(0)}K
                        </div>
                      </div>
                      <p style={{ fontSize:11, fontWeight:600, color:"#6b7280", marginTop:8 }}>{item.month}</p>
                      <p style={{ fontSize:10, color:"#9ca3af" }}>{item.bookings}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Revenue by Category */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* Revenue Breakdown */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:13, fontWeight:800, color:"#111", marginBottom:16 }}>Revenue by Category</p>
            {REVENUE_BY_CATEGORY.map((item) => (
              <div key={item.category} style={{ marginBottom:16 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{item.category}</span>
                  <span style={{ fontSize:12, fontWeight:700, color:"#111" }}>₹{(item.revenue / 1000).toFixed(0)}K</span>
                </div>
                <div style={{ height:8, background:"#f3f4f6", borderRadius:4, overflow:"hidden" }}>
                  <div style={{ height:"100%", background:item.color, borderRadius:4, width:`${item.percentage}%` }} />
                </div>
              </div>
            ))}
          </Card>

          {/* Key Metrics */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:13, fontWeight:800, color:"#111", marginBottom:16 }}>Key Metrics</p>
            <div style={{ display:"grid", gap:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px", background:"#f8fafc", borderRadius:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Activity size={16} color="#1677FF" />
                  <span style={{ fontSize:12, color:"#6b7280" }}>Conversion Rate</span>
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:"#111" }}>{REVENUE_DATA.conversionRate}%</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px", background:"#f8fafc", borderRadius:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Calendar size={16} color="#059669" />
                  <span style={{ fontSize:12, color:"#6b7280" }}>Daily Revenue</span>
                </div>
                <span style={{ fontSize:13, fontWeight:700, color:"#111" }}>₹{REVENUE_DATA.dailyRevenue.toLocaleString()}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px", background:"#f8fafc", borderRadius:8 }}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <TrendingUp size={16} color="#D97706" />
                  <span style={{ fontSize:12, color:"#6b7280" }}>Growth Rate</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                  <ArrowUpRight size={14} color="#16a34a" />
                  <span style={{ fontSize:13, fontWeight:700, color:"#16a34a" }}>{REVENUE_DATA.growthRate}%</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
