import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function AccountLookupPage() {
    const [accountId, setAccountId] = useState("");
    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        const trimmedAccountId = accountId.trim();

        if (!trimmedAccountId) {
            return;
        }

        navigate(`/accounts/${trimmedAccountId}`);
    }

    return (
        <section className="account-form">
            <Link
                to="/"
                className="secondary-button back-button"
            >
                ← Back to Home
            </Link>

            <h1>Find Your Account</h1>

            <p>Enter your MongoDB Account ID below.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        id="accountIdInput"
                        type="text"
                        placeholder="Enter account ID"
                        value={accountId}
                        onChange={(event) =>
                            setAccountId(event.target.value)
                        }
                    />
                </div>

                <button
                    type="submit"
                    className="primary-button"
                >
                    View Account
                </button>
            </form>
        </section>
    );
}

export default AccountLookupPage;