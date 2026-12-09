import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import Button from '../../../shared/components/Button';
export default function ManageUsersContent({
  users,
  loading,
  busy,
  error,
  setSearch,
  changeStatus,
}) {
  function search(event) {
    event.preventDefault();
    setSearch(new FormData(event.currentTarget).get('search'));
  }
  return (
    <PageLayout admin title="Quản lý tài khoản">
      <form onSubmit={search} className="flex gap-sm">
        <input
          name="search"
          aria-label="Tìm tài khoản"
          placeholder="Tìm theo tên hoặc email"
          className="border rounded-md p-sm flex-1"
        />
        <Button type="submit">Tìm kiếm</Button>
      </form>
      <PageState loading={loading} error={error} />
      <div className="overflow-x-auto bg-white border rounded-lg">
        <table className="w-full text-left">
          <thead className="bg-light-surface-container-low">
            <tr>
              <th className="p-md">Họ tên</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-t">
                <td className="p-md">{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status === 'active' ? 'Hoạt động' : 'Đã khóa'}</td>
                <td className="p-sm">
                  <Button secondary disabled={busy} onClick={() => changeStatus(user)}>
                    {user.status === 'active' ? 'Khóa' : 'Mở khóa'}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}
