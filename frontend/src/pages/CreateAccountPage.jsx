import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function CreateAccountPage() {
    const navigate = useNavigate();

    const [userId, setUserId] = useState("");
    const [accountType, setAccountType] = useState("CHECKING");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setError("");

            const response = await fetch(
                "http://localhost:3000/api/accounts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        userId,
                        accountType,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to create account."
                );
            }

            navigate(`/accounts/${data._id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <section className="account-form">
            <Link
                to="/"
                className="secondary-button back-button"
            >
                ← Back to Home
            </Link>

            <h1>Create Account</h1>

            <p>Enter the information below to create a new account.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="User ID"
                        value={userId}
                        onChange={(event) =>
                            setUserId(event.target.value)
                        }
                        required
                    />
                </div>

                <div className="form-group">
                    <select
                        value={accountType}
                        onChange={(event) =>
                            setAccountType(event.target.value)
                        }
                    >
                        <option value="CHECKING">
                            CHECKING
                        </option>

                        <option value="SAVINGS">
                            SAVINGS
                        </option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="primary-button"
                >
                    Create Account
                </button>
            </form>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}
        </section>
    );
}

export default CreateAccountPage;