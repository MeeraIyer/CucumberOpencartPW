@regression @Registration
Feature: Opencart Account Registration functionality

 Background:
    Given I navigate to the Opencart homepage
    When I click on the My Account link and select Register option


  Scenario: Validate Registering an Account by providing only the Mandatory fields
    When I type the FirstName
    And I type the LastName
    And I type the E-Mail
    And I type the Telephone
    And I type the Password
    And I type the Confirm Password
    And I check the Privacy Policy
    And I click the Continue button
    Then I should be registered successfully


 Scenario Outline: Validate mandatory field error messages
    When I leave the "<field>" blank
    And I fill all other mandatory fields with valid data other than the "<field>" field
    And I click the Continue button
    Then I should see the validation message "<expectedMessage>" for the "<field>" field

  Examples:
    | field        | expectedMessage                     |
    | First Name   | First Name must be between 1 and 32 characters! |
    | Last Name    | Last Name must be between 1 and 32 characters! |
    | Email        | E-Mail Address does not appear to be valid! |
    | Telephone    | Telephone must be between 3 and 32 characters! |
    | Password     | Password must be between 4 and 20 characters! |
    | Confirm Pass | Password confirmation does not match password! |
    | Privacy Policy | Warning: You must agree to the Privacy Policy! |



