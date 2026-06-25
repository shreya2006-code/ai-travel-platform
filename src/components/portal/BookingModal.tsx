"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemType: string;
  itemId: string;
  itemName: string;
  price: string;
  onSuccess?: () => void;
}

export default function BookingModal({ isOpen, onClose, itemType, itemId, itemName, price, onSuccess }: BookingModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleBook = async () => {
    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem("travelEaseAuth");
      if (!token) {
        throw new Error("Please login to book");
      }

      const authData = JSON.parse(token);
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authData.token}`,
        },
        body: JSON.stringify({ itemType, itemId }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Booking failed");
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        onSuccess?.();
      }, 2000);
    } catch (err: any) {
      setError(err.message || "Failed to create booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 50 }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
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
              <h2 style={{ fontSize: 18, fontWeight: 800, color: "#111" }}>Confirm Booking</h2>
              <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <X size={20} color="#6b7280" />
              </button>
            </div>

            {success ? (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <CheckCircle size={48} color="#16a34a" style={{ marginBottom: 12 }} />
                <p style={{ fontSize: 16, fontWeight: 700, color: "#111", marginBottom: 4 }}>Booking Confirmed!</p>
                <p style={{ fontSize: 13, color: "#6b7280" }}>Your booking has been created successfully.</p>
              </div>
            ) : (
              <>
                <div style={{ background: "#f8fafc", borderRadius: 12, padding: 16, marginBottom: 20 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 4, textTransform: "uppercase" }}>Item</p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 8 }}>{itemName}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 12, borderTop: "1px solid #e5e7eb" }}>
                    <span style={{ fontSize: 13, color: "#6b7280" }}>Total Price</span>
                    <span style={{ fontSize: 18, fontWeight: 900, color: "#1677FF" }}>{price}</span>
                  </div>
                </div>

                {error && (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, padding: 12, marginBottom: 16 }}>
                    <AlertCircle size={16} color="#dc2626" />
                    <span style={{ fontSize: 13, color: "#dc2626" }}>{error}</span>
                  </div>
                )}

                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    onClick={onClose}
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: 12,
                      borderRadius: 10,
                      border: "1px solid #e5e7eb",
                      background: "#fff",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#374151",
                      cursor: loading ? "not-allowed" : "pointer"
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBook}
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: 12,
                      borderRadius: 10,
                      border: "none",
                      background: "#1677FF",
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#fff",
                      cursor: loading ? "not-allowed" : "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8
                    }}
                  >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : "Confirm Booking"}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
