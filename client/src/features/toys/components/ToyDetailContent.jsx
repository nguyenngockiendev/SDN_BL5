import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import ToyImage from '../../../shared/components/ToyImage';
import StatusBadge from '../../../shared/components/StatusBadge';
import { toyStatus, approvalStatus, conditions } from '../../../shared/utils/format';
export default function ToyDetailContent({ toy, user, loading, error }) {
  const [photo, setPhoto] = useState(0);
  const ownToy = toy && user?._id === toy.owner?._id;
  return (
    <PageLayout title={toy?.name || 'Chi tiết đồ chơi'}>
      <PageState loading={loading} error={error} />
      {!loading && !error && toy && (
        <div className="grid md:grid-cols-2 gap-xl">
          <div>
            <ToyImage
              src={toy.images?.[photo]}
              alt={toy.name}
              className="aspect-[4/3] rounded-lg"
            />
            <div className="flex gap-sm mt-sm">
              {toy.images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={'Ảnh ' + (index + 1)}
                  onClick={() => setPhoto(index)}
                  className="w-20 h-20 rounded-md overflow-hidden border"
                >
                  <ToyImage src={image} alt={toy.name} className="w-full h-full" />
                </button>
              ))}
            </div>
          </div>
          <section className="p-lg bg-white rounded-lg border border-light-outline-variant flex flex-col gap-md">
            <p>{toy.category?.name}</p>
            <div className="flex gap-sm">
              <StatusBadge>
                {toy.approvalStatus === 'rejected' ? 'Chỉnh sửa lại' : toyStatus[toy.status]}
              </StatusBadge>
              {ownToy && <StatusBadge warning>{approvalStatus[toy.approvalStatus]}</StatusBadge>}
            </div>
            <p>{conditions[toy.condition]}</p>
            <p className="whitespace-pre-wrap">{toy.description}</p>
            {toy.reviewReason && ownToy && (
              <p className="text-warning">Lý do duyệt: {toy.reviewReason}</p>
            )}
            <div className="border-t pt-md">
              <h2 className="font-semibold">Người cho mượn</h2>
              <p>{toy.owner?.fullName}</p>
              <p>{toy.owner?.phone}</p>
              <p className="whitespace-pre-wrap">{toy.owner?.contactDetails}</p>
            </div>
            {ownToy ? (
              <Link className="text-light-primary underline" to={'/my-toys/' + toy._id + '/edit'}>
                Quản lý món của tôi
              </Link>
            ) : toy.status === 'available' && toy.approvalStatus === 'approved' ? (
              <Link
                className="rounded-md bg-light-primary text-white px-md py-sm text-center"
                to={user ? '/toys/' + toy._id + '/borrow' : '/login'}
              >
                Yêu cầu mượn
              </Link>
            ) : (
              <p>Món này hiện chưa thể gửi yêu cầu mượn.</p>
            )}
          </section>
        </div>
      )}
    </PageLayout>
  );
}
