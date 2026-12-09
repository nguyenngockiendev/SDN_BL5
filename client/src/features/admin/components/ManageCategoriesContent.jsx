import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import Button from '../../../shared/components/Button';
import InputField from '../../../shared/components/InputField';
export default function ManageCategoriesContent({
  categories,
  editing,
  setEditing,
  loading,
  busy,
  error,
  message,
  saveCategory,
  deleteCategory,
}) {
  async function submit(event) {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    if (
      await saveCategory({
        name: form.get('name'),
        description: form.get('description'),
        active: form.get('active') === 'on',
      })
    )
      element.reset();
  }
  return (
    <PageLayout admin title="Quản lý danh mục">
      <PageState loading={loading} error={error} />
      {message && (
        <p role="status" className="text-success">
          {message}
        </p>
      )}
      <div className="grid lg:grid-cols-[1fr_380px] gap-lg">
        <div className="flex flex-col gap-sm">
          {categories.map((category) => (
            <article
              key={category._id}
              className="p-md bg-white border rounded-md flex flex-wrap justify-between gap-md"
            >
              <div>
                <h2 className="font-semibold">{category.name}</h2>
                <p>{category.description}</p>
                <p className="text-body-sm">{category.active ? 'Đang sử dụng' : 'Ngừng sử dụng'}</p>
              </div>
              <div className="flex items-center gap-xs">
                <Button secondary onClick={() => setEditing(category)}>
                  Sửa
                </Button>
                <Button secondary disabled={busy} onClick={() => deleteCategory(category._id)}>
                  Xóa
                </Button>
              </div>
            </article>
          ))}
        </div>
        <form
          key={editing?._id || 'new'}
          onSubmit={submit}
          className="self-start bg-white border rounded-lg p-lg flex flex-col gap-md"
        >
          <h2 className="font-semibold">{editing ? 'Sửa danh mục' : 'Thêm danh mục'}</h2>
          <InputField
            label="Tên danh mục"
            name="name"
            defaultValue={editing?.name || ''}
            required
          />
          <label>
            Mô tả
            <textarea
              name="description"
              defaultValue={editing?.description || ''}
              className="w-full border rounded-md p-sm"
            />
          </label>
          <label>
            <input type="checkbox" name="active" defaultChecked={editing?.active ?? true} /> Đang sử
            dụng
          </label>
          <Button type="submit" disabled={busy}>
            Lưu danh mục
          </Button>
          {editing && (
            <Button secondary onClick={() => setEditing(null)}>
              Hủy chỉnh sửa
            </Button>
          )}
        </form>
      </div>
    </PageLayout>
  );
}
