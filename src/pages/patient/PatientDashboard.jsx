import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import Layout from "../../components/Layout";

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newAppointment, setNewAppointment] = useState({
    doctorId: "",
    appointmentDate: "",
  });
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  // Mevcut randevuları çek
  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments/my");
      setAppointments(res.data);
    } catch (error) {
      console.error(error);
      setError("Randevular alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  // Doktor listesini çek
  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
      console.log(res.data)
    } catch (error) {
      console.error(error);
    }
  };

  // Yeni randevu oluştur
  const handleCreateAppointment = async (e) => {
    e.preventDefault();
    try {
      await api.post("/appointments", newAppointment);
      setSuccess("Randevu başarıyla oluşturuldu!");
      setError(null);
      setNewAppointment({ doctorId: "", appointmentDate: "" });
      fetchAppointments(); // listeyi yenile
    } catch (error) {
      console.error(error);
      setError("Randevu oluşturulamadı.");
      setSuccess(null);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  const translateStatus = (status) => {
    switch (status) {
      case "PENDING":
        return "Beklemede";
      case "COMPLETED":
        return "Tamamlandı";
      case "CANCELLED":
        return "İptal Edildi";
      default:
        return status;
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-4">
        Hoş geldiniz, {user?.username}
      </h1>

      {/* ✅ Yeni Randevu Oluşturma Alanı */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Yeni Randevu Oluştur</h2>
        {success && <p className="text-green-600 mb-2">{success}</p>}
        {error && <p className="text-red-600 mb-2">{error}</p>}

        <form onSubmit={handleCreateAppointment} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Doktor Seç</label>
            <select
              value={newAppointment.doctorId}
              onChange={(e) =>
                setNewAppointment({ ...newAppointment, doctorId: e.target.value })
              }
              className="border p-2 rounded w-full"
              required
            >
              <option value="">Doktor seçiniz</option>
              {doctors.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.username} - {doc.specialization}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Randevu Tarihi
            </label>
            <input
              type="datetime-local"
              value={newAppointment.appointmentDate}
              onChange={(e) =>
                setNewAppointment({
                  ...newAppointment,
                  appointmentDate: e.target.value,
                })
              }
              className="border p-2 rounded w-full"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Randevu Oluştur
          </button>
        </form>
      </div>

      {/* ✅ Mevcut Randevular */}
      <h2 className="text-xl font-semibold mb-3">Randevularım</h2>
      <table className="min-w-full bg-white border rounded-lg shadow-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 text-center">Doktor</th>
            <th className="py-2 px-4 text-center">Tarih</th>
            <th className="py-2 px-4 text-center">Durum</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length > 0 ? (
            appointments.map((appt) => (
              <tr key={appt.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{appt.doctorName}</td>
                <td className="py-2 px-4">
                  {new Date(appt.appointmentDate).toLocaleString("tr-TR")}
                </td>
                <td className="py-2 px-4">{translateStatus(appt.status)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="py-4 px-4 text-center text-gray-500"
                colSpan="3"
              >
                Henüz randevu bulunmamaktadır.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
};

export default PatientDashboard;
