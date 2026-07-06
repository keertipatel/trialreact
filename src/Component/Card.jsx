import React from "react";

const Card = (props) => {
  console.log(props);
  return (
    <div className="Card">
      <img src={props.img} />
      <h1>{props.userName}</h1>
      <h2 className="child2">Welcome to React js</h2>
      <button>View profile</button>
    </div>
  );
};
export default Card;
