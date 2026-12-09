import { useEffect, useState } from 'react';
export default function ToyImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  return (
    <div
      className={
        'bg-light-surface-container-low overflow-hidden flex items-center justify-center ' +
        className
      }
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <span
          aria-label={alt || 'Chưa có ảnh'}
          className="material-symbols-outlined text-5xl text-light-outline"
        >
          toys
        </span>
      )}
    </div>
  );
}
