import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import Button from '../../../shared/components/Button';
import ToyImage from '../../../shared/components/ToyImage';
import { approvalStatus, conditions } from '../../../shared/utils/format';
export default function ModeratePostsContent({
  toys,
  status,
  setStatus,
  loading,
  busy,
  error,
  message,
  reviewToy,
}) {
  function review(event, id) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const toy = toys.find((item) => item._id === id);
    const decision =
      event.nativeEvent.submitter?.value ||
      (toy?.approvalStatus === 'pending' ? 'approved' : 'hidden');
    reviewToy(id, decision, form.get('reason'));
  }
  return (
    <PageLayout admin title="Kiểm duyệt bài đăng">
      <label className="self-start">
        Lọc bài{' '}
        <select
          aria-label="Trạng thái duyệt"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="border rounded-md p-sm"
        >
          <option value="all">Tất cả</option>
          {Object.entries(approvalStatus).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <PageState
        loading={loading}
        error={error}
        message={!toys.length ? 'Không có bài đăng trong mục này.' : ''}
      />
      {message && (
        <p role="status" className="text-success">
          {message}
        </p>
      )}
      <div className="flex flex-col gap-lg">
        {toys.map((toy) => (
          <article
            key={toy._id}
            className="p-lg bg-white border rounded-lg grid md:grid-cols-[180px_1fr] gap-md"
          >
            <div className="flex flex-wrap gap-xs">
              {toy.images.length ? (
                toy.images.map((image, index) => (
                  <ToyImage
                    key={index}
                    src={image}
                    alt={toy.name}
                    className="w-40 h-32 rounded-md"
                  />
                ))
              ) : (
                <ToyImage alt={toy.name} className="w-40 h-32 rounded-md" />
              )}
            </div>
            <div className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-sm">{toy.name}</h2>
              <p>
                Chủ bài: {toy.owner?.fullName} — {toy.owner?.email}
              </p>
              <p>
                {toy.category?.name} — {conditions[toy.condition]}
              </p>
              <p className="whitespace-pre-wrap">{toy.description}</p>
              <p>{approvalStatus[toy.approvalStatus]}</p>
              {toy.reviewReason && <p className="text-warning">{toy.reviewReason}</p>}
              {['pending', 'approved'].includes(toy.approvalStatus) && (
                <form onSubmit={(event) => review(event, toy._id)} className="flex flex-wrap gap-sm">
                  <input
                    aria-label={'Lý do xử lý ' + toy.name}
                    name="reason"
                    placeholder="Lý do từ chối hoặc ẩn bài"
                    className="border rounded-md p-sm flex-1"
                  />
                  {toy.approvalStatus === 'pending' && (
                    <>
                      <Button type="submit" name="decision" value="approved" disabled={busy}>
                        Duyệt bài
                      </Button>
                      <Button danger type="submit" name="decision" value="rejected" disabled={busy}>
                        Từ chối
                      </Button>
                    </>
                  )}
                  {toy.approvalStatus === 'approved' && (
                    <Button danger type="submit" name="decision" value="hidden" disabled={busy}>
                      Ẩn bài vi phạm
                    </Button>
                  )}
                </form>
              )}
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
