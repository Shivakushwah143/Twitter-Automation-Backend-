
import './App.css'
import Sidebar from './components/Sidebar'

function App() {
  return(
    
   <div className='flex'>
    <div className='h-screen w-0  md:w-96 transition-all delay-1000 ease-in-out duration-200'><Sidebar/></div>
    <div className='bg-green-500 h-screen flex-1'>Content</div>
   </div>
  )
}

export default App
