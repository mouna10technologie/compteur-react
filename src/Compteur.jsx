import { useState } from "react"

function Compteur(){
    const[Compteur,SetCompteur]=useState(0)
return(
<>
    <p>valeur du compteurv :{Compteur}</p>
    <button onClick={()=>SetCompteur(Compteur+1)}> incrementer</button>
<button onClick={()=>SetCompteur(Compteur-1)}> decrementer</button>
</>



)

}
export default Compteur
