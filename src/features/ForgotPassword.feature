@ForgotPassword
Feature: Forgot Password for Opencart

 Background: Pre-conditions
    Given I navigate to the Opencart homepage
    When I click on the My Account link and select Login

    Scenario Outline: Validate Forgot Password functionality
        When I click on the Forgotten Password link
        And I type an email address as "<email>"
        And I click on the Continue button
        Then I should see correct confirmation message "<expectedMessage>"
    Examples:
        | email                  | expectedMessage |
        | iyer@gmail.com         | Success         |
        | invalid@ex.com         | Failure         |