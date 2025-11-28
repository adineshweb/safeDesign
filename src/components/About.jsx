import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons';
import Titlecomponent from './Titlecomponent'
function About(){
    return(
        <>
     <Titlecomponent Title='About' subTitle='About'/>
      {/* section2 */}
      <div className="container mt-3">
        <div className="row">
            <div className="col-lg-6">
<img src="https://btsafe.in/static/media/AboutSecondImg1.9b4408c6aa0a0e358b3c.jpeg" className="img-fluid" alt="imgfail" />
            </div>
            <div className="col-lg-6">
                <h2>WHO WE ARE?
Fire Safety Equipment & Accessories</h2>
<p>We 'BT Safe' are one of India's leading suppliers of safety accessories and equipment. As we have been in the market for more than 2 decades we are keen to know what kind of build need, which kind of safety measures and product related to it. Apart from supplying safety-related products, we conduct fire safety programs for the co-operated building, with the main aim of educating the mass people to exit the building without panicking about the situation. The reason we were able to sustain in the market is our quality of work and product, more our delivering the best safety measure equipment to client satisfaction.</p>
            </div>

            
        </div>
      </div>
            {/* section3 */}
            <div className="container">
                <div className="row mt-4">
                    <div className="col lg-6">
                        <img src="https://btsafe.in/static/media/AboutSecondImg2.fb8e8738821b169794b6.jpeg" className="img-fluid" alt="" />
                    </div>
                    <div className="col lg-6  ">
                        <div className="d-flex justify-content-center flex-column align-items-center">
                           <ul className="d-flex fs-3 flex-column" style={{listStyle:'none'}}>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}} /> Fire Extinguisher</li>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}} /> Personal Protective Equipment</li>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}}/> General Safety Products</li>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}}/> Industrial Emergency Lights</li>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}} /> Fire Hydrant Accessories</li>
  <li><FontAwesomeIcon icon={faCircleCheck} style={{color: "#FFD43B",}}/> Worker Safety Footwear</li>
</ul>

 <button className="btn btn-warning ms-5 ">Contact Us</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default About;