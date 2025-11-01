import "./App.css";
import Item from "./Item";

const shoppingListItem = [
  { id: "1", name: "banana", checked: false },
  { id: "2", name: "bread", checked: true },
  { id: "3", name: "milk", checked: false },
  { id: "4", name: "apples", checked: true },
];

function App() {
  return (
    <div className="App">
      {shoppingListItem.map((item) => (
        <Item key={item.id} name={item.name} checked={item.checked} />
      ))}
    </div>
  );
}

export default App;
