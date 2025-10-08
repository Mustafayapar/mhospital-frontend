import { useState, useEffect } from "react";
import api from "../api/axios";

const PrescriptionForm = ({ appointment, onClose }) => {
  const [medicines, setMedicines] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState("");
  const [dosage, setDosage] = useState("");
  const [instructions, setInstructions] = useState("");
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState([]);

  console.log(appointment)

  /** 🔹 İlaç listesini yükle */
  useEffect(() => {
    const fetchMedicines = async () => {
      try {
        const res = await api.get("/medicines");
        
        setMedicines(res.data);
      } catch (error) {
        console.error("İlaçlar alınamadı:", error);
      }
    };
    fetchMedicines();
  }, []);

  /** 🔹 İlaç ekle */
  const addItem = () => {
    if (!selectedMedicine) return;
    const med = medicines.find((m) => m.id === Number(selectedMedicine));
    setItems([
      ...items,
      {
        medicineId: med.id,
        medicineName: med.name,
        dosage,
        instructions,
      },
    ]);
    setSelectedMedicine("");
    setDosage("");
    setInstructions("");
  };

  /** 🔹 Reçete kaydet */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        doctorId: appointment.doctorId,
        patientId: appointment.patientId,
        appointmentId: appointment.id,
        date: new Date(),
        items: items.map((i) => ({
          prescriptionId: null,
          medicineId: i.medicineId,
          dosage: i.dosage,
          instructions: i.instructions,
        })),
        notes,
      };
      console.log(payload)
      await api.post("/prescriptions", payload);
      
      alert("Reçete başarıyla oluşturuldu!");
      onClose();
    } catch (error) {
      console.error("Reçete oluşturulamadı:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-[400px]"
      >
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          🩺 {appointment.patientName} için Reçete
        </h2>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">İlaç</label>
          <select
            value={selectedMedicine}
            onChange={(e) => setSelectedMedicine(e.target.value)}
            className="border rounded w-full p-2"
          >
            <option value="">Seçiniz</option>
            {medicines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Dozaj</label>
          <input
            type="text"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            className="border rounded w-full p-2"
            placeholder="Örn: 1 tablet günde 2 kez"
          />
        </div>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Talimat</label>
          <input
            type="text"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            className="border rounded w-full p-2"
            placeholder="Örn: Yemek sonrası al"
          />
        </div>

        <button
          type="button"
          onClick={addItem}
          className="bg-green-500 text-white px-3 py-1 rounded mb-4 hover:bg-green-600"
        >
          + İlaç Ekle
        </button>

        {items.length > 0 && (
          <ul className="mb-4 bg-gray-50 p-2 rounded">
            {items.map((i, index) => (
              <li key={index} className="text-sm text-gray-700">
                • {i.medicineName} — {i.dosage} ({i.instructions})
              </li>
            ))}
          </ul>
        )}

        <div className="mb-3">
          <label className="block text-sm font-medium mb-1">Notlar</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="border rounded w-full p-2"
            rows="2"
          />
        </div>

        <div className="flex justify-between">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Kaydet
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            İptal
          </button>
        </div>
      </form>
    </div>
  );
};

export default PrescriptionForm;
