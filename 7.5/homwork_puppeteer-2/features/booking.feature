Feature: Cinema ticket booking

  Scenario: Successful booking of one ticket
    Given the user opens a movie session
    When the user selects one seat
    And the user confirms the booking
    Then the payment page should be displayed

  Scenario: Successful booking of two tickets
    Given the user opens a movie session
    When the user selects two seats
    And the user confirms the booking
    Then the payment page should be displayed

  Scenario: Booking without selecting a seat
    Given the user opens a movie session
    Then the booking button should be disabled