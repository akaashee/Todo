import { useEffect, useState } from "react"



function App() {
  const [quotes,setQuotes]=useState([])
  console.log(quotes);
  
  useEffect(()=>{
    fetch('https://dummyjson.com/quotes')
    .then(data=>data.json())
    .then(result=>setQuotes(result.quotes))
  },[])
  return (
    <div className='text-center'>
      {quotes.map((yy)=>
       <h1>{yy.quote}</h1>
      )}
    </div>
  )


}

export default App
