import { Navigate, Route, Routes } from "react-router-dom";
import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { AuthPage } from "@/pages/auth/auth-page";
import { CategoriesPage } from "@/pages/categories/categories-page";
import { DashboardPage } from "@/pages/dashboard/dashboard-page";
import { ProfilePage } from "@/pages/profile/profile-page";
import { TransactionsPage } from "@/pages/transactions/transactions-page";
import { useSessionStore } from "@/stores/session";

export default function App() {
  const session = useSessionStore((state) => state.session);

  return (
    <Routes>
      <Route
        path="/entrar"
        element={
          session ? (
            <Navigate to="/" replace />
          ) : (
            <AuthPage key="entrar" mode="entrar" />
          )
        }
      />
      <Route
        path="/criar-conta"
        element={
          session ? (
            <Navigate to="/" replace />
          ) : (
            <AuthPage key="criar-conta" mode="criar-conta" />
          )
        }
      />
      <Route element={<AuthenticatedLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/transacoes" element={<TransactionsPage />} />
        <Route path="/categorias" element={<CategoriesPage />} />
        <Route path="/perfil" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
