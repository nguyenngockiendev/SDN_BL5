import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import Button from '../../../shared/components/Button';
import ToyImage from '../../../shared/components/ToyImage';
import StatusBadge from '../../../shared/components/StatusBadge';
import { loanStatus, formatDate } from '../../../shared/utils/format';
export default function LoanDetail({ loan, user, loading, busy, error, message, changeLoan }) {
  const owner = user?._id === loan?.owner?._id;
  function reject(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    changeLoan('reject', { reason: form.get('reason') });
  }
  function finish(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    changeLoan('confirm-return', { condition: form.get('condition'), note: form.get('note') });
  }
  return (
    <PageLayout title="Chi tiết lượt mượn" description={loan?.toy?.name}>
      <PageState loading={loading} error={error} />
      {message && (
        <p role="status" className="p-md rounded-md bg-success-container text-on-success-container">
          {message}
        </p>
      )}
      {!loading && loan && (
        <>
          <section className="grid md:grid-cols-[220px_1fr] gap-lg p-lg bg-white border rounded-lg">
            <ToyImage
              src={loan.toy?.images?.[0]}
              alt={loan.toy?.name}
              className="aspect-square rounded-md"
            />
            <div className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-md">{loan.toy?.name}</h2>
              <div>
                <StatusBadge warning={loan.isOverdue}>
                  {loanStatus[loan.status]}
                  {loan.isOverdue ? ' — Quá hạn' : ''}
                </StatusBadge>
              </div>
              <p>
                Hẹn trả: <strong>{formatDate(loan.dueDate)}</strong>
              </p>
              <p>Đã bàn giao: {formatDate(loan.handedOverAt)}</p>
              <p>Đã nhận lại: {formatDate(loan.returnedAt)}</p>
              {loan.note && <p>Lời nhắn: {loan.note}</p>}
              {loan.rejectionReason && (
                <p className="text-warning">Lý do từ chối: {loan.rejectionReason}</p>
              )}
              {loan.returnNote && <p>Ghi chú nhận lại: {loan.returnNote}</p>}
            </div>
          </section>
          <div className="grid md:grid-cols-2 gap-lg">
            {[
              ['Người cho mượn', loan.owner],
              ['Người mượn', loan.borrower],
            ].map(([label, person]) => (
              <section className="bg-white rounded-lg p-lg border" key={label}>
                <h2 className="font-semibold mb-sm">{label}</h2>
                <p>{person?.fullName}</p>
                <p>{person?.email}</p>
                <p>{person?.phone}</p>
                <p className="whitespace-pre-wrap">{person?.contactDetails}</p>
              </section>
            ))}
          </div>
          <section className="bg-white p-lg border rounded-lg flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm">Xử lý lượt mượn</h2>
            {owner && loan.status === 'pending' && (
              <>
                <Button disabled={busy} onClick={() => changeLoan('approve')}>
                  Duyệt yêu cầu và giữ chỗ
                </Button>
                <form onSubmit={reject} className="flex flex-wrap gap-sm">
                  <input
                    name="reason"
                    required
                    aria-label="Lý do từ chối"
                    placeholder="Lý do từ chối"
                    className="border rounded-md p-sm flex-1"
                  />
                  <Button secondary type="submit" disabled={busy}>
                    Từ chối
                  </Button>
                </form>
              </>
            )}
            {!owner && loan.status === 'pending' && (
              <Button secondary disabled={busy} onClick={() => changeLoan('cancel')}>
                Hủy yêu cầu
              </Button>
            )}
            {owner && loan.status === 'reserved' && (
              <Button disabled={busy} onClick={() => changeLoan('handover')}>
                Xác nhận đã bàn giao đồ
              </Button>
            )}
            {!owner && loan.status === 'reserved' && (
              <p>Hai bên hẹn giao nhận. Chủ đồ chơi sẽ xác nhận sau khi giao.</p>
            )}
            {!owner && loan.status === 'borrowing' && (
              <Button disabled={busy} onClick={() => changeLoan('return-request')}>
                Yêu cầu trả đồ
              </Button>
            )}
            {owner && loan.status === 'borrowing' && (
              <p>Đồ chơi đang được mượn. Chờ người mượn gửi yêu cầu trả.</p>
            )}
            {owner && loan.status === 'return_requested' && (
              <form onSubmit={finish} className="flex flex-col gap-md">
                <label>
                  Tình trạng khi nhận lại
                  <select
                    aria-label="Tình trạng khi nhận lại"
                    name="condition"
                    className="w-full mt-xs p-sm rounded-md border"
                  >
                    <option value="good">Đầy đủ, còn tốt</option>
                    <option value="damaged">Bị hỏng</option>
                    <option value="missing">Thiếu phụ kiện</option>
                  </select>
                </label>
                <textarea
                  name="note"
                  aria-label="Ghi chú nhận lại"
                  rows={3}
                  className="border rounded-md p-sm"
                  placeholder="Ghi rõ nếu hỏng hoặc thiếu phụ kiện"
                />
                <Button type="submit" disabled={busy}>
                  Xác nhận đã nhận lại
                </Button>
                <p className="text-body-sm">
                  Đồ còn tốt sẽ được cho mượn tiếp. Đồ hỏng hoặc thiếu được tạm ẩn.
                </p>
              </form>
            )}
            {!owner && loan.status === 'return_requested' && (
              <p>Đã báo trả, đang chờ chủ đồ xác nhận nhận lại.</p>
            )}
            {['returned', 'cancelled', 'rejected'].includes(loan.status) && (
              <p>Lượt này đã kết thúc và được lưu trong lịch sử.</p>
            )}
          </section>
        </>
      )}
    </PageLayout>
  );
}
