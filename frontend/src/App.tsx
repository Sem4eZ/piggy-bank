import './App.css'
import {useEffect, useState} from "react";

function App() {


  const [data, setData] = useState()


  useEffect(() => {
    fetch('/api/ping').then((res) => res.json()).then(setData)
  }, [])

  return (
      <div   id="center">
        {data?.time}

        {data ? `${data?.message} - ${new Date(data?.time).toLocaleDateString()}` : 'Загрузка'}
      </div>
  )
}

export default App
