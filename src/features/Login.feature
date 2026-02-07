@regression @Login
Feature: Opencart Login functionality

  Background: Pre-conditions
    Given I navigate to the Opencart homepage
    When I click on the My Account link and select Login
@Login
  Scenario Outline: Validate Login functionality with multiple credential combinations
    When I type email address as "<email>"
    And I type password as "<password>"
    And I click on the Login button
    Then I should see "<expectedResult>"


    Examples:
      | email          | password | expectedResult |
      | iyer@gmail.com | test@123 | success |
      | abc@gmail.com  | abcabc   | failure |
      | iyer@gmail.com | 123456   | failure |
      | abc@gmail.com  | test@123 | failure |
      |                |            | failure |
      