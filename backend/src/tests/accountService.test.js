const accountService = require("../services/accountService");
const accountRepository = require("../repositories/accountRepository");

jest.mock("../repositories/accountRepository");
jest.mock("../repositories/transactionRepository");

describe("Account Service", () => {
    test("creates a checking account with a zero balance", async () => {
        const input = {
            userId: "test-user-123",
            accountType: "CHECKING"
        };

        const fakeCreatedAccount = {
            _id: "fake-account-id",
            userId: "test-user-123",
            accountType: "CHECKING",
            balance: 0
        };

        accountRepository.createAccount.mockResolvedValue(
            fakeCreatedAccount
        );

        const result = await accountService.createAccount(input);

        expect(accountRepository.createAccount).toHaveBeenCalledWith({
            userId: "test-user-123",
            accountType: "CHECKING",
            balance: 0
        });

        expect(result).toEqual(fakeCreatedAccount);
    });
});