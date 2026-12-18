@EppRegression @EppRegressionCI
Feature: EPP - Explosives precursors and poisons licensing

  Scenario Outline: Complete an EPP application questionnaire
    Given I visit the EPP page
    When I fill out my answers to the EPP questionnaire for "<Description>"
    Then I see the EPP result "<Expected result>"

    Examples: CI regression scenarios
      | Description                                  | Expected result          |
      | Apply for a new licence - all answers no     | New licence not required |
      | Apply for a new licence - EU passport        | Declaration              |
      | Apply for a new licence - UK driving licence | Declaration              |
      | Renew a licence - British passport           | Declaration              |
      | Renew a licence - EU passport                | Declaration              |
      | Amend a licence - multiple changes           | Amendment form submitted |
      | Amend a licence - address only               | Amendment form submitted |
      | Replace a licence - stolen                   | Declaration              |
      | Replace a licence - lost                     | Declaration              |
      | Replace a licence - damaged                  | Declaration              |

    Examples: Payment scenarios
      | Description                                            | Expected result       |
      | Apply for a new licence - EU passport - payment        | Enter payment details |
      | Apply for a new licence - UK driving licence - payment | Enter payment details |
    # Payment-page examples remain outside CI because of the existing whitelist limitation.

    Examples: No answers required scenarios
      | Description                      | Expected result            |
      | Renew a licence - all answers no | Renew licence not required |
