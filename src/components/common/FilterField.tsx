interface FilterFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Result count or advice, announced to screen readers. */
  status: string;
}

/** Search box that narrows a list on the same page. */
const FilterField = ({
  id,
  label,
  value,
  onChange,
  status,
}: FilterFieldProps) => (
  <div className="max-w-md">
    <label htmlFor={id} className="font-semibold">
      {label}
    </label>
    <input
      id={id}
      type="search"
      autoComplete="off"
      maxLength={100}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="field mt-2"
    />
    <p role="status" className="mt-2 text-sm text-muted">
      {status}
    </p>
  </div>
);

export default FilterField;
