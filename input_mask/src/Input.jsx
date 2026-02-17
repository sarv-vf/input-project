/* eslint-disable react/prop-types */
const Input = ({ handleChange, hint, value, error }) => {
  return (
    <div className={`input ${error ? "error" : ""}`}>
      <label htmlFor="input">{hint}</label>
      <input
        type="text"
        id="input"
        placeholder="Search for a city..."
        onChange={handleChange}
        value={value}
      />
    </div>
  );
};

export default Input;
