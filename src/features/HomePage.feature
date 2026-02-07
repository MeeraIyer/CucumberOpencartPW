@HomePage
Feature: Validate navigating to Home Page from 'Shopping Cart' page

    Background: Pre-conditions
        Given I navigate to the Opencart homepage

    Scenario Outline: Validate navigating to Home Page from 'Shopping Cart' page
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        And the user clicks on the Add to Cart button for "<productName>" to see the success message
        When the user clicks on the Shopping Cart link from the success message
        And the user should be taken to the Shopping Cart page with the details of the "<productName>"
        When the user clicks on the Continue Shopping button
        Then the user should be navigated to the Home Page successfully
        Examples:
            | productName |
            | MacBook    |