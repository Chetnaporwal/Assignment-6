import { useState } from "react";



const FeedbackForm = () => {

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [feedback, setFeedback] = useState("");
  

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Student Feedback : ");
    console.log("Name : ", name);
    console.log("Course : ", course);
    console.log("Feedback : ", feedback);
    

    setName("");
    setCourse("");
    setFeedback("");
    
  };

  return (
    <div className="feedback-form">

      <h2> Submit your Feedback</h2><br/>

      <form onSubmit={ handleSubmit }>

        <div>
          <label>Name : </label>

          <input
           type="text"
           value={name}
           onChange={ (e) => setName (e.target.value)}
           placeholder="Pls Enter ur Name"
           required
          />
   
        </div>
        <br/><br/>
        
        <div>
          <label> Course : </label>

          <input
           type="text"
           value={ course }
           onChange={ (e) => setCourse (e.target.value)}
           placeholder="Pls Enter course Name"
           required
          />

        </div>
        <br/><br/>

        <div>
          <label> Feedback : </label>

          <textarea
           value={ feedback }
           onChange={ (e) => setFeedback (e.target.value)}
           placeholder="Pls Write ur Feedback"
           required
          />

        </div>
        <br/><br/>

        <button type="submit"> Submit </button>
      </form>
    </div>
  );
};

 export default FeedbackForm;