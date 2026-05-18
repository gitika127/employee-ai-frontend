import { useState } from "react";
import axios from "axios";

function EmployeeForm() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
        skills: "",
        performanceScore: "",
        experience: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const employeeData = {
                ...formData,

                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim()),

                performanceScore: Number(formData.performanceScore),

                experience: Number(formData.experience),
            };

            const response = await axios.post(
                "https://employee-ai-backend-ptnq.onrender.com/api/employees",
                employeeData
            );

            alert("Employee Added Successfully");

            console.log(response.data);

            setFormData({
                name: "",
                email: "",
                department: "",
                skills: "",
                performanceScore: "",
                experience: "",
            });

        } catch (error) {

            console.log(error);

            alert("Error adding employee");
        }
    };

    return (
    <div className="form-container">

        <h2>Add Employee</h2>

        <form
            onSubmit={handleSubmit}
            className="employee-form"
        >

            <input
                type="text"
                name="name"
                placeholder="Employee Name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="department"
                placeholder="Department"
                value={formData.department}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="skills"
                placeholder="Skills"
                value={formData.skills}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="performanceScore"
                placeholder="Performance Score"
                value={formData.performanceScore}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="experience"
                placeholder="Experience"
                value={formData.experience}
                onChange={handleChange}
                required
            />

            <button type="submit">
                Add Employee
            </button>

        </form>
    </div>
);
}

export default EmployeeForm;