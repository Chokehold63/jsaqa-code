Feature: Cinema ticket booking

  Scenario: Successful booking of one ticket
    Given the user opens a movie session
    When the user selects one seat
    And the user confirms the booking
    Then the payment page should be displayed