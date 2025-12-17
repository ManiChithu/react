// import React from "react";
// import './card.css';

// const UserData=[
//     {
//         name:"Jeya",
//         city:"chennai",
//         description:"Backend developer",
//         skills:["mongo dp","Angular Js","Node Js","UI","UX"],
//         profile:'baby.jpeg'
//     },
//     {
//         name:"Chithra",
//         city:"Tenkasi",
//         description:"Frontend developer",
//         skills:["UI/UX","frontend developer","Html","css","React js","Node js"],
//         profile:'baby.jpeg'
//     }
//     ];
//   function User(props){
//     return(
//         <div className="card-container">
//             <div className="card-child">
//             <span>PRO</span>
//             <img src={props.profile} height={100} width={100} className="s" alt="profile" />
//             <h3>{props.name}</h3>
//             <h4>{props.city}</h4>
//             <p>{props.description}</p>
//             <div className="buttons">
//             <button className="a">Message</button>  
//             <button className="b">Following</button>  
//             </div>
//             <div className="skill">
//                 <h6>Skills</h6>
//                 <ul> {props.skills.map((skill,index)=>(
//                     <li key={index}>{skill}</li>
//                     ))}
                
//                 </ul>
//             </div>
//             </div></div>
//              );
//             }

// export const UserCard=()=>{
//     return(
//     <>
//     {UserData.map((user,index)=>(
//             <User key={index}
//             name={user.name}
//             city={user.city}
//             description={user.description}
//             profile={user.profile}
//             skill={user.skills}/>

//         ))}
//         </>
    
//     );
// }
// export default UserCard;

import React from "react";
import './card.css';

// Sample user data
const UserData = [
  {
    name: "Jeya",
    city: "Chennai",
    description: "Backend developer",
    skills: ["MongoDB", "AngularJS", "Node.js", "UI", "UX"],
    profile: 'baby.jpeg'
  },
  {
    name: "Chithra",
    city: "Tenkasi",
    description: "Frontend developer",
    skills: ["UI/UX", "Frontend Developer", "HTML", "CSS", "React.js", "Node.js"],
    profile: 'baby.jpeg'
  }
];

// Single user card component
function User(props) {
  return (
    <div className="card-container">
        <span>PRO</span>
        <img src={props.profile} height={100} width={100} className="s" alt="profile" />
        <h3>{props.name}</h3>
        <h4>{props.city}</h4>
        <p>{props.description}</p>

        <div className="buttons">
          <button className="a">Message</button>
          <button className="b">Following</button>
        </div>

        <div className="skill">
          <h6>Skills</h6>
          <ul>
            {props.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
  );
}

// Main user card list component
export const UserCard = () => {
  return (
    <>
      {UserData.map((user, index) => (
        <User
          key={index}
          name={user.name}
          city={user.city}
          description={user.description}
          profile={user.profile}
          skills={user.skills} // ✅ corrected: use "skills" prop here
        />
      ))}
    </>
  );
}

export default UserCard;