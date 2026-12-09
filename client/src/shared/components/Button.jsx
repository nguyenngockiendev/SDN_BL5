export default function Button({ children, secondary = false, className = '', ...props }) {
  return (
    <button
      type="button"
      className={
        'inline-flex items-center justify-center rounded-md px-md py-sm font-label text-label-md disabled:opacity-50 disabled:cursor-not-allowed ' +
        (secondary
          ? 'border border-light-outline-variant bg-white text-light-on-surface hover:bg-light-surface-container-low '
          : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container ') +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
