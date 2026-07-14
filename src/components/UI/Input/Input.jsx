export default function Input({
  inputClass,
  inputType,
  inputPlaceholder,
  inputValue,
  onChange,
}) {
  return (
    <input
      className={`${inputClass}`}
      type={inputType}
      placeholder={inputPlaceholder}
      value={inputValue}
      onChange={onChange}
    />
  );
}
