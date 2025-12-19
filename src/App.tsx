import { useEffect,useState } from "react";
import TodoItem from "./TodoItem";
import { Construction} from "lucide-react";


type Priority = "Urgente" | "Moyenne" | "Basse";


type Todo = {
  id: number;
  text: string;
  priority: Priority;

};

function App() {
  const [input, setInput] = useState<string>("")
  const [priority, setPriority] = useState<Priority>("Moyenne")
  
  const savedTodos = localStorage.getItem('todos')
  const initialTodos = savedTodos ? JSON.parse(savedTodos):[]
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [filter, setFilter] = useState<Priority | "Tous">("Tous")

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function deleteTodo(id:number) {
    const  newTodos = todos.filter((todo) => todo.id != id)
  setTodos(newTodos)
  }
  function addTodo() {
    if (input.trim() === "") {
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority: priority
    }

    const newTodos = [newTodo, ...todos]
      setTodos(newTodos)
      setInput("")
    setPriority("Moyenne")
    console.log(todos)
  };
  let filteredTodos: Todo[] = []
  if (filter === "Tous") {
    filteredTodos = todos
  } else {
    filteredTodos = todos.filter((todo) => todo.priority===filter)
    
  }
  const urgenteCount = todos.filter((t) => t.priority === "Urgente").length
  const mediumCount = todos.filter((t) => t.priority === "Moyenne").length
  const lowCount = todos.filter((t) => t.priority === "Basse").length
  const totalCount = todos.length
  
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())
  function toggleSelectTodo(id: number){
    const newSelected = new Set(selectedTodos)  
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelectedTodos(newSelected)
  }
  function finishSelected() {
    const newTodos = todos.filter((todo) => {
      if (selectedTodos.has(todo.id)) {
        
        return false
      }else {
        return true
      } 
    }
    
    )
    setTodos(newTodos)
    setSelectedTodos(new Set())
  }
  return (
    <div className="flex justify-center">
      <div className="flex flex-col w-2/3 gap-4 p-5 my-16 bg-base-300 rounded-2xl">
        <div className="flex gap-4">
          <input type="text" className="w-full input" placeholder="ajouter une tache" value={input} onChange={(e) => setInput(e.target.value)} />
          <select className="w-full select" value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
            <option value="Urgente">Urgente</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Basse">Basse</option>
          </select>
          <button className="btn btn-primary" onClick={addTodo}>Ajouter</button>
        </div>
        
        <div className="flex-1 space-y-2 h-fit">
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-4">
              <button
                className={`btn  btn-soft ${filter === "Tous" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Tous")}
              > Tous ({totalCount})
              </button>
              <button
                className={`btn  btn-soft ${filter === "Urgente" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Urgente")}
              > Urgente ({urgenteCount})
              </button>
              <button
                className={`btn  btn-soft ${filter === "Moyenne" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Moyenne")}
              > Moyenne ({mediumCount})
              </button>
              <button
                className={`btn  btn-soft ${filter === "Basse" ? "btn-primary" : ""}`}
                onClick={() => setFilter("Basse")}
              > Basse ({lowCount})
              </button>
            </div>
            <button
              onClick={finishSelected}
              className="btn btn-primary"
            disabled={selectedTodos.size == 0}
            > FInir  la selection ({selectedTodos.size})
            </button>
          </div>
          
          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20 ">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoItem
                    todo={todo}
                    IsSelected={selectedTodos.has(todo.id)}
                    onDelete={() => deleteTodo(todo.id)}
                    onToggleSelect={toggleSelectTodo}
                    />


                </li>
              ))
              
              }
             </ul> 
            ) : (
              <div className="flex flex-col items-center justify-center p-5">
                <div className="">
                  <Construction className="w-40 h-40 text-primary" strokeWidth={1}/> 
                </div>
                <p className="text-sm">Aucune tache pour ce filtre</p>
              </div>
           )
          }
        </div>
      
      </div>       
    </div>
  )
}

export default App
