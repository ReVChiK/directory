import Input from "@UI/Input/Input";

export default function Search({ searchValue, onChange, searchIcon }) {
  return (
    <div className="directory__search">
      <img className="directory__search-image" src={searchIcon} alt="Иконка" />
      <Input
        inputClass="directory__search-input"
        inputType="text"
        inputPlaceholder="Ищите имена, роли..."
        inputValue={searchValue}
        onChange={onChange}
      />
    </div>
  );
}
