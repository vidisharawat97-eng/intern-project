import React, { usecontext } from 'React'
import todocontext from '..\context\todocontext'

function todolist() {
    const { todos, deletetodo } = usecontext(todocontext)
    return (
        <div>
            {
                todos?<div className="map">((todo) =>
        <div key={todocontext.id}>
            <p>{todocontext.todocontext} <button onclick={()=> {deletetodo(todocontext.id)}}>delete</button>
            <button>update</button><p>
            </div>
                )
            }
      </div>      
    )
}

export default todolist
    
