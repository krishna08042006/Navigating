import {useState} from "react";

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
    <button onClick={()=>setItem("sidebar")}>sidebar</button> 
    <button onClick={()=>setItem("main")}>main</button> 
    <button onClick={()=>setItem("footer")}>footer</button> 
    <button onClick={()=>setItem("navbar")}>Navbar</button>
    </>  

  )
}

function Sidebar(){
   return(
    <>
    <h1>This is sidebar</h1>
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

function Footer(){
  return(
   <>
   <h1>This is footer</h1>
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
   
  case "sidebar":
    return <Sidebar/> 

  case "main":
    return <Main/> 

  case "footer":
    return <Footer/>
  
  case "navbar":
    return <Navbar/>
    
  default:
    return <h1>Click the buttons</h1>
  }
}