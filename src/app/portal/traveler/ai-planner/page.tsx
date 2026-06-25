"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Sparkles, Compass, Star, ArrowRight, Loader2, MapPin, Clock, DollarSign } from "lucide-react";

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

// Rule-based trip suggestions based on preferences
const TRIP_TEMPLATES = [
  {
    id: 1,
    title: "Weekend Beach Getaway",
    description: "Relaxing beach destinations with luxury stays",
    destinations: ["Goa", "Varkala", "Gokarna"],
    duration: "3-4 days",
    budget: "₹15,000 - ₹25,000",
    bestFor: "relaxation",
    activities: ["Beach walks", "Water sports", "Seafood dining"],
    icon: "🏖️"
  },
  {
    id: 2,
    title: "Mountain Adventure",
    description: "Thrilling trekking and nature experiences",
    destinations: ["Manali", "Leh-Ladakh", "Rishikesh"],
    duration: "5-7 days",
    budget: "₹20,000 - ₹35,000",
    bestFor: "adventure",
    activities: ["Trekking", "River rafting", "Camping"],
    icon: "🏔️"
  },
  {
    id: 3,
    title: "Cultural Heritage Tour",
    description: "Explore India's rich history and architecture",
    destinations: ["Jaipur", "Udaipur", "Delhi", "Agra"],
    duration: "5-6 days",
    budget: "₹25,000 - ₹40,000",
    bestFor: "culture",
    activities: ["Palace visits", "Local cuisine", "Heritage walks"],
    icon: "🏛️"
  },
  {
    id: 4,
    title: "Romantic Escape",
    description: "Perfect for couples seeking intimate experiences",
    destinations: ["Udaipur", "Kerala Backwaters", "Andaman"],
    duration: "4-5 days",
    budget: "₹30,000 - ₹50,000",
    bestFor: "romance",
    activities: ["Sunset cruises", "Spa treatments", "Private dining"],
    icon: "💕"
  },
  {
    id: 5,
    title: "Family Fun Trip",
    description: "Kid-friendly destinations with entertainment",
    destinations: ["Goa", "Jim Corbett", "Mysore"],
    duration: "4-6 days",
    budget: "₹35,000 - ₹55,000",
    bestFor: "family",
    activities: ["Wildlife safari", "Amusement parks", "Beach activities"],
    icon: "👨‍👩‍👧‍👦"
  },
  {
    id: 6,
    title: "Spiritual Journey",
    description: "Visit sacred sites and find inner peace",
    destinations: ["Varanasi", "Rishikesh", "Amritsar"],
    duration: "4-5 days",
    budget: "₹15,000 - ₹25,000",
    bestFor: "spirituality",
    activities: ["Temple visits", "Meditation", "Ganga Aarti"],
    icon: "🙏"
  }
];

export default function AITravelPlannerPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [selectedPreference, setSelectedPreference] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedTrip, setGeneratedTrip] = useState<any>(null);

  const handleGenerate = () => {
    if (!selectedPreference) return;
    
    setGenerating(true);
    
    // Simulate AI generation with rule-based logic
    setTimeout(() => {
      const preferenceMap: Record<string, string> = {
        "relaxation": "Weekend Beach Getaway",
        "adventure": "Mountain Adventure",
        "culture": "Cultural Heritage Tour",
        "romance": "Romantic Escape",
        "family": "Family Fun Trip",
        "spirituality": "Spiritual Journey"
      };
      
      const tripTitle = preferenceMap[selectedPreference] || "Weekend Beach Getaway";
      const trip = TRIP_TEMPLATES.find(t => t.title === tripTitle) || TRIP_TEMPLATES[0];
      
      setGeneratedTrip(trip);
      setGenerating(false);
    }, 1500);
  };

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>AI Travel Planner</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Generate smart trip plans across flights, hotels, and experiences.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={Sparkles} label="Suggested Trips" value="6" color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={Compass} label="Personalized Plans" value="4" color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={Star} label="Top Picks" value="2" color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <SectionHeader title="Plan Your Trip" subtitle="Tell us your travel preference" />
        <div style={{ padding: "0 18px 18px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 16 }}>
            {[
              { value: "relaxation", label: "Relaxation", emoji: "🏖️" },
              { value: "adventure", label: "Adventure", emoji: "🏔️" },
              { value: "culture", label: "Culture", emoji: "🏛️" },
              { value: "romance", label: "Romance", emoji: "💕" },
              { value: "family", label: "Family", emoji: "👨‍👩‍👧‍👦" },
              { value: "spirituality", label: "Spirituality", emoji: "🙏" },
            ].map((pref) => (
              <button
                key={pref.value}
                onClick={() => setSelectedPreference(pref.value)}
                style={{
                  padding: "16px 12px",
                  borderRadius: 12,
                  border: selectedPreference === pref.value ? "2px solid #1677FF" : "1px solid #e5e7eb",
                  background: selectedPreference === pref.value ? "#EFF6FF" : "#fff",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  textAlign: "center"
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 4 }}>{pref.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{pref.label}</div>
              </button>
            ))}
          </div>
          <button
            onClick={handleGenerate}
            disabled={!selectedPreference || generating}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: 10,
              border: "none",
              background: !selectedPreference || generating ? "#9ca3af" : "#1677FF",
              color: "#fff",
              fontSize: 14,
              fontWeight: 600,
              cursor: !selectedPreference || generating ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8
            }}
          >
            {generating ? <Loader2 size={16} className="animate-spin" /> : <Bot size={16} />}
            {generating ? "Generating your trip..." : "Generate AI Trip Plan"}
          </button>
        </div>
      </Card>

      {generatedTrip && (
        <Card>
          <SectionHeader title="Your AI-Generated Trip" subtitle={`Based on your preference: ${selectedPreference}`} />
          <div style={{ padding: "0 18px 18px" }}>
            <div style={{ background: "linear-gradient(135deg,#7C3AED,#EC4899)", borderRadius: 16, padding: 24, marginBottom: 20, color: "#fff" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                <span style={{ fontSize: 40 }}>{generatedTrip.icon}</span>
                <div>
                  <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{generatedTrip.title}</h3>
                  <p style={{ fontSize: 13, opacity: 0.9 }}>{generatedTrip.description}</p>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 20 }}>
              <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <MapPin size={16} color="#1677FF" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280" }}>DESTINATIONS</span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{generatedTrip.destinations.join(", ")}</p>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <Clock size={16} color="#059669" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280" }}>DURATION</span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{generatedTrip.duration}</p>
              </div>
              <div style={{ background: "#f8fafc", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <DollarSign size={16} color="#D97706" />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#6b7280" }}>BUDGET</span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 700, color: "#111" }}>{generatedTrip.budget}</p>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 12, fontWeight: 700, color: "#9ca3af", marginBottom: 8, textTransform: "uppercase" }}>Recommended Activities</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {generatedTrip.activities.map((activity: string, idx: number) => (
                  <Badge key={idx} label={activity} color="#1677FF" bg="#EFF6FF" />
                ))}
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  background: "#fff",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#374151",
                  cursor: "pointer"
                }}
              >
                Save Plan
              </button>
              <button
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 10,
                  border: "none",
                  background: "#1677FF",
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Book Now
              </button>
            </div>
          </div>
        </Card>
      )}

      {!generatedTrip && (
        <Card>
          <SectionHeader title="Trip Suggestions" subtitle="AI-curated itineraries for your next vacation" />
          <div style={{ display: "grid", gap: 12, padding: "0 18px 18px" }}>
            {TRIP_TEMPLATES.slice(0, 3).map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "16px 18px", background: "#f8fafc", borderRadius: 16, border: "1px solid #e5e7eb" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{item.icon}</span>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: "#111" }}>{item.title}</p>
                    <p style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{item.description}</p>
                  </div>
                </div>
                <Badge label="Try" color="#2563eb" bg="#eff6ff" />
              </div>
            ))}
          </div>
        </Card>
      )}
    </PortalShell>
  );
}
