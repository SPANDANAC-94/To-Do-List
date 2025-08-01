import React, { useRef, useState } from 'react';
import Tasks from './Tasks.jsx';



function ToDo() {
    const inputRef = useRef();
    const [tasks, setTask] = useState([
        { Taskname: "Home", status: false },
        { Taskname: "college", status: true }
    ]);

    function addTask() {
    const value = inputRef.current.value;
    if (value !== "") {
      const newTask = {
        Taskname: value,
        status: false,
      };
      setTask([...tasks, newTask]);
      inputRef.current.value = ""; 
    }
  }
    function valuechanger(index) {
    setTask(prev =>
      prev.map((item, ind) =>
        ind === index ? { ...item, status: !item.status } : item
      )
    );
  }

    return (
        <div className='bg-purple-300 h-screen'>
            <div className='h-[60px] bg-amber-300 shadow flex justify-center items-center'>
                <h1 className='p-4 font-bold mr-[500px]'>TO DO LIST</h1>
            </div>
            <div>
                <input ref={inputRef} className="bg-white p-3 mt-20 ml-[600px] border-2 w-[500px] " />
                <button onClick={ addTask} className='bg-white text-black border-2 w-[70px] h-[40px] ml-4 hover:bg-red-400'>+</button>
            </div>
            {tasks.map((task, index) => (
                <Tasks key={index} obj={task}  indexprops={index}
            functionName={valuechanger} />
            ))}
        </div>
    );
}

export default ToDo;
