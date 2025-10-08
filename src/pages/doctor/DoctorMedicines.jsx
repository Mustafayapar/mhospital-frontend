import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";
import MedicineForm from "../../components/MedicineForm";

const DoctorMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState(null);

  const fetchMedicines = async () => {
    try {
      const res = await api.get("/medicines");
      setMedicines(res.data);
      console.log(res.data)
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  console.log("showForm:", showForm);


  useEffect(() => {
    fetchMedicines();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
        {showForm && (
        <MedicineForm
          medicineData={editingMedicine}
          onClose={() => setShowForm(false)}
          onSaved={fetchMedicines}
        />
      )}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">İlaçlar</h1>
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          onClick={() => { setEditingMedicine(null); setShowForm(true); }}
        >
          Yeni İlaç
        </button>
      </div>
      

      <table className="min-w-full bg-white border rounded-lg shadow-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4">İsim</th>
            <th className="py-2 px-4">Açıklama</th>
            <th className="py-2 px-4">Üretici</th>
            <th className="py-2 px-4">İşlem</th>
          </tr>
        </thead>
        <tbody>
          {medicines.length > 0 ? (
            medicines.map((m) => (
              <tr key={m.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{m.name}</td>
                <td className="py-2 px-4">{m.description}</td>
                <td className="py-2 px-4">{m.manufacturer}</td>
                <td className="py-2 px-4 space-x-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                    onClick={() => { setEditingMedicine(m); setShowForm(true); }}
                  >
                    Düzenle
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    onClick={async () => {
                      await api.delete(`/doctor/medicines/${m.id}`);
                      fetchMedicines();
                    }}
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="py-4 px-4 text-center text-gray-500" colSpan="3">
                İlaç bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      
    </Layout>
  );
};

export default DoctorMedicines;
