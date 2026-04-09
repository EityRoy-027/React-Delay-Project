import { useState } from "react";


function App() {



 const[text,setText] = useState([]);
  const[time,setTime] = useState(5);
  const[click,setClick] = useState(false);

  function sendBtn(){

 
   let timer=setInterval(()=>{
    
    setTime((time)=>{
      return time-1;
      
    }
 
  );
    

    },1000)

    setClick(true);
  }


    function deleteBtn(){
      setTime('');
      setText('');
      setClick(false);
    }

  return (
    <>
      
  <div className="h-screen flex justify-center items-center bg-gray-200">


   <div className="w-[450px] h-[480px] bg-white rounded-md flex flex-col justify-center items-center gap-8 p-4">


   <div className="font-bold text-3xl text-pink-800">Delayed Send</div>

   <div className="w-full">
    <input onChange={(e)=> setText(e.target.value)} className="w-full h-[50px] border-1 border-pink-500 rounded-md pl-2 text-pink-400" placeholder="Type message..." type="text" />
   </div>

   <div className="w-full">

    <button onClick={sendBtn} className="w-full h-[50px]  bg-blue-600 rounded-md pl-2 text-white text-red-800 font-bold" >Send</button>
   </div>

   <div className={`w-full ${click ? 'block' : 'hidden'}`}> 

    <button className="w-full h-[50px]  bg-gray-400 rounded-md pl-2 text-orange-400 text-red-800 font-bold"> {time<1  ? '' : `Send in... ${time}`+'s'} </button>
   </div>

   <div className="w-full">

    <button onClick={deleteBtn} className={`w-full h-[50px]  bg-blue-600 rounded-md pl-2 text-white text-red-800 font-bold ${click ? 'block' : 'hidden'}`}>Undo <span className="text-2xl text-red-600 font-bold">X</span></button>
   </div>

   <div className="text-red-400 text-2xl">{time<=0? text : ''}</div>

   


   </div>


   </div>


    </>
  )
}

export default App
