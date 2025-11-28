import React from "react";
function Footer(){
    return(
        <>
        <div className="bg-dark text-light">
        <div className="container ">
            <div className="row pt-5">
                <div className="col-lg-4">
                    <img src="https://btsafe.in/static/media/Icon.58f7a65b73c01fcb1d41.png" width='150px' alt="" />
                <p >Safety begins with us! <br/> Standing up for Worker’s safety! <br/> Our Branches: Coimbatore, Erode, Karur, Salem, Madurai.<br/> Opening Hours: Mon – Fri 9:00 am to 7:00 pm</p>
                </div>
                <div className="col-lg-4">
                    <h3>Contact Us</h3>
                    <p><i class="bi bi-telephone-inbound-fill text-danger"></i> +918122446287/ 912244556288</p>
                <p><i class="bi bi-envelope-at-fill text-danger"></i> info@gmail.com</p>
                </div>
                <div className="col-lg-4">
                    <h3>PRODUCTS</h3>
                    <ul className="d-flex flex-column  gap-2" style={{listStyle:'none'}}>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> Fire Extinguisher</li>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> Fire Hydrant Accessories</li>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> Personal Protective Equipments</li>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> Worker Safety Footwear</li>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> Industrial Emergency Lights</li>
                        <li><i class="bi bi-arrow-right-circle-fill text-danger "></i> General Safety Products</li>
                    </ul>
                </div>
            </div>
            </div>
        </div>
        </>
    )
}
export default Footer;