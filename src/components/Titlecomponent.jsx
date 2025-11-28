import React from "react";
function Titlecomponent(props){
    return(
        <>
        <div className="d-flex align-items-center text-center justify-content-center flex-column" style={{backgroundImage: "url('https://btsafe.in/static/media/Background-Img.dd7855bca32daeac95ad.png')",height:'40vh'}}>
<h1 className="text-light ">{props.Title}</h1>
<p className="text-light w-75">{props.paragraph}</p>
<p className="w-50 fs-4 p-3 bg-secondary text-light">BT Safe-{props.subTitle}{props.contact}</p>
      </div>
        </>
    )
}
export default Titlecomponent;