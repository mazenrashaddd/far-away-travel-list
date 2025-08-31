import { useState } from "react";
import ListItem from "./ListItem";

const ItemList = ({ items, setItems }) => {
  const [sort, setSort] = useState("input");

  const sortedList =
    sort === "input"
      ? items.slice().sort((a, b) => a.inputTime - b.inputTime)
      : sort === "description"
      ? items.slice().sort((a, b) => a.description.localeCompare(b.description))
      : items.slice().sort((a, b) => b.packed - a.packed);

  const onSort = (e) => {
    setSort(e.target.value);
  };

  const onClearList = () => {
    if (items.length < 1) return;
    const confirmation = window.confirm(
      "Are you sure you want to delete all items?"
    );
    if (confirmation) setItems([]);
  };
  return (
    <div className="list">
      <ul>
        {sortedList.map((item, idx) => (
          <ListItem key={idx} item={item} setItems={setItems} />
        ))}
      </ul>
      <div className="actions">
        <select value={sort} onChange={onSort}>
          <option value="input">SORT BY INPUT ORDER</option>
          <option value="description">SORT BY DESCRIPTION</option>
          <option value="packed">SORT BY PACKED STATUS</option>
        </select>
        <button onClick={onClearList}>CLEAR LIST</button>
      </div>
    </div>
  );
};

export default ItemList;
