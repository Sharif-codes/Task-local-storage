
import { Link } from "react-router-dom"
import "./App.css"
function App() {


  return (
   <div className="btn-group">
    <Link to="/viewTask"><button className="task-show-btn" >View Task</button></Link>
   <Link to="/addTask"> <button className="task-add-btn">Add Task</button></Link>
  
   </div>
  )
}

export default App
