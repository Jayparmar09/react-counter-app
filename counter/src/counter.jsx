import { useState } from "react";

function CounterApp(){

    let [counter , setCounter] = useState(0)
    
    const addValue = ()=>{
        if (counter >= 20) {
            
            setCounter(counter =20 );
        } else {
            
            setCounter(counter +1);
        }
        
    }

    const removeValue = ()=>{
        if (counter >0) {
            
            setCounter(counter-1 );

        } else {
         
            setCounter(counter =0);
        }
       
    }

    const resetValue = ()=>{
        setCounter(counter = 0);
    }
    return(

        <>

            <h1 className="text-red-600"> Welcome to Counter-App</h1>
            <h2>Counter value:{counter} </h2>


            <button
            onClick={addValue}>Add value{counter}</button>

            <br/>

            <button
            onClick={removeValue}>Remove value{counter}</button>
           
            <br/>

            <button
            onClick={resetValue}>Reset value</button>
            
        
        </>
    )
}

export default CounterApp;