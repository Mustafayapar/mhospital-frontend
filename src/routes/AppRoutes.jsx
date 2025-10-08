import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import { useAuth } from "../hooks/useAuth";
import DoctorDashboard from "../pages/doctor/DoctorDashboard";
import PatientDashboard from "../pages/patient/PatientDashboard";
import AdminUsers from "../pages/admin/AdminUsers";
import AdminDoctors from "../pages/admin/AdminDoctor";
import AdminPatients from "../pages/admin/AdminPatient";
import DoctorPrescriptions from "../pages/doctor/DoctorPrescriptions";
import PatientPrescriptions from "../pages/patient/PatientPrescriptions";
import ProfileForm from "../components/ProfileForm";
import DoctorMedicines from "../pages/doctor/DoctorMedicines";
 

const PrivateRoute = ({ children, roles }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Yükleniyor...</div>;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" />;
  return children;
};

const AppRoutes = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    
    //Doctor
    <Route
      path="/doctor"
      element={
        <PrivateRoute roles={["DOCTOR"]}>
          <DoctorDashboard />
        </PrivateRoute>
      }
    />

      <Route
      path="/doctor/prescriptions"
      element={
        <PrivateRoute roles={["DOCTOR"]}>
          <DoctorPrescriptions />
        </PrivateRoute>
      }
    />
    <Route
      path="/doctor/medicines"
      element={
        <PrivateRoute roles={["DOCTOR"]}>
         <DoctorMedicines/>
        </PrivateRoute>
      }
    />

//Patient
    <Route
      path="/patient"
      element={
        <PrivateRoute roles={["PATIENT"]}>
          <PatientDashboard/>
        </PrivateRoute>
      }
    />

      <Route
        path="/patient/prescriptions"
        element={
          <PrivateRoute roles={["PATIENT"]}>
            <PatientPrescriptions />
          </PrivateRoute>
        }
      />

    // Admin routes
      <Route
        path="/admin/users"
        element={
          <PrivateRoute roles={["ADMIN"]}>
            <AdminUsers/>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/doctors"
        element={
          <PrivateRoute roles={["ADMIN"]}>
            <AdminDoctors/>
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/patients"
        element={
          <PrivateRoute roles={["ADMIN"]}>
            <AdminPatients/>
          </PrivateRoute>
        }
      />
      
      <Route
        path="/profile"
        element={
          <PrivateRoute roles={["ADMIN","DOCTOR","PATIENT"]}>
            <ProfileForm/>
          </PrivateRoute>
        }
      />


    <Route path="/unauthorized" element={<h1>Erişim Reddedildi</h1>} />
    <Route path="/" element={<Navigate to="/login" />} />
    <Route path="*" element={<h1>404 Sayfa Bulunamadı</h1>} />
  </Routes>
);

export default AppRoutes;
