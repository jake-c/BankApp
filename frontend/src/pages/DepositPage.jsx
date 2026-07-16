import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function DepositPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [amount, setAmount] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setError("");

            const response = await fetch(
                `http://localhost:3000/api/accounts/${id}/deposit`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    //need to stringify because http requests have to send json strings, not objects
                    body: JSON.stringify({
                        amount: Number(amount),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            navigate(`/accounts/${id}`);
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <section className="account-form">
            <h1>Deposit Funds</h1>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="number"
                        placeholder="Deposit Amount"
                        value={amount}
                        onChange={(event) =>
                            setAmount(event.target.value)
                        }
                    />
                </div>

                <button
                    type="submit"
                    className="primary-button"
                >
                    Deposit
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

export default DepositPage;