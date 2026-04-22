UI Tests

The UI tests are based on SauceDemo and cover the next flow:
	•	Login with valid credentials
	•	Add products to the cart
	•	Validate cart counter
	•	Navigate to cart and validate items
	•	Complete checkout process
	•	Validate success message

Notes
	•	I used a simple POM (Login, Inventory, Checkout) to keep things organized
    •   I disabled tests in firefox and webkit
	•	For selectors, I used: getByRole when possible,getByText, data-test 
	•	I added validations after each important step (navigation, cart updates, checkout flow)
	•	I avoided hard waits to keep tests stable
    •	FullPurchase.txt file is the code that I created during the live challenge
    •	FullPurchase.spec.ts file is an enhanced code

⸻

API Tests

For the API tests, I used the Restful Booker API (AI recommended this site). I based my tests in the documentation that it is included in this site.

The tests cover:
	•	Generate auth token
	•	Create a new booking
	•	GET my booking
	•	Update the booking
	•	Delete the booking
	•	Confirm the booking was deleted

Notes
	•	I used the /auth endpoint to generate a token, since it is required for update and delete operations
	•	The token is passed as a cookie because that’s how this API handles authentication
	•	Validations are basic but focused on confirming that each step works as expected 
    •	I used the AI to get a structure of the API test code, then I started modifying the structure according the documentation of the Booker site.
