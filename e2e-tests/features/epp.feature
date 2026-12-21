@EppRegression @EppRegressionCI
Feature: EPP - Explosives precursors and poisons licensing

  Scenario Outline: Complete an EPP application questionnaire
    Given I visit the EPP page
    When I fill out my answers to the EPP questionnaire for "<Description>"
    Then I see the EPP result "<Expected result>"
    Examples:
      | Description                                                 | Expected result            |
      | T1: Apply for a new licence - all answers no                | New licence not required   |
      | T2: Apply for a new licence - EU passport                   | Declaration                |
      | T3: Apply for a new licence - UK driving licence            | Declaration                |
      | T4: Renew a licence - British passport                      | Declaration                |
      | T5: Renew a licence - EU passport                           | Declaration                |
      | T6: Amend a licence - multiple changes                      | Amendment form submitted   |
      | T7: Amend a licence - address only                          | Amendment form submitted   |
      | T8: Replace a licence - stolen                              | Declaration                |
      | T9: Replace a licence - lost                                | Declaration                |
      | T10: Replace a licence - damaged                            | Declaration                |
      | T11: Apply for a new licence - EU passport - payment        | Enter payment details      |
      | T12: Apply for a new licence - UK driving licence - payment | Enter payment details      |
      | T13: Renew a licence - all answers no                       | Renew licence not required |
# T13 T13: Renew a licence - all answers no  (Payment-page examples remain outside CI because of the existing whitelist limitation.)