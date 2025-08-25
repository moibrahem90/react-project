import React from 'react'

const Contact = () => {
  return (
    <>
     <div className=" text-center ">
        <h1 className='pt-4 roboto'>CONTACT SECTION</h1>
        <div className='line-portofolio m-auto'>
        <i class="fa-solid fa-star star  ps-4 pe-5 text-center "></i>
        </div>
        </div>
      <form action="" className=' container w-50 vh-100 p-5 m-auto'>
        <div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">User Name</label>
</div>
        <div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">User Age</label>
</div>
        <div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">User Email</label>
</div>
        <div class="form-floating mb-3">
  <input type="email" class="form-control" id="floatingInput" placeholder="name@example.com"/>
  <label for="floatingInput">User Password</label>
</div>
     <button type="button" class="btn btn-success">Send Message</button>

      </form>
    </>
  )
}

export default Contact