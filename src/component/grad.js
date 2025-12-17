import React from "react";
import './grad.css';

const UserArray=[
    {
        profile: "bab.jpeg",
        name: "Sweety",
        city: "Bangalore",
        description: "Play",
        skills: ['eat','sleep','play'],
    },
    {
        profile: "bab.jpeg",
        name: "flower",
        city: "chennai",
        description: "pleasent",
        skills: ['smell','fresh','bright'],
    }
];
export function Card(props){
    return(
        <div className="Baby">
            <span>PRO</span>
            <img src={props.profile} height={100} width={100} />
            <h1>{props.name}</h1>
            <h2>{props.city}</h2>
            <p>{props.description}</p>
            <button className="one">silent</button>
            <button className="two">sound</button>
            <h3>skills</h3>
            <ul>
                {props.skills.map((skill,index)=>(
                    <li key={index}>{skill}</li>
                ))}
            </ul>
            </div>
    )
}
const UserCard=()=>{
    return(
        <>
        <div>{UserArray.map((user,index)=>(
            <Card key={index}
            profile={user.profile}
            name={user.name}
            city={user.city}
            description={user.description}
            skills={user.skills}/>
        ))
            }
            </div></>
    )
}
export default UserCard;