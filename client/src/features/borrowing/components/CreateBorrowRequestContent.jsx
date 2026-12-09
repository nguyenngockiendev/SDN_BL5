import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import Button from '../../../shared/components/Button';
import InputField from '../../../shared/components/InputField';
export default function CreateBorrowRequestContent({ toy, loading, error, busy, onSubmit }) {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  return (
    <PageLayout title="Gửi yêu cầu mượn" description={toy?.name}>
      <PageState loading={loading} error={error} />
      {toy && !loading && (
        <form
          onSubmit={onSubmit}
          className="max-w-xl p-lg bg-white rounded-lg border flex flex-col gap-md"
        >
          <p>Người cho mượn: {toy.owner?.fullName}</p>
          <InputField
            label="Ngày dự kiến trả"
            name="dueDate"
            type="date"
            min={today}
            required
            disabled={busy}
          />
          <label>
            Lời nhắn
            <textarea name="note" rows={3} className="mt-xs w-full border rounded-md p-sm" />
          </label>
          <p className="text-body-sm text-light-on-surface-variant">
            Ngày bắt đầu mượn được ghi khi chủ xác nhận đã giao đồ.
          </p>
          <Button type="submit" disabled={busy}>
            {busy ? 'Đang gửi...' : 'Gửi yêu cầu mượn'}
          </Button>
        </form>
      )}
    </PageLayout>
  );
}
