@AddToCart
Feature: Add Product to Cart in opencart

    Background: Pre-conditions
        Given I navigate to the Opencart homepage
       
    Scenario Outline: Validate adding the product to cart and check in the Shopping Cart page
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        When the user clicks on the "<productName>" to navigate to the Product Display Page
        And the user enters "<quantity>" and clicks on the Add to Cart button to see the success message
        When the user clicks on the Shopping Cart link from the success message
        Then the user should be taken to the Shopping Cart page with the details of the "<productName>"
        Examples:
            | productName | quantity |
            | MacBook     | 1        |
            | iPhone      | 2        |