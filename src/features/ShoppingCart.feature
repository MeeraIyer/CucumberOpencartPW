@ShoppingCart
Feature: Add Product to Shopping Cart in opencart

    Background: Pre-conditions
        Given I navigate to the Opencart homepage

    Scenario Outline: Validate navigating to 'Shopping Cart' page from the Success message
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        And the user clicks on the Add to Cart button for "<productName>" to see the success message
        When the user clicks on the Shopping Cart link from the success message
        Then the user should be taken to the Shopping Cart page with the details of the "<productName>"
        Examples:
            | productName |
            | MacBook     |

    Scenario Outline: Validate navigating to 'Shopping Cart' page from the Shopping Cart Header
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        And the user clicks on the Add to Cart button for "<productName>" to see the success message
        When the user clicks on the Shopping Cart button
        Then the user should be taken to the Shopping Cart page with the details of the "<productName>"
        Examples:
            | productName | 
            | iPhone      |