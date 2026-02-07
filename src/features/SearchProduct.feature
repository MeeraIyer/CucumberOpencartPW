@SearchProduct
Feature: Validate searching an existing product

Background: Pre-conditions
    Given I navigate to the Opencart homepage

    Scenario Outline: Search for a product without Login
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the user should be able to see the "<expectedResult>" based on the "<productName>" search
        
        Examples:
            | productName | expectedResult |
            | MacBook | success |
            | Rooster | failure |


    Scenario Outline: Search for a product after Login
        Given I click on the My Account link and select Login
        When I type email address as "<email>"
        And I type password as "<password>"
        And I click on the Login button
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the user should be able to see the "<expectedResult>" based on the "<productName>" search
    Examples:
            |email| password | productName | expectedResult |
            |iyer@gmail.com  | test@123 | MacBook | success |
            |iyer@gmail.com  | test@123 | Rooster | failure |
        


