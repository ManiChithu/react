import React, { useState } from 'react'
 import'./Formtable.css';

export default function Formtable() {
    const[user,setUser]=useState([
      {name:"jeya",email:"Jeya@gmail.com", phone:"9345718284"},
      {name:"chithu", email:"chithu@gmail.com", phone:"8754207107"},
      {name:"gayu", email:"Gayu@gmail.com", phone:"6383101066"}
    ]);
    const[formData,setformData]=useState({name:"",email:"",phone:""});
    const[editIndex,setEditIndex]=useState(-1);
    const handleChange=(e)=>{
      setformData({...formData,[e.target.name]:e.target.value})
    };
    // const handleAdd=()=>{
    //   if(formData.name && formData.email && formData.phone){
    //     if(editIndex===-1){
    //       setUser([...user,formData]);
    //     }
    //     else{
    //       const updateUser=[...user];
    //       updateUser[editIndex]=formData;
    //       setUser(updateUser);
    //       setEditIndex(-1);
    //     }
    //     setformData({name:"",email:"",phone:""});
    //   }
    // };
    // const handleEdit =(index)=>{
    //   setformData(user[index]);
    // };
    // // const handleDelete = (index)=>{
    // //   const updateUser = user.filter((-))
    // }

    
    return (
      
  <>
  
    <div className='App'>
    <h1>Users list</h1>
    <div className='Form'>
        <form>
        <input type='text' name='name' placeholder='enter a name'/>
         
         <input type='email' name='email' placeholder='enter a email' />
         
         <input type='number' name='phone' placeholder='enter a number' />

         <button className='add'>Add</button>
         </form>
    </div>
    </div>

    <br></br>
    <div>
    <table>
      <thead>
        <tr>
          <th>Name </th>
          <th>email</th>
          <th>phone</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        { user.map((user,index)=>(
        <tr key={index}>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.phone}</td>
          <button className='edt-btn'>Edit</button>
          <button className='dlt-btn'>Delete</button>
        </tr>
          ))}
        
      </tbody>
    </table>
  </div>
    </>
    
  )
}
