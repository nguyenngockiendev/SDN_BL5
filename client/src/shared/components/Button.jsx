export default function Button({ children, secondary = false, danger = false, className = '', ...props }) {
  const variantClass = danger
    ? 'bg-red-600 text-white hover:bg-red-700 '
    : secondary
      ? 'border border-light-outline-variant bg-white text-light-on-surface hover:bg-light-surface-container-low '
      : 'bg-light-primary text-light-on-primary hover:bg-light-on-primary-container ';
  return (
    <button
      type="button"
      className={
        'inline-flex items-center justify-center rounded-md px-md py-sm font-label text-label-md disabled:opacity-50 disabled:cursor-not-allowed ' +
        variantClass +
        className
      }
      {...props}
    >
      {children}
    </button>
  );
}
