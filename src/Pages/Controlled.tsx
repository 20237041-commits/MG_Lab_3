import { useState } from "react";
import { Row } from "react-bootstrap";
import Form from 'react-bootstrap/Form';

export default function Controlled (){
    const [formData, setFormData] = useState({
        studentName: "",
        studentId: "",
        bookTitle: "",
        author: "",
        reason: "",
      });
    
      
      const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
      };
    
      const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        
      };

    return (
        <>
        <div className="container" style={{justifyContent:"center", margin:"auto"}}>
        
        <form onSubmit={handleSubmit}>
            <table>
            <h1 style={{textAlign:"center"}}>Controlled Form</h1>  
                <tr style={{border:"1px solid black", backgroundColor:"lightblue"}}><th><h1>Library Request Form</h1></th></tr>
                <tr>
                    <td>
                    <Form style={{lineHeight:"40px"}}>
                        <Row className="mb-3">

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                          <Form.Label>Student Name</Form.Label>
                          <Form.Control type="text" placeholder="Student Name" />
                          <Form.Label>Student ID</Form.Label>
                          <Form.Control type="text" placeholder="Student ID" />
                       </Form.Group>
                            
                        </Row>

                        <Row>
                        <Form.Group>
                          <Form.Label>Book Title</Form.Label>
                          <Form.Control type="text" placeholder="Book Title" />

                          <Form.Label>Author</Form.Label>
                          <Form.Control type="text" placeholder="Author" />
                        </Form.Group>

                        </Row>

                        
                       
                       
                       <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                          <Form.Label>Reason For Request</Form.Label>
                          <Form.Control as="textarea" rows={3} />
                        </Form.Group>
                    </Form>
                    </td>
                </tr>
            </table>

            
            
        <button type="submit" style={{alignSelf:"center", margin:"auto"}}>Submit</button>
        </form>

        </div>

        
        
        </>
        
        
    );

};