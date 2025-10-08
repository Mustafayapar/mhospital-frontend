import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import UserForm from "../../components/UserForm";

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  console.log(patients)

  const fetchPatients = async () => {
    try {
      const res = await api.get("/patients");
      setPatients(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>

        {showForm && (
        <UserForm
          type="patient"
          userData={editingUser}
          onClose={() => setShowForm(false)}
          onSaved={fetchPatients}
        />
      )}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Hasta Listesi</h1>
        <button
          onClick={() => { setEditingUser(null); setShowForm(true); }}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Yeni Hasta
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg shadow-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-2 px-4 text-center">Kullanıcı adı</th>
              <th className="py-2 px-4 text-center">Email</th>
              <th className="py-2 px-4 text-center">Doğum Tarihi</th>
              <th className="py-2 px-4 text-center">Cinsiyet</th>
              <th className="py-2 px-4 text-center">Telefon</th>
              <th className="py-2 px-4 text-center">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {patients.length > 0 ? (
              patients.map((pat) => (
                <tr key={pat.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{pat.username}</td>
                  <td className="py-2 px-4">{pat.email}</td>
                  <td className="py-2 px-4">{pat.birthDate || "-"}</td>
                  <td className="py-2 px-4">{pat.gender || "-"}</td>
                  <td className="py-2 px-4">{pat.phone || "-"}</td>
                  <td className="py-2 px-4 space-x-2">
                    <button
                      onClick={() => { setEditingUser(pat); setShowForm(true); }}
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 transition"
                    >
                      Düzenle
                    </button>
                    <button
                      onClick={async () => {
                        if (window.confirm("Bu hastayı silmek istediğinize emin misiniz?")) {
                          await api.delete(`/admin/patients/${pat.id}`);
                          fetchPatients();
                        }
                      }}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
                    >
                      Sil
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="py-4 px-4 text-center text-gray-500" colSpan="6">
                  Henüz hasta bulunmamaktadır.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
    </Layout>
  );
};

export default AdminPatients;
