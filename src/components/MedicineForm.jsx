import { useState } from "react";
import api from "../api/axios";

const MedicineForm = ({ medicineData, onClose, onSaved }) => {
  const [formData, setFormData] = useState(
    medicineData || {
      name: "",
      description: "",
      manufacturer: "",
    }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (medicineData) {
        // Güncelleme
        await api.put(`/medicines/${medicineData.id}`, formData);
      } else {
        // Yeni ilaç ekleme
        await api.post("/medicines", formData);
      }

      onSaved();
      onClose();
    } catch (error) {
      console.error("İlaç kaydedilemedi:", error);
      alert("Bir hata oluştu. Lütfen tekrar deneyin.");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
      {/* Form Kutusu */}
      <div className="bg-white rounded-2xl shadow-2xl p-10 w-[500px] relative animate-fadeIn">
        {/* Başlık */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {medicineData ? "💊 İlaç Düzenle" : "🧪 Yeni İlaç Ekle"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              İsim
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full border-2 border-gray-300 focus:border-green-500 outline-none rounded-xl p-3 text-lg"
              placeholder="İlaç ismini girin..."
              required
            />
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Açıklama
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full border-2 border-gray-300 focus:border-green-500 outline-none rounded-xl p-3 text-lg"
              rows="4"
              placeholder="İlacın kullanım amacı veya detayları..."
            />
          </div>

          <div>
            <label className="block text-lg font-medium mb-2 text-gray-700">
              Üretici
            </label>
            <input
              type="text"
              value={formData.manufacturer}
              onChange={(e) =>
                setFormData({ ...formData, manufacturer: e.target.value })
              }
              className="w-full border-2 border-gray-300 focus:border-green-500 outline-none rounded-xl p-3 text-lg"
              placeholder="Üretici firma adı..."
            />
          </div>

          {/* Butonlar */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-gray-500 transition"
            >
              İptal
            </button>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-green-700 transition"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MedicineForm;
