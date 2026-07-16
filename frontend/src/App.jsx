import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import CreateAccountPage from "./pages/CreateAccountPage";
import AccountLookupPage from "./pages/AccountLookupPage";
import AccountDetailsPage from "./pages/AccountDetailsPage";
import DepositPage from "./pages/DepositPage";
import WithdrawPage from "./pages/WithdrawPage";
import TransactionHistoryPage from "./pages/TransactionHistoryPage";

import "./App.css";

function App() {
    return (
            <Routes>
                <Route
                    path="/"
                    element={<LandingPage />}
                />
                
                <Route
                    path="/accounts/create"
                    element={<CreateAccountPage />}
                />

                <Route
                    path="/accounts/lookup"
                    element={<AccountLookupPage />}
                />

                <Route
                    path="/accounts/:id"
                    element={<AccountDetailsPage />}
                />

                <Route
                    path="/accounts/:id/deposit"
                    element={<DepositPage />}
                />

                <Route
                    path="/accounts/:id/withdraw"
                    element={<WithdrawPage />}
                />

                <Route
                    path="/accounts/:id/transactions"
                    element={<TransactionHistoryPage />}
                />
            </Routes>

    );
}

export default App;