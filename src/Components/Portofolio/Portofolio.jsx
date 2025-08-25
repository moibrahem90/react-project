import React from 'react'

const Portofolio = () => {
  return (
    <>
   
      <section className='bg-white vh-100 container'>
        <div className=" text-center ">
        <h1 className='pt-4 roboto'>PORTOFOLIO COMPONENT</h1>
        <div className='line-portofolio m-auto'>
        <i class="fa-solid fa-star star  ps-4 pe-5 text-center "></i>
        </div>
        </div>
<div className="row g-3  p-4">
  <div className="col-md-4 plus  position-relative  ">
    <img src="./photos/poert1 (1).png" alt=""  className='w-100'/>

      <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-1">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
  <div className="col-md-4 plus position-relative">
    <img src="./photos/port2.png" alt="" data-bs-toggle="modal" data-bs-target="#exampleModal-2"className='w-100'/>
     <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-2">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
  <div className="col-md-4 plus position-relative">
    <img src="./photos/port3.png" alt=""data-bs-toggle="modal" data-bs-target="#exampleModal-3" className='w-100'/>
     <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-3">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
  <div className="col-md-4 plus  position-relative">
    <img src="./photos/poert1 (1).png" alt=""  className='w-100'/>

      <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-4">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
  <div className="col-md-4 plus position-relative">
    <img src="./photos/port2.png" alt="" data-bs-toggle="modal" data-bs-target="#exampleModal-5"className='w-100'/>
     <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-5">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
  <div className="col-md-4 plus position-relative">
    <img src="./photos/port3.png" alt="" data-bs-toggle="modal" data-bs-target="#exampleModal-6"className='w-100'/>
     <div className="layer   h-100  d-flex justify-content-center align-items-center"data-bs-toggle="modal" data-bs-target="#exampleModal-6">
      <i class="fa-solid fa-plus plus text-white"></i>
      </div>
  </div>
</div>

        {/* <!-- Modal --> */}
        <div class="modal fade" id="exampleModal-1" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/poert1 (1).png" alt="" className='w-100' />
              </div>
            </div>
          </div>
        </div>
        <div class="modal fade" id="exampleModal-2" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/port2.png" alt="" className='w-100'/>
              </div>
            </div>
          </div>
        </div>
        <div class="modal fade" id="exampleModal-3" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/port3.png" alt="" className='w-100'/>
              </div>
            </div>
          </div>
        </div>
        <div class="modal fade" id="exampleModal-4" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/poert1 (1).png" alt="" className='w-100'/>
              </div>
            </div>
          </div>
        </div>
        <div class="modal fade" id="exampleModal-5" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/port2.png" alt="" className='w-100'/>
              </div>
            </div>
          </div>
        </div>
        <div class="modal fade" id="exampleModal-6" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-body">
                <img src="./photos/port3.png" alt=""className='w-100' />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Portofolio