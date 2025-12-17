import React,{useState} from'react';
import './formtable.css';

export const RegForm=()=>{
    const[user,setUser]=useState({
       name:"chithu",
       age:25,
       gender:"female",
       isMarried:"true",
       country:"India",
       date:"date",
       Email:"Email",
       Password:"password"
    });

function changeHandler(e){
    const name = e.target.name;
    const value = e.target.type === "checkbox"? e.target.checked:e.target.value;
    setUser({...user,[name]:value});
}

return(
    <div className='C'>
<><div className='A'>
<table>
    <tbody>
        <tr>
            <td>Name</td>
            <td>{user.name}</td>
        </tr>
        <tr>
            <td>Age</td>
            <td>{user.age}</td>
        </tr>
        <tr><td>Gender</td>
        <td>{user.gender}</td>
        </tr>
        <tr>
            <td>
                Marital Status
            </td>
            <td>{user.isMarrid?'Married':'Not Married'}</td>
        </tr>
        <tr><td>Date
            </td>
            <td>{user.date}</td></tr>
            <tr>
                <td>Email</td>
                <td>{user.Email}</td>
            </tr>
            <tr><td>
                password
                </td>
                <td>{user.Password}</td></tr>
        <tr>
            <td>country</td>
        <td>{user.country}</td>
        </tr>
    </tbody>
</table></div>
<div className='B'>
<form>
    <h1>Application Form</h1>
    <h2>Name:<input type="text" placeholder='full name' onChange={changeHandler}name="name" value={user.name}/></h2>

    <h2>Age: <input type='number' placeholder='Your age' onChange={changeHandler}name='age' value={user.age}/></h2>
    <div className='gender'>
        <label htmlFor='male'><input type='radio' id='male' onChange={changeHandler} checked={user.gender==='male'} 
        name='gender'
        value='male'/>Male</label>
        <label htmlFor='female'><input type='radio' id='female' onChange={changeHandler} checked={user.gender==='female'}
        name='gender'
        value='female'/>Female</label>
        </div>
  <label htmlFor='isMarried'><input type='checkbox'onChange={changeHandler}id='isMarried' checked={user.isMarried}
  name='isMarried'/>IsMarried</label>
  <h2>Date of Birth:
  <input type='text' onChange={changeHandler}name="date" value={user.date}/></h2>
  <h2>Email:
  <input type='text' onChange={changeHandler}name='Email'value={user.Email}/></h2>
  <h2>Password<input type='text'onChange={changeHandler}name='password'value={user.Password}/></h2>

  
    
        <div className='select-div'>
    <label htmlFor='country'>Select country</label>
     <div className="a">
<select name='country'id='country' value={user.country} onChange={changeHandler}>
        <option value='India'>India</option>
        <option value='US'>US</option>
        <option value='America'>America</option>
    </select></div>
        </div>
</form></div>
</></div>
)
};
export default RegForm;