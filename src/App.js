import { useState, useEffect } from "react";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import Auth from "./components/Auth";

import "./styles/style.css";

function App() {

    const [isLoggedIn, setIsLoggedIn] =
        useState(false);

    useEffect(() => {

        const token =
            localStorage.getItem("token");

        if (token) {
            setIsLoggedIn(true);
        }

    }, []);

    const logout = () => {

        localStorage.removeItem("token");

        setIsLoggedIn(false);
    };

    return (
        <div>

            <h1 className="app-title">
                AI Employee Performance System
            </h1>

            {
                isLoggedIn ? (

                    <div>

                        <div
                            style={{
                                textAlign: "center",
                                margin: "20px",
                            }}
                        >

                            <button
                                onClick={logout}
                                className="ai-button"
                            >
                                Logout
                            </button>

                        </div>

                        <EmployeeForm />

                        <EmployeeList />

                    </div>

                ) : (

                    <Auth
                        setIsLoggedIn={setIsLoggedIn}
                    />
                )
            }

        </div>
    );
}

export default App;