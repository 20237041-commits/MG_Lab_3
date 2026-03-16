import React, { useState } from "react";

export default function Help() {
    // Combine everything into one object
    const [formData, setFormData] = useState({
        name: "",
        course: "",
        feedback: ""
    });

    const InputHandling = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value, // This now works because 'prev' is an object
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert("Submitted: " + formData.name);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                name="name" // Important: must match the key in state
                type="text"
                value={formData.name}
                onChange={InputHandling}
                placeholder="Enter Name"
            />
            <input
                name="course" // Important: must match the key in state
                type="text"
                value={formData.course}
                onChange={InputHandling}
                placeholder="Course"
            />
            <button type="submit">Submit</button>
        </form>
    );
}