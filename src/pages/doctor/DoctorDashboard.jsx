import { useEffect, useState, useCallback } from "react";
import api from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import Layout from "../../components/Layout";
import PrescriptionForm from "../../components/PrescriptionForm";

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const { user } = useAuth();

  const fetchAppointments = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.get("/appointments/me-appoint");
      setAppointments(res.data || []);
    } catch (error) {
      console.error("Randevular alınamadı:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
      <div className="w-[80vw] h-[80vh] mx-auto mt-10 bg-white p-8 rounded-2xl shadow-xl overflow-y-auto">
        {/* Eğer bir randevu seçildiyse sadece PrescriptionForm göster */}
        {selectedAppointment ? (
          <PrescriptionForm
            appointment={selectedAppointment}
            onClose={() => setSelectedAppointment(null)}
          />
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-700">📅 Randevular</h1>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-white shadow-sm rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-center text-gray-600 font-semibold">Hasta Adı</th>
                    <th className="py-3 px-4 text-center text-gray-600 font-semibold">Tarih</th>
                    <th className="py-3 px-4 text-center text-gray-600 font-semibold">Durum</th>
                    <th className="py-3 px-4 text-center text-gray-600 font-semibold">İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.length > 0 ? (
                    appointments.map((appt) => (
                      <tr key={appt.id} className="border-b hover:bg-gray-50 transition">
                        <td className="py-3 px-4 text-center">{appt.patientName}</td>
                        <td className="py-3 px-4 text-center">
                          {new Date(appt.appointmentDate).toLocaleString("tr-TR", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="py-3 px-4 text-center">{appt.status}</td>
                        <td className="py-3 px-4 text-center space-x-2">
                          <button
                            onClick={() => setSelectedAppointment(appt)}
                            className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
                          >
                            🩺 Reçete Oluştur
                          </button>
                          <button
                            onClick={async () => {
                              await api.delete(`/doctor/appointments/${appt.id}`);
                              fetchAppointments();
                            }}
                            className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                          >
                            Sil
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="py-6 text-center text-gray-500 italic">
                        Henüz randevu bulunmamaktadır.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default DoctorDashboard;
