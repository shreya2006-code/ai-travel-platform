"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { StatCard, SectionHeader, Card, Badge, PrimaryButton } from "@/components/portal/DashboardWidgets";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2, LayoutDashboard, Package, BookOpen,
  BarChart2, DollarSign, Settings, BedDouble,
  Plus, Upload, Sparkles, TrendingUp, TrendingDown,
  Calendar, Wrench, Eye, ToggleLeft, ToggleRight
} from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard",             href: "/portal/hotel-partner" },
  { icon: Building2,       label: "Property Registration",  href: "/portal/hotel-partner/register" },
  { icon: Package,         label: "Inventory Management",   href: "/portal/hotel-partner/inventory" },
  { icon: BookOpen,        label: "Booking Management",     href: "/portal/hotel-partner/bookings" },
  { icon: DollarSign,      label: "Revenue Dashboard",      href: "/portal/hotel-partner/revenue" },
  { icon: Settings,        label: "Pricing Management",     href: "/portal/hotel-partner/pricing" },
  { icon: BarChart2,       label: "Analytics Dashboard",    href: "/portal/hotel-partner/analytics" },
];

const ROOMS = [
  { id:"R-101", type:"Deluxe Suite",  floor:1, capacity:2, price:"₹4,500", status:"Available",    occupancy:90, maintenance:false },
  { id:"R-102", type:"Deluxe Suite",  floor:1, capacity:2, price:"₹4,500", status:"Occupied",     occupancy:90, maintenance:false },
  { id:"R-201", type:"Standard Room", floor:2, capacity:2, price:"₹2,500", status:"Available",    occupancy:68, maintenance:false },
  { id:"R-202", type:"Standard Room", floor:2, capacity:2, price:"₹2,500", status:"Maintenance",  occupancy:0,  maintenance:true  },
  { id:"R-203", type:"Standard Room", floor:2, capacity:2, price:"₹2,500", status:"Occupied",     occupancy:68, maintenance:false },
  { id:"R-301", type:"Ocean View",    floor:3, capacity:3, price:"₹6,000", status:"Available",    occupancy:73, maintenance:false },
  { id:"R-302", type:"Ocean View",    floor:3, capacity:3, price:"₹6,000", status:"Occupied",     occupancy:73, maintenance:false },
  { id:"R-401", type:"Penthouse",     floor:4, capacity:4, price:"₹15,000",status:"Available",    occupancy:67, maintenance:false },
];

const STATUS_STYLE: Record<string, { color: string; bg: string }> = {
  Available:   { color:"#16a34a", bg:"#f0fdf4" },
  Occupied:    { color:"#2563eb", bg:"#eff6ff" },
  Maintenance: { color:"#d97706", bg:"#fffbeb" },
  Blocked:     { color:"#dc2626", bg:"#fef2f2" },
};

const CALENDAR_WEEKS = [
  ["25","26","27","28","29","30","31"],
  ["1","2","3","4","5","6","7"],
  ["8","9","10","11","12","13","14"],
  ["15","16","17","18","19","20","21"],
];
const CALENDAR_OCCUPIED = ["27","28","29","3","4","5","11","12"];
const CALENDAR_BLOCKED  = ["30","13","14"];

const AI_FORECASTS = [
  { label:"Predicted Occupancy (Next 7 days)", value:"84%",   change:"+6%",  up:true,  icon:TrendingUp  },
  { label:"Demand Forecast (Jan Peak)",        value:"High",  change:"Peak", up:true,  icon:TrendingUp  },
  { label:"Inventory Optimization",            value:"18 rooms", change:"Release",  up:true,  icon:BedDouble   },
  { label:"Cancellation Risk",                 value:"12%",   change:"-3%",  up:false, icon:TrendingDown },
];

function AIBadge({ label }: { label: string }) {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:4, background:"#7c3aed15", border:"1px solid #7c3aed33", borderRadius:999, padding:"3px 10px", fontSize:10, fontWeight:700, color:"#7c3aed" }}>
      <Sparkles size={9} /> {label}
    </span>
  );
}

function RoomRow({ room, onToggleMaintenance }: { room: typeof ROOMS[0]; onToggleMaintenance: (id: string) => void }) {
  const s = STATUS_STYLE[room.status] ?? STATUS_STYLE.Available;
  return (
    <tr style={{ borderBottom:"1px solid #f9fafb" }}
      onMouseEnter={(e) => (e.currentTarget.style.background="#f9fafb")}
      onMouseLeave={(e) => (e.currentTarget.style.background="transparent")}>
      <td style={{ padding:"11px 16px", fontSize:13, fontWeight:700, color:"#111", whiteSpace:"nowrap" }}>{room.id}</td>
      <td style={{ padding:"11px 16px", fontSize:12, color:"#6b7280", whiteSpace:"nowrap" }}>{room.type}</td>
      <td style={{ padding:"11px 16px", fontSize:12, color:"#6b7280" }}>Floor {room.floor}</td>
      <td style={{ padding:"11px 16px", fontSize:12, color:"#6b7280" }}>{room.capacity} guests</td>
      <td style={{ padding:"11px 16px", fontSize:13, fontWeight:700, color:"#111" }}>{room.price}/night</td>
      <td style={{ padding:"11px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ flex:1, height:5, background:"#f0f0f0", borderRadius:999, minWidth:60 }}>
            <div style={{ height:"100%", width:`${room.occupancy}%`, background: room.occupancy > 80 ? "#16a34a" : room.occupancy > 50 ? "#d97706" : "#2563eb", borderRadius:999 }} />
          </div>
          <span style={{ fontSize:11, color:"#9ca3af", whiteSpace:"nowrap" }}>{room.occupancy}%</span>
        </div>
      </td>
      <td style={{ padding:"11px 16px" }}><Badge label={room.status} color={s.color} bg={s.bg} /></td>
      <td style={{ padding:"11px 16px" }}>
        <div style={{ display:"flex", gap:6 }}>
          <button title="View" style={{ padding:"5px", border:"1px solid #e5e7eb", borderRadius:7, background:"#fff", cursor:"pointer" }}>
            <Eye size={13} color="#6b7280" />
          </button>
          <button title={room.maintenance ? "Remove Block" : "Maintenance Block"}
            onClick={() => onToggleMaintenance(room.id)}
            style={{ padding:"5px", border:`1px solid ${room.maintenance ? "#d97706":"#e5e7eb"}`, borderRadius:7, background: room.maintenance ? "#fffbeb":"#fff", cursor:"pointer" }}>
            <Wrench size={13} color={room.maintenance ? "#d97706":"#6b7280"} />
          </button>
          {room.maintenance
            ? <button onClick={() => onToggleMaintenance(room.id)} style={{ padding:"5px", border:"none", background:"none", cursor:"pointer" }}><ToggleLeft size={20} color="#d97706" /></button>
            : <button style={{ padding:"5px", border:"none", background:"none", cursor:"pointer" }}><ToggleRight size={20} color="#16a34a" /></button>
          }
        </div>
      </td>
    </tr>
  );
}

export default function InventoryPage() {
  const [rooms, setRooms] = useState(ROOMS);
  const [filterType, setFilterType] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [activeTab, setActiveTab] = useState<"list" | "calendar">("list");

  const toggleMaintenance = (id: string) => {
    setRooms(prev => prev.map(r => r.id === id ? {
      ...r,
      maintenance: !r.maintenance,
      status: !r.maintenance ? "Maintenance" : "Available",
      occupancy: !r.maintenance ? 0 : 0,
    } : r));
  };

  const filtered = rooms.filter(r =>
    (filterType   === "All" || r.type   === filterType) &&
    (filterStatus === "All" || r.status === filterStatus)
  );

  const types    = ["All", ...Array.from(new Set(rooms.map(r => r.type)))];
  const statuses = ["All", "Available", "Occupied", "Maintenance", "Blocked"];

  const total       = rooms.length;
  const available   = rooms.filter(r => r.status === "Available").length;
  const occupied    = rooms.filter(r => r.status === "Occupied").length;
  const maintenance = rooms.filter(r => r.status === "Maintenance").length;

  return (
    <PortalShell portalName="Hotel Partner" portalColor="#059669" portalBg="#ECFDF5" portalIcon={Building2} navItems={NAV} userName={displayName} userRole="Property Manager">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.4 }}
        style={{ background:"linear-gradient(135deg,#059669,#10b981)", borderRadius:20, padding:"24px 28px", marginBottom:28, color:"#fff", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-20, top:-30, width:180, height:180, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
        <p style={{ fontSize:12, fontWeight:600, opacity:0.75, marginBottom:4 }}>FR-002</p>
        <h1 style={{ fontSize:22, fontWeight:900, marginBottom:4 }}>Inventory Management</h1>
        <p style={{ fontSize:12, opacity:0.72, marginBottom:18 }}>Centralized room inventory · Managed by {displayName}</p>
        <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
          <PrimaryButton label="Add New Room" color="rgba(255,255,255,0.25)" icon={Plus} />
          <PrimaryButton label="Bulk Upload" color="rgba(255,255,255,0.15)" icon={Upload} />
        </div>
      </motion.div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))", gap:14, marginBottom:28 }}>
        <StatCard icon={BedDouble}  label="Total Rooms"       value={String(total)}       color="#059669" bg="#ECFDF5" delay={0.05} />
        <StatCard icon={ToggleRight} label="Available"         value={String(available)}   color="#16a34a" bg="#f0fdf4" delay={0.10} />
        <StatCard icon={BookOpen}   label="Occupied"           value={String(occupied)}    color="#2563eb" bg="#eff6ff" delay={0.15} />
        <StatCard icon={Wrench}     label="Maintenance"        value={String(maintenance)} color="#d97706" bg="#fffbeb" delay={0.20} />
        <StatCard icon={TrendingUp} label="Occupancy Rate"     value={`${Math.round((occupied/total)*100)}%`} change="+5%" color="#7c3aed" bg="#f5f3ff" delay={0.25} />
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 300px", gap:20 }}>

        {/* Main Table + Calendar */}
        <div>
          {/* Tab + Filters */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16, flexWrap:"wrap", gap:10 }}>
            <div style={{ display:"flex", gap:4, background:"#f0f0f0", borderRadius:12, padding:4 }}>
              {(["list","calendar"] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{ padding:"7px 18px", borderRadius:9, border:"none", cursor:"pointer", fontSize:12, fontWeight:700,
                    background: activeTab === tab ? "#fff":"transparent",
                    color: activeTab === tab ? "#059669":"#6b7280",
                    boxShadow: activeTab === tab ? "0 2px 8px rgba(0,0,0,0.08)":"none",
                    transition:"all 0.15s" }}>
                  {tab === "list" ? "🗂 Room List" : "📅 Calendar"}
                </button>
              ))}
            </div>
            {activeTab === "list" && (
              <div style={{ display:"flex", gap:8 }}>
                <select value={filterType} onChange={(e) => setFilterType(e.target.value)}
                  style={{ border:"1.5px solid #e5e7eb", borderRadius:9, padding:"7px 12px", fontSize:12, fontWeight:600, color:"#374151", background:"#fff", outline:"none" }}>
                  {types.map(t => <option key={t}>{t}</option>)}
                </select>
                <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
                  style={{ border:"1.5px solid #e5e7eb", borderRadius:9, padding:"7px 12px", fontSize:12, fontWeight:600, color:"#374151", background:"#fff", outline:"none" }}>
                  {statuses.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "list" ? (
              <motion.div key="list" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                <Card>
                  <div style={{ overflowX:"auto" }}>
                    <table style={{ width:"100%", borderCollapse:"collapse" }}>
                      <thead>
                        <tr style={{ background:"#f9fafb", borderBottom:"1px solid #f0f0f0" }}>
                          {["Room ID","Type","Floor","Capacity","Price","Occupancy","Status","Actions"].map(h => (
                            <th key={h} style={{ padding:"11px 16px", textAlign:"left", fontSize:10, fontWeight:700, color:"#9ca3af", letterSpacing:"0.06em", textTransform:"uppercase", whiteSpace:"nowrap" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map(r => <RoomRow key={r.id} room={r} onToggleMaintenance={toggleMaintenance} />)}
                      </tbody>
                    </table>
                  </div>
                  {filtered.length === 0 && (
                    <div style={{ padding:"40px", textAlign:"center", color:"#9ca3af", fontSize:13 }}>No rooms match the selected filters</div>
                  )}
                </Card>

                {/* Bulk Upload */}
                <Card style={{ marginTop:16, padding:20 }}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
                    <div>
                      <p style={{ fontSize:14, fontWeight:800, color:"#111" }}>Bulk Inventory Upload</p>
                      <p style={{ fontSize:12, color:"#9ca3af" }}>Upload CSV to add/update multiple rooms at once</p>
                    </div>
                    <AIBadge label="AI Validation" />
                  </div>
                  <div style={{ border:"2px dashed #d1d5db", borderRadius:10, padding:"24px", textAlign:"center", cursor:"pointer" }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor="#059669")}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor="#d1d5db")}>
                    <Upload size={24} color="#9ca3af" style={{ margin:"0 auto 8px" }} />
                    <p style={{ fontSize:12, color:"#6b7280" }}>Drop CSV / Excel file here or <span style={{ color:"#059669", fontWeight:700 }}>browse</span></p>
                    <p style={{ fontSize:11, color:"#9ca3af", marginTop:4 }}>Supports .csv, .xlsx · Max 10MB</p>
                  </div>
                  <div style={{ display:"flex", justifyContent:"flex-end", marginTop:12, gap:8 }}>
                    <button style={{ padding:"8px 16px", border:"1.5px solid #e5e7eb", borderRadius:9, background:"#fff", fontSize:12, fontWeight:700, color:"#374151", cursor:"pointer" }}>
                      📥 Download Template
                    </button>
                    <PrimaryButton label="Upload & Process" color="#059669" icon={Upload} />
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div key="calendar" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
                <Card style={{ padding:20 }}>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:16 }}>
                    <div>
                      <p style={{ fontSize:14, fontWeight:800, color:"#111" }}>Reservation Calendar</p>
                      <p style={{ fontSize:12, color:"#9ca3af" }}>January 2025 · Availability overview</p>
                    </div>
                    <div style={{ display:"flex", gap:10 }}>
                      {[{ label:"Available", color:"#16a34a", bg:"#f0fdf4" },{ label:"Occupied", color:"#2563eb", bg:"#eff6ff" },{ label:"Blocked", color:"#dc2626", bg:"#fef2f2" }]
                        .map(l => <Badge key={l.label} label={l.label} color={l.color} bg={l.bg} />)}
                    </div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:8 }}>
                    {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
                      <div key={d} style={{ textAlign:"center", fontSize:10, fontWeight:800, color:"#9ca3af", padding:"6px 0" }}>{d}</div>
                    ))}
                  </div>
                  {CALENDAR_WEEKS.map((week, wi) => (
                    <div key={wi} style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:4 }}>
                      {week.map((day) => {
                        const isOccupied  = CALENDAR_OCCUPIED.includes(day);
                        const isBlocked   = CALENDAR_BLOCKED.includes(day);
                        const isToday     = day === "28";
                        return (
                          <div key={day} style={{
                            textAlign:"center", padding:"10px 4px", borderRadius:10, fontSize:12, fontWeight:700, cursor:"pointer",
                            background: isBlocked ? "#fef2f2" : isOccupied ? "#eff6ff" : "#f0fdf4",
                            color:      isBlocked ? "#dc2626"  : isOccupied ? "#2563eb" : "#16a34a",
                            border:     isToday ? "2px solid #059669" : "1px solid transparent",
                            transition:"transform 0.1s",
                          }}
                            onMouseEnter={(e) => (e.currentTarget.style.transform="scale(1.05)")}
                            onMouseLeave={(e) => (e.currentTarget.style.transform="scale(1)")}>
                            {day}
                            {isToday && <div style={{ width:4, height:4, borderRadius:"50%", background:"#059669", margin:"2px auto 0" }} />}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* AI Panel + Occupancy */}
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>

          {/* AI Capabilities */}
          <Card style={{ padding:20 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:16 }}>
              <Sparkles size={16} color="#7c3aed" />
              <p style={{ fontSize:12, fontWeight:800, color:"#111" }}>AI Capabilities</p>
            </div>
            {AI_FORECASTS.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.label} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid #f0f0f0" }}>
                  <div>
                    <p style={{ fontSize:11, color:"#6b7280", marginBottom:2 }}>{f.label}</p>
                    <p style={{ fontSize:15, fontWeight:800, color:"#111" }}>{f.value}</p>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:4, background: f.up ? "#f0fdf4":"#fef2f2", borderRadius:999, padding:"3px 8px" }}>
                    <Icon size={11} color={f.up ? "#16a34a":"#dc2626"} />
                    <span style={{ fontSize:10, fontWeight:700, color: f.up ? "#16a34a":"#dc2626" }}>{f.change}</span>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop:14, padding:"10px 12px", background:"#f5f3ff", borderRadius:10 }}>
              <p style={{ fontSize:11, fontWeight:700, color:"#7c3aed", marginBottom:4 }}>AI Recommendation</p>
              <p style={{ fontSize:11, color:"#6b7280", lineHeight:1.5 }}>
                Release 18 blocked rooms for Jan 3–7 to capture peak demand. Predicted revenue uplift: <strong style={{ color:"#059669" }}>₹1.2L</strong>
              </p>
            </div>
          </Card>

          {/* Room Type Occupancy */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:800, color:"#111", marginBottom:16 }}>Occupancy by Type</p>
            {[
              { type:"Deluxe Suite",  pct:90, color:"#059669" },
              { type:"Standard Room", pct:68, color:"#2563eb" },
              { type:"Ocean View",    pct:73, color:"#d97706" },
              { type:"Penthouse",     pct:67, color:"#7c3aed" },
            ].map((r) => (
              <div key={r.type} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{r.type}</span>
                  <span style={{ fontSize:11, fontWeight:700, color:r.color }}>{r.pct}%</span>
                </div>
                <div style={{ height:7, background:"#f0f0f0", borderRadius:999 }}>
                  <motion.div initial={{ width:0 }} animate={{ width:`${r.pct}%` }} transition={{ duration:0.8, delay:0.3 }}
                    style={{ height:"100%", background:r.color, borderRadius:999 }} />
                </div>
              </div>
            ))}
          </Card>

          {/* Availability Management Quick Actions */}
          <Card style={{ padding:20 }}>
            <p style={{ fontSize:12, fontWeight:800, color:"#111", marginBottom:14 }}>Availability Management</p>
            {[
              { label:"Block for Renovation",  icon:"🔧", action:"Block" },
              { label:"Open Seasonal Rooms",   icon:"🌅", action:"Activate" },
              { label:"Occupancy Tracking",    icon:"📊", action:"View" },
              { label:"Demand Prediction",     icon:"🤖", action:"Forecast" },
            ].map((a) => (
              <button key={a.label}
                style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", background:"#f9fafb", border:"1px solid #f0f0f0", borderRadius:10, padding:"10px 12px", marginBottom:8, cursor:"pointer" }}
                onMouseEnter={(e) => { e.currentTarget.style.background="#ECFDF5"; e.currentTarget.style.borderColor="#059669"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background="#f9fafb"; e.currentTarget.style.borderColor="#f0f0f0"; }}>
                <span style={{ fontSize:12, fontWeight:600, color:"#374151", display:"flex", alignItems:"center", gap:8 }}>
                  {a.icon} {a.label}
                </span>
                <span style={{ fontSize:11, fontWeight:700, color:"#059669" }}>{a.action} →</span>
              </button>
            ))}
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
