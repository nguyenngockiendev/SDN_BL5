import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../shared/hooks/useAuth';

export default function SiteHeader() {
  const { user, logout } = useAuth();
  const initials = user?.fullName
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  return (
    <header
      className={
        'sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant'
      }
    >
      <div
        className={
          'max-w-7xl mx-auto px-md lg:px-xl h-[72px] flex items-center justify-between gap-lg'
        }
      >
        <div className={'flex items-center gap-xl'}>
          <Link to={'/'} className={'flex items-center gap-sm text-light-primary hover:opacity-90'}>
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
          <nav aria-label={'Điều hướng chính'} className={'hidden lg:flex items-center gap-xs'}>
            <NavLink
              to={'/'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
              end
            >
              {'Khám phá'}
            </NavLink>
            <NavLink
              to={'/my-borrows'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Tôi đi mượn'}
            </NavLink>
            <NavLink
              to={'/my-lends'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Tôi cho mượn'}
            </NavLink>
            <NavLink
              to={'/requests'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              <span>{'Yêu cầu đến'}</span>
            </NavLink>
            <NavLink
              to={'/my-toys'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Đồ chơi của tôi'}
            </NavLink>
            <NavLink
              to={'/history'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Lịch sử'}
            </NavLink>
          </nav>
        </div>
        <div className={'flex items-center gap-sm'}>
          <div id={'guest-actions'} className={(user ? 'hidden' : 'flex') + ' items-center gap-sm'}>
            <Link
              to={'/login'}
              className={
                'px-md py-sm rounded-md border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-md text-light-on-surface hover:bg-light-surface-container-low'
              }
            >
              {'Đăng nhập'}
            </Link>
            <Link
              to={'/register'}
              className={
                'px-md py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container'
              }
            >
              {'Tạo tài khoản'}
            </Link>
          </div>
          <div
            id={'member-actions'}
            className={(user ? 'flex' : 'hidden') + ' items-center gap-sm'}
          >
            <Link
              to={'/my-toys/new'}
              className={
                'inline-flex items-center justify-center gap-xs px-md py-sm rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors duration-state-change'
              }
            >
              <span className={'material-symbols-outlined text-lg'} aria-hidden={'true'}>
                {'add_circle'}
              </span>
              <span>{'Đăng đồ chơi'}</span>
            </Link>
            <div className={'relative group'}>
              <Link
                to={'/profile'}
                className={
                  'inline-flex items-center gap-xs px-sm py-xs rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-surface-container font-label text-label-md text-light-on-surface'
                }
              >
                <span
                  className={
                    'w-7 h-7 rounded-full bg-light-secondary text-light-on-secondary flex items-center justify-center text-label-sm'
                  }
                >
                  {initials}
                </span>
                <span className={'hidden sm:inline'}>{user?.fullName}</span>
                <span
                  className={'material-symbols-outlined text-base text-light-on-surface-variant'}
                  aria-hidden={'true'}
                >
                  {'expand_more'}
                </span>
              </Link>
              <div className={'hidden group-hover:block absolute right-0 top-full pt-xs w-48 z-40'}>
                <div
                  className={
                    'bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-md py-xs'
                  }
                >
                  <Link
                    to={'/profile'}
                    className={
                      'block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-container-low'
                    }
                  >
                    {'Hồ sơ của tôi'}
                  </Link>
                  {user?.role === 'admin' && (
                    <Link
                      to={'/admin/users'}
                      className={
                        'block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-container-low'
                      }
                    >
                      {'Trang quản trị'}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={logout}
                    className={
                      'block px-md py-sm text-body-md text-light-error hover:bg-light-error-container/40' +
                      ' w-full text-left'
                    }
                  >
                    Đăng xuất
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
