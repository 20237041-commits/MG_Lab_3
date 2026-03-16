import { useState } from "react";
import { Form, Button, Row, Col, Card, Container } from "react-bootstrap";

export default function UnControlledForm() {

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

    setFormData({studentName:"",studentId:"",bookTitle:"",author:"",reason:""})
    
  };

  return (

    <>
    <h1 style={{textAlign:"center"}}>Controlled Form</h1>

<Container className="mt-5 d-flex justify-content-center">
      <Card style={{ maxWidth: "600px", width: "100%" }} className="noe">
        <Card.Header className="bg-primary text-white py-3">
          <h4 className="mb-0">Library Book Request Form</h4>
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            
            <Row className="mb-3">
              <Form.Group as={Col} controlId="studentName">
                <Form.Label>Student Name</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="studentName"
                  placeholder="Sudent Name"
                  value={formData.studentName}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group as={Col} controlId="studentId">
                <Form.Label>Student ID</Form.Label>
                <Form.Control
                  required
                  type="text"
                  name="studentId"
                  placeholder="Student ID"
                  value={formData.studentId}
                  onChange={handleChange}
                />
              </Form.Group>
            </Row>

            
            <Form.Group className="mb-3" controlId="bookTitle">
              <Form.Label>Book Title</Form.Label>
              <Form.Control
                required
                type="text"
                name="bookTitle"
                placeholder="Book Title"
                value={formData.bookTitle}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="author">
              <Form.Label>Author</Form.Label>
              <Form.Control
                required
                type="text"
                name="author"
                placeholder="Author"
                value={formData.author}
                onChange={handleChange}
              />
            </Form.Group>

           
            <Form.Group className="mb-4" controlId="reason">
              <Form.Label>Reason for Request</Form.Label>
              <Form.Control
                required
                as="textarea"
                rows={3}
                name="reason"
                placeholder="Why do you need this book?"
                value={formData.reason}
                onChange={handleChange}
              />
            </Form.Group>

            <div className="d-grid">
              <Button variant="primary" type="submit" size="lg">
                Submit Request
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
    
    
    </>
    
  );
}
