import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const AddForm = ({ setItems }) => {
  const [itemName, setItemName] = useState("");
  const [itemCount, setItemCount] = useState(1);

  const onSelect = (e) => {
    setItemCount(e.target.value);
  };
  const onInput = (e) => {
    setItemName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (itemName === "") return;
    else {
      setItems((prev) => [
        ...prev,
        {
          id: uuidv4(),
          description: itemName,
          quantity: itemCount,
          packed: false,
          inputTime: Date(),
        },
      ]);
    }
    setItemName("");
    setItemCount(1);
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍 trip?</h3>
      <select value={itemCount} onChange={onSelect}>
        {Array.from({ length: 20 }, (_, idx) => (
          <option key={idx} value={idx + 1}>
            {idx + 1}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={itemName}
        onChange={onInput}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddForm;
