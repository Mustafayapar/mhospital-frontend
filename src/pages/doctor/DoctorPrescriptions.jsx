import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const DoctorPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get("/prescriptions/doctor_self");
      setPrescriptions(res.data);
      console.log(res.data);
    } catch (error) {
      console.error("Reçeteler yüklenemedi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Reçetelerim</h1>
      </div>

      {prescriptions.length > 0 ? (
        <div className="w-[60vw] h-[60vh] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {prescriptions.map((p) => (
            <div
              key={p.id}
              className="bg-white shadow-md rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-lg font-semibold text-blue-700">
                  {p.patientName}
                </h2>
                <span className="text-sm text-gray-500">
                  {new Date(p.date).toLocaleDateString("tr-TR")}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-1">
                <strong>Doktor:</strong> {p.doctorName}
              </p>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Not:</strong> {p.notes || "-"}
              </p>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3">
                <p className="text-sm font-semibold mb-2 text-gray-700">İlaçlar:</p>
                {p.items && p.items.length > 0 ? (
                  <ul className="space-y-1">
                    {p.items.map((item) => (
                      <li key={item.id} className="text-sm text-gray-600">
                        • <span className="font-medium">{item.medicineName}</span> —{" "}
                        {item.dosage} ({item.instructions})
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-400 italic">İlaç bilgisi yok</p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={async () => {
                    await api.delete(`/doctor/prescriptions/${p.id}`);
                    fetchPrescriptions();
                  }}
                  className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10">
          Henüz reçete bulunamadı.
        </div>
      )}
    </Layout>
  );
};

export default DoctorPrescriptions;
