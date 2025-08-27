
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/pages/Home'
import RootLayOut from './components/Root/RootLayOut'

function App() {
  
  return (
   <>

    <Routes>
      <Route path="/" element={<RootLayOut />}>
        <Route index element={<Home />} />          
       
        <Route path="*" element={<Error />} /> 
      </Route>
    </Routes>
   </>
  )
}

export default App
