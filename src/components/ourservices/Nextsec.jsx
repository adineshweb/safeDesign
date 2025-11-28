import React from "react";
function Nextsec(props){
    return(
        <>
        <div className="container text-center">
            <h2 className="bg-danger text-center m-4 p-3 justify-content-center">{props.head}</h2>
           
            <div className="row ">
       <div>
        
                <div className=""><img className="img-thumbnail" src={props.image} alt="" /></div>
       </div>
       </div>
            <div className="row ">
                <div className="col-lg-4"><img className="img-thumbnail" src={props.img1} alt="" /></div>
                <div className="col-lg-4"><img className="img-thumbnail" src={props.img1} alt="" /></div>
                <div className="col-lg-4"><img  className="img-thumbnail" src={props.img1} alt="" /></div>
                <div className="col-lg-4"><img  className="img-thumbnail" src={props.img1} alt="" /></div>
                <div className="col-lg-4"><img className="img-thumbnail" src={props.img1} alt="" /></div>
                <div className="col-lg-4"><img className="img-thumbnail" src={props.img1} alt="" /></div>
            </div>
        </div>
        </>
    )
}
export default Nextsec;