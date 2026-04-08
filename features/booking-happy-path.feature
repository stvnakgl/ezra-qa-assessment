Feature: Booking Flow - Happy Path
  As a member
  I want to book a scan
  So that I can schedule my medical appointment

  Background:
    Given I am a registered member
    And I am logged into the member portal

  @happy-path @smoke
  Scenario Outline: Member completes booking with valid card
    When I complete the full booking flow with the following details:
      | field        | value                |
      | dob          | <dob>                |
      | sex          | <sex>                |
      | plan         | <plan>               |
      | location     | <location>           |
      | card_number  | <card>               |
      | expiry       | 12/34                |
      | cvc          | 123                  |
      | postal       | 12345                |
    Then I should see the confirmation page
    And the success message should contain "Your requested time slots have been received"

    Examples:
      | dob        | sex    | plan                | location             | card                |
      | 01-15-1985 | Male   | MRI Scan            | QA Automation Center | 4242 4242 4242 4242 |
      | 03-22-1990 | Female | MRI Scan with Spine | QA Automation Center | 4242 4242 4242 4242 |