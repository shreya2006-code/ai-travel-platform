"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, HeartPulse, CheckCircle, ArrowRight, Search, DollarSign, Clock, Info } from "lucide-react";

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

const POLICIES = [
  { 
    id: 1,
    name: "Trip Cancellation", 
    coverage: "Up to ₹50,000",
    price: "₹499",
    duration: "Single Trip",
    features: ["Trip cancellation", "Trip interruption", "Missed connection"],
    popular: false
  },
  { 
    id: 2,
    name: "Medical Emergencies", 
    coverage: "Up to ₹1,00,000",
    price: "₹899",
    duration: "Single Trip",
    features: ["Medical expenses", "Emergency evacuation", "Hospitalization"],
    popular: true
  },
  { 
    id: 3,
    name: "Lost Luggage", 
    coverage: "Up to ₹10,000",
    price: "₹299",
    duration: "Single Trip",
    features: ["Lost baggage", "Delayed baggage", "Personal effects"],
    popular: false
  },
  { 
    id: 4,
    name: "Comprehensive", 
    coverage: "Up to ₹2,00,000",
    price: "₹1,499",
    duration: "Annual",
    features: ["All of the above", "Flight accident", "Travel delay"],
    popular: true
  },
  { 
    id: 5,
    name: "Basic", 
    coverage: "Up to ₹25,000",
    price: "₹199",
    duration: "Single Trip",
    features: ["Basic medical", "Trip cancellation"],
    popular: false
  },
  { 
    id: 6,
    name: "Premium", 
    coverage: "Up to ₹5,00,000",
    price: "₹2,499",
    duration: "Annual",
    features: ["All comprehensive features", "24/7 assistance", "Cashless claims"],
    popular: false
  },
];

export default function TravelInsurancePage() {
  const displayName = useAuthDisplayName("Traveler");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPolicy, setSelectedPolicy] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPolicies = POLICIES.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handlePurchase = (policy: any) => {
    setSelectedPolicy(policy);
    setIsModalOpen(true);
  };

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>Travel Insurance</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Protect your trip with trusted travel insurance plans.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Shield} label="Plans Available" value={String(POLICIES.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={HeartPulse} label="Medical Cover" value="₹5L" color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={CheckCircle} label="Instant Approval" value="Yes" color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 12, padding: "16px 18px" }}>
          <div style={{ flex: 1, position: "relative" }}>
            <Search size={18} color="#9ca3af" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
            <input
              type="text"
              placeholder="Search insurance plans..."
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
        </div>
      </Card>

      <Card>
        <SectionHeader title="Insurance Plans" subtitle={`Found ${filteredPolicies.length} plans`} />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16, padding: "0 18px 18px" }}>
          {filteredPolicies.map((policy) => (
            <div key={policy.id} style={{ background: "#f8fafc", borderRadius: 16, border: policy.popular ? "2px solid #1677FF" : "1px solid #e5e7eb", overflow: "hidden", position: "relative" }}>
              {policy.popular && (
                <div style={{ position: "absolute", top: 0, right: 0, background: "#1677FF", color: "#fff", fontSize: 10, fontWeight: 700, padding: "4px 12px", borderBottomLeftRadius: 12 }}>
                  POPULAR
                </div>
              )}
              <div style={{ padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <Shield size={24} color="#1677FF" />
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: "#111" }}>{policy.name}</h3>
                </div>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <Badge label={policy.duration} color="#2563eb" bg="#eff6ff" />
                  <Badge label={policy.coverage} color="#059669" bg="#ECFDF5" />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <p style={{ fontSize: 11, fontWeight: 700, color: "#9ca3af", marginBottom: 6, textTransform: "uppercase" }}>Coverage includes:</p>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12, color: "#6b7280" }}>
                    {policy.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid #e5e7eb" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <DollarSign size={14} color="#6b7280" />
                    <span style={{ fontSize: 18, fontWeight: 900, color: "#111" }}>{policy.price}</span>
                  </div>
                  <button
                    onClick={() => handlePurchase(policy)}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 8,
                      background: policy.popular ? "#1677FF" : "#fff",
                      color: policy.popular ? "#fff" : "#1677FF",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      border: policy.popular ? "none" : "1px solid #1677FF"
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {selectedPolicy && (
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
              maxWidth: 420,
              zIndex: 51,
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111" }}>Purchase Insurance</h2>
              <button onClick={() => setIsModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <ArrowRight size={20} color="#6b7280" style={{ transform: "rotate(45deg)" }} />
              </button>
            </div>

            <div style={{ background: "#f8fafc", borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>Plan</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 8 }}>{selectedPolicy.name}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid #e5e7eb" }}>
                <span style={{ fontSize: 13, color: "#6b7280" }}>Total Price</span>
                <span style={{ fontSize: 18, fontWeight: 900, color: "#1677FF" }}>{selectedPolicy.price}</span>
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
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Insurance purchase functionality would integrate with payment gateway");
                  setIsModalOpen(false);
                }}
                style={{
                  flex: 1,
                  padding: 12,
                  borderRadius: 10,
                  border: "none",
                  background: "#1677FF",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Confirm Purchase
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </PortalShell>
  );
}
