import { useState } from "react"

function Formulaire(){
const[name,setName]=useState("")
return(
    <>
<input 
type="text"

value ={name}


onChange={(e)=>setName(e.target.value)}
/>
<p>tu a tape : {name} </p>

</>
)




}
export default Formulaire