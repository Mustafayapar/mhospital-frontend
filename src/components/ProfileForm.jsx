import { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "./Layout";

const ProfileForm = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Ortak alanlar
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Doctor özel
  const [specialization, setSpecialization] = useState("");
  const [department, setDepartment] = useState("");

  // Patient özel
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/users/me");
        const data = res.data;

        setUser(data);

        setFirstName(data.firstName || "");
        setLastName(data.lastName || "");
        setUsername(data.username || "");
        setEmail(data.email || "");
        

        if (data.role === "DOCTOR") {
        setPhone(data.phone || "");
          setSpecialization(data.specialization || "");
          setDepartment(data.department || "");
        }

        if (data.role === "PATIENT") {
        setPhone(data.phone || "");
          setBirthDate(data.birthDate || "");
          setGender(data.gender || "");
        }

      } catch (err) {
        console.error(err);
        setError("Kullanıcı bilgileri alınamadı.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        firstName,
        lastName,
        username,
        email,
        phone,
       
      };

      if (user.role === "DOCTOR") {
        payload.phone=phone;
        payload.specialization = specialization;
        payload.department = department;
        
      }

      if (user.role === "PATIENT") {
        payload.phone=phone;
        payload.birthDate = birthDate;
        payload.gender = gender;
        
      }

      await api.put(`/users/${user.id}`, payload);
      setSuccess("Bilgiler güncellendi!");
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Güncelleme başarısız.");
      setSuccess(null);
    }
  };

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white p-6 rounded shadow-md">
        <h2 className="text-xl font-bold mb-4">Profilim</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}
        {success && <p className="text-green-500 mb-2">{success}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Ortak alanlar */}
          <div>
            <label className="block font-semibold">Ad</label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          <div>
            <label className="block font-semibold">Soyad</label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          <div>
            <label className="block font-semibold">Kullanıcı Adı</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          <div>
            <label className="block font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-2 w-full rounded"
              required
            />
          </div>
          

          {/* Doctor alanları */}
          {user.role === "DOCTOR" && (
            <>
            <div>
            <label className="block font-semibold">Telefon</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
              <div>
                <label className="block font-semibold">Branş</label>
                <input
                  type="text"
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block font-semibold">Departman</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="border p-2 w-full rounded"
                />
              </div>
            </>
          )}

          {/* Patient alanları */}
          {user.role === "PATIENT" && (
            <><div>
            <label className="block font-semibold">Telefon</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full rounded"
            />
          </div>
              <div>
                <label className="block font-semibold">Doğum Tarihi</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="border p-2 w-full rounded"
                />
              </div>
              <div>
                <label className="block font-semibold">Cinsiyet</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="border p-2 w-full rounded"
                >
                  <option value="">Seçiniz</option>
                  <option value="MALE">Erkek</option>
                  <option value="FEMALE">Kadın</option>
                  <option value="OTHER">Diğer</option>
                </select>
              </div>
            </>
          )}

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Güncelle
          </button>
        </form>
      </div>
    </Layout>
  );
};

export default ProfileForm;
