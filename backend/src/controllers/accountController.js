/*
 * Account Controller
 *
 * Purpose:
 * Handles HTTP requests and responses for account endpoints.
 * It extracts request data, calls the service, and returns JSON.
 * Basic notes: all of these functions take HTTP requests as input. 
 *
 */

const accountService = require("../services/accountService");
const mongoose = require("mongoose");

async function getAccountById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid account ID format"
            });
        }

        const account = await accountService.getAccountById(id);

        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        return res.status(200).json(account);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to retrieve account"
        });
    }
}

function sendError(res, error) {
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal server error"
    });
}

async function createAccount(req, res) {
    try {
        const account = await accountService.createAccount(req.body);
        //Return a 201 created code and the json output of the account document.
        return res.status(201).json(account);
    } catch (error) {
        return sendError(res, error);
    }
}

async function getAllAccounts(req, res) {
    try {
        const accounts = await accountService.getAllAccounts();
        return res.status(200).json(accounts);
    } catch (error) {
        return sendError(res, error);
    }
}


async function getAccountById(req, res) {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid account ID format"
            });
        }

        const account = await accountService.getAccountById(id);

        if (!account) {
            return res.status(404).json({
                message: "Account not found"
            });
        }

        return res.status(200).json(account);
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Failed to retrieve account"
        });
    }
}

async function deposit(req, res) {
    try {
        const account = await accountService.deposit(
            req.params.id,
            req.body.amount
        );

        return res.status(200).json(account);
    } catch (error) {
        return sendError(res, error);
    }
}

async function withdraw(req, res) {
    try {
        const account = await accountService.withdraw(
            req.params.id,
            req.body.amount
        );

        return res.status(200).json(account);
    } catch (error) {
        return sendError(res, error);
    }
}

async function deleteAccount(req, res) {
    try {
        const account = await accountService.deleteAccount(req.params.id);

        return res.status(200).json({
            message: "Account deleted",
            account
        });
    } catch (error) {
        return sendError(res, error);
    }
}

async function getTransactions(req, res) {
    try {
        const transactions = await accountService.getTransactions(req.params.id);

        return res.status(200).json(transactions);
    } catch(error) {
        return sendError(res, error);
    }
}
module.exports = {
    createAccount,
    getAllAccounts,
    getAccountById,
    deposit,
    withdraw,
    deleteAccount,
    getTransactions
};