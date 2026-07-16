import { Link } from "react-router-dom";

function LandingPage() {
    return (
        <section className="page-center">
            <h1>Welcome to Simple Bank</h1>

            <p className="landing-description">
                Create a new bank account or access an existing account.
            </p>

            <div className="button-group">
                <Link
                    to="/accounts/create"
                    className="primary-button"
                >
                    Create Account
                </Link>

                <Link
                    to="/accounts/lookup"
                    className="secondary-button"
                >
                    View Existing Account
                </Link>
            </div>
        </section>
    );
}

export default LandingPage;