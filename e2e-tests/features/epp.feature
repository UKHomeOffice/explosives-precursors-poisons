@EppRegression @EppRegressionCI
Feature: EPP - Explosives precursors and poisons licensing

  Scenario Outline: Complete an EPP application questionnaire
    Given I visit the EPP page
    When I fill out my answers to the EPP questionnaire for "<Description>"
    Then I see the EPP result "<Expected result>"

    Examples: CI regression scenarios
      | Scenario ID | Description                                  | Expected result          |
      |           1 | Apply for a new licence - all answers no     | New licence not required |
      |           2 | Apply for a new licence - EU passport        | Declaration              |
      |           3 | Apply for a new licence - UK driving licence | Declaration              |
      |           4 | Renew a licence - British passport           | Declaration              |
      |           5 | Renew a licence - EU passport                | Declaration              |
      |           7 | Amend a licence - multiple changes           | Amendment form submitted |
      |           8 | Amend a licence - address only               | Amendment form submitted |
      |           9 | Replace a licence - stolen                   | Declaration              |
      |          10 | Replace a licence - lost                     | Declaration              |
      |          11 | Replace a licence - damaged                  | Declaration              |

    Examples: Payment scenarios
      | Scenario ID | Description                                            | Expected result       |
      |           2 | Apply for a new licence - EU passport - payment        | Enter payment details |
      |           3 | Apply for a new licence - UK driving licence - payment | Enter payment details |
    # Payment-page examples remain outside CI because of the existing whitelist limitation.

    Examples: No answers required scenarios
      | Scenario ID | Description                      | Expected result            |
      |           6 | Renew a licence - all answers no | Renew licence not required |
