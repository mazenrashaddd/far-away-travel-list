const ListItem = ({ item, setItems }) => {
  const onToggle = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  const onDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };
  return (
    <li>
      {item.quantity}
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onToggle(item.id)}
      />
      <span style={{ textDecoration: item.packed ? "line-through" : "" }}>
        {item.description}
      </span>
      <button onClick={() => onDelete(item.id)}>❌</button>
    </li>
  );
};
export default ListItem;
