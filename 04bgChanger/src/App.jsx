import { useState } from 'react'

function App() {
  const [color, setColor] = useState('olive')

  return (
    <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>
      <div className='fixed flex-wrap justify-center bottom-12 inset-x-0 px-2 flex'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl size-fit '>
          <button className='outline-1 outline-gray-600 px-4 py-1 rounded-full text-black shadow-lg cursor-pointer bg-red-500' onClick={() => {setColor("Red")}}>Red</button>
          <button className='outline-1 outline-gray-600 px-4 py-1 rounded-full text-black shadow-lg cursor-pointer bg-green-600' onClick={() => {setColor("Green")}}>Green</button>
          <button className='outline-1 outline-gray-600 px-4 py-1 rounded-full text-black shadow-lg cursor-pointer bg-blue-700' onClick={() => {setColor("Blue")}}>Blue</button>
          <button className='outline-1 outline-gray-600 px-4 py-1 rounded-full text-white shadow-lg cursor-pointer bg-black' onClick={() => {setColor("black")}}>Black</button>
          <button className='outline-1 outline-gray-600 px-4 py-1 rounded-full text-black shadow-lg cursor-pointer bg-blue-400' onClick={() => {setColor("steelblue")}}>Steel blue</button>
        </div>
      </div>
    </div>
  )
}

export default App
