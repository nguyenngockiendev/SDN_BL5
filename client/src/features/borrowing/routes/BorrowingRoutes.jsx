import CreateBorrowRequestPage from '../pages/CreateBorrowRequestPage';
import MyBorrowsPage from '../pages/MyBorrowsPage';
import BorrowDetailPage from '../pages/BorrowDetailPage';

const routes = [
  { path: '/toys/:id/borrow', element: <CreateBorrowRequestPage /> },
  { path: '/my-borrows', element: <MyBorrowsPage /> },
  { path: '/my-borrows/:id', element: <BorrowDetailPage /> },
];
export default routes;
