import { Link, NavLink } from 'react-router-dom';

export default function AdminHeader() {
  return (
    <header
      className={
        'sticky top-0 z-30 bg-light-secondary text-light-on-secondary border-b border-light-secondary'
      }
    >
      <div
        className={
          'max-w-7xl mx-auto px-md lg:px-xl h-[72px] flex items-center justify-between gap-lg'
        }
      >
        <div className={'flex items-center gap-xl'}>
          <Link to={'/admin/users'} className={'flex items-center gap-sm'}>
            <span
              className={'material-symbols-outlined text-3xl text-light-inverse-primary'}
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden={'true'}
            >
              {'admin_panel_settings'}
            </span>
            <span className={'font-headline text-headline-sm'}>{'Mượn Đồ Chơi · Quản trị'}</span>
          </Link>
          <nav aria-label={'Điều hướng quản trị'} className={'flex items-center gap-xs'}>
            <NavLink
              to={'/admin/users'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Tài khoản'}
            </NavLink>
            <NavLink
              to={'/admin/categories'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Danh mục'}
            </NavLink>
            <NavLink
              to={'/admin/posts'}
              className={({ isActive }) =>
                'px-md py-sm rounded-md font-label text-label-md transition-colors' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-surface-variant hover:bg-light-surface-container-low')
              }
            >
              {'Bài đăng'}
            </NavLink>
          </nav>
        </div>
        <div className={'flex items-center gap-sm'}>
          <Link
            to={'/'}
            className={
              'px-md py-xs rounded-md border border-light-on-secondary/30 font-label text-label-md hover:bg-light-on-secondary/10'
            }
          >
            {'Về trang người dùng'}
          </Link>
        </div>
      </div>
    </header>
  );
}
