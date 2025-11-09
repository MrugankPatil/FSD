import React from "react";

function About() {
  return (
    <div className="about-page">
      <h2>📘 About This App</h2>
      <p>
        This Task Manager app is built with <strong>React.js</strong> and demonstrates 
        component-based design, state management, and routing using 
        <strong> React Router v6</strong>.
      </p>
      <p>
        ➤ You can add, mark, and delete tasks on the Home page.  
        ➤ Navigate here using the Navbar links without refreshing the page.
      </p>
    </div>
  );
}

export default About;
