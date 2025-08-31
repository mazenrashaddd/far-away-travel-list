const Stats = ({ items }) => {
  const packedItemsCount = items.filter((item) => item.packed).length;
  return (
    <div className="stats">
      {items.length === 0 ? (
        <span>Start adding some items to your packing list 🚀</span>
      ) : packedItemsCount !== items.length ? (
        <span>
          💼 You have {items.length} items on your list, and you already packed{" "}
          {packedItemsCount} (
          {Math.round((packedItemsCount / items.length) * 100)}%)
        </span>
      ) : (
        <span>You got everything! Ready to go ✈️</span>
      )}
    </div>
  );
};
export default Stats;
