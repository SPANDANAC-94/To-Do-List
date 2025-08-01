import React from 'react';

const Tasks = ({ obj }) => {
  return (
    <div className='h-10 w-[500px] bg-pink-500 mt-14 ml-[600px] flex flex-row border-2 border-b-black '>
      <input className="bg-amber-500 h-10 w-5 " type="checkbox"  checked={obj.status}
          onChange={() => functionName(indexprops) }/>
      <div className='ml-[450px] mt-3'>
          <span className={obj.status ? "line-through" : ""}>{obj.Taskname}</span>
      </div>
    </div>
  );
};

export default Tasks;
