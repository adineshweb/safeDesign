import React from "react";
import { Link } from "react-router-dom";
function Navbar(){
    return(
        <>
        <nav class="navbar navbar-expand-lg bg-body-tertiary" style={{paddingBottom:'0px'}}>
  <div class="container-fluid bg-dark  text-light">
    <a class="navbar-brand ps-4" href="#"><img src="https://btsafe.in/static/media/Icon.58f7a65b73c01fcb1d41.png" alt="logo_failed" width='90px' /></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse  navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0 mx-auto gap-5 fs-4 p-3">
        <li class="nav-item">
        <Link class="nav-link active text-light" to={'/home'} aria-current="page" href="#">Home</Link>
        </li>
       
        <li class="nav-item">
          <Link class="nav-link active text-light" to={'/about'} aria-current="page" href="#">About US</Link>
        </li>
       
        <li class="nav-item">
          <Link class="nav-link active text-light" to={'/client'} aria-current="page" href="#">Our Clients</Link>
        </li>
       
        <li class="nav-item">
          <Link class="nav-link active text-light" to={'/product'} aria-current="page" href="#">Our Products</Link>
        </li>
       
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Our Service
          </a>
          <ul class="dropdown-menu">
            <li><Link class="dropdown-item" to={'/firehyd'}>Fire Hydarants</Link></li>
            <li><Link class="dropdown-item" to={'/firealarm'}>Fire Alarm Projects</Link></li>
            <li><Link class="dropdown-item" to={'/firefight'}>Fire Fighting Training</Link></li>
            <li><Link class="dropdown-item" to={'/fireaid'}>First Aid Training</Link></li>
          
          </ul>
        </li>
       
        <li class="nav-item">
          <Link class="nav-link active text-light" to={'/contact'} aria-current="page" href="#">Contact</Link>
        </li>
       
      
      </ul>
      
    </div>
  </div>
</nav>
        </>
    )
}
export default Navbar;