import { useEffect, useState } from "react";
import axios from "axios";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const [department, setDepartment] = useState("");

    const [aiResult, setAIResult] = useState("");

    const [loading, setLoading] = useState(false);


    // Fetch Employees
    const fetchEmployees = async () => {

        try {

            let url = "https://employee-ai-backend-ptnq.onrender.com/api/employees";

            if (department) {
                url = `https://employee-ai-backend-ptnq.onrender.com/api/employees/search?department=${department}`;
            }

            const response = await axios.get(url);

            setEmployees(response.data);

        } catch (error) {
            console.log(error);
        }
    };


    // AI Recommendation
    const getAIRecommendation = async (employee) => {

        try {

            setLoading(true);

            const response = await axios.post(
                "https://employee-ai-backend-ptnq.onrender.com/api/ai/recommend",
                employee
            );

            setAIResult(response.data.recommendation);

            setLoading(false);

        } catch (error) {

            console.log(error);

            setLoading(false);

            alert("AI Recommendation Failed");
        }
    };


    useEffect(() => {
    fetchEmployees();

// eslint-disable-next-line
}, [department]);

    return (
    <div className="employee-list-container">

        <h2>Employee List</h2>

        <input
            type="text"
            placeholder="Search by Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="search-box"
        />

        {
            employees.map((employee) => (

                <div
                    key={employee._id}
                    className="employee-card"
                >

                    <h3>{employee.name}</h3>

                    <p>Email: {employee.email}</p>

                    <p>Department: {employee.department}</p>

                    <p>
                        Skills:
                        {" "}
                        {employee.skills.join(", ")}
                    </p>

                    <p>
                        Performance Score:
                        {" "}
                        {employee.performanceScore}
                    </p>

                    <p>
                        Experience:
                        {" "}
                        {employee.experience} years
                    </p>

                    <button
                        className="ai-button"
                        onClick={() =>
                            getAIRecommendation(employee)
                        }
                    >
                        Get AI Recommendation
                    </button>

                </div>
            ))
        }

        {
            loading &&
            <h3>Generating AI Recommendation...</h3>
        }

        {
            aiResult && (

                <div className="ai-result">

                    <h2>AI Recommendation</h2>

                    <p>{aiResult}</p>

                </div>
            )
        }

    </div>
);
}

export default EmployeeList;