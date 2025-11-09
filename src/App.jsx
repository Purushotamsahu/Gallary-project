import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card'

const App = () => {
  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)  //This is used for pagination

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function(){
    getData()
  },[index])

  let printUserData = <h3 className='text-2xl text-gray-300 absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 font-semibold' >Loading....</h3>

  if(userData.length>0){
    printUserData = userData.map(function(elem,idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen text-white p-4 overflow-auto'>
      <h1 className='flex justify-center items-center text-5xl mb-10 font-bold'>Random Image</h1>
      <div className='flex h-[82%] flex-wrap gap-5 ml-25'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-10'>
        <button
        style={{opacity: index==1?0.6:1}}
        className='bg-amber-400 cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={() => {
          if(index>1){
            setIndex(index-1)
            setUserData([])      //for data lazy loading
          }
        }}
        >Prev
        </button>
        <h2 className=' txet-gray-300 font-bold text-md'>Page: {index}</h2>
        <button className='bg-amber-400 cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={() => {
          setIndex(index+1)
          setUserData([])    //for data lazy loading 
        }}
        >Next
        </button>
      </div>
    </div>
  )
}

export default App