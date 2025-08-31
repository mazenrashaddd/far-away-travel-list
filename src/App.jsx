import "./index.css";
import LogoArea from "./components/LogoArea";
import AddForm from "./components/AddForm";
import Stats from "./components/Stats";
import ItemList from "./components/ItemList";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  console.log(items);
  return (
    <div className="app">
      <LogoArea />
      <AddForm setItems={setItems} />
      <ItemList items={items} setItems={setItems} />
      <Stats items={items} />
    </div>
  );
}

export default App;
