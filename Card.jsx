
function Greeting({name,course,message }){

    return(
      <div className = "card">

         <h2 className="card-text">  { name } </h2> 
         <h3 className="card-text"> Course : { course } </h3>
         <h3 className="card-text"> Feedback : { message }  </h3>
      </div>

    )
}

export function Card(){
  
    return(
        <div>
          <h2> Sample : </h2>
          <Greeting name={"Chetna"} course={"B.Tech"} message={"Good"}/>
          <Greeting name={"Abhi"} course={" BCA "} message={"nice"}/>
         </div>
    )
}

