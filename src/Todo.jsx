import React, { useState } from 'react'

const Use = () => {

    const [todo, setTodo] = useState("")
    const [list, setList] = useState([])
    const handleDelete = (val) => {
        setList(prev => prev.filter(e => e !== val))
    }
    return (
        <div>
            <div style={{ height:"100vh", display:"flex", flexDirection:'column', alignItems:"center", justifyContent:"center", gap:'1rem'}}>
            <div>
                <input value={todo} onChange={(e) => e.target.value !== '' && setTodo(e.target.value)} type='text' />
            <button className='border m-4' onClick={() => {
                if(todo === '') return
                setList(prev => [...prev, todo])
                setTodo('')
            }}>add</button>
            </div>
            <div style={{display:"flex",flexDirection:"column", gap: '1rem'}}>
                {list?.map(e => <div style={{display: 'flex', gap:'80px'}}><div>{e}</div> <button className='bg-gray-400' onClick={() => handleDelete(e)}>delete</button></div>)}
            </div>
            </div>
        </div>

    )
}

export default Use