const SearchBox = ({ type, placeholder, handleChange, value, className }) => {

  return (
    <div>
      <input
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        value={value}
        className={`border-2 border-blue-300 px-4 py-2 rounded-xl w-full max-w-lg md:max-w-md lg:max-w-xl ${className}`}
      />
    </div>
  );
};

export default SearchBox;
