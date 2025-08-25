import React from 'react'

const Footer = () => {
  return (
    <>
     <footer className="">
              <div className="row text-center p-5 m-0 fst-footer text-white g-4">
                <div className="col-md-4">
                  <h2>LOCATION</h2>
                  <p>2215 John Daniel Drive <br />
                  Clark, MO 65243</p>
                </div>

                <div className="col-md-4">
                  <h2>AROUND THE WEB</h2>
                  <div  className=' d-flex justify-content-center align-items-center flex-row social'>
                  <i class="fa-brands fa-facebook m-2  d-flex justify-content-center align-items-center flex-row rounded-circle "></i>
                  <i class="fa-brands fa-twitter m-2  d-flex justify-content-center align-items-center flex-row rounded-circle "></i>
                  <i class="fa-brands fa-instagram m-2  d-flex justify-content-center align-items-center flex-row rounded-circle "></i>
                  <i class="fa-brands fa-linkedin m-2  d-flex justify-content-center align-items-center flex-row rounded-circle "></i>
                
                  </div>
                </div>

                <div className="col-md-4">
                  <h2>ABOUT FREELANCER</h2>
                  <p>Freelance is a free to use, licensed Bootstrap <br /> theme created by Route</p>
                </div>
              </div>
      <div className="text-center scnd-footer  p-3">
      <h6>Copyright © Your Website 2021</h6>
      </div>
    </footer>
    </>
  )
}

export default Footer