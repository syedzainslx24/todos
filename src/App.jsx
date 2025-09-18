import "./App.css";
import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import ToDoCard from "./componenets/ToDoCard";
function App() {
  const [value, setValue] = useState("");
  const [todos, setTodos] = useLocalStorage("todos",[]);

  const addTodo = (todo) => {
    setTodos([...todos, todo]);
  };

  return (
    <>
      <div className="mainDiv w-full h-screen bg-[#001B3A]">
        <div className="w-full h-screen flex flex-col items-center gap-5  ">
          <h1 className="text-2xl text-white font-bold mt-10">
            Manage your To Do's
          </h1>
          <div className="w-[75vw] flex items-center p-6">
            <input
              type="text"
              name="userToDo"
              value={value}
              placeholder="Write To Do"
              onChange={(e) => {
                setValue(e.target.value);
              }}
              className="flex-1 bg-white/10 backdrop-blur-md px-4 py-2 text-white border border-zinc-100 rounded-l-lg focus-outline-none"
            />
            <button
              onClick={(e)=>{
                 addTodo(value);
                 setValue("")
              }}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 border text-white rounded-r-lg"
            >
              Submit
            </button>
          </div>
          <ul className="">
            {/* <ToDoCard cardtext={"This is the first note"} />
            <ToDoCard cardtext={"This is the second note"} />
            <ToDoCard cardtext={"This is the third note"} /> */}
          {todos.map((todo,i)=>{
            return(
            <li key={i}><ToDoCard cardtext={todo}/></li>
            )
          })}
          </ul>
          <button onClick={(e)=>{
            localStorage.removeItem("todos");
            setTodos([]);
          }} className="p-2 bg-red-600 hover:bg-red-700 rounded-lg text-white ">Delete All</button>
        </div>
      </div>
    </>
  );
}

export default App;
