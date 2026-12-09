export default function StatusBadge({ children, warning = false }) {
  return (
    <span
      className={
        'inline-block rounded-full px-sm py-xs text-label-sm font-label ' +
        (warning
          ? 'bg-warning-container text-on-warning-container'
          : 'bg-light-primary-container text-light-on-primary-container')
      }
    >
      {children}
    </span>
  );
}
