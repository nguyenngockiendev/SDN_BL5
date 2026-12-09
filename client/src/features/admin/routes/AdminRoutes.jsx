import ManageUsersPage from '../pages/ManageUsersPage';
import ManageCategoriesPage from '../pages/ManageCategoriesPage';
import ModeratePostsPage from '../pages/ModeratePostsPage';

const routes = [
  { path: '/admin/users', element: <ManageUsersPage /> },
  { path: '/admin/categories', element: <ManageCategoriesPage /> },
  { path: '/admin/posts', element: <ModeratePostsPage /> },
];

export default routes;
