import React from "react";
import Comman from "./ourproducts/comman";
import Titlecomponent from "./Titlecomponent";
function OurProducts(){
    return(
        <>
     <Titlecomponent Title='Our Products' subTitle='Our Products' />
     <Comman
     t1='Protect Everything From Fire'
     p1='Fire Extinguishers are one of the pre-dominate safety equipment in places like homes, offices, educational institutions, cars, etc. Every fire extinguisher is designeofased to the need and requirements of the building. In big companies like server racks, data centres, etc. fire extinguishers are important to avoid the big fire break-out. It is mandatory to have fire extinguishers in all commercial buildings by law.'
     t2=''
     values={['It helps prevent the catastrophic spread of fire, which avoids property damage', 'Mainly helps in prevent the small fire from getting out of control']}
     headimg='https://btsafe.in/static/media/FireExtinguishers.19209df98a3dd527656b.jpg'/>
        </>
    )
}
export default OurProducts;