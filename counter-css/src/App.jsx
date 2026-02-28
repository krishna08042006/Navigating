import {useState,useEffect} from "react";

//Main component with the state defined
export default function App(){
  const[item,setItem]=useState("");
  

  return(
   <>
      <h1>Component Navigation type</h1>

      <Item setItem={setItem}/>  
      <Navigation item={item}/> 
   </>
  )
}

// defining all the button with setItem as the prop
function Item({setItem}){ 

  return(
    <>
    <button onClick={()=>setItem("counter")}>counter</button> 
    <button onClick={()=>setItem("main")}>main</button> 
    <button onClick={()=>setItem("footer")}>Automatic</button> 
    <button onClick={()=>setItem("navbar")}>Navbar</button>
    </>  

  )
}

function Counter(){
  const[input,setInput]=useState(0);
   return(
    <>
    <h1>This is counter app</h1> 

    <h2>{input}</h2> 

    <button onClick={()=>setInput(input+1)}>increase</button> 

    <button onClick={()=>setInput(input-1)}>decrease</button> 

    <button onClick={()=>setInput(0)}>reset</button>

    {/* newly added */}
    <button onClick={()=>setInput(input**2)}>power</button>
    <button onClick={()=>setInput(input%10)}>modulus</button>
    <button onClick={()=>setInput(input*100)}>multiply</button>
    <button onClick={()=>setInput(Math.sqrt(input))}>square</button>
    <button onClick={()=>setInput(input**3)}>cube</button>
    </>
   )
}

function Main(){
  return(
    <>
    <h1>This is main</h1>
    </>
  )
}

function StopWatch(){
  const[item,setItem]=useState(0);

  useEffect(()=>{
    const counting=setInterval(()=>{
      setItem(prev=>prev+1);
    },1000)

    return ()=>clearInterval(counting)

  },[]);

  return(
   <>
   <h1>{item}</h1> 
   </>
  )
}

function Navbar(){
  return(
    <>
    <h1>This is navbar</h1>
    </>
  )
}

//Navigating to differnt components when the buttons are clicked

function Navigation({item}){
  switch(item){
   
  case "counter":
    return <Counter/> 

  case "main":
    return <Main/> 

  case "footer":
    return <StopWatch/>
  
  case "navbar":
    return <Navbar/>
    
  default:
    return <h1>Click the buttons</h1>
  }
}