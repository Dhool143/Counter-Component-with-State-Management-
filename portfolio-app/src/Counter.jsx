import { useState } from "react";



function Counter () {
    const [count, setCount] = useState(0);


    const handleIncrement = () => {
        setCount( count + 1);

    };

    const handleDelay = () => {
        setTimeout(() => {
            setCount( prev => prev + 1);
     }, 2000);

    
    };

     const handleIncrementTwice = () => {

        setCount( count + 1);
        setCount( count + 1 );

     };


     const handleCorrectIncrementTwice = () => {
        setCount( prev => prev + 1);
        setCount( prev => prev + 1);

     };

    
    

    return (

        <div className="counter">

            <h1>Count: {count}</h1>

            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDelay}>Increment After Delay</button>
            <button onClick={handleIncrementTwice}>Increment Twice</button>
            <button onClick={ handleCorrectIncrementTwice}>Correct Increment Twice</button>
            

        </div>



    );
} 
export default Counter;