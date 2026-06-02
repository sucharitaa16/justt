import { IoBagAdd } from "react-icons/io5";
import { useState } from "react";

function AddTodo({setTodo}){

  const [name,setName]=useState('');
  const [date,setDate]=useState('');

  const handelAdd=()=>{
    if(!name || !date) return;
    const newTodo={
      id:Date.now(),
      date:date,
      name:name
    }
    setTodo(prev=>[...prev,newTodo])

    setName('')
    setDate('')
  }
  return<>
  <div className='flex gap-10 '>


        <input type='text'
      placeholder='enter todo here'
      value={name}
      onChange={(e)=>setName(e.target.value)}
      className='text-center 1rem items-center mt-3 border p-2 rounded-md w-64'
      /> 

      <input type='date'
      value={date}
      onChange={(e)=>setDate(e.target.value)}
      className='text-center 1rem items-center mt-3 border p-2 rounded-md w-50'
      />

      <button className='bg-green-600 text-white px-4 py-2 rounded-md flex items-center justify-center' onClick={handelAdd}><IoBagAdd size={17}/></button>
      </div>
  </>
}

export default AddTodo