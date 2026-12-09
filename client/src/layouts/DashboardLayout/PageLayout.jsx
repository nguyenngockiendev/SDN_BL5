import SiteHeader from './SiteHeader';
import AdminHeader from './AdminHeader';
export default function PageLayout({ title, description, action, admin = false, children }) {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      {admin ? <AdminHeader /> : <SiteHeader />}
      <main className="max-w-7xl mx-auto px-md lg:px-xl py-xl flex flex-col gap-lg">
        <div className="flex flex-wrap items-start justify-between gap-md">
          <div>
            <h1 className="font-headline text-display-md-mobile md:text-display-md">{title}</h1>
            {description && <p className="mt-xs text-light-on-surface-variant">{description}</p>}
          </div>
          {action}
        </div>
        {children}
      </main>
    </div>
  );
}
