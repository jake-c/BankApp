import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function WithdrawPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setError("");

            const response = await fetch(
                `http://localhost:3000/api/accounts/${id}/withdraw`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        amount: Number(amount),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Withdrawal failed."
                );
            }

            navigate(`/accounts/${id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <section className="account-form">
            <h1>Withdraw Funds</h1>

            <p>Enter the amount you would like to withdraw.</p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="number"
                        value={amount}
                        onChange={(event) =>
                            setAmount(event.target.value)
                        }
                        placeholder="Withdrawal amount"
                        min="0.01"
                        step="0.01"
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="primary-button"
                >
                    Withdraw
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

export default WithdrawPage;