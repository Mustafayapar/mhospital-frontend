import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";
import UserForm from "../../components/UserForm";

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  console.log(doctors)

  useEffect(() => {
    fetchDoctors();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Doktor Listesi</h1>
        <button
          onClick={() => { setEditingUser(null); setShowForm(true); }}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
        >
          Yeni Doktor
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded-lg shadow-sm">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-2 px-4 text-center">Kullanıcı adı</th>
              <th className="py-2 px-4 text-center">Email</th>
              <th className="py-2 px-4 text-center">Branş</th>
              <th className="py-2 px-4 text-center">Departman</th>
              <th className="py-2 px-4 text-center">Telefon</th>
              <th className="py-2 px-4 text-center">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length > 0 ? (
              doctors.map((doc) => (
                <tr key={doc.id} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{doc.username}</td>
                  <td className="py-2 px-4">{doc.email}</td>
                  <td className="py-2 px-4">{doc.specialization || "-"}</td>
                  <td className="py-2 px-4">{doc.department || "-"}</td>
                  <td className="py-2 px-4">{doc.phone || "-"}</td>
                  <td className="py-2 px-4 space-x-2">
                    <button
                      onClick={() => { setEditingUser(doc); setShowForm(true); }}
                      className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 transition"
                    >
                      Düzenle
                    </button>
                    <button
                      onClick={async () => {
                        if (window.confirm("Bu doktoru silmek istediğinize emin misiniz?")) {
                          await api.delete(`/doctors/${doc.id}`);
                          fetchDoctors();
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
                  Henüz doktor bulunmamaktadır.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showForm && (
        <UserForm
          type="doctor"
          userData={editingUser}
          onClose={() => setShowForm(false)}
          onSaved={fetchDoctors}
        />
      )}
    </Layout>
  );
};

export default AdminDoctors;
