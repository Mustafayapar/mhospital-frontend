import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/Layout";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    role: "PATIENT",
    phone: "",
    department: "",
    specialization: "",
    gender: "",
    birthDate: "",
  });

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

 const handleCreateUser = async (e) => {
  e.preventDefault();

  try {
    await api.post("/users/admin", newUser);

    fetchUsers();
    setShowForm(false);
    setNewUser({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      role: "PATIENT",
      phone: "",
      department: "",
      specialization: "",
      gender: "",
      birthDate: "",
    });
  } catch (error) {
    console.error("Kullanıcı oluşturulamadı:", error);
  }
};


  if (loading) return <Layout>Yükleniyor...</Layout>;

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Tüm Kullanıcılar</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showForm ? "İptal" : "Yeni Kullanıcı Ekle"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreateUser}
          className="bg-white border p-6 rounded-lg shadow-sm mb-6"
        >
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Ad"
              value={newUser.firstName}
              onChange={(e) =>
                setNewUser({ ...newUser, firstName: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Soyad"
              value={newUser.lastName}
              onChange={(e) =>
                setNewUser({ ...newUser, lastName: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Kullanıcı Adı"
              value={newUser.username}
              onChange={(e) =>
                setNewUser({ ...newUser, username: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              className="border p-2 rounded"
              required
            />
            <input
              type="password"
              placeholder="Şifre"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              className="border p-2 rounded"
              required
            />

            <select
              value={newUser.role}
              onChange={(e) =>
                setNewUser({ ...newUser, role: e.target.value })
              }
              className="border p-2 rounded"
            >
              <option value="PATIENT">Hasta</option>
              <option value="DOCTOR">Doktor</option>
              <option value="ADMIN">Admin</option>
            </select>

            <input
              type="text"
              placeholder="Telefon"
              value={newUser.phone}
              onChange={(e) =>
                setNewUser({ ...newUser, phone: e.target.value })
              }
              className="border p-2 rounded"
            />

            {newUser.role === "DOCTOR" && (
              <>
                <input
                  type="text"
                  placeholder="Bölüm"
                  value={newUser.department}
                  onChange={(e) =>
                    setNewUser({ ...newUser, department: e.target.value })
                  }
                  className="border p-2 rounded"
                />
                <input
                  type="text"
                  placeholder="Uzmanlık"
                  value={newUser.specialization}
                  onChange={(e) =>
                    setNewUser({
                      ...newUser,
                      specialization: e.target.value,
                    })
                  }
                  className="border p-2 rounded"
                />
              </>
            )}

            {newUser.role === "PATIENT" && (
              <>
                <input
                  type="text"
                  placeholder="Cinsiyet"
                  value={newUser.gender}
                  onChange={(e) =>
                    setNewUser({ ...newUser, gender: e.target.value })
                  }
                  className="border p-2 rounded"
                />
                <input
                  type="date"
                  value={newUser.birthDate}
                  onChange={(e) =>
                    setNewUser({ ...newUser, birthDate: e.target.value })
                  }
                  className="border p-2 rounded"
                />
              </>
            )}
          </div>

          <button
            type="submit"
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Kaydet
          </button>
        </form>
      )}

      <table className="min-w-full bg-white border rounded-lg shadow-sm">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4">Kullanıcı Adı</th>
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
                      await api.delete(`/users/${user.id}`);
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

export default AdminUsers;
