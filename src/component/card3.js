import React from "react";
import './card3.css';

function Card(props) {
  return (
    <div className="a">
      <img src="baby.jpeg" height={200} width={200} className="image" alt="baby" />
      <h1>{props.name}</h1>
      <p>{props.about}</p>
      <div id="s">
        <p>342<br />posts</p>
        <p>120k<br />Followers</p>
        <p>285<br />Following</p>
      </div>
      <button className="one">Follow</button>
      <button className="two">Message</button>
    </div>
  );
}

export const Hello = () => {
  return (
    <Card name="Alina Smith" about="Senior UX/Designer" />
  );
};

export default Hello;