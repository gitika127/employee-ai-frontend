import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

import "./styles/style.css";

function App() {

    return (
        <div>

            <h1 className="app-title">
                AI Employee Performance System
            </h1>

            <EmployeeForm />

            <EmployeeList />

        </div>
    );
}

export default App;