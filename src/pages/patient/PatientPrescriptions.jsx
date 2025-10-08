import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import api from "../../api/axios";

const PatientPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get("/prescriptions/my"); // Hasta kendi reçeteleri
      setPrescriptions(res.data);

      console.log(res.data)
    } catch (error) {
      console.error(error);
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
      <h1 className="text-2xl font-bold mb-6">Reçetelerim</h1>

      {prescriptions.length > 0 ? (
        prescriptions.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md p-4 mb-4 border-l-4 border-blue-500"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-semibold">Doktor: {p.doctorName}</h2>
              <span className="text-gray-500 text-sm">
                {new Date(p.date).toLocaleDateString()}
              </span>
            </div>

            <div className="mb-2">
              <h3 className="font-semibold">İlaçlar:</h3>
              <ul className="list-disc list-inside">
                {p.items && p.items.length > 0 ? (
                  p.items.map((m) => (
                    <li key={m.id}>
                      {m.medicineName} {m.dosage && `- ${m.dosage}`}{" "}
                      {m.instructions && `(${m.instructions})`}
                    </li>
                  ))
                ) : (
                  <li>İlaç bilgisi yok</li>
                )}
              </ul>
            </div>

            {p.notes && (
              <div>
                <h3 className="font-semibold">Notlar:</h3>
                <p className="text-gray-700">{p.notes}</p>
              </div>
            )}
          </div>
        ))
      ) : (
        <p className="text-gray-500">Henüz reçeteniz bulunmamaktadır.</p>
      )}
    </Layout>
  );
};

export default PatientPrescriptions;
