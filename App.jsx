import React from "react"
import "./index.css"

class Resume extends React.Component{
  constructor(props){
    super(props)
    this.state = {
    }
  }
 render(){
  return( <div>
       <h1 className="Name">Janel</h1>
        <div className="sections">
          <div className="contact">
      <h2>Contact</h2>
      <h3>☏ - +994 2487264</h3>
      <h3>⌕ - 123 Despacito street!</h3>
      <h3>✉︎ - despa.cito@gmail.com</h3>
      <h3 className="link">🌐 - <a href="https://www.codingal.com/student/dashboard/">getajob.com</a></h3> <br />
      {/* end  */}
     
    </div>
    <div className="about">
      <h2>About Me!</h2>
      <h3>Think.Create.Repeat.</h3>
    </div>
    {/* end */}
   
    </div>

  <div className="section1">
    <div className="education">
      <h2>Education</h2>
      <h3 className="uni">DESPACITO  UNIVERSITY</h3>
      <h4>Bachelor of Despacito in Life
      2013-2019 
      </h4>
      <h3 className="uni">MONSTER HIGH</h3>
      <h4>Bachelor of Monsters 2020-2026 </h4>
      
    </div>
    <div className="exp">
      <h2>Work Experience</h2>
      <h3>Working at a local café taught me teamwork, time management, and customer service. I learned to stay calm under pressure and communicate well with others.</h3>
    </div>
    {/* end */}
  </div>

  </div>)
    
 
 }
}

export default Resume