import { Link } from 'react-router-dom';
import ToyImage from '../../../shared/components/ToyImage';
import StatusBadge from '../../../shared/components/StatusBadge';
import { toyStatus, conditions } from '../../../shared/utils/format';
export default function ToyCard({ toy, isOwn = false }) {
  const isOwnAvailable = isOwn && toy.status === 'available';
  const statusLabel = isOwnAvailable ? 'Của tôi' : toyStatus[toy.status];
  return (
    <Link
      to={'/toys/' + toy._id}
      className="bg-white border border-light-outline-variant rounded-lg overflow-hidden hover:border-light-primary flex flex-col"
    >
      <ToyImage src={toy.images?.[0]} alt={toy.name} className="aspect-[4/3]" />
      <div className="p-md flex flex-col gap-xs">
        <div className="flex items-center justify-between gap-xs">
          <span className="text-body-sm text-light-on-surface-variant">{toy.category?.name}</span>
          <StatusBadge warning={toy.status !== 'available'} tone={isOwnAvailable ? 'info' : undefined}>
            {statusLabel}
          </StatusBadge>
        </div>
        <h2 className="font-headline text-title-md">{toy.name}</h2>
        <p className="text-body-sm">{conditions[toy.condition]}</p>
        <p className="text-body-sm text-light-on-surface-variant">
          Chủ đồ chơi: {toy.owner?.fullName}
        </p>
      </div>
    </Link>
  );
}
