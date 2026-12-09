import ExploreToysPage from '../pages/ExploreToysPage';
import ToyDetailPage from '../pages/ToyDetailPage';
import MyToysPage from '../pages/MyToysPage';
import CreateToyPage from '../pages/CreateToyPage';
import EditToyPage from '../pages/EditToyPage';

const routes = [
  { path: '/', element: <ExploreToysPage /> },
  { path: '/toys/:id', element: <ToyDetailPage /> },
  { path: '/my-toys', element: <MyToysPage /> },
  { path: '/my-toys/new', element: <CreateToyPage /> },
  { path: '/my-toys/:id/edit', element: <EditToyPage /> },
];
export default routes;
