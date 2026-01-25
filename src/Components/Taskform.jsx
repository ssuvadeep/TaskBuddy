export default function Taskform() {
  return (
    // Create Task Form UI here
    <form>
      <div>
        <input type="text" placeholder="Enter your task"/>
        <button type="submit">Add Task</button>
      </div>

      <div>
        <select>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div>
        <select>
           <option value="general">General</option>
          <option value="work">Work</option>
          <option value="personal">Personal</option>
        </select>
      </div>
    </form>
  )
}
