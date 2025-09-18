import React, { useState } from 'react'

function ToDoCard({cardtext}) {
    const [done,setDone] = useState(false);
  return (
    <div className={`w-[72vw] m-4  backdrop-blur-md pl-4 text-white flex  border border-zinc-800 rounded-lg focus-outline-none ${done?'line-through bg-black':'no-underline bg-white/10' }`}>
        <input type="checkbox" value={done} onChange={(e)=>{setDone(e.target.checked)}}/>
        <input type="text" name="cardText" value={cardtext} readOnly={true} id="" className='textArea flex-1 py-2 mx-2 \outline-none'/>
        <button className={`w-[5vw] px-4 py-2 bg-yellow-600 ${done?'':'hover:bg-yellow-700'} border border-yellow-200 text-white rounded-l-lg`} disabled={true}>Edit</button>
        <button className={`w-[5vw] px-4 py-2 bg-red-600  ${done?'':'hover:bg-red-700'}  border border-red-200 text-white rounded-r-lg`}>Delete</button>
    </div>
  )
}

export default ToDoCard