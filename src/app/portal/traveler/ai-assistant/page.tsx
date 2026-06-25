"use client";
import { useState } from "react";
import PortalShell from "@/components/portal/PortalShell";
import { useAuthDisplayName } from "@/lib/authClient";
import { StatCard, SectionHeader, Card, Badge } from "@/components/portal/DashboardWidgets";
import { motion } from "framer-motion";
import { User, Globe, Train, Hotel, Plane, Map, Calendar, FileText, Shield, Bot, Zap, Sparkles, MessageSquare, HelpCircle, ArrowRight, Send, Loader2 } from "lucide-react";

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

const QUICK_ACTIONS = [
  { task: "Plan itinerary", details: "Get a full day-by-day schedule with recommendations.", icon: "📅" },
  { task: "Book hotels", details: "Find the right hotel based on budget and preferences.", icon: "🏨" },
  { task: "Visa advice", details: "Receive quick visa eligibility guidance.", icon: "📄" },
  { task: "Flight deals", details: "Find the best flight prices for your route.", icon: "✈️" },
  { task: "Local tips", details: "Get insider tips for your destination.", icon: "💡" },
  { task: "Weather info", details: "Check weather conditions for your travel dates.", icon: "🌤️" },
];

const AI_RESPONSES: Record<string, string> = {
  "plan itinerary": "Based on your preferences, I recommend a 5-day itinerary:\n\nDay 1: Arrival and city tour\nDay 2: Cultural heritage sites\nDay 3: Adventure activities\nDay 4: Local cuisine and shopping\nDay 5: Relaxation and departure\n\nWould you like me to adjust this plan?",
  "book hotels": "I can help you find hotels! Please tell me:\n- Your destination\n- Budget range\n- Check-in and check-out dates\n- Any specific amenities you need",
  "visa advice": "For most destinations, you'll need:\n- Valid passport (6+ months validity)\n- Visa application form\n- Recent photographs\n- Travel itinerary\n- Proof of funds\n\nWhich country are you planning to visit?",
  "flight deals": "To find the best flight deals, I need:\n- Origin city\n- Destination\n- Travel dates\n- Preferred airlines\n\nI'll search for the most economical options!",
  "local tips": "Great choice! Here are some local tips:\n- Try street food for authentic flavors\n- Use local transport for better prices\n- Learn basic phrases in the local language\n- Carry cash for small vendors\n\nWhat destination are you interested in?",
  "weather info": "I can check weather conditions! Please provide:\n- Destination\n- Travel dates\n\nI'll give you the forecast and packing recommendations.",
  "default": "I'm here to help with your travel planning! You can ask me about:\n- Itinerary planning\n- Hotel recommendations\n- Visa requirements\n- Flight deals\n- Local tips\n- Weather information\n\nWhat would you like to know?",
};

export default function AITravelAssistantPage() {
  const displayName = useAuthDisplayName("Traveler");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hello! I'm your AI Travel Assistant. How can I help you plan your trip today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setLoading(true);

    // Simulate AI response with rule-based logic
    setTimeout(() => {
      let response = AI_RESPONSES.default;
      const lowerInput = userMessage.toLowerCase();

      for (const [key, value] of Object.entries(AI_RESPONSES)) {
        if (key !== "default" && lowerInput.includes(key)) {
          response = value;
          break;
        }
      }

      setMessages(prev => [...prev, { role: "assistant", content: response }]);
      setLoading(false);
    }, 1000);
  };

  const handleQuickAction = (task: string) => {
    setInputValue(task);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <PortalShell portalName="Traveler" portalColor="#1677FF" portalBg="#EFF6FF" portalIcon={User} navItems={NAV} userName={displayName} userRole="Traveler">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}
        style={{ background: "linear-gradient(135deg,#1677FF,#0ea5e9)", borderRadius: 20, padding: "28px 32px", marginBottom: 28, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -30, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
        <p style={{ fontSize: 12, fontWeight: 600, opacity: 0.75, marginBottom: 6 }}>TRAVELER PORTAL</p>
        <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 8 }}>AI Travel Assistant</h1>
        <p style={{ fontSize: 13, opacity: 0.72 }}>Talk to your travel AI for instant planning help.</p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 28 }}>
        <StatCard icon={MessageSquare} label="Messages Today" value={String(messages.length)} color="#1677FF" bg="#EFF6FF" delay={0.05} />
        <StatCard icon={HelpCircle} label="Quick Actions" value={String(QUICK_ACTIONS.length)} color="#059669" bg="#ECFDF5" delay={0.1} />
        <StatCard icon={Sparkles} label="AI Ready" value="Yes" color="#D97706" bg="#FFFBEB" delay={0.15} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        {/* Chat Interface */}
        <Card>
          <SectionHeader title="Chat with AI" subtitle="Ask anything about your travel plans" />
          <div style={{ padding: "0 18px 18px" }}>
            <div style={{ height: 400, overflowY: "auto", marginBottom: 16, padding: 16, background: "#f8fafc", borderRadius: 12, border: "1px solid #e5e7eb" }}>
              {messages.map((msg, idx) => (
                <div key={idx} style={{ marginBottom: 12, display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{
                    maxWidth: "80%",
                    padding: "10px 14px",
                    borderRadius: 12,
                    background: msg.role === "user" ? "#1677FF" : "#fff",
                    color: msg.role === "user" ? "#fff" : "#111",
                    fontSize: 13,
                    lineHeight: 1.5,
                    whiteSpace: "pre-wrap"
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div style={{ padding: "10px 14px", borderRadius: 12, background: "#fff", border: "1px solid #e5e7eb" }}>
                    <Loader2 size={16} color="#1677FF" className="animate-spin" />
                  </div>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={loading}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 10,
                  border: "1px solid #e5e7eb",
                  fontSize: 14,
                  outline: "none",
                  background: "#f8fafc"
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={loading || !inputValue.trim()}
                style={{
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: "none",
                  background: loading || !inputValue.trim() ? "#9ca3af" : "#1677FF",
                  color: "#fff",
                  cursor: loading || !inputValue.trim() ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 6
                }}
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card>
            <SectionHeader title="Quick Actions" subtitle="Common travel queries" />
            <div style={{ padding: "0 18px 18px" }}>
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action.task}
                  onClick={() => handleQuickAction(action.task)}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    marginBottom: 8,
                    borderRadius: 10,
                    border: "1px solid #e5e7eb",
                    background: "#f8fafc",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  <span style={{ fontSize: 20 }}>{action.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 12, fontWeight: 700, color: "#111" }}>{action.task}</p>
                    <p style={{ fontSize: 10, color: "#6b7280" }}>{action.details}</p>
                  </div>
                  <ArrowRight size={12} color="#9ca3af" />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PortalShell>
  );
}
