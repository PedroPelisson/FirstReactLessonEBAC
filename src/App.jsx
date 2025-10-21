import { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    { name: "Item 1", price: 10.99, description: "First", id: 1 },
    { name: "Item 2", price: 20.99, description: "Second", id: 2 },
    { name: "Item 3", price: 30.99, description: "Third", id: 3 },
  ]);

  const [newname, setNewname] = useState("");

  const [newprice, setNewprice] = useState();

  const [newdescription, setNewdescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newId = items[(items.length - 1).id] + 1;

    const newItem = {
      name: newname.trim(),
      price: newprice.trim(),
      description: newdescription.trim(),
      id: newId,
    };

    setItems([...items, newItem]);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-2 gap-2 justify-center"
      >
        <input
          type="text"
          placeholder="Nome"
          value={newname}
          onChange={(e) => {
            setNewname(e.target.value);
          }}
          className="bg-zinc-100 py-2 px-4 rounded-lg placeholder:text-zinc-500 placeholder:italic"
        />
        <input
          type="number"
          placeholder="Preço"
          value={newprice}
          onChange={(e) => {
            setNewprice(e.target.value);
          }}
          className="bg-zinc-100 py-2 px-4 rounded-lg placeholder:text-zinc-500 placeholder:italic"
        />
        <input
          type="text"
          placeholder="Descricao"
          value={newdescription}
          onChange={(e) => {
            setNewdescription(e.target.value);
          }}
          className="bg-zinc-100 py-2 px-4 rounded-lg placeholder:text-zinc-500 placeholder:italic"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Adicionar
        </button>
      </form>

      <ul>
        {items.map((item) => (
          <li className="flex gap-4 items-center justify-center py-4 border-b-2 border-zinc-100">
            <p>{item.name}</p>
            <p className="font-bold">R${item.price}</p>
            <p className="text-zinc-400 font-light">{item.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
