import ManageCategoriesContent from '../components/ManageCategoriesContent';
import useManageCategories from '../hooks/useManageCategories';
export default function ManageCategoriesPage() {
  return <ManageCategoriesContent {...useManageCategories()} />;
}
