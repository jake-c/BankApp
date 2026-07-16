import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function TransactionHistoryPage() {
    const { id } = useParams();

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchTransactions() {
            try {
                setError("");

                const response = await fetch(
                    `http://localhost:3000/api/accounts/${id}/transactions`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to load transactions."
                    );
                }

                setTransactions(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchTransactions();
    }, [id]);

    if (loading) {
        return (
            <section className="account-form">
                <h1>Transaction History</h1>
                <p>Loading...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="account-form">
                <h1>Transaction History</h1>
                <p className="error-message">{error}</p>
            </section>
        );
    }

    return (
        <section className="account-form">
            <h1>Transaction History</h1>

            {transactions.length === 0 ? (
                <p>No transactions found.</p>
            ) : (
                <ul className="transaction-list">
                    {transactions.map((transaction) => (
                        <li
                            key={transaction._id}
                            className="transaction-item"
                        >
                            <p>
                                <strong>Type:</strong>{" "}
                                {transaction.txn_type}
                            </p>

                            <p>
                                <strong>Amount:</strong> $
                                {transaction.amount}
                            </p>

                            <p>
                                <strong>Date:</strong>{" "}
                                {new Date(
                                    transaction.createdAt
                                ).toLocaleString()}
                            </p>
                        </li>
                    ))}
                </ul>
            )}

            <Link
                to={`/accounts/${id}`}
                className="secondary-button"
            >
                Back to Account
            </Link>
        </section>
    );
}

export default TransactionHistoryPage;