import { Route, Routes, Link } from 'react-router-dom';
import toysRoutes from '../../features/toys/routes/ToysRoutes';
import authRoutes from '../../features/auth/routes/AuthRoutes';
import profileRoutes from '../../features/profile/routes/ProfileRoutes';
import borrowingRoutes from '../../features/borrowing/routes/BorrowingRoutes';
import lendingRoutes from '../../features/lending/routes/LendingRoutes';
import historyRoutes from '../../features/history/routes/HistoryRoutes';
import adminRoutes from '../../features/admin/routes/AdminRoutes';

const routes = [
  toysRoutes,
  authRoutes,
  profileRoutes,
  borrowingRoutes,
  lendingRoutes,
  historyRoutes,
  adminRoutes,
].flat();

export default function AppRoutes() {
  return (
    <Routes>
      {routes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      <Route
        path="*"
        element={
          <main className="max-w-xl mx-auto p-8">
            <h1 className="text-2xl font-bold">Không tìm thấy trang</h1>
            <Link to="/" className="text-light-primary underline">
              Về khám phá đồ chơi
            </Link>
          </main>
        }
      />
    </Routes>
  );
}
