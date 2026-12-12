import React from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Studentlist from './components/Studentlist'
import Favstudent from './components/Favstudent'
import Studentdata from './components/Studentdata'

const App = () => {
  return (
    <Studentdata>
      <div>
        <BrowserRouter>
          <nav className='bg-amber-400 p-10 text-2xl flex justify-evenly underline'>
            <Link to={'/'}>Students Database</Link>
            <Link to={'/fav'}> Favourites Filter </Link>
          </nav>
          <div className='bg-amber-200 p-10'><div className='bg-white border-2'>
          <Routes>
            <Route path='/' element={<Studentlist />} />
            <Route path='/fav' element={<Favstudent />} />
          </Routes>
          </div></div>
        </BrowserRouter>
      </div>
    </Studentdata>
  )
}

export default App