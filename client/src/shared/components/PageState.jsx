import { Link } from 'react-router-dom';
export default function PageState({ loading, error, message }) {
  if (loading)
    return (
      <p role="status" className="p-lg text-light-on-surface-variant">
        Đang tải dữ liệu...
      </p>
    );
  if (error)
    return (
      <div
        role="alert"
        className="p-md rounded-md bg-light-error-container text-light-on-error-container"
      >
        {error}
        {/đăng nhập/i.test(error) && (
          <>
            {' '}
            <Link className="underline" to="/login">
              Đăng nhập
            </Link>
          </>
        )}
      </div>
    );
  return message ? (
    <p className="p-lg text-center text-light-on-surface-variant">{message}</p>
  ) : null;
}
