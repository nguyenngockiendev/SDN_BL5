import { Link, NavLink } from 'react-router-dom';

export default function AdminHeader() {
  return (
    <header className={'sticky top-0 z-30 border-b border-light-on-secondary/15 bg-light-secondary text-light-on-secondary'}>
      <div className={'mx-auto flex h-[72px] max-w-7xl items-center gap-sm px-md lg:gap-xl lg:px-xl'}>
        <Link
          to={'/admin/users'}
          className={'flex h-11 shrink-0 items-center gap-sm rounded-md px-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container'}
          aria-label={'Trang quản trị Mượn Đồ Chơi'}
        >
          <span
            className={'material-symbols-outlined text-3xl text-light-inverse-primary'}
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden={'true'}
          >
            {'admin_panel_settings'}
          </span>
          <span className={'hidden font-headline text-headline-sm lg:inline'}>{'Mượn Đồ Chơi · Quản trị'}</span>
        </Link>

        <nav aria-label={'Điều hướng quản trị'} className={'min-w-0 flex-1 overflow-x-auto'}>
          <div className={'flex w-max items-center gap-xs'}>
            <NavLink
              to={'/admin/users'}
              className={({ isActive }) =>
                'flex h-11 items-center rounded-md px-md font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-secondary hover:bg-light-on-secondary/10')
              }
            >
              {'Tài khoản'}
            </NavLink>
            <NavLink
              to={'/admin/categories'}
              className={({ isActive }) =>
                'flex h-11 items-center rounded-md px-md font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-secondary hover:bg-light-on-secondary/10')
              }
            >
              {'Danh mục'}
            </NavLink>
            <NavLink
              to={'/admin/posts'}
              className={({ isActive }) =>
                'flex h-11 items-center rounded-md px-md font-label text-label-md whitespace-nowrap transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container' +
                (isActive
                  ? ' bg-light-primary-container text-light-on-primary-container'
                  : ' text-light-on-secondary hover:bg-light-on-secondary/10')
              }
            >
              {'Bài đăng'}
            </NavLink>
          </div>
        </nav>

        <Link
          to={'/'}
          className={'flex h-11 shrink-0 items-center justify-center gap-xs rounded-md border border-light-on-secondary/35 px-sm font-label text-label-md transition-colors hover:bg-light-on-secondary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary-container lg:px-md'}
          aria-label={'Về trang người dùng'}
        >
          <span className={'material-symbols-outlined text-xl'} aria-hidden={'true'}>
            {'arrow_back'}
          </span>
          <span className={'hidden lg:inline'}>{'Về trang người dùng'}</span>
        </Link>
      </div>
    </header>
  );
}
