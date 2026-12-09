import ManageUsersContent from '../components/ManageUsersContent';
import useManageUsers from '../hooks/useManageUsers';
export default function ManageUsersPage() {
  return <ManageUsersContent {...useManageUsers()} />;
}
