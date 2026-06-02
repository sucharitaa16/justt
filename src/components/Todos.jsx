function Todos({id,setTodo,todoName,todoDate}){

   const handelDelete=()=>{
    setTodo(prev=>prev.filter(item=>item.id!==id))
   }
  return<>
  <div className='flex gap-10 '>

   


        <div type='text'
      
      className='text-center 1rem items-center mt-3 border p-2 rounded-md w-64'
      > {todoName} </div>

      <div
      className='text-center 1rem items-center mt-3 border p-2 rounded-md w-50'
      >{todoDate}</div>

      <button className='bg-red-600 text-center rounded-md text-white w-25' onClick={handelDelete} >delete todo</button>
      </div>
  </>

}

export default Todos;