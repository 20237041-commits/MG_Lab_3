import Controlled from "./Controlled";
import BookRequestForm from "../ControlledForm";
import UnControlledForm from "../ControlledForm";


export default function Home(){

    return(
        <>
        <div className="container">

        <div className="center">
        <h1>This is the Home Page WellCome</h1>

        </div>
        
        

        <BookRequestForm/>
        <br />
        <hr />
        <br />




        <UnControlledForm/>

        </div>
        

        
        
        </>
    );
};