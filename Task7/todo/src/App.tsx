import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {

  const [task ,setTask] = useState<string[]>([]);
  const [taskName,setTaskName] = useState<string>("");
  const [editingIndex , setEditingIndex] = useState<number | null>(null);

  const handleSaveTask = (): void => {
  if (!taskName.trim()) return;

  if (editingIndex !== null) {
    const updatedTasks = [...task];
    updatedTasks[editingIndex] = taskName;
    setTask(updatedTasks);
    setEditingIndex(null);
  } else {
    setTask([...task, taskName]);
  }

  setTaskName("");
};

const handleEdit = (index: number) => {
  setTaskName(task[index]);
  setEditingIndex(index);
};

  const handleDelete=(index : number)=>{
   const updateTask = task.filter((value,i)=> i !== index);
   setTask(updateTask);
  }

  return (
    <>
    <div className="App">
      <div className='text-3xl bold text-blue-800 flex justify-center'>
        Todo App
      </div>
        <div className='flex justify-center mt-4 gap-3'>
          <input type="text" value={taskName} onChange={(e)=>{ setTaskName(e.target.value)}} placeholder='Enter your task...' className='rounded border p-2 '/>
         <button className='bg-black rounded-xl w-auto text-white p-2' onClick={handleSaveTask}>
  {editingIndex !== null ? "Update Task" : "Add Task"}
</button>

        </div>
    </div>
   
      {
        task.length > 0 ? 
         <div className='flex justify-center mt-5'>
        <div className='h-auto w-[500px] p-5 text-black rounded border '>
      {
        task.map((tasks , index)=>(
          <ul className='p-5 flex justify-between border' key={index}>
            <li className='mt-3' >{tasks}</li>
            <div className='flex justify-end gap-2'>
            <button className='bg-red-500 text-white p-2 w-[70px] rounded-xl' onClick={() => handleDelete(index)}>Delete</button> 
            <button className='bg-blue-600 text-white p-2 w-[70px] rounded-xl' onClick={() => handleEdit(index)}>Edit</button>

            </div>
          </ul>
        ))
      }
      </div>
      </div>
     : ""
      }

    </>
  );
}

export default App;
