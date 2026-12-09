import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import InputField from '../../../shared/components/InputField';
import Button from '../../../shared/components/Button';
export default function ProfileContent({
  profile,
  loading,
  busy,
  error,
  message,
  updateProfile,
  changePassword,
}) {
  function submitProfile(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateProfile({
      fullName: form.get('fullName'),
      phone: form.get('phone'),
      contactDetails: form.get('contactDetails'),
    });
  }
  async function submitPassword(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    if (
      await changePassword({
        currentPassword: form.get('currentPassword'),
        newPassword: form.get('newPassword'),
      })
    )
      element.reset();
  }
  return (
    <PageLayout title="Hồ sơ của tôi">
      <PageState loading={loading} error={error} />
      {message && (
        <p role="status" className="text-success">
          {message}
        </p>
      )}
      {profile && (
        <div className="grid md:grid-cols-2 gap-lg">
          <form
            onSubmit={submitProfile}
            className="p-lg bg-white rounded-lg border flex flex-col gap-md"
          >
            <h2 className="font-semibold text-headline-sm">Thông tin cá nhân</h2>
            <InputField
              label="Họ và tên"
              name="fullName"
              defaultValue={profile.fullName}
              required
            />
            <InputField label="Email" name="email" defaultValue={profile.email} disabled />
            <InputField label="Số điện thoại" name="phone" defaultValue={profile.phone} />
            <label>
              Thông tin hẹn giao nhận
              <textarea
                name="contactDetails"
                rows={4}
                defaultValue={profile.contactDetails}
                className="w-full mt-xs border rounded-md p-sm"
              />
            </label>
            <Button type="submit" disabled={busy}>
              Lưu thông tin
            </Button>
          </form>
          <form
            onSubmit={submitPassword}
            className="self-start p-lg bg-white rounded-lg border flex flex-col gap-md"
          >
            <h2 className="font-semibold text-headline-sm">Đổi mật khẩu</h2>
            <InputField
              label="Mật khẩu hiện tại"
              name="currentPassword"
              type="password"
              autoComplete="current-password"
              required
            />
            <InputField
              label="Mật khẩu mới"
              name="newPassword"
              type="password"
              autoComplete="new-password"
              minLength={6}
              required
            />
            <Button type="submit" disabled={busy}>
              Cập nhật mật khẩu
            </Button>
          </form>
        </div>
      )}
    </PageLayout>
  );
}
