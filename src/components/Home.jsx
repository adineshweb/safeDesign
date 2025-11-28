import React, { useEffect, useState } from "react";
import axios from "axios";
import bgCard from '../assets/bgCard.jpg'
function Home() {
    const [show,setShow]=useState([])
    const [error,setError]=useState('')

  const handle = () => {
    axios
      .get("https://api.escuelajs.co/api/v1/products?offset=0&limit=4")
      .then((response) => setShow(response.data))
      .catch((error) => setError(error.message));
  };

  
    return (
        <>
            <div id="carouselExample" class="carousel slide">
                <div class="carousel-inner">
                    <div class="carousel-item active">
                        <img src="https://btsafe.in/static/media/Image3.327a0f9c48eaf1ad0fd3.jpg" class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://btsafe.in/static/media/Image2.6d4726dfd75218dadb08.jpg" class="d-block w-100" alt="..." />
                    </div>
                    <div class="carousel-item">
                        <img src="https://btsafe.in/static/media/Image4.619ed3e2e171b3652386.jpg" class="d-block w-100" alt="..." />
                    </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="visually-hidden">Next</span>
                </button>
            </div>
{/* fetch data */}
<div className="container mt-3">
    <div className="row gap-5 justify-content-center text-center">
      
      {show.map((value)=>(
          <div class="col-lg-3 card" style={{ width: "20rem" }}
>
  <img src={value.category.image} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{value.title}</h5>
    <p class="card-text text-truncate">{value.description}</p>
    {/* <a href="#" class="btn btn-primary">Go somewhere</a> */}
  </div>
</div>))}
<div className="d-flex align-items-center justify-content-center"> 
{error && <p className="text-danger">{error}</p>}
          <button  onClick={handle} style={{width:'fit-content'}} className="  btn btn-warning btn-lg">Click for Cards</button>
   </div>
    </div>
</div> 
            {/* about */}
            <div className="container mt-5 mb-5">
                <div className="row">
                    <div className="col-lg-6">
                        <img src="https://btsafe.in/static/media/Home-AboutImg.d148b57c8f5e86507968.jpg" className="img-fluid" alt="" />
                    </div>
                    <div className="col-lg-6">
                        <h2 className="text-danger">ABOUT US</h2>
                        <h1>BT Safe Solutions</h1>
                        <p>BT Safe Solution is one of the leading suppliers of safety equipment and accessories for the building as well as persons working under risk conditions.</p>
                        <div>
                            <span><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6RjhBOUVGODNCMUIxMTFFQ0FBOEJBMDAzNDFDRkNGNUQiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6RjhBOUVGODRCMUIxMTFFQ0FBOEJBMDAzNDFDRkNGNUQiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDpGOEE5RUY4MUIxQjExMUVDQUE4QkEwMDM0MUNGQ0Y1RCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDpGOEE5RUY4MkIxQjExMUVDQUE4QkEwMDM0MUNGQ0Y1RCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PvkGdzwAABI1SURBVHja7J0LuE3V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" alt="" />Fire Safety Products</span>
                            <span><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABiCAYAAACmu3ZJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyJpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuMy1jMDExIDY2LjE0NTY2MSwgMjAxMi8wMi8wNi0xNDo1NjoyNyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENTNiAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NzVFMDlDQTJCMUIyMTFFQ0E5RUQ4REI5RTkxRjUwNDgiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6NzVFMDlDQTNCMUIyMTFFQ0E5RUQ4REI5RTkxRjUwNDgiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo3NUUwOUNBMEIxQjIxMUVDQTlFRDhEQjlFOTFGNTA0OCIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo3NUUwOUNBMUIxQjIxMUVDQTlFRDhEQjlFOTFGNTA0OCIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/PhTfGUUAAA1zSURBVHja7J0JkBXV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" alt="" />Fire Safety Services</span>
                        </div>
                        <p>Prime quality safety equipment and accessories are available at the best price with us. For co-operate building, we provide a fire training program. Our safety products include personal,  general, industrial and working purposes.</p>

                    </div>
                </div>
            </div>
<div class="container-fluid card   text-center  text-white bg-dark fw-bold p-5">

                <h2>WHAT WE DO?</h2>
                <br />
                <h3>Leading Fire Protection Services</h3>

                <div class="container ">
                    <div class="row gap-5 justify-content-center fw-bold">

                        <div class="card p-0 col-lg-3 col-md-3  mt-5 " >
                            <img src="https://btsafe.in/static/media/Home-FourthImg1.1b56eed7bac5c6f73053.jpg" class="" alt="img" />
                            <div class="card-body">
                                <h3 className="">Fire Extinguishers</h3>

                            </div>
                        </div>

                        <div class="card p-0 col-lg-3 col-md-3  mt-5 " >
                            <img src="https://btsafe.in/static/media/Home-FourthImg2.fc4cac326cdf5776c38f.jpg" class="card-img-top" alt="img" />
                            <div class="card-body">
                                <h3>Personal Protective Equipments</h3>

                            </div>
                        </div>

                        <div class="card p-0 col-lg-3 col-md-3  mt-5 " >
                            <img src="https://btsafe.in/static/media/Home-FourthImg3.7492dd71c7febb2e94e6.png" class="card-img-top" alt="img" />
                            <div class="card-body">
                                <h3>General Safety Protection</h3>

                            </div>
                        </div>
                    </div>
                </div>

                <div class="row  gap-5  justify-content-center fw-bold ">

                    <div class="card col-lg-3 col-md-3 p-0 mt-5 " >
                        <img src="	https://btsafe.in/static/media/Home-FourthImg4.c8c621391a4fdb688967.png" class="" alt="img" />
                        <div class="card-body">
                            <h3>Emergency Lights</h3>

                        </div>
                    </div>

                    <div class="card col-lg-3 col-md-3 p-0 mt-5 " >
                        <img src="https://btsafe.in/static/media/Home-FourthImg5.d7a99f8f0220703a7077.png" class="card-img-top" alt="img" />
                        <div class="card-body">
                            <h3>Fire Hydrants</h3>

                        </div>
                    </div>

                    <div class="card col-lg-3 col-md-3 p-0 mt-5 " >
                        <img src="	https://btsafe.in/static/media/Home-FourthImg6.567cef0b14c8e26f00bb.jpg" class="card-img-top" alt="img" />
                        <div class="card-body">
                            <h3>Safety Footwear</h3>

                        </div>
                    </div>
                </div>

            </div>

            {/* WHY CHOOSE US? */}
            <div className="container text-center">
                <h2 className="p-5">WHY CHOOSE US?</h2>
                <h2 className="p-2">People choose us for our quality craftsmanship!</h2>
                <div className="row gap-5 justify-content-center">
                    
                    
                    <div class="col-lg-2 border rounded-2 p-4">
                        <img className="w-25" src="https://btsafe.in/static/media/Home-FifthLeftImg1.c90c155f7417f0a593c0.png" alt="..." />
                        <div class="card-body">
                            <p class="card-text">Quick & Easy</p>
                        </div>
                    </div>
                    <div class="col-lg-2 border rounded-2 p-4">
                        <img className="w-25" src="https://btsafe.in/static/media/Home-FifthLeftImg2.cd58288ea4d783e4f66c.png" alt="..." />
                        <div class="card-body">
                            <p class="card-text">Efficient & Accurate</p>
                        </div>
                    </div>
                    <div class="col-lg-2 border rounded-2 p-4">
                        <img className="w-25" src="https://btsafe.in/static/media/Home-FifthLeftImg3.26c106f036d813924eb2.png" alt="..." />
                        <div class="card-body">
                            <p class="card-text">No-Obligation</p>
                        </div>
                    </div>
                    <div class="col-lg-2 border rounded-2 p-4">
                        <img className="w-25" src="https://btsafe.in/static/media/Home-FifthLeftImg4.ef52c5e95a2f5076ef27.png" alt="..." />
                        <div class="card-body">
                            <p class="card-text">Fast & Accurate</p>
                        </div>
                    </div>
                                    </div>
            </div>

            {/* brand cards */}

            <div className="container">
                <div className="row ">
                    <div className="d-flex justify-content-center gap-2">
                        <div className="col-lg-2 text-center">
                            <img className="img-fluid" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUMAAAFLCAIAAADDAnk9AAAACXBIWXMAAC4jAAAuIwF4pT92AAAGMWlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgOS4wLWMwMDAgNzkuMTcxYzI3ZiwgMjAyMi8wOC8xNi0xODowMjo0MyAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0RXZ0PSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VFdmVudCMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIDI0LjEgKFdpbmRvd3MpIiB4bXA6Q3JlYXRlRGF0ZT0iMjAyMi0xMi0xOVQxNzoxODowMiswNTozMCIgeG1wOk1vZGlmeURhdGU9IjIwMjItMTItMTlUMTc6MjQ6NDQrMDU6MzAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjItMTItMTlUMTc6MjQ6NDQrMDU6MzAiIGRjOmZvcm1hdD0iaW1hZ2UvcG5nIiBwaG90b3Nob3A6Q29sb3JNb2RlPSIzIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOmMxOTQ4OGI2LTU3NzYtMGY0Yy04ZWU0LWFiZGQ4MWY3ZmEzYiIgeG1wTU06RG9jdW1lbnRJRD0iYWRvYmU6ZG9jaWQ6cGhvdG9zaG9wOjBhNjg0YzYyLWQ0NTYtNzU0YS1hMDFiLTM2M2JmYjBhYzE4YyIgeG1wTU06T3JpZ2luYWxEb2N1bWVudElEPSJ4bXAuZGlkOjFmMmE4MjczLWU2YmUtZDM0Ni1iNTJjLTFjZGM0ZDUyNWRkYiI+IDx4bXBNTTpIaXN0b3J5PiA8cmRmOlNlcT4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNyZWF0ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6MWYyYTgyNzMtZTZiZS1kMzQ2LWI1MmMtMWNkYzRkNTI1ZGRiIiBzdEV2dDp3aGVuPSIyMDIyLTEyLTE5VDE3OjE4OjAyKzA1OjMwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjQuMSAoV2luZG93cykiLz4gPHJkZjpsaSBzdEV2dDphY3Rpb249ImNvbnZlcnRlZCIgc3RFdnQ6cGFyYW1ldGVycz0iZnJvbSBhcHBsaWNhdGlvbi92bmQuYWRvYmUucGhvdG9zaG9wIHRvIGltYWdlL3BuZyIvPiA8cmRmOmxpIHN0RXZ0OmFjdGlvbj0ic2F2ZWQiIHN0RXZ0Omluc3RhbmNlSUQ9InhtcC5paWQ6YzE5NDg4YjYtNTc3Ni0wZjRjLThlZTQtYWJkZDgxZjdmYTNiIiBzdEV2dDp3aGVuPSIyMDIyLTEyLTE5VDE3OjI0OjQ0KzA1OjMwIiBzdEV2dDpzb2Z0d2FyZUFnZW50PSJBZG9iZSBQaG90b3Nob3AgMjQuMSAoV2luZG93cykiIHN0RXZ0OmNoYW5nZWQ9Ii8iLz4gPC9yZGY6U2VxPiA8L3htcE1NOkhpc3Rvcnk+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+GkFNLwAAG2NJREFUeNrt3QecFOXBx/EpO7O7t1fo5RDpSChWSJSiYu8mMRpLEo09GjX2+EbzYjQmlqgoUV8LNtBYg40ImlixRY1KEwFF7ihKubq3u7NT3ue5Pe62zCx3+STAwe/7uY8f2dubnX12/k+bZ2ZVz/MUAJ2cRhEAJBkASQZAkgGQZIAkAyDJAEgyAJIMkGQAJBkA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" alt="imgfailed" />
                        </div>
                        <div className="col-lg-2">
                            <img className="img-fluid" src="https://btsafe.in/static/media/Home-SixthImg7.6556683b92ba8a9476ae.png" alt="imgfailed" />
                        </div>
                        <div className="col-lg-2">
                            <img className="img-fluid" src="https://btsafe.in/static/media/Home-SixthImg8.fb2503d9d70f727be5d7.png" alt="imgfailed" />
                        </div>
                        <div className="col-lg-2">
                            <img className="img-fluid" src="https://btsafe.in/static/media/Home-SixthImg9.7db7aa832ae69db7327b.png" alt="imgfailed" />
                        </div>
                        <div className="col-lg-2">
                            <img className="img-fluid" src="https://btsafe.in/static/media/Home-SixthImg10.6b316baec5df059d0d2f.png" alt="imgfailed" />
                        </div>
                    </div>
                </div>

            </div>

            {/* For Fire safety & protective Equipments */}
<div className="d-flex justify-content-center text-center align-items-center"
  style={{
    backgroundImage: "linear-gradient(#000000b3, #000000b3), url('https://btsafe.in/static/media/Home-EighthCompImg.ca9fbe5377005afc6a54.jpg')",height:'30vh'
  }}
>
            <div className="container">
            <div className="row ">
                <div className="col-lg-7">
                    <h1 className="text-center text-light"> For Fire safety & protective Equipments</h1>
                    </div>
                    <div className="col-lg-3">
                        <button className="btn btn-danger btn-lg" style={{ width: 'fit-content' }}>Contact Us</button>
                    </div>
                </div>
                </div>
                </div>
            
        </>
    )
}
export default Home;