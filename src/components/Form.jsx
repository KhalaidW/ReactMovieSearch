import { useState } from "react";

export default function Form(props) {
  const [formData, setFormData] = useState({ searchterm: "" });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    props.moviesearch(formData.searchterm.trim());
    setFormData({ searchterm: "" }); // optional: clear input
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchterm"
          value={formData.searchterm}
          onChange={handleChange}
          placeholder="Enter a movie title"
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}