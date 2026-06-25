"use client";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge, PrimaryButton } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { Building2, LayoutDashboard, Package, BookOpen, BarChart2, DollarSign, Settings, CalendarDays, Users, Ticket, ArrowRight, CheckCircle, XCircle } from "lucide-react";

const NAV = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/portal/hotel-partner" },
  { icon: Building2, label: "Property Registration", href: "/portal/hotel-partner/register" },
  { icon: Package, label: "Inventory Management", href: "/portal/hotel-partner/inventory" },
  { icon: BookOpen, label: "Booking Management", href: "/portal/hotel-partner/bookings" },
  { icon: DollarSign, label: "Revenue Dashboard", href: "/portal/hotel-partner/revenue" },
  { icon: Settings, label: "Pricing Management", href: "/portal/hotel-partner/pricing" },
  { icon: BarChart2, label: "Analytics Dashboard", href: "/portal/hotel-partner/analytics" },
];

const BOOKINGS = [
  { id: "B-1021", guest: "Amit Sharma", room: "Deluxe Suite", checkin: "Dec 28", checkout: "Dec 31", status: "Confirmed", amount: "₹18,000" },
  { id: "B-1037", guest: "Priya Mehta", room: "Standard Room", checkin: "Jan 2", checkout: "Jan 5", status: "Pending", amount: "₹9,500" },
  { id: "B-1045", guest: "Raj Patel", room: "Ocean View", checkin: "Jan 8", checkout: "Jan 12", status: "Confirmed", amount: "₹32,000" },
  { id: "B-1052", guest: "Sara Khan", room: "Family Suite", checkin: "Jan 15", checkout: "Jan 18", status: "Cancelled", amount: "₹22,500" },
  { id: "B-1068", guest: "Tom Wilson", room: "Penthouse", checkin: "Feb 1", checkout: "Feb 5", status: "Confirmed", amount: "₹75,000" },
];

const STATUS_STYLE: Record<string, { color: string; bg: string }> = {
  Confirmed: { color: "#16a34a", bg: "#ecfdf5" },
  Pending: { color: "#d97706", bg: "#ffedd5" },
  Cancelled: { color: "#dc2626", bg: "#fee2e2" },
};

export default function BookingManagementPage() {
  const displayName = useAuthDisplayName("Hotel Partner");

  return (
    <PortalShell portalName="Hotel Partner" portalColor="#059669" portalBg="#ECFDF5" portalIcon={Building2} navItems={NAV} userName={displayName} userRole="Property Manager">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#059669,#10b981)", borderRadius: 20, padding: "26px 30px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -16, top: -28, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>HOTEL PARTNER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Booking Management</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Review upcoming bookings, confirm new arrivals, and keep your property schedule on track.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={CalendarDays} label="Upcoming Check-ins" value="32" color="#059669" bg="#ecfdf5" delay={0.05} />
        <StatCard icon={Users} label="Active Guests" value="87" change="+4%" color="#1677FF" bg="#eff6ff" delay={0.1} />
        <StatCard icon={Ticket} label="Pending Requests" value="7" color="#d97706" bg="#ffedd5" delay={0.15} />
        <StatCard icon={ArrowRight} label="No-shows" value="3" color="#dc2626" bg="#fee2e2" delay={0.2} />
      </div>

      <Card>
        <SectionHeader title="Recent Bookings" subtitle="Manage the latest reservations" action={<PrimaryButton label="Export Bookings" color="#059669" />} />
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                { ["ID", "Guest", "Room", "Check-in", "Check-out", "Amount", "Status"].map((heading) => (
                  <th key={heading} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.06em" }}>{heading}</th>
                )) }
              </tr>
            </thead>
            <tbody>
              {BOOKINGS.map((booking) => (
                <tr key={booking.id} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 700 }}>{booking.id}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#374151" }}>{booking.guest}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#6b7280" }}>{booking.room}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#6b7280" }}>{booking.checkin}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#6b7280" }}>{booking.checkout}</td>
                  <td style={{ padding: "14px 16px", fontSize: 13, color: "#111" }}>{booking.amount}</td>
                  <td style={{ padding: "14px 16px" }}><Badge label={booking.status} color={STATUS_STYLE[booking.status]?.color ?? "#374151"} bg={STATUS_STYLE[booking.status]?.bg ?? "#f3f4f6"} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PortalShell>
  );
}
