import { Link } from 'react-router-dom';
import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import ToyImage from '../../../shared/components/ToyImage';
import StatusBadge from '../../../shared/components/StatusBadge';
import { loanStatus, formatDate } from '../../../shared/utils/format';
export default function LoanList({ loans, loading, error, filter, setFilter, user, title }) {
  const shown = loans.filter(
    (loan) => filter === 'all' || (filter === 'overdue' ? loan.isOverdue : loan.status === filter),
  );
  return (
    <PageLayout title={title}>
      <label className="self-start">
        Trạng thái{' '}
        <select
          aria-label="Lọc trạng thái"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="border rounded-md p-sm ml-sm"
        >
          <option value="all">Tất cả</option>
          {Object.entries(loanStatus).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
          <option value="overdue">Quá hạn</option>
        </select>
      </label>
      <PageState
        loading={loading}
        error={error}
        message={!shown.length ? 'Chưa có lượt mượn trong mục này.' : ''}
      />
      <div className="grid md:grid-cols-2 gap-lg">
        {shown.map((loan) => (
          <article key={loan._id} className="bg-white p-md border rounded-lg flex gap-md">
            <ToyImage
              src={loan.toy?.images?.[0]}
              alt={loan.toy?.name}
              className="w-24 h-24 rounded-md shrink-0"
            />
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-title-md">{loan.toy?.name}</h2>
              <StatusBadge warning={loan.isOverdue}>
                {loanStatus[loan.status]}
                {loan.isOverdue ? ' — Quá hạn' : ''}
              </StatusBadge>
              <p className="text-body-sm">Người mượn: {loan.borrower?.fullName}</p>
              <p className="text-body-sm">Chủ đồ: {loan.owner?.fullName}</p>
              <p className="text-body-sm">Hẹn trả: {formatDate(loan.dueDate)}</p>
              <Link
                className="text-light-primary underline"
                to={(loan.owner?._id === user?._id ? '/my-lends/' : '/my-borrows/') + loan._id}
              >
                Xem chi tiết
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
