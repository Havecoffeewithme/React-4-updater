
import React, { useState } from "react";


function MyComponent(){

    const [car, setCar] = useState({year: 2026,
                                        make: "Nissan", 
                                        model: "sky-line"});
    

    function handleYearChange(e){

        setCar(c => ({...c,year: e.target.value}));

    }

    function handleMakeChange(e){
        setCar(c =>({...c, make: e.target.value}));

    }


    function handleModelChange(e){
        setCar(c => ({...c,model: e.target.value}));

    }


                                        

    return(

        <div>
            <p>Your favourite car is : {car.make} {car.model} {car.year}</p>

            <input type="text" placeholder="Nissan" onChange={handleMakeChange}/>
            <br></br>
            <input type="text" value={car.model} onChange={handleModelChange}></input>
            <br/>
            <input type="number" value={car.year} onChange={handleYearChange}></input>
            
        </div>

    );


}

export default MyComponent