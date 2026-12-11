import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AdminDashboard from './pages/dashboard/AdminDashboard.jsx'
import CustomerDashboard from './pages/dashboard/CustomerDashboard.jsx'
import DashboardEntry from './pages/dashboard/DashboardEntry.jsx'
import MerchantDashboard from './pages/dashboard/MerchantDashboard.jsx'

function DashboardFrame({ children }) {
  return (
    <div className="min-h-screen bg-[#F5F5F5] p-4 md:p-6 lg:p-7">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">
        <main className="flex-1 w-full flex flex-col gap-5">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardEntry />} />
        {import.meta.env.DEV && (
          <>
            <Route
              path="/__dashboard/customer"
              element={
                <DashboardFrame>
                  <CustomerDashboard />
                </DashboardFrame>
              }
            />
            <Route
              path="/__dashboard/merchant"
              element={
                <DashboardFrame>
                  <MerchantDashboard />
                </DashboardFrame>
              }
            />
            <Route
              path="/__dashboard/admin"
              element={
                <DashboardFrame>
                  <AdminDashboard />
                </DashboardFrame>
              }
            />
          </>
        )}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
