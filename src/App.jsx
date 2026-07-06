import React from "react";
import Card from "./Component/Card.jsx";
import "./index.css";

const App = () => {
  return (
    <div className="parent">
      <Card
        userName="keerti"
        age={30}
        img="https://images.unsplash.com/photo-1780572961019-c6a8b740b749?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0NDJ8fHxlbnwwfHx8fHw%3D"
      />
      <Card
        userName="Naman"
        age={30}
        img="https://images.unsplash.com/photo-1783083350532-3695bc523563?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        userName="Abeer"
        age={5}
        img="https://images.unsplash.com/photo-1602030028438-4cf153cbae9e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dG9kZGxlciUyMGJveXxlbnwwfHwwfHx8MA%3D%3D"
      />
    </div>
  );
};
export default App;
