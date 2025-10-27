import React from 'react'
import BookingList from './pages/BookingList'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
    <div>
      <BookingList />
      <ToastContainer />
    </div>
  )
}

export default App
