import { useState } from 'react'
import {Provider} from 'react-redux'
import store from './core/redux/store'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Provider store={store}>
      <h1>INDEX</h1>
    </Provider>
  )
}

export default App
