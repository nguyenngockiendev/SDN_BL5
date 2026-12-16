import { Link } from 'react-router-dom';
import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import Button from '../../../shared/components/Button';
import PageState from '../../../shared/components/PageState';
import ToyCard from './ToyCard';
export default function ExploreToysContent({
  toys,
  categories,
  filters,
  setFilters,
  loading,
  error,
  user,
}) {
  function search(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setFilters({ ...filters, search: form.get('search') });
  }
  return (
    <PageLayout
      title="Khám phá đồ chơi"
      description="Chia sẻ đồ chơi miễn phí, tự hẹn giao nhận trực tiếp."
      action={
        <Link to="/my-toys/new" className="px-md py-sm rounded-md bg-light-primary text-white">
          Đăng đồ chơi
        </Link>
      }
    >
      <form
        onSubmit={search}
        className="bg-white border border-light-outline-variant rounded-lg p-md flex flex-wrap gap-sm"
      >
        <input
          aria-label="Tìm đồ chơi"
          name="search"
          placeholder="Tìm theo tên đồ chơi..."
          className="border rounded-md px-md py-sm flex-1 min-w-0"
        />
        <select
          aria-label="Danh mục"
          value={filters.category}
          onChange={(event) => setFilters({ ...filters, category: event.target.value })}
          className="border rounded-md px-md py-sm"
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
        <Button type="submit">Tìm kiếm</Button>
      </form>
      <PageState
        loading={loading}
        error={error}
        message={
          !toys.length
            ? 'Chưa có đồ chơi phù hợp. Bài đăng cần được Admin duyệt để xuất hiện tại đây.'
            : ''
        }
      />
      {!loading && !error && (
        <>
          <p className="text-body-sm text-light-on-surface-variant">{toys.length} món đồ chơi</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            {toys.map((toy) => (
              <ToyCard
                key={toy._id}
                toy={toy}
                isOwn={Boolean(user?._id && toy.owner?._id === user._id)}
              />
            ))}
          </div>
        </>
      )}
    </PageLayout>
  );
}
