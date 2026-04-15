import React, { useEffect, useState } from 'react';
function App() {
  //time > state variable to hold the current Time
  //set time > function to update the time state variable
  //useState > hook to initialize the time state variable with the current date and time
  const [time, setTime] = useState(new Date());
  //useEffect is a react hook that allows you to perform side
  //effects in function components. In this case, we use it to set up a timer that updates the time state variable every second.
  //In this case, it sets up an interval to update the the time
  //every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    //cleanup function to clear the interval when the component unmounts
    //unamounting is the process of removing a component from the DOM. When a component unmounts, it is important to clean up any resources that were created during the component's lifecycle, such as timers or event listeners. In this case, we clear the interval timer to prevent memory leaks and ensure that the timer does not continue to run after the component has been removed from the DOM.
    //[] > empty dependency array to ensure that the effect runs only once when the component mounts
    //will run only once when the component mounts, and the cleanup function will run when the component unmounts
    //on subsequent renders, the effect will not run again because the dependency array is empty, meaning that there are no dependencies that would trigger the effect to run again.
    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <h1>Current Time: {time.toLocaleTimeString()}</h1>
    </div>
  );
}
export default App;