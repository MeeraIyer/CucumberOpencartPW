@CompareProduct
Feature: Product Comparison in Opencart

    Background: Pre-conditions
        Given I navigate to the Opencart homepage
       
    Scenario Outline: Validate adding the product for comparision from Product Display Page
        When the user enter "<productName>" in the search bar
        And the user clicks on the search button
        Then the "<productName>" should be displayed in the Search results page
        When the user hover over the Compare Product icon of "<productName>" to see the tooltip text
        And the user clicks on the compare product icon for the "<productName>" to see the success message
        When the user clicks on the Product Comparison link for the success message
        Then the user should be taken to the product comparison page with the details of the "<productName>"
        Examples:
            | productName |
            | MacBook     |
            | iPhone      |
        