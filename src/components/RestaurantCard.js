

const ResContainer=(props)=>{
     const {resData}=props;
     
    
    return(
            <div className="res-container">
                <div className="res-card">
                    <img className="res-card-img" src={resData.images}></img>
                    <h2>{resData.title}</h2>
                    <h3>{resData.category}</h3>
                    <h3>{resData.rating} stars</h3>
                    <h3>{resData.price}</h3>
                </div>
            </div>
    )
}
export default ResContainer;