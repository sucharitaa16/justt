import React from 'react'
import Todos from './Todos'

function TodoItems({todo,setTodo}) {
  return (
    <>

    {todo.map((item)=>(
      <Todos key={item.id} 
      id={item.id}
      todoDate={item.date} 
      todoName={item.name}
      setTodo={setTodo}
      >

      </Todos>

    ))}
    
    
      
    </>
  )
}

export default TodoItems