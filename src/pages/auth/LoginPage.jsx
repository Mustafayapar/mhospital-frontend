// src/pages/auth/LoginPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"; // named export

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const role = await login(username, password); // backend username + password ile çalışıyor

      // Role bazlı yönlendirme
      if (role === "DOCTOR") navigate("/doctor");
      else if (role === "PATIENT") navigate("/patient");
      else navigate("/profile"); // admin veya bilinmeyen roller için
    } catch (err) {
        console.log("login",err)
      setError("Giriş başarısız. Lütfen bilgileri kontrol edin.");
      console.error(err);
    }
  };

  return (
    

    
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
  <div className="bg-white w-[800px] rounded-2xl shadow-2xl p-10">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
      Giriş Yap
    </h2>

    {error && (
      <p className="text-red-500 text-sm text-center mb-4">{error}</p>
    )}

    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label className="block text-gray-600 mb-2">Kullanıcı Adı</label>
        <input
          type="text"
          placeholder="Kullanıcı adınızı girin"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-lg p-3 w-full transition"
          required
        />
      </div>

      <div>
        <label className="block text-gray-600 mb-2">Şifre</label>
        <input
          type="password"
          placeholder="Şifrenizi girin"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none rounded-lg p-3 w-full transition"
          required
        />
      </div>
        <br></br>
      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
      >
        Giriş Yap
      </button>
    </form>

    <p className="text-center text-gray-500 text-sm mt-6">
      Hesabın yok mu? <span className="text-blue-600 hover:underline cursor-pointer">Kayıt ol</span>
    </p>
  </div>
</div>

    
  );
};

export default LoginPage;
