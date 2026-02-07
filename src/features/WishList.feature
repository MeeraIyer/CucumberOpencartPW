@WishList
Feature: Add Product WishList in opencart

    Background: Pre-conditions
        Given I navigate to the Opencart homepage
        When I click on the My Account link and select Login
        
       
    Scenario Outline: Validate adding the product to WishList and check in the My WishList page
        Then the user is logged in to the application with "<email>" and "<password>"
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        When the user clicks on the Add to WishList button of the "<productName>" to see the success message
        And the user clicks on the WishList link for "<productName>" from the success message
        Then the user should be taken to the WishList page with the details of the "<productName>"
        Examples:
            | email        | password   | productName |
            |iyer@gmail.com| test@123   | MacBook |
            |iyer@gmail.com| test@123   | iPhone |


    Scenario Outline: Validate adding the product to WishList and check in the My WishList page
        Then the user is logged in to the application with "<email>" and "<password>"
        When the user clicks on the Store Logo to go to the homepage
        And the user scrolls down to the Featured Products section
        When the user clicks on the Add to WishList button of the "<productName>" to see the success message
        And the user clicks on the WishList link for "<productName>" from the success message
        Then the user should be taken to the WishList page with the details of the "<productName>"
        Examples:
            | email        | password   | productName |
            |iyer@gmail.com| test@123   | MacBook |