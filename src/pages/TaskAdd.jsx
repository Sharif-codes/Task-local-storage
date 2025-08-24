import { data } from "react-router-dom";
import "./AddTask.css"
import { useState } from "react";
const TaskAdd = () => {
    const [key, setKey]= useState(1)

    const handleAddTask=(e)=>{
        e.preventDefault();
        const form= e.target

        const title= form.title.value;
        const des= form.des.value;
        const keyValue= key;

        const data= {
            title, des, keyValue
        }

      localStorage.setItem(`${key}`, JSON.stringify(data))
      setKey(key+1)
    }
    return (
        <div className="form-container">
           <form onSubmit={handleAddTask} className="form" >

            <input type="text" name="title" placeholder="Tilte" />
            <input type="text" name="des" placeholder="description" />
            <input type="submit" placeholder="submit" className="submit-btn" />

           </form>
        </div>
    );
};

export default TaskAdd;