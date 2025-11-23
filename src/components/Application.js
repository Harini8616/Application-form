import React, { useState } from 'react'
import Submission from './Submission'
import { useNavigate } from 'react-router-dom'

export default function Application() {
  const subnav = useNavigate();

  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    city: "",
    phone: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    // if (errors.length > 0) {


    // }
    // else (validate()){
    //   subnav("/Submission"); 
    // }

    if (validate()) {
      subnav("/Submission");
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fname || !formData.lname) newErrors.name = "*Fill the Username field";
    if (!formData.email) newErrors.email = "*Fill the email address field";
    if (!formData.city) newErrors.city = "*Fill the City field";
    if (!formData.phone) newErrors.phone = "*Fill the Mobile number field";
    if (!formData.gender) newErrors.gender = "*Select your gender";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className='bg-slate-300 h-screen'>
      <div className='pb-10 pt-2 m-[2px] text-4xl font-extrabold underline text-[36px]'>Registration Form</div>
      <form>
        <div className='bg-sky-100 m-5 p-2 text-left border-black border-2 rounded-3xl block'>

          <div className='flex justify-between'>
            <div className='m-2 w-72'>
              <label className='block font-semibold'>First Name <span className='text-red-800'>*</span> </label>
              <input className='border-black border-2 p-2 w-full h-10' type='text' maxLength={15} minLength={1} name="fname" value={formData.fname} onChange={(e) => handleChange(e)} required></input>
            </div>
            <div className='m-2 w-72'>
              <label className='block font-semibold'>Last Name <span className='text-red-800'>*</span></label>
              <input className='border-black border-2 p-2 w-full h-10' type='text' maxLength={15} minLength={1} name='lname' value={formData.lname} onChange={(e) => handleChange(e)} required></input>
            </div>
          </div>
          <div>
            {errors.name && (
              <p className="text-red-700">{errors.name}</p>
            )}
          </div>

          <div className='m-2'>
            <label className='block font-semibold'>Email Address <span className='text-red-800'>*</span></label>
            <input className='border-black border-2 p-2 w-full h-10' type='email' placeholder="eg.abc@gmail.com" name='email' value={formData.email} onChange={(e) => handleChange(e)} required></input>
            {errors.email && (
              <p className="text-red-700">{errors.email}</p>
            )}
          </div>

          <div className='m-2'>
            <label className='block font-semibold'>City <span className='text-red-800'>*</span></label>
            <input className='border-black border-2 p-2 w-full h-10' type='text' name='city' value={formData.city} onChange={(e) => handleChange(e)} required></input>
            {errors.city && (
              <p className="text-red-700">{errors.city}</p>
            )}
          </div>

          <div className='m-2'>
            <p><label className='block font-semibold'>Phone number <span className='text-red-800'>*</span></label></p>
            <input className='border-black border-2 p-2 w-full h-10' type='tel' name='phone' value={formData.phone} onChange={(e) => handleChange(e)} placeholder="##### #####" pattern="[0-9]{5} [0-9]{5}" maxLength={11} title="Enter 10 digits with a space in between (e.g., 12345 67890)" required></input>
            {errors.phone && (
              <p className="text-red-700">{errors.phone}</p>
            )}
          </div>

          <div className='m-2'>
            <label className='font-semibold pr-16'>Gender <span className='text-red-800'>*</span></label>
            <label className='text-lg ml-2'>
              <input type='radio' className='mr-1' name='gender' value="male" onChange={(e) => handleChange(e)} checked={formData.gender === "male"} /> Male
            </label>
            <label className='text-lg ml-2'>
              <input type='radio' className='mr-1' name='gender' value="female" onChange={(e) => handleChange(e)} checked={formData.gender === "female"} /> Female
            </label>
            {errors.gender && (
              <p className="text-red-700 m-2">{errors.gender}</p>
            )}
          </div>


        </div>
      </form>

      <div className='flex justify-center'>
        <button className='bg-blue-300 my-3 mx-3 px-3 text-3xl font-medium text-[36px] border-black border-2 rounded-md' onClick={(e) => handleSubmit(e)}>Submit</button>
      </div>
    </div>
  )
}
