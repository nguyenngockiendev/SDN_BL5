import { Link } from 'react-router-dom';
import PageLayout from '../../../layouts/DashboardLayout/PageLayout';
import PageState from '../../../shared/components/PageState';
import InputField from '../../../shared/components/InputField';
import Button from '../../../shared/components/Button';
import ToyImage from '../../../shared/components/ToyImage';
import { conditions } from '../../../shared/utils/format';
export default function ToyForm({
  toy,
  categories,
  images,
  setImages,
  selectImages,
  loading,
  busy,
  error,
  onSubmit,
  editing,
}) {
  return (
    <PageLayout
      title={editing ? 'Chỉnh sửa đồ chơi' : 'Đăng đồ chơi mới'}
      description="Mỗi bài là một món hoặc một bộ. Sau khi lưu, Admin sẽ duyệt bài."
    >
      <PageState loading={loading} error={error} />
      {!loading && (!editing || toy) && (
        <form
          key={toy?._id || 'new'}
          onSubmit={onSubmit}
          className="max-w-3xl bg-white p-lg rounded-lg border flex flex-col gap-md"
        >
          <InputField
            label="Tên đồ chơi"
            name="name"
            required
            defaultValue={toy?.name || ''}
            disabled={busy}
          />
          <label>
            Danh mục
            <select
              name="category"
              defaultValue={toy?.category?._id || ''}
              required
              disabled={busy}
              className="mt-xs w-full border rounded-md p-sm"
            >
              <option value="">Chọn danh mục</option>
              {categories.map((category) => (
                <option key={category._id} value={category._id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          {!categories.length && (
            <p className="text-warning">
              Admin cần tạo ít nhất một danh mục trước khi đăng đồ chơi.
            </p>
          )}
          <label>
            Tình trạng
            <select
              name="condition"
              defaultValue={toy?.condition || 'good'}
              className="mt-xs w-full border rounded-md p-sm"
            >
              {Object.entries(conditions).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Mô tả
            <textarea
              name="description"
              defaultValue={toy?.description || ''}
              required
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim()
                    ? ''
                    : 'Vui lòng nhập mô tả (không chỉ chứa khoảng trắng)!',
                )
              }
              rows={4}
              className="mt-xs w-full border rounded-md p-sm"
            />
          </label>
          <label>
            Ảnh đồ chơi
            <input
              type="file"
              aria-label="Ảnh đồ chơi"
              accept="image/png,image/jpeg,image/webp"
              multiple
              disabled={busy || images.length >= 4}
              onChange={selectImages}
              className="block mt-sm"
            />
          </label>
          <p className="text-body-sm text-light-on-surface-variant">
            Cần ít nhất 1 ảnh, tối đa 4 ảnh, mỗi ảnh tối đa 3 MB.
          </p>
          <div className="flex flex-wrap gap-sm">
            {images.map((image, index) => (
              <div key={index}>
                <ToyImage src={image} alt={'Ảnh ' + (index + 1)} className="w-28 h-24 rounded-md" />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, i) => i !== index))}
                  disabled={busy}
                  className="text-light-error text-body-sm"
                >
                  Bỏ ảnh {index + 1}
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-sm">
            <Button type="submit" disabled={busy || !categories.length}>
              {busy ? 'Đang lưu...' : 'Lưu và gửi Admin duyệt'}
            </Button>
            <Link to="/my-toys" className="px-md py-sm">
              Quay lại
            </Link>
          </div>
        </form>
      )}
    </PageLayout>
  );
}
