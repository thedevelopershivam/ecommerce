function Input({
  label,
  type = "text",
  attr = {},
  placeholder = "",
  onChange,
  successMsg,
  errorMsg,
  value,
  labelClassName,
  className = "valid:border-green-600 invalid:border-red-600",
}) {
  const inputProps = {
    type,
    className: `w-full rounded-lg border border-gray-200 focus:outline-gray-200 px-3 ${className}`,
    placeholder,
    ...attr,
    required: true,
  };

  // Only set value/onChange if provided
  if (value !== undefined) {
    inputProps.value = value;
  }
  if (onChange) {
    inputProps.onChange = onChange;
  }

  return (
    <label className={`flex flex-col gap-1 ${labelClassName}`}>
      {label && <span className="text-sm font-medium">{label}</span>}

      <input {...inputProps} />

      {(successMsg || errorMsg) && (
        <span
          className={
            successMsg ? "text-green-600 text-sm" : "text-red-600 text-sm"
          }
        >
          {successMsg || errorMsg}
        </span>
      )}
    </label>
  );
}

export default Input;
