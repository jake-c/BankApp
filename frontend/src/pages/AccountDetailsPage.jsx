import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function AccountDetailsPage() {
    const { id } = useParams();

    const [account, setAccount] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchAccount() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:3000/api/accounts/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Account could not be found."
                    );
                }

                setAccount(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchAccount();
    }, [id]);

    if (loading) {
        return (
            <section className="account-form">
                <h1>Account Details</h1>
                <p>Loading account...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="account-form">
                <h1>Account Not Found</h1>

                <p className="error-message">{error}</p>

                <Link
                    to="/accounts/lookup"
                    className="secondary-button"
                >
                    Back to Account Lookup
                </Link>
            </section>
        );
    }

    return (
        <section className="account-form">
            <Link
                to="/"
                className="secondary-button"
            >
                ← Back to Home
            </Link>

            <h1>Account Details</h1>

            <div className="account-details">
                <p>
                    <strong>User ID:</strong> {account.userId}
                </p>

                <p>
                    <strong>Balance:</strong> $
                    {Number(account.balance).toFixed(2)}
                </p>

                <p>
                    <strong>Account ID:</strong> {account._id}
                </p>
            </div>

            <div className="button-group">
                <Link
                    to={`/accounts/${id}/deposit`}
                    className="primary-button"
                >
                    Deposit
                </Link>

                <Link
                    to={`/accounts/${id}/withdraw`}
                    className="secondary-button"
                >
                    Withdraw
                </Link>

                <Link
                    to={`/accounts/${id}/transactions`}
                    className="secondary-button"
                >
                    Transaction History
                </Link>
            </div>
        </section>
    );
}

export default AccountDetailsPage;