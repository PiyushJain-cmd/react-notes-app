import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault(); // (Prevent Page Reload)

    // console.log(title, details);
    const copyTask = [...task]; //(Copy Existing Task Array)
    
    copyTask.push({ //(Add New Task Object)
      title: title.trim(),
      details: details.trim()
    }) 
    
    setTask(copyTask); //(updates the task state with the new array.)

    // console.log(task); // React schedules the state update for the next render.
    
    setTitle('')
    setDetails('')
    //REACT RE-RENDERS
  }

  const deleteNote = (idx) => {
    const copyTask = [...task];  // Create a copy of the existing task array
    copyTask.splice(idx, 1);     // Remove 1 task from the array at the given index
    setTask(copyTask);           // Update the task state with the modified array
}

  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={submitHandler} className='flex lg:w-1/2 flex-col gap-4 items-start p-10'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>
      
      {/* PEHLA INPUT FOR HEADING */}
        <input
          type="text"
          required
          placeholder='Enter Notes Heading'
          className='px-5 py-2 font-medium w-full outline-none border-2 rounded'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value);
            
          }}
        />

      {/* DETAILED WALA INPUT */}
        <textarea
        required
          className='px-5 h-32 w-full font-medium py-2 outline-none border-2 rounded'
          placeholder='Write Details Here'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
        />

        <button
          className='bg-white font-medium w-full outline-none text-black px-5 py-2 rounded active:scale-95'
          >
            Add Note
          </button>

      </form>
      <div className='lg:w-1/2 p-10 lg:border-l'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex gap-5 flex-wrap items-start justify-start h-[90%] overflow-auto mt-5'>
          {task.map(function (elem, idx) {
            return <div key={idx} className="flex justify-between flex-col items-start relative h-52 w-40 rounded-xl pt-9 pb-4 px-4 text-black bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
                <div className='w-full min-w-0 max-h-28 overflow-y-auto'>
                  <h3 className='leading-tight text-lg font-bold break-words'>{elem.title}</h3>
                  <p className='mt-2 leading-tight text-sm font-semibold text-gray-600 break-words whitespace-pre-wrap'>{elem.details}</p>
                </div>  
                <button onClick={()=>{
                  deleteNote(idx)
                }} className='w-full cursor-pointer active:scale-95 py-1 text-xs rounded font-bold bg-red-500 text-white '>Delete</button>
            </div>
            
          })}
        </div>
      </div>
    </div>
  )
}

export default App