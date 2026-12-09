import { Link, NavLink } from 'react-router-dom';

export default function AuthHeader() {
  return (
    <header className={'max-w-7xl w-full mx-auto flex items-center justify-between'}>
      <Link to={'/'} className={'flex items-center gap-sm text-light-primary'}>
        <span
          className={'material-symbols-outlined text-3xl'}
          style={{ fontVariationSettings: "'FILL' 1" }}
          aria-hidden={'true'}
        >
          {'toys'}
        </span>
        <span className={'font-headline text-headline-sm text-light-on-surface'}>
          {'Mượn Đồ Chơi'}
        </span>
      </Link>
      <Link
        to={'/'}
        className={'text-label-md text-light-on-surface-variant hover:text-light-primary'}
      >
        {'Về trang khám phá'}
      </Link>
    </header>
  );
}
