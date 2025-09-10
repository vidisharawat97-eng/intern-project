import React, { useState } from 'React'
import todocontext from '\todocontext'

function todocontextprovider({children}) {
    const [todos, settodos] = useState([])

const addtodo = (text) => {
    if (!text) return null

    const todo = {
        todotext: text,
        iscompleted: false,
        id: Date.now()
    }
settodos((prev) => {
    return[
        ...prev, todo
    ]
})
}


const deletetodo = (id) => {
settodos(todos.filter(todo => todo.id !== id))
}

return{
    <todocontextprovider value={{addtodo,todos, deletetodo }}>
    {children}
    <\todocontextprovider>
}
}

export default todocontextprovider