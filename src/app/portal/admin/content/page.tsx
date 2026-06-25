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
  XCircle, Clock, Eye, Loader2, Edit, Trash2, Plus, Search, Filter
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

// Mock content data
const CONTENT_ITEMS = [
  { id: 1, type: "Blog", title: "Top 10 Beach Destinations in India", status: "Published", author: "Admin", date: "2024-01-15", views: 1240 },
  { id: 2, type: "Blog", title: "Complete Guide to Visa Applications", status: "Published", author: "Admin", date: "2024-01-10", views: 890 },
  { id: 3, type: "Banner", title: "Summer Sale 2024", status: "Active", author: "Admin", date: "2024-01-20", views: 5600 },
  { id: 4, type: "Blog", title: "Hidden Gems of Rajasthan", status: "Draft", author: "Editor", date: "2024-01-18", views: 0 },
  { id: 5, type: "FAQ", title: "How to cancel bookings?", status: "Published", author: "Admin", date: "2024-01-05", views: 2100 },
  { id: 6, type: "Banner", title: "Monsoon Special Offers", status: "Scheduled", author: "Admin", date: "2024-02-01", views: 0 },
  { id: 7, type: "Blog", title: "Budget Travel Tips", status: "Published", author: "Editor", date: "2024-01-12", views: 1560 },
  { id: 8, type: "FAQ", title: "Refund Policy Explained", status: "Published", author: "Admin", date: "2024-01-08", views: 980 },
];

const CONTENT_TYPES = ["All", "Blog", "Banner", "FAQ", "Page"];

export default function ContentManagementPage() {
  const displayName = useAuthDisplayName("Administrator");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedContent, setSelectedContent] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredContent = CONTENT_ITEMS.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || item.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "published":
      case "active":
        return { color: "#16a34a", bg: "#f0fdf4" };
      case "draft":
        return { color: "#6b7280", bg: "#f3f4f6" };
      case "scheduled":
        return { color: "#d97706", bg: "#fffbeb" };
      default:
        return { color: "#6b7280", bg: "#f3f4f6" };
    }
  };

  const handleEdit = (content: any) => {
    setSelectedContent(content);
    setIsModalOpen(true);
  };

  return (
    <PortalShell portalName="Administration" portalColor="#DC2626" portalBg="#FEF2F2" portalIcon={Shield} navItems={NAV} userName={displayName} userRole="Administrator">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
        style={{ background:"linear-gradient(135deg,#DC2626,#ef4444)", borderRadius:20, padding:"28px 32px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:200, height:200, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:13, fontWeight:600, opacity:0.75, marginBottom:6 }}>Administration Portal</p>
        <h1 style={{ fontSize:26, fontWeight:900, marginBottom:8 }}>Content Management</h1>
        <p style={{ fontSize:13, opacity:0.72, marginBottom:20 }}>Manage blogs, banners, FAQs, and site content</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <button style={{ background:"rgba(255,255,255,0.22)", border:"1px solid rgba(255,255,255,0.25)", borderRadius:999, padding:"7px 14px", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", gap:6 }}>
            <Plus size={14} /> Create Content
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={FileText} label="Total Content" value={String(CONTENT_ITEMS.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={CheckCircle2} label="Published" value={String(CONTENT_ITEMS.filter(i => i.status === "Published" || i.status === "Active").length)} color="#059669" bg="#ECFDF5" delay={0.10} />
        <StatCard icon={Clock} label="Drafts" value={String(CONTENT_ITEMS.filter(i => i.status === "Draft").length)} color="#D97706" bg="#FFFBEB" delay={0.15} />
        <StatCard icon={Eye} label="Total Views" value="12.4K" color="#DC2626" bg="#FEF2F2" delay={0.20} />
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, padding: "16px 18px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search content..."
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
            {CONTENT_TYPES.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 20,
                  border: selectedType === type ? "1px solid #DC2626" : "1px solid #e5e7eb",
                  background: selectedType === type ? "#FEF2F2" : "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  color: selectedType === type ? "#DC2626" : "#6b7280",
                  cursor: "pointer"
                }}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Content List */}
      <Card>
        <SectionHeader title="Content Items" subtitle={`Found ${filteredContent.length} items`} />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                {["Type", "Title", "Status", "Author", "Date", "Views", "Actions"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9ca3af", letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredContent.map((item) => {
                const statusStyle = getStatusColor(item.status);
                return (
                  <tr key={item.id} style={{ borderBottom: "1px solid #f9fafb" }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafb")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
                    <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 600, color: "#111" }}>{item.type}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#6B7280", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <Badge label={item.status} color={statusStyle.color} bg={statusStyle.bg} />
                    </td>
                    <td style={{ padding: "11px 14px", fontSize: 12, color: "#6B7280" }}>{item.author}</td>
                    <td style={{ padding: "11px 14px", fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" }}>{item.date}</td>
                    <td style={{ padding: "11px 14px", fontSize: 12, fontWeight: 700, color: "#111" }}>{item.views.toLocaleString()}</td>
                    <td style={{ padding: "11px 14px" }}>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button 
                          onClick={() => handleEdit(item)}
                          style={{ background: "#EFF6FF", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#1677FF" }}>
                          <Edit size={11} /> Edit
                        </button>
                        <button style={{ background: "#FEF2F2", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", display: "flex", alignItems: "center", gap: 3, fontSize: 11, fontWeight: 600, color: "#DC2626" }}>
                          <Trash2 size={11} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {selectedContent && (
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
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111" }}>Edit Content</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <ChevronRight size={20} color="#6b7280" style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 4, display: "block" }}>Title</label>
              <input
                type="text"
                defaultValue={selectedContent.title}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 14, outline: "none", background: "#f8fafc" }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 4, display: "block" }}>Type</label>
              <select
                defaultValue={selectedContent.type}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 14, outline: "none", background: "#f8fafc" }}
              >
                {CONTENT_TYPES.filter(t => t !== "All").map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 4, display: "block" }}>Status</label>
              <select
                defaultValue={selectedContent.status}
                style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid #e5e7eb", fontSize: 14, outline: "none", background: "#f8fafc" }}
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Active">Active</option>
              </select>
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
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Content updated successfully");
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
                Save Changes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </PortalShell>
  );
}
