import Taskform from "./Components/Taskform";
import TaskList from "./Components/TaskList";
import Progresstracker from "./Components/Progresstracker";

 export default function App() {
  return(
    <div>
   <h1>Task Focus</h1>
   <p>our friendly TaskManager</p>
   <Taskform />
   <TaskList />
   <Progresstracker />
    <button>Clear Completed Tasks</button>
    </div>
  )
}

