import { useState, useEffect } from "react";
import api from "../api/axios";
import Layout from "./Layout";

const UserForm = ({ onClose, onSaved, userData = null, type }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(type === "doctor" ? "DOCTOR" : "PATIENT");

  // Doctor fields
  const [specialization, setSpecialization] = useState("");
  const [department, setDepartment] = useState("");
  const [phone, setPhone] = useState("");

  // Patient fields
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");

  const [error, setError] = useState(null);

  useEffect(() => {
    if (userData) {
      setUsername(userData.username || "");
      setEmail(userData.email || "");
      setRole(userData.role || role);

      if (type === "doctor") {
        setSpecialization(userData.specialization || "");
        setDepartment(userData.department || "");
        setPhone(userData.phone || "");
      }

      if (type === "patient") {
        setBirthDate(userData.birthDate || "");
        setGender(userData.gender || "");
        setPhone(userData.phone || "");
      }
    }
  }, [userData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Payload oluştur
      const payload = { username, email, role };

      if (type === "doctor") {
        payload.specialization = specialization || "";
        payload.department = department || "";
        payload.phone = phone || "";
      }

      if (type === "patient") {
        payload.birthDate = birthDate || "";
        payload.gender = gender || "";
        payload.phone = phone || "";
      }

      console.log("Submitting payload:", payload, "id:", userData?.id);

      if (userData?.id) {
        // Güncelleme
        await api.put(`/${type}s/${userData.id}`, payload);
      } else {
        // Yeni kullanıcı ekleme
        await api.post(`/${type}s`, payload);
      }

      onSaved();
      onClose();
    } catch (err) {
      setError("İşlem başarısız. Lütfen alanları kontrol edin.");
      console.error(err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl w-80">
        <h2 className="text-xl font-bold mb-4">
          {userData ? "Kullanıcı Güncelle" : "Yeni Kullanıcı"}
        </h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="text"
          placeholder="Ad Soyad"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full rounded mb-3"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full rounded mb-3"
          required
        />

        {type === "doctor" && (
          <>
            <input
              type="text"
              placeholder="Branş"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="border p-2 w-full rounded mb-3"
              required
            />
            <input
              type="text"
              placeholder="Departman"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="border p-2 w-full rounded mb-3"
            />
            <input
              type="text"
              placeholder="Telefon"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full rounded mb-3"
            />
          </>
        )}

        {type === "patient" && (
          <>
            <input
              type="date"
              placeholder="Doğum Tarihi"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="border p-2 w-full rounded mb-3"
              required
            />
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="border p-2 w-full rounded mb-3"
              required
            >
              <option value="">Cinsiyet Seçin</option>
              <option value="MALE">Erkek</option>
              <option value="FEMALE">Kadın</option>
              <option value="OTHER">Diğer</option>
            </select>
            <input
              type="text"
              placeholder="Telefon"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-2 w-full rounded mb-3"
            />
          </>
        )}

        <div className="flex justify-between">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Kaydet
          </button>
          <button onClick={onClose} type="button" className="bg-gray-400 px-4 py-2 rounded">
            İptal
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserForm;
