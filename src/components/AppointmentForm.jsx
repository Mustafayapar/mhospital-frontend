import { useState } from "react";
import api from "../api/axios";
import { motion } from "framer-motion";

const AppointmentForm = ({ onClose, onCreated }) => {
  const [patientName, setPatientName] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await api.post("/doctor/appointments", { patientName, date });
      onCreated(); // Listeyi yenile
      onClose();   // Formu kapat
    } catch (err) {
      setError("Randevu oluşturulamadı. Lütfen tekrar deneyin.",err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[400px] relative"
      >
        {/* Kapatma Butonu */}
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-xl"
        >
          ×
        </button>

        <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
          Yeni Randevu Oluştur
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-3">{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          <label className="block text-gray-600 text-sm font-medium mb-1">
            Hasta Adı
          </label>
          <input
            type="text"
            placeholder="Hasta adını giriniz"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="border border-gray-300 rounded-lg p-2.5 w-full mb-4 focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          <label className="block text-gray-600 text-sm font-medium mb-1">
            Randevu Tarihi
          </label>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border border-gray-300 rounded-lg p-2.5 w-full mb-6 focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          <div className="flex justify-between gap-3">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 py-2.5 rounded-lg text-white font-medium transition ${
                loading
                  ? "bg-blue-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Kaydediliyor..." : "Kaydet"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg bg-gray-300 hover:bg-gray-400 transition font-medium text-gray-700"
            >
              İptal
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AppointmentForm;
