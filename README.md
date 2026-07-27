# "Inventory Logic" Flow

_Focus: Data validation, sorting algorithms, and state management._

Launch URL: [https://www.saucedemo.com/](https://www.saucedemo.com/)

## UC-1 Sorting Validation:

- Login with standard_user.
- Select "Price (low to high)" from the sort dropdown.
- Validation: Scrape the prices of all items on the page and programmatically verify that the array is sorted correctly in ascending order.

## UC-2 Cart State Logic:

- Add two different items to the cart.
- Verify the cart badge shows "2".
- Remove one item via the "Remove" button on the Inventory page.
- Verify the cart badge updates to "1".

### Technical Requirements:

**Tool**: WebDriverIO.
**Browsers**: Firefox, Edge (Run in Parallel).
**Pattern**: Page Object Model (POM).
**Locators**: XPath (Focus on text-based selection).
**Parametrization**: Use Data Provider for the items being added/removed.
**Documentation**: Add a README.md explaining the sorting validation logic.

#### Project Setup

`npm install`

##### Test execution

`npm test`

The test suite is executed in Firefox and Microsoft Edge in parallel

#### Sorting Validation Logic Explanation

- The sorting test selects the **"Price (low to high)"** option from the dropdown and retrieves the prices of all products displayed on the Inventory page.
- Each price is converted from a string to a number. A copy of the `prices` array is then sorted programmatically in ascending order:
  `const expectedPrices = [...prices].sort((a, b) => a - b)`
- Finally, the actual order of prices displayed on the page is compared with the independently sorted array:
  `expect(prices).toEqual(expectedPrices)`
- `[...prices]` creates a copy of the original array, preventing `.sort()` method from mutating before the comparison.
