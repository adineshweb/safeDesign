import React from "react";
// import firealarm from '../assets/firealaram.png';

function BtSafe(props){
    return(
        <>
        <div className="col-md-10 col-12 offset-md-1"> 
        <h1 className="">{props.btitle}</h1>
        <img className="justify-content-center w-100 h-100" src={props.img} alt="" />
        </div>
        </>
    )
}
export default BtSafe;