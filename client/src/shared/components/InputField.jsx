export default function InputField({ label, name, type = 'text', ...props }) {
  return (
    <label className="flex flex-col gap-xs" htmlFor={name}>
      <span className="font-label text-label-md text-light-on-surface">{label}</span>
      <input
        id={name}
        name={name}
        type={type}
        className="w-full px-md py-sm rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        {...props}
      />
    </label>
  );
}
