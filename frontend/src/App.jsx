import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import Landing from './pages/Landing.jsx'
import LoginCustomer from './pages/LoginCustomer.jsx'
import LoginRecruiter from './pages/LoginRecruiter.jsx'
import VisaSelect from './pages/customer/VisaSelect.jsx'
import Questionnaire from './pages/customer/Questionnaire.jsx'
import UploadDocuments from './pages/customer/UploadDocuments.jsx'
import RecruiterDashboard from './pages/recruiter/Dashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './index.css'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<AppLayout />}> 
            <Route path="/" element={<Landing />} />

            <Route path="/login/customer" element={<LoginCustomer />} />
            <Route path="/login/recruiter" element={<LoginRecruiter />} />

            <Route
              path="/customer/visas"
              element={
                <ProtectedRoute role="customer">
                  <VisaSelect />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/visa/:visaType/questionnaire"
              element={
                <ProtectedRoute role="customer">
                  <Questionnaire />
                </ProtectedRoute>
              }
            />
            <Route
              path="/customer/visa/:visaType/upload"
              element={
                <ProtectedRoute role="customer">
                  <UploadDocuments />
                </ProtectedRoute>
              }
            />

            <Route
              path="/recruiter/dashboard"
              element={
                <ProtectedRoute role="recruiter">
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
