import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
const [title, setTitle] = useState("")
const [details, setDetails] = useState("")
const [task, setTask] = useState([])


const SubmitHandler=(sub)=>{
  sub.preventDefault()

  const copyTask=[...task];
  copyTask.push({title,details})
  setTask(copyTask)
  
  

  setTitle("")
  setDetails("")
}

const deleteNote=(idx)=>{
  const copyTask=[...task];
  
  copyTask.splice(idx,1);
  setTask(copyTask)
  
}

  return (
   <div className='h-screen lg:flex text-white bg-black '>
   
    <form onSubmit={(sub)=>{
      SubmitHandler(sub)
    }} className='flex gap-4 lg:w-1/2 flex-col items-start  p-10  '>
       <h1 className='text-3xl font-bold'>Add Notes</h1>
      
        <input 
       
         type="text" placeholder='Enter Notes Heading' 
         className='px-5 font-medium w-full outline-none py-2 border-2 rounded'
        value={title}
        onChange={(sub)=>{
          setTitle(sub.target.value)
          
        }}
        
        />
      <textarea className='px-5  font-medium outline-none w-full py-2 h-30 border-2 rounded' type="text" placeholder='Write Details' 
      value={details}
      onChange={(sub)=>{
       setDetails(sub.target.value)
      }}
      />
      <button className='bg-white font-medium outline-none w-full text-black px-5 py-2 rounded active:bg-gray-700'>Add Notes</button>
      
      
    </form>
    <div className='  lg:w-1/2 p-10 lg:border-l-2'>
    <h1 className='text-3xl font-bold'>Recent Notes</h1>

  <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
    {task.map(function(elem,idx){
      return <div key={idx} className="relative h-50 w-42 flex justify-between flex-col items-start rounded-2xl bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBngC_QANZGDrJ2Gm5gGDF0nW5s37lvztqrg&s')] text-black pt-9 pb-4 px-6  bg-cover">

      {/* <h2 className='absolute top-5 right-5 bg-red-500 rounded-full text-xs p1'>
        <X size={25} strokeWidth={2.75} />
        </h2> */}

        <div>
          <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
        <p className='mt-4 leading-tight font-medium text-gray-600'>{elem.details}</p>
        </div>
        <button onClick={()=>{
          deleteNote(idx)
        }} className='w-full bg-red-400 text-white py-1 text-xs rounded font-bold cursor-pointer active:scale-95'>Delete</button>
      </div>
       
    })}
  </div>
      
       

      
    </div>
   </div>
  )
}

export default App
