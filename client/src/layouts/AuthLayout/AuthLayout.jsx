import AuthHeader from '../DashboardLayout/AuthHeader';

export default function AuthLayout({ title, description, children }) {
  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body flex flex-col justify-between p-md lg:p-xl">
      <AuthHeader />
      <main className="w-full max-w-md mx-auto my-xl">
        <section className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-xl flex flex-col gap-lg">
          <div className="flex flex-col gap-xs text-center">
            <h1 className="font-headline text-headline-lg">{title}</h1>
            <p className="text-body-md text-light-on-surface-variant">{description}</p>
          </div>
          {children}
        </section>
      </main>
      <footer className="text-center text-body-sm text-light-on-surface-variant">
        Mượn Đồ Chơi — Đồ án Nhóm 7
      </footer>
    </div>
  );
}
