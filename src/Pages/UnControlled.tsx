import { useRef } from "react";
function UncontrolledForm() {
    const nameRef = useRef<HTMLInputElement>(null);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (nameRef.current) {
        alert("Submitted: " + nameRef.current.value);
    }
};

return (
    <form onSubmit={handleSubmit}>
    <input type="text" ref={nameRef} placeholder="Enter Name" />
    <button type="submit">Submit</button>
    </form>
    );
    }


export default UncontrolledForm;