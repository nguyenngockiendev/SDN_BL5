import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import ToyImage from '../../../shared/components/ToyImage';
import Button from '../../../shared/components/Button';
import { toyStatus, approvalStatus } from '../../../shared/utils/format';
export default function MyToysContent({
  toys,
  loading,
  busy,
  error,
  message,
  changeVisibility,
  deleteToy,
}) {
  const [confirmToy, setConfirmToy] = useState(null);

  async function confirmDelete() {
    if (!confirmToy) return;
    const id = confirmToy._id;
    setConfirmToy(null);
    await deleteToy(id);
  }

  return (
    <PageLayout
      title="Đồ chơi của tôi"
      action={
        <Link to="/my-toys/new" className="px-md py-sm rounded-md bg-light-primary text-white">
          Đăng đồ chơi
        </Link>
      }
    >
      {message && (
        <p role="status" className="text-success">
          {message}
        </p>
      )}
      <PageState
        loading={loading}
        error={error}
        message={!toys.length ? 'Bạn chưa đăng đồ chơi nào.' : ''}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {toys.map((toy) => (
          <article key={toy._id} className="rounded-lg bg-white border overflow-hidden">
            <ToyImage src={toy.images[0]} alt={toy.name} className="aspect-[4/3]" />
            <div className="p-md flex flex-col gap-sm">
              <h2 className="font-semibold">{toy.name}</h2>
              <p>
                {approvalStatus[toy.approvalStatus]} —{' '}
                {toy.approvalStatus === 'rejected' ? 'Chỉnh sửa lại' : toyStatus[toy.status]}
              </p>
              {toy.reviewReason && <p className="text-warning">{toy.reviewReason}</p>}
              <Link to={'/toys/' + toy._id} className="text-light-primary underline">
                Xem chi tiết
              </Link>
              {!toy.currentLoan && (
                <div className="flex flex-wrap gap-xs">
                  <Link
                    to={'/my-toys/' + toy._id + '/edit'}
                    className="px-sm py-xs border rounded-md"
                  >
                    Chỉnh sửa
                  </Link>
                  <Button secondary disabled={busy} onClick={() => changeVisibility(toy)}>
                    {toy.status === 'hidden' ? 'Cho mượn tiếp' : 'Tạm ẩn'}
                  </Button>
                  <Button danger disabled={busy} onClick={() => setConfirmToy(toy)}>
                    Xóa
                  </Button>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      {confirmToy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-md"
        >
          <div className="w-full max-w-md rounded-lg bg-white p-lg shadow-lg flex flex-col gap-md">
            <h2 id="confirm-delete-title" className="font-semibold text-lg">
              Xác nhận xóa đồ chơi
            </h2>
            <p className="text-light-on-surface-variant">
              Bạn có chắc chắn muốn xóa <strong>{confirmToy.name}</strong>? Hành động này không thể
              hoàn tác.
            </p>
            <div className="flex justify-end gap-sm">
              <Button secondary disabled={busy} onClick={() => setConfirmToy(null)}>
                Hủy
              </Button>
              <Button danger disabled={busy} onClick={confirmDelete}>
                Xóa
              </Button>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
