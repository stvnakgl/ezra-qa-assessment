Feature: Booking Flow - Validation Tests
  As a member
  I want to see proper validation when filling out the booking form
  So that I don't proceed with incomplete information

  Background:
    Given I am a registered member
    And I am logged into the member portal

  @validation @regression
  Scenario Outline: Required fields block progression
    When I click "Book a scan" from the dashboard
    And I complete the following fields:
      | field      | value        |
      | dob        | <dob>        |
      | sex        | <sex>        |
      | plan       | <plan>       |
      | location   | <location>   |
      | date       | <date>       |
      | time_slots | <time_slots> |
    And I click Continue on the current page
    Then I should see a validation error for "<error_field>"
    And I should remain on the current page

    Examples:
      | test_case | dob        | sex  | plan     | location             | date  | time_slots | error_field |
      | TC3       |            |      | MRI Scan | QA Automation Center |       |            | dob, sex    |
      | TC4       | 01-15-1985 | Male |          | QA Automation Center |       |            | plan        |
      | TC8       | 01-15-1985 | Male | MRI Scan |                      |       |            | location    |
      | TC12      | 01-15-1985 | Male | MRI Scan | QA Automation Center |       |            | date        |
      | TC13      | 01-15-1985 | Male | MRI Scan | QA Automation Center | first |            | time_slots  |

  @promo @regression
  Scenario Outline: TC15 - Promo code field interaction
    Given I have completed the booking flow up to payment
    When I enter promo code "<promo_code>"
    And I click Apply Code
    Then I should see a message about the promo code

    Examples:
      | promo_code |
      | TEST10     |
      | TEST20     |
      | INVALID    |

  @mobile @regression
  Scenario: TC14 - Mobile viewport usability
    When I set the viewport to mobile size
    And I complete the full booking flow with:
      | field        | value                |
      | dob          | 01-15-1985           |
      | sex          | Male                 |
      | plan         | MRI Scan             |
      | location     | QA Automation Center |
      | card_number  | 4242 4242 4242 4242  |
      | expiry       | 12/34                |
      | cvc          | 123                  |
      | postal       | 12345                |
    Then I should see the confirmation page
    And all CTA buttons should be visible and clickable