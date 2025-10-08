import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users"); // backend’de admin endpoint
      setUsers(res.data);
    } catch (error) {
      console.error("Kullanıcılar alınamadı:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
      <h1 className="text-2xl font-bold mb-6">Admin Paneli</h1>

      <table className="min-w-full bg-white border rounded-lg shadow-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4">Ad Soyad</th>
            <th className="py-2 px-4">Email</th>
            <th className="py-2 px-4">Rol</th>
            <th className="py-2 px-4">İşlem</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{user.username}</td>
                <td className="py-2 px-4">{user.email}</td>
                <td className="py-2 px-4">{user.role}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={async () => {
                      await api.delete(`/admin/users/${user.id}`);
                      fetchUsers();
                    }}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Sil
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="py-4 px-4 text-center text-gray-500" colSpan="4">
                Kullanıcı bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </Layout>
  );
};

export default AdminDashboard;
