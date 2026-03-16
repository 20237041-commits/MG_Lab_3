import { useRef } from "react";
import { Form, Button, Row, Col, Card, Container } from "react-bootstrap";

export default function UncontrolledBookRequest() {
  
  const nameRef = useRef<HTMLInputElement>(null);
  const idRef = useRef<HTMLInputElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLInputElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    
    const submissionData = {
      studentName: nameRef.current?.value,
      studentId: idRef.current?.value,
      bookTitle: titleRef.current?.value,
      author: authorRef.current?.value,
      reason: reasonRef.current?.value,
    };

    console.log("Uncontrolled Submission:", submissionData);
    
  };

  return (
    <>

<Container className="mt-5 d-flex justify-content-center">
      <Card style={{ maxWidth: "600px", width: "100%" }} className="shadow-sm">
        <Card.Header className="bg-secondary text-white py-3">
          <h4 className="mb-0">Book Request (Uncontrolled)</h4>
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Form.Group as={Col}>
                <Form.Label>Student Name</Form.Label>
                
                <Form.Control type="text" ref={nameRef} placeholder="John Doe" required />
              </Form.Group>

              <Form.Group as={Col}>
                <Form.Label>Student ID</Form.Label>
                <Form.Control type="text" ref={idRef} placeholder="2023-1234" required />
              </Form.Group>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Book Title</Form.Label>
              <Form.Control type="text" ref={titleRef} placeholder="e.g. Clean Code" required />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Author</Form.Label>
              <Form.Control type="text" ref={authorRef} placeholder="Robert C. Martin" required />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Reason for Request</Form.Label>
              <Form.Control as="textarea" rows={4} ref={reasonRef} placeholder="Why do you need this?" required />
            </Form.Group>

            <div className="d-grid">
              <Button variant="secondary" type="submit" size="lg">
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
