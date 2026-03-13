// import react from "react";
import ResContainer from "./RestaurantCard"
// import list from "../utils/mockData";
import {useState,useEffect} from "react";
import Shimmer from "./Shimmer";

const Body=()=>{
    const [listData, setListData]=useState([]);
    const [filteredData,setFilteredData]=useState([]);

    const [searchText,setSearchText]=useState("");

    useEffect(()=>{
        fetchData();
    },[])

   const fetchData=async()=>{
        const data=await fetch("https://dummyjson.com/products");
        const json=await data.json();
        setListData(json?.products);
        setFilteredData(json?.products);
   }

   
                   


    return listData.length===0 ? <Shimmer/>: (
        <div className="body-container">
            <div className="search-container">
                 <div>
                <input type="text" className="searchBtn" value={searchText} onChange={((e)=>{setSearchText(e.target.value)})}></input>
               
                <button onClick={()=>{
                    setFilteredData(listData.filter((res)=>(res.title.toLowerCase().includes(searchText.toLowerCase()))))
                }
                    
                
                     
                }>Search</button>
                </div>
            
                <button className="search" onClick={()=>(
                    setListData(
                        listData.filter((res)=>res.rating>4)
                    )
                )}>HighRated</button>

            </div>
           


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

            {filteredData.map((item)=>{
                return <ResContainer resData={item} key={item.id}/>
            })}
        </div>
    )

}
export default Body;