import { useState } from "react";

import axios from "axios";

function Auth({ setIsLoggedIn }) {

    const [isSignup, setIsSignup] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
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

            const url = isSignup
                ? "https://employee-ai-backend-ptnq.onrender.com/api/auth/signup"
                : "https://employee-ai-backend-ptnq.onrender.com/api/auth/login";

            const response = await axios.post(
                url,
                formData
            );

            alert(response.data.message);

            // Login Token
            if (!isSignup) {

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                setIsLoggedIn(true);
            }

        } catch (error) {

            console.log(error);

            alert("Authentication Failed");
        }
    };

    return (
        <div className="form-container">

            <h2>
                {isSignup ? "Signup" : "Login"}
            </h2>

            <form
                onSubmit={handleSubmit}
                className="employee-form"
            >

                {
                    isSignup && (
                        <input
                            type="text"
                            name="name"
                            placeholder="Name"
                            onChange={handleChange}
                            required
                        />
                    )
                }

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <button type="submit">

                    {
                        isSignup
                            ? "Signup"
                            : "Login"
                    }

                </button>

            </form>

            <p
                style={{
                    textAlign: "center",
                    cursor: "pointer",
                    marginTop: "15px",
                    color: "blue",
                }}

                onClick={() =>
                    setIsSignup(!isSignup)
                }
            >

                {
                    isSignup
                        ? "Already have an account? Login"
                        : "Don't have an account? Signup"
                }

            </p>

        </div>
    );
}

export default Auth;