const tones = {
  primary: 'bg-light-primary-container text-light-on-primary-container',
  warning: 'bg-warning-container text-on-warning-container',
  info: 'bg-info-container text-on-info-container',
};

export default function StatusBadge({ children, warning = false, tone }) {
  const badgeTone = tone || (warning ? 'warning' : 'primary');
  return (
    <span
      className={
        'inline-block rounded-full px-sm py-xs text-label-sm font-label ' +
        (tones[badgeTone] || tones.primary)
      }
    >
      {children}
    </span>
  );
}
