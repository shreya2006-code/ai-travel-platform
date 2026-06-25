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
  XCircle, Clock, Eye, Loader2, Search, Filter, Ban, ShieldAlert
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

// Mock fraud detection data
const FRAUD_ALERTS = [
  { id: "TXN-8821", type: "Multiple bookings from same IP", severity: "High", user: "user@example.com", time: "2 hrs ago", status: "Pending" },
  { id: "TXN-8756", type: "Unusual refund pattern detected", severity: "Medium", user: "user2@example.com", time: "5 hrs ago", status: "Investigating" },
  { id: "TXN-8690", type: "Account credential mismatch", severity: "High", user: "user3@example.com", time: "8 hrs ago", status: "Resolved" },
  { id: "TXN-8621", type: "Suspicious payment amount", severity: "Low", user: "user4@example.com", time: "12 hrs ago", status: "Pending" },
  { id: "TXN-8556", type: "Rapid booking pattern", severity: "Medium", user: "user5@example.com", time: "1 day ago", status: "Resolved" },
  { id: "TXN-8490", type: "Invalid payment method", severity: "High", user: "user6@example.com", time: "2 days ago", status: "Blocked" },
];

const FRAUD_RULES = [
  { id: 1, name: "Multiple bookings from same IP", enabled: true, threshold: "5 bookings in 1 hour" },
  { id: 2, name: "Unusual refund pattern", enabled: true, threshold: "3 refunds in 24 hours" },
  { id: 3, name: "Credential mismatch", enabled: true, threshold: "Failed login attempts > 5" },
  { id: 4, name: "Suspicious payment amount", enabled: true, threshold: "Amount > ₹1,00,000" },
  { id: 5, name: "Rapid booking pattern", enabled: false, threshold: "10 bookings in 10 minutes" },
];

export default function FraudDetectionPage() {
  const displayName = useAuthDisplayName("Administrator");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState("All");
  const [selectedAlert, setSelectedAlert] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredAlerts = FRAUD_ALERTS.filter(alert => {
    const matchesSearch = alert.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alert.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          alert.user.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = selectedSeverity === "All" || alert.severity === selectedSeverity;
    return matchesSearch && matchesSeverity;
  });

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "high":
        return { color: "#dc2626", bg: "#fef2f2" };
      case "medium":
        return { color: "#d97706", bg: "#fffbeb" };
      case "low":
        return { color: "#059669", bg: "#f0fdf4" };
      default:
        return { color: "#6b7280", bg: "#f3f4f6" };
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return { color: "#d97706", bg: "#fffbeb" };
      case "investigating":
        return { color: "#1677FF", bg: "#eff6ff" };
      case "resolved":
        return { color: "#16a34a", bg: "#f0fdf4" };
      case "blocked":
        return { color: "#dc2626", bg: "#fef2f2" };
      default:
        return { color: "#6b7280", bg: "#f3f4f6" };
    }
  };

  const handleInvestigate = (alert: any) => {
    setSelectedAlert(alert);
    setIsModalOpen(true);
  };

  return (
    <PortalShell portalName="Administration" portalColor="#DC2626" portalBg="#FEF2F2" portalIcon={Shield} navItems={NAV} userName={displayName} userRole="Administrator">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#DC2626,#ef4444)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Administration Portal</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Fraud Detection</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>Monitor and investigate suspicious activities</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button style={{ background:"rgba(255,255,255,0.22)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", gap:6 }}>
            <ShieldAlert size={14} /> Review Alerts
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={AlertTriangle} label="Active Alerts" value={String(FRAUD_ALERTS.filter(a => a.status === "Pending").length)} color="#DC2626" bg="#FEF2F2" delay={0.05} />
        <StatCard icon={Eye} label="Investigating" value={String(FRAUD_ALERTS.filter(a => a.status === "Investigating").length)} color="#1677FF" bg="#EFF6FF" delay={0.10} />
        <StatCard icon={CheckCircle2} label="Resolved" value={String(FRAUD_ALERTS.filter(a => a.status === "Resolved").length)} color="#059669" bg="#ECFDF5" delay={0.15} />
        <StatCard icon={Ban} label="Blocked" value={String(FRAUD_ALERTS.filter(a => a.status === "Blocked").length)} color="#6b7280" bg="#f3f4f6" delay={0.20} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:20 }}>

        {/* Fraud Alerts */}
        <div>
          <SectionHeader title="Fraud Alerts" subtitle={`Found ${filteredAlerts.length} alerts`} />
          <Card>
            <div style={{ overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse" }}>
                <thead>
                  <tr style={{ background:"#f9fafb", borderBottom:"1px solid #f0f0f0" }}>
                    {["ID","Type","Severity","User","Time","Status","Action"].map(h => (
                      <th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:"#9ca3af", letterSpacing:"0.06em", textTransform:"uppercase", whiteSpace:"nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredAlerts.map((alert) => {
                    const severityStyle = getSeverityColor(alert.severity);
                    const statusStyle = getStatusColor(alert.status);
                    return (
                      <tr key={alert.id} style={{ borderBottom:"1px solid #f9fafb" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background="#f9fafb")}
                        onMouseLeave={(e) => (e.currentTarget.style.background="transparent")}>
                        <td style={{ padding:"11px 14px", fontSize:12, fontWeight:600, color:"#111", whiteSpace:"nowrap" }}>{alert.id}</td>
                        <td style={{ padding:"11px 14px", fontSize:12, color:"#6B7280", maxWidth: 200, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{alert.type}</td>
                        <td style={{ padding:"11px 14px" }}>
                          <Badge label={alert.severity} color={severityStyle.color} bg={severityStyle.bg} />
                        </td>
                        <td style={{ padding:"11px 14px", fontSize:12, color:"#6B7280" }}>{alert.user}</td>
                        <td style={{ padding:"11px 14px", fontSize:11, color:"#9ca3af", whiteSpace:"nowrap" }}>{alert.time}</td>
                        <td style={{ padding:"11px 14px" }}>
                          <Badge label={alert.status} color={statusStyle.color} bg={statusStyle.bg} />
                        </td>
                        <td style={{ padding:"11px 14px" }}>
                          <button 
                            onClick={() => handleInvestigate(alert)}
                            style={{ background:"#EFF6FF", border:"none", borderRadius:6, padding:"4px 8px", cursor:"pointer", display:"flex", alignItems:"center", gap:3, fontSize:11, fontWeight:600, color:"#1677FF" }}>
                            <Eye size={11} /> Investigate
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Fraud Rules */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* Active Rules */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:13, fontWeight:800, color:"#111", marginBottom:16 }}>Fraud Detection Rules</p>
            {FRAUD_RULES.map((rule) => (
              <div key={rule.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 0", borderBottom:"1px solid #f9fafb" }}>
                <div style={{ flex:1 }}>
                  <p style={{ fontSize:12, fontWeight:700, color:"#111" }}>{rule.name}</p>
                  <p style={{ fontSize:10, color:"#9ca3af" }}>{rule.threshold}</p>
                </div>
                <div style={{ 
                  width:40, height:20, borderRadius:10, background: rule.enabled ? "#16a34a" : "#d1d5db",
                  position:"relative", cursor:"pointer" 
                }}>
                  <div style={{ 
                    width:16, height:16, borderRadius:"50%", background:"#fff",
                    position:"absolute", top:2, left: rule.enabled ? 22 : 2,
                    transition:"left 0.2s"
                  }} />
                </div>
              </div>
            ))}
          </Card>

          {/* System Status */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#9ca3af", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:14 }}>System Status</p>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#16a34a", boxShadow:"0 0 6px #16a34a" }} />
              <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>Fraud Detection Active</span>
            </div>
            <div style={{ fontSize:11, color:"#6b7280", lineHeight:1.5 }}>
              Monitoring all transactions in real-time. System checks against 4 active rules.
            </div>
          </Card>
        </div>
      </div>

      {selectedAlert && (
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
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111" }}>Investigate Alert</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <ChevronRight size={20} color="#6b7280" style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>

            <div style={{ background: "#f8fafc", borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4 }}>Alert ID</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#111", marginBottom: 12 }}>{selectedAlert.id}</p>
              
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4 }}>Type</p>
              <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 12 }}>{selectedAlert.type}</p>
              
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4 }}>User</p>
              <p style={{ fontSize: 14, color: "#6B7280", marginBottom: 12 }}>{selectedAlert.user}</p>
              
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4 }}>Severity</p>
              <Badge label={selectedAlert.severity} color={getSeverityColor(selectedAlert.severity).color} bg={getSeverityColor(selectedAlert.severity).bg} />
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={() => {
                  alert("Alert marked as resolved");
                  setIsModalOpen(false);
                }}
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
                Mark Resolved
              </button>
              <button
                onClick={() => {
                  alert("User blocked successfully");
                  setIsModalOpen(false);
                }}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 10,
                  border: "none",
                  background: "#DC2626",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Block User
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </PortalShell>
  );
}
