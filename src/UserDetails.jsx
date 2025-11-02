import React, { useState } from 'react'

const UserDetails = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [phone,setPhone]=useState("");
    const [city,setCity]=useState("");
    const [state,setState]=useState("");
    const [country,setCountry]=useState("");
    const [zipcode,setZipcode]=useState("");
    const handleSubmit=(event)=>{
        event.preventDefault();
        alert(`Your name is ${name}`);
        alert(`Your email is ${email}`);
        alert(`Your city is ${city}`);
        alert(`Your state is ${state}`);
        alert(`Your country is ${country}`);
        alert(`Your zipcode is ${zipcode}`);
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            Name:<input type='text' value={name} onChange={(event)=>setName(event.target.value)}/><br/>
            Email:<input type='email' value={email} onChange={(event)=>setName(event.target.value)}/><br/>
            Phone:<input type='number' value={phone} onChange={(event)=>setName(event.target.value)}/><br/>
            City:<input type='text' value={city} onChange={(event)=>setName(event.target.value)}/><br/>
            State:<input type='text' value={state} onChange={(event)=>setName(event.target.value)}/><br/>
            Country:<input type='text' value={country} onChange={(event)=>setName(event.target.value)}/><br/>
            Zipcode:<input type='number' value={zipcode} onChange={(event)=>setName(event.target.value)}/><br/>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default UserDetails