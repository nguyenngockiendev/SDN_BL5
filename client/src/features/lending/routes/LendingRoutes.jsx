import IncomingRequestsPage from '../pages/IncomingRequestsPage';
import ReviewRequestPage from '../pages/ReviewRequestPage';
import MyLendsPage from '../pages/MyLendsPage';
import LendDetailPage from '../pages/LendDetailPage';

const routes = [
  { path: '/requests', element: <IncomingRequestsPage /> },
  { path: '/requests/:id', element: <ReviewRequestPage /> },
  { path: '/my-lends', element: <MyLendsPage /> },
  { path: '/my-lends/:id', element: <LendDetailPage /> },
];
export default routes;
