const { calculateInterest } = require("../src/script");

describe("Interest Rate Calculator", () => {
  it("calculates simple interest and total amount", () => {
    expect(calculateInterest("1000", "5", "1")).toEqual({
      simpleInterest: 50,
      totalAmount: 1050
    });
  });

  it("rejects negative input values", () => {
    expect(() => calculateInterest(1000, -5, 1)).toThrowError(
      "Please enter valid non-negative numbers."
    );
  });
});