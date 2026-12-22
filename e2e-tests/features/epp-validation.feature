@EppValidation
Feature: EPP application validation

  Scenario: Validate a new application through check your answers
    Given I visit the EPP page
    # What type of application do you need to make?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    # And I see the following EPP error summary:
    #   | Select what type of application you need to make |
    And I should see "Select what type of application you need to make" error summary  
    When I choose the EPP application type "Apply for a new licence"
    Then I see the EPP page heading "Your name"
    # Your name
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your title                            |
      | Enter your first name                        |
      | Enter your last name                         |
      | Select if you have ever used any other names |
    When I complete my EPP name with:
      | Title        | Mr                  |
      | First name   | https://example.com |
      | Middle names |                     |
      | Last name    | Test                |
      | Other names  | No                  |
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | No   |
    Then I see the EPP page heading "Your details"
    # Your details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your date of birth                     |
      | Enter your place of birth                    |
      | Enter your country of birth                  |
      | Enter a country of nationality               |
      | Select if you have more than one nationality |
      | Select your sex                              |
      | Enter your height in centimetres             |
      | Enter your occupation                        |
    When I complete my EPP details with height "49"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Height must be between 50 and 300cm |
    When I complete my EPP details with height "170"
    Then I see the EPP page heading "What is your home address?"
    # What is your home address?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
      | Enter a date you moved to this address                  |
    When I complete my EPP home address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my EPP home address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Upload proof of address"
    # Upload proof of address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 2 EPP test documents
    Then I see the EPP page heading "What are your contact details?"
    # What are your contact details?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your telephone number   |
      | Enter a contact email address |
    When I complete my EPP contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete my EPP contact details with phone "07123456789" and email "epp-validation@example.test"
    Then I see the EPP page heading "Which identity document do you want to use?"
    # Which identity document do you want to use?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which identity document you want to use |
    When I enter my EPP British passport number ""
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your passport number |
    When I enter my EPP British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter my EPP British passport number "120897A"
    Then I see the EPP page heading "Upload British passport"
    # Upload British passport
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 1 EPP test document
    Then I see the EPP page heading "Other licences"
    # Other licences
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you have ever had a firearms licence                               |
      | Select if you have ever had a shotgun licence                                |
      | Select if you have ever had a shotgun or firearms licence refused or revoked |
    When I answer the EPP other licence questions with a previous refusal
    Then I see the EPP page heading "Add a refused or revoked licence"
    # Add a refused or revoked licence
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which licence type was refused or revoked     |
      | Enter why the licence was refused or revoked         |
      | Enter a date when the licence was refused or revoked |
    When I complete an EPP licence refusal with reason "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete an EPP licence refusal with reason "Test reason"
    Then I see the EPP page heading "Revoked or refused licence history"
    When I submit the current EPP page
    Then I see the EPP page heading "Criminal records, warnings and cautions"
    # Criminal records, warnings and cautions
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you have a criminal record or any type of formal warning |
    When I answer "Yes" to the EPP criminal record question
    Then I see the EPP page heading "Add criminal record entry"
    # Add criminal record entry
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a name for the offence                  |
      | Select a country the offence was committed in |
      | Enter a date when the offence happened        |
    When I complete an EPP criminal record entry with name "A"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Offence name must be between 2 and 250 characters |
    When I complete an EPP criminal record entry with name "Test record"
    Then I see the EPP page heading "Your criminal record"
    When I submit the current EPP page
    Then I see the EPP page heading "Medical declaration"
    # Medical declaration
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Confirm you have read and agree to this medical declaration |
    When I agree to the EPP medical declaration
    Then I see the EPP page heading "Your medical history"
    # Your medical history
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you have seen a doctor for any mental health-related problems  |
      | Select if you have ever had any drug or alcohol-related health problems? |
    When I answer no to the EPP medical history questions
    Then I see the EPP page heading "Your doctor’s contact details"
    # Your doctor’s contact details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter the name of your doctor or medical practice                                |
      | Enter address line 1 of your doctor's address, typically the building and street |
      | Enter your doctor's town or city of address                                      |
      | Select your doctor's country of address                                          |
    When I complete my EPP doctor's details with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my EPP doctor's details with postcode "SW1A 1AA"
    Then I see the EPP page heading "Regulated explosives precursors"
    # Regulated explosives precursors
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if your licence needs to cover explosives precursors |
    When I answer "Yes" to the EPP explosives precursors question
    Then I see the EPP page heading "Explosives precursors"
    # Explosives precursors
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select an explosive precursor |
    When I select the EPP explosive precursor "Ammonium nitrate at or above 16% nitrogen"
    Then I see the EPP page heading "Ammonium nitrate at or above 16% nitrogen"
    # Ammonium nitrate at or above 16% nitrogen
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Explain why you need this explosive precursor                                 |
      | Enter how much of the explosive precursor you wish to acquire at any one time |
      | Enter what concentration % w/w you need                                       |
      | Select where you will store the explosive precursor                           |
      | Select where you will use the explosive precursor                             |
    When I complete EPP precursor details with amount "0"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Amount you wish to buy must be 0.01 or more |
    When I change the EPP precursor amount to "1"
    Then I see the EPP page heading "Explosives precursors on your licence"
    When I submit the current EPP page
    Then I see the EPP page heading "Regulated poisons"
    # Regulated poisons
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if your licence needs to cover poisons |
    When I answer "Yes" to the EPP poisons question
    Then I see the EPP page heading "Poisons"
    # Poisons
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a poison |
    When I select the EPP poison "Barium salts"
    Then I see the EPP page heading "Barium salts"
    # Barium salts
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Explain why you need this poison           |
      | Enter the amount of poison you wish to buy |
      | Enter the specific compound or salt        |
      | Enter what concentration % w/w you need    |
      | Select where you will store the poison     |
      | Select where you will use the poison       |
    When I complete EPP poison details with amount "0"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Amount you wish to buy must be 0.01 or more |
    When I change the EPP poison amount to "1"
    Then I see the EPP page heading "Poisons on your licence"
    When I submit the current EPP page
    Then I see the EPP page heading "Countersignatory details"
    # Countersignatory details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your countersignatory's title                       |
      | Enter your countersignatory's first name                   |
      | Enter your countersignatory's last name                    |
      | Select how many years you have known your countersignatory |
      | Enter how you know your countersignatory                   |
      | Enter your countersignatory's occupation                   |
    When I complete EPP countersignatory details with first name "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete EPP countersignatory details with first name "Sam"
    Then I see the EPP page heading "Countersignatory address"
    # Countersignatory address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Enter a UK postcode                                     |
    When I complete the EPP countersignatory address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete the EPP countersignatory address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Countersignatory's contact details"
    # Countersignatory's contact details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your countersignatory's telephone number |
      | Enter your countersignatory's email address    |
    When I complete EPP countersignatory contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete EPP countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
    Then I see the EPP page heading "What is your countersignatory's identity document?"
    # What is your countersignatory's identity document?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which countersignatory identity document you can provide details for |
    When I enter the EPP countersignatory British passport number ""
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your passport number |
    When I enter the EPP countersignatory British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter the EPP countersignatory British passport number "120897A"
    Then I see the EPP page heading "Check your answers"
#
#
#
#***************************************************************************************************

  Scenario: Validate renewal and additional personal history
    Given I visit the EPP page
    When I choose the EPP application type "Renew a licence"
    Then I see the EPP page heading "Enter your licence number"
    # Enter your licence number
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a licence number |
    When I enter the EPP renewal licence number "123"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Licence number must be between 13 and 16 characters |
    When I enter the EPP renewal licence number "95/W/000000/2014"
    Then I see the EPP page heading "Your name"
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | Yes  |
    Then I see the EPP page heading "Other names"
    # Other names
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your title                      |
      | Enter your first name                  |
      | Enter your last name                   |
      | Enter when you started using this name |
    When I complete my EPP other name with start date "32" "13" "2010"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real date |
    When I complete my EPP other name with start date "01" "01" "2010"
    Then I see the EPP page heading "Other names summary"
    When I submit the current EPP page
    Then I see the EPP page heading "Your details"
    When I complete my EPP details with another nationality
    Then I see the EPP page heading "Other nationalities"
    # Other nationalities
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your other nationality |
    When I enter my other EPP nationality "France"
    Then I see the EPP page heading "What is your home address?"
    When I complete my recent EPP home address
    Then I see the EPP page heading "Previous address"
    # Previous address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
      | Enter a date you moved to this address                  |
    When I complete my EPP previous address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my EPP previous address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Previous address history"
    When I submit the current EPP page
    Then I see the EPP page heading "Upload proof of address"
#
#
#
#***************************************************************************************************

  Scenario: Validate an amendment with no changes
    Given I visit the EPP page
    When I choose the EPP application type "Amend a licence"
    Then I see the EPP page heading "Enter your licence number"
    # Enter your licence number
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a licence number |
    When I enter the EPP amendment licence number "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I enter the EPP amendment licence number "95/W/000000/2014"
    Then I see the EPP page heading "What is your name on the licence?"
    # What is your name on the licence?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your title     |
      | Enter your first name |
      | Enter your last name  |
    When I complete my EPP amendment name with first name "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete my EPP amendment name with first name "Alex"
    Then I see the EPP page heading "What is your date of birth?"
    # What is your date of birth?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your date of birth |
    When I complete my EPP amendment date of birth as "32" "13" "1990"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real date |
    When I complete my EPP amendment date of birth as "01" "01" "1990"
    Then I see the EPP page heading "What is your home address?"
    # What is your home address?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
    When I complete my EPP amendment address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my EPP amendment address with postcode "SW1A 1AA"
    Then I see the EPP page heading "What are your contact details?"
    # What are your contact details?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your telephone number   |
      | Enter a contact email address |
    When I complete my EPP amendment contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete my EPP amendment contact details with phone "07123456789" and email "epp-validation@example.test"
    Then I see the EPP page heading "Amend your licence"
    # Amend your licence
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend your name on the licence |
    When I answer "No" to the EPP name amendment question
    Then I see the EPP page heading "Change in home address"
    # Change in home address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend your home address on the licence |
    When I answer "No" to the EPP address amendment question
    Then I see the EPP page heading "Change in substances"
    # Change in substances
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend the substances on your licence |
    When I answer "No" to the EPP substance amendment question
    Then I see the EPP page heading "You do not need to use this form"
#
#
#
#***************************************************************************************************

  Scenario: Validate changes of name and address in an amendment
    Given I visit the EPP page
    When I choose the EPP application type "Amend a licence"
    And I enter the EPP amendment licence number "95/W/000000/2014"
    And I complete my EPP amendment name with first name "Alex"
    And I complete my EPP amendment date of birth as "01" "01" "1990"
    And I complete my EPP amendment address with postcode "SW1A 1AA"
    And I complete my EPP amendment contact details with phone "07123456789" and email "epp-validation@example.test"
    And I answer "Yes" to the EPP name amendment question
    Then I see the EPP page heading "What is your new name?"
    # What is your new name?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select the title of your new name                     |
      | Enter the first name you want on your amended licence |
      | Enter the last name you want on your amended licence  |
      | Enter the date you changed your name                  |
    When I complete my new EPP amendment name with date "01" "01" "1989"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Date you changed your name must be after 01 January 1990, your date of birth |
    When I complete my new EPP amendment name with date "01" "01" "2010"
    Then I see the EPP page heading "Which identity document do you want to use?"
    # Which identity document do you want to use?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which identity document you want to use |
    When I enter my EPP British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter my EPP British passport number "120897A"
    Then I see the EPP page heading "Upload British passport"
    # Upload British passport
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 1 EPP test document
    Then I see the EPP page heading "Change in home address"
    When I answer "Yes" to the EPP address amendment question
    Then I see the EPP page heading "What is your new address?"
    # What is your new address?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
      | Enter the move date to this address                     |
    When I complete my new EPP amendment address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my new EPP amendment address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Upload proof of address"
    # Upload proof of address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 2 EPP test documents
    Then I see the EPP page heading "Change in substances"
    When I answer "No" to the EPP substance amendment question
    Then I see the EPP page heading "Countersignatory details"
    # Countersignatory details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your countersignatory's title                       |
      | Enter your countersignatory's first name                   |
      | Enter your countersignatory's last name                    |
      | Select how many years you have known your countersignatory |
      | Enter how you know your countersignatory                   |
      | Enter your countersignatory's occupation                   |
    When I complete EPP amendment countersignatory details with first name "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete EPP amendment countersignatory details with first name "Sam"
    Then I see the EPP page heading "Countersignatory address"
    # Countersignatory address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Enter a UK postcode                                     |
    When I complete the EPP amendment countersignatory address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete the EPP amendment countersignatory address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Countersignatory's contact details"
    # Countersignatory's contact details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your countersignatory's telephone number |
      | Enter your countersignatory's email address    |
    When I complete EPP amendment countersignatory contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete EPP amendment countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
    Then I see the EPP page heading "What is your countersignatory’s identity document?"
    # What is your countersignatory’s identity document?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which countersignatory identity document you can provide details for |
    When I enter the EPP amendment countersignatory British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter the EPP amendment countersignatory British passport number "120897A"
    Then I see the EPP page heading "Check your answers"
#
#
#
#***************************************************************************************************

  Scenario: Validate a replacement application for a stolen licence
    Given I visit the EPP page
    When I choose the EPP application type "Replace a licence"
    Then I see the EPP page heading "Why do you need a replacement licence?"
    # Why do you need a replacement licence?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select why you need a replacement licence |
    When I choose the EPP replacement reason "Licence was stolen"
    Then I see the EPP page heading "Have you reported the theft to the police?"
    # Have you reported the theft to the police?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you have reported the theft to the police |
    When I answer "Yes" to the EPP theft report question
    Then I see the EPP page heading "Crime report details"
    # Crime report details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which police force you reported the theft to |
      | Enter a crime number from your police report        |
    When I complete the EPP crime report with number "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete the EPP crime report with number "TEST123"
    Then I see the EPP page heading "Enter your licence number (optional)"
    # Enter your licence number (optional)
    When I enter the EPP replacement licence number "123"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Licence number must be between 13 and 16 characters |
    When I enter the EPP replacement licence number "95/W/000000/2014"
    Then I see the EPP page heading "What is your name on the licence?"
    # What is your name on the licence?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your title     |
      | Enter your first name |
      | Enter your last name  |
    When I complete my EPP replacement name with first name "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete my EPP replacement name with first name "Alex"
    Then I see the EPP page heading "What is your date of birth?"
    # What is your date of birth?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your date of birth |
    When I complete my EPP replacement date of birth as "32" "13" "1990"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real date |
    When I complete my EPP replacement date of birth as "01" "01" "1990"
    Then I see the EPP page heading "What is your home address?"
    # What is your home address?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
    When I complete my EPP replacement address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my EPP replacement address with postcode "SW1A 1AA"
    Then I see the EPP page heading "What are your contact details?"
    # What are your contact details?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your telephone number   |
      | Enter a contact email address |
    When I complete my EPP replacement contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete my EPP replacement contact details with phone "07123456789" and email "epp-validation@example.test"
    Then I see the EPP page heading "Have any of your details changed since the licence was issued?"
    # Have any of your details changed since the licence was issued?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if any of your details have changed since the licence was issued |
    When I answer "Yes" to the EPP replacement details changed question
    Then I see the EPP page heading "Amend licence details"
    # Amend licence details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend your name on the licence |
    When I answer "Yes" to the EPP replacement name amendment question
    Then I see the EPP page heading "What is your new name?"
    # What is your new name?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select the title of your new name                     |
      | Enter the first name you want on your amended licence |
      | Enter the last name you want on your amended licence  |
      | Enter the date you changed your name                  |
    When I complete my new EPP replacement name with date "01" "01" "1989"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Date you changed your name must be after 01 January 1990, your date of birth |
    When I complete my new EPP replacement name with date "01" "01" "2010"
    Then I see the EPP page heading "Which identity document do you want to use?"
    # Which identity document do you want to use?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which identity document you want to use |
    When I enter my EPP British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter my EPP British passport number "120897A"
    Then I see the EPP page heading "Upload British passport"
    # Upload British passport
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 1 EPP test document
    Then I see the EPP page heading "Change in home address"
    # Change in home address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend your home address on the licence |
    When I answer "Yes" to the EPP replacement address amendment question
    Then I see the EPP page heading "What is your new address?"
    # What is your new address?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Select a country of address                             |
      | Enter the move date to this address                     |
    When I complete my new EPP replacement address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete my new EPP replacement address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Upload proof of address"
    # Upload proof of address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select a file to upload |
    When I upload 2 EPP test documents
    Then I see the EPP page heading "Change in substances"
    # Change in substances
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select if you need to amend the substances on your licence |
    When I answer "No" to the EPP replacement substance amendment question
    Then I see the EPP page heading "Countersignatory details"
    # Countersignatory details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select your countersignatory's title                       |
      | Enter your countersignatory's first name                   |
      | Enter your countersignatory's last name                    |
      | Select how many years you have known your countersignatory |
      | Enter how you know your countersignatory                   |
      | Enter your countersignatory's occupation                   |
    When I complete EPP replacement countersignatory details with first name "https://example.com"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Answer must not contain a URL. Remove any links, URLs or special characters like /@:%_+~#=\\ from your answer |
    When I complete EPP replacement countersignatory details with first name "Sam"
    Then I see the EPP page heading "Countersignatory address"
    # Countersignatory address
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter address line 1, typically the building and street |
      | Enter town or city                                      |
      | Enter a UK postcode                                     |
    When I complete the EPP replacement countersignatory address with postcode "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real UK postcode |
    When I complete the EPP replacement countersignatory address with postcode "SW1A 1AA"
    Then I see the EPP page heading "Countersignatory's contact details"
    # Countersignatory's contact details
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter your countersignatory's telephone number |
      | Enter your countersignatory's email address    |
    When I complete EPP replacement countersignatory contact details with phone "invalid" and email "invalid"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Enter a real telephone number |
      | Enter a real email address    |
    When I complete EPP replacement countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
    Then I see the EPP page heading "What is your countersignatory’s identity document?"
    # What is your countersignatory’s identity document?
    When I submit the current EPP page
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Select which countersignatory identity document you can provide details for |
    When I enter the EPP replacement countersignatory British passport number "1234567890"
    Then I should see "There is a problem" error message displayed
    And I see the following EPP error summary:
      | Passport number must be 9 characters or less |
    When I enter the EPP replacement countersignatory British passport number "120897A"
    Then I see the EPP page heading "Check your answers"
