Feature: Booking Flow - Payment Failures
  As a member
  I want to see appropriate error messages when payment fails
  So that I can understand what went wrong and retry

  Background:
    Given I am a registered member
    And I am logged into the member portal
    And I have completed the booking flow up to payment with:
      | field     | value                |
      | dob       | 01-15-1985           |
      | sex       | Male                 |
      | plan      | MRI Scan             |
      | location  | QA Automation Center |

  @payment-failure @regression @smoke
  Scenario Outline: Payment failure shows appropriate error message
    When I enter card details:
      | field        | value                |
      | card_number  | <card_number>        |
      | expiry       | <expiry>             |
      | cvc          | <cvc>                |
      | postal       | <postal>             |
    And I click Continue
    Then I should see a "<error_field>" error message containing "<error_message>"
    And I should not be taken to the confirmation page

    Examples:
      | test_case | card_number         | expiry | cvc  | postal | error_field | error_message                                           |
      | TC2       | 4000 0000 0000 0002 | 12/34  | 123  | 12345  | card        | Your card was declined.                                 |
      | TC7       | 4000 0000 0000 0069 | 01/20  | 123  | 12345  | expiry      | Your card has expired.                                  |
      | TC9       | 4000 0000 0000 9995 | 12/34  | 123  | 12345  | card        | Your card has insufficient funds. Try a different card. |
      | TC11      | 4000 0000 0000 0127 | 12/34  | 123  | 12345  | cvc         | Your card's security code is incorrect.                 |

  @payment-failure @regression @edge
  Scenario: TC10 - Invalid card number caught client-side
    When I enter an invalid card number
    Then I should see a "card" error message containing "Your card number is invalid"
    And the Continue button should be disabled