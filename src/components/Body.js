// import react from "react";
import ResContainer from "./RestaurantCard"
import list from "../utils/mockData";
import {useState} from "react";


const Body=()=>{
    const [highRated,setHighRated]=useState(list);
    return(
        <div className="body-container">
            <button className="search" onClick={()=>{
                
                
                setHighRated(highRated.filter(
                    (value)=>{return value.rating>4 } 
                  
                ));

                
            }}>Search</button>


            {/* <ResContainer resData={listObj[0]}/>
            <ResContainer resData={listObj[1]}/>
            <ResContainer resData={listObj[2]}/>
            <ResContainer resData={listObj[3]}/>
            <ResContainer resData={listObj[4]}/>
            <ResContainer resData={listObj[5]}/>
            <ResContainer resData={listObj[6]}/>
            <ResContainer resData={listObj[7]}/>
            <ResContainer resData={listObj[8]}/>
            <ResContainer resData={listObj[9]}/>
            <ResContainer resData={listObj[10]}/>
            <ResContainer resData={listObj[11]}/>
            <ResContainer resData={listObj[12]}/>
            <ResContainer resData={listObj[13]}/>
            <ResContainer resData={listObj[14]}/>
            <ResContainer resData={listObj[15]}/>
            <ResContainer resData={listObj[16]}/> */}

            {highRated.map((item)=>{
                return <ResContainer resData={item} key={item.id}/>
            })}
        </div>
    )

}
export default Body;