import React from "react";
import ReactDOM from "react-dom/client";

import Header from "./components/Header"
import Body from "./components/Body"

// // const heading=React.createElement("h1",{id:"heading",className:"class"},"Hello World from React by chittibabu");
// const jsx=<h1 id="heading">Chittibabu 🚀🚀🚀</h1>

// const element=<span> Hello this is span tag</span>;
// // component component(function inside another funtional componet)
// const Fn=()=>(
//     <div className="class">
//         <h1>Hello this is functional component</h1>
//         {/* component rendering another component */}
//         <Fn2/>  

//          {Fn2()} <Fn3/> {/*both are same execute the component and get the result and render it */}
        
//     </div>
// )
// //Another functional component
// const Fn2=()=>(
//     <div>
//         <h3>Hello this is another functional component</h3>
//     </div>
// )

// const value=10;
// const Fn3=()=>(
//     // inside {} parenthesis we can write any js code and it will be executed and the result will be rendered
//     <div>{value}
//     {element}</div>
    
// )
    












    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(
        <div>
            <Header/>
           <Body/>
        </div>
    );