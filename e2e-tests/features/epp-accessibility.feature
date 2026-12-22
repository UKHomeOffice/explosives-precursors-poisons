@EppAccessibilityTest
Feature: EPP accessibility

  Scenario: Accessibility - Validate a new application through check your answers
    Given I visit the EPP page
# What type of application do you need to make?
    Then the "What type of application do you need to make?" EPP page should have no accessibility violations
    When I choose the EPP application type "Apply for a new licence"
# Your name
    Then the "Your name" EPP page should have no accessibility violations
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | No   |
# Your details
    Then the "Your details" EPP page should have no accessibility violations
    When I complete my EPP details with height "170"
# What is your home address?
    Then the "What is your home address?" EPP page should have no accessibility violations
    When I complete my EPP home address with postcode "SW1A 1AA"
# Upload proof of address
    Then the "Upload proof of address" EPP page should have no accessibility violations
    When I upload 2 EPP test documents
# What are your contact details?
    Then the "What are your contact details?" EPP page should have no accessibility violations
    When I complete my EPP contact details with phone "07123456789" and email "epp-validation@example.test"
# Which identity document do you want to use?
    Then the "Which identity document do you want to use?" EPP page should have no accessibility violations
    When I enter my EPP British passport number "120897A"
# Upload British passport
    Then the "Upload British passport" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Other licences
    Then the "Other licences" EPP page should have no accessibility violations
    When I answer the EPP other licence questions with a previous refusal
# Add a refused or revoked licence
    Then the "Add a refused or revoked licence" EPP page should have no accessibility violations
    When I complete an EPP licence refusal with reason "Test reason"
# Revoked or refused licence history
    Then the "Revoked or refused licence history" EPP page should have no accessibility violations
    When I submit the current EPP page
# Criminal records, warnings and cautions
    Then the "Criminal records, warnings and cautions" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP criminal record question
# Add criminal record entry
    Then the "Add criminal record entry" EPP page should have no accessibility violations
    When I complete an EPP criminal record entry with name "Test record"
# Your criminal record
    Then the "Your criminal record" EPP page should have no accessibility violations
    When I submit the current EPP page
# Medical declaration
    Then the "Medical declaration" EPP page should have no accessibility violations
    When I agree to the EPP medical declaration
# Your medical history
    Then the "Your medical history" EPP page should have no accessibility violations
    When I answer no to the EPP medical history questions
# Your doctor’s contact details
    Then the "Your doctor’s contact details" EPP page should have no accessibility violations
    When I complete my EPP doctor's details with postcode "SW1A 1AA"
# Regulated explosives precursors
    Then the "Regulated explosives precursors" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP explosives precursors question
# Explosives precursors
    Then the "Explosives precursors" EPP page should have no accessibility violations
    When I select the EPP explosive precursor "Ammonium nitrate at or above 16% nitrogen"
# Ammonium nitrate at or above 16% nitrogen
    Then the "Ammonium nitrate at or above 16% nitrogen" EPP page should have no accessibility violations
    When I complete EPP precursor details with amount "1"
# Explosives precursors on your licence
    Then the "Explosives precursors on your licence" EPP page should have no accessibility violations
    When I submit the current EPP page
# Regulated poisons
    Then the "Regulated poisons" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP poisons question
# Poisons
    Then the "Poisons" EPP page should have no accessibility violations
    When I select the EPP poison "Barium salts"
# Barium salts
    Then the "Barium salts" EPP page should have no accessibility violations
    When I complete EPP poison details with amount "1"
# Poisons on your licence
    Then the "Poisons on your licence" EPP page should have no accessibility violations
    When I submit the current EPP page
# Countersignatory details
    Then the "Countersignatory details" EPP page should have no accessibility violations
    When I complete EPP countersignatory details with first name "Sam"
# Countersignatory address
    Then the "Countersignatory address" EPP page should have no accessibility violations
    When I complete the EPP countersignatory address with postcode "SW1A 1AA"
# Countersignatory's contact details
    Then the "Countersignatory's contact details" EPP page should have no accessibility violations
    When I complete EPP countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
# What is your countersignatory's identity document?
    Then the "What is your countersignatory's identity document?" EPP page should have no accessibility violations
    When I enter the EPP countersignatory British passport number "120897A"
# Check your answers
    Then the "Check your answers" EPP page should have no accessibility violations
    When I proceed to the EPP declaration page
# Declaration
    Then the "Declaration" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - Validate renewal and additional personal history
    Given I visit the EPP page
# What type of application do you need to make?
    Then the "What type of application do you need to make?" EPP page should have no accessibility violations
    When I choose the EPP application type "Renew a licence"
# Enter your licence number
    Then the "Enter your licence number" EPP page should have no accessibility violations
    When I enter the EPP renewal licence number "95/W/000000/2014"
# Your name
    Then the "Your name" EPP page should have no accessibility violations
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | Yes  |
# Other names
    Then the "Other names" EPP page should have no accessibility violations
    When I complete my EPP other name with start date "01" "01" "2010"
# Other names summary
    Then the "Other names summary" EPP page should have no accessibility violations
    When I submit the current EPP page
# Your details
    Then the "Your details" EPP page should have no accessibility violations
    When I complete my EPP details with another nationality
# Other nationalities
    Then the "Other nationalities" EPP page should have no accessibility violations
    When I enter my other EPP nationality "France"
# What is your home address?
    Then the "What is your home address?" EPP page should have no accessibility violations
    When I complete my recent EPP home address
# Previous address
    Then the "Previous address" EPP page should have no accessibility violations
    When I complete my EPP previous address with postcode "SW1A 1AA"
# Previous address history
    Then the "Previous address history" EPP page should have no accessibility violations
    When I submit the current EPP page
# Upload proof of address
    Then the "Upload proof of address" EPP page should have no accessibility violations
    When I upload 2 EPP test documents
# What are your contact details?
    Then the "What are your contact details?" EPP page should have no accessibility violations
    When I complete my EPP contact details with phone "07123456789" and email "epp-validation@example.test"
# Which identity document do you want to use?
    Then the "Which identity document do you want to use?" EPP page should have no accessibility violations
    When I enter my EPP British passport number "120897A"
# Upload British passport
    Then the "Upload British passport" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Other licences
    Then the "Other licences" EPP page should have no accessibility violations
    When I answer the EPP other licence questions with a previous refusal
# Add a refused or revoked licence
    Then the "Add a refused or revoked licence" EPP page should have no accessibility violations
    When I complete an EPP licence refusal with reason "Test reason"
# Revoked or refused licence history
    Then the "Revoked or refused licence history" EPP page should have no accessibility violations
    When I submit the current EPP page
# Criminal records, warnings and cautions
    Then the "Criminal records, warnings and cautions" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP criminal record question
# Add criminal record entry
    Then the "Add criminal record entry" EPP page should have no accessibility violations
    When I complete an EPP criminal record entry with name "Test record"
# Your criminal record
    Then the "Your criminal record" EPP page should have no accessibility violations
    When I submit the current EPP page
# Medical declaration
    Then the "Medical declaration" EPP page should have no accessibility violations
    When I agree to the EPP medical declaration
# Your medical history
    Then the "Your medical history" EPP page should have no accessibility violations
    When I answer no to the EPP medical history questions
# Your doctor’s contact details
    Then the "Your doctor’s contact details" EPP page should have no accessibility violations
    When I complete my EPP doctor's details with postcode "SW1A 1AA"
# Regulated explosives precursors
    Then the "Regulated explosives precursors" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP explosives precursors question
# Explosives precursors
    Then the "Explosives precursors" EPP page should have no accessibility violations
    When I select the EPP explosive precursor "Ammonium nitrate at or above 16% nitrogen"
# Ammonium nitrate at or above 16% nitrogen
    Then the "Ammonium nitrate at or above 16% nitrogen" EPP page should have no accessibility violations
    When I complete EPP precursor details with amount "1"
# Explosives precursors on your licence
    Then the "Explosives precursors on your licence" EPP page should have no accessibility violations
    When I submit the current EPP page
# Regulated poisons
    Then the "Regulated poisons" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP poisons question
# Poisons
    Then the "Poisons" EPP page should have no accessibility violations
    When I select the EPP poison "Barium salts"
# Barium salts
    Then the "Barium salts" EPP page should have no accessibility violations
    When I complete EPP poison details with amount "1"
# Poisons on your licence
    Then the "Poisons on your licence" EPP page should have no accessibility violations
    When I submit the current EPP page
# Countersignatory details
    Then the "Countersignatory details" EPP page should have no accessibility violations
    When I complete EPP countersignatory details with first name "Sam"
# Countersignatory address
    Then the "Countersignatory address" EPP page should have no accessibility violations
    When I complete the EPP countersignatory address with postcode "SW1A 1AA"
# Countersignatory's contact details
    Then the "Countersignatory's contact details" EPP page should have no accessibility violations
    When I complete EPP countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
# What is your countersignatory's identity document?
    Then the "What is your countersignatory's identity document?" EPP page should have no accessibility violations
    When I enter the EPP countersignatory British passport number "120897A"
# Check your answers
    Then the "Check your answers" EPP page should have no accessibility violations
    When I proceed to the EPP declaration page
# Declaration
    Then the "Declaration" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - Validate an amendment with no changes
    Given I visit the EPP page
# What type of application do you need to make?
    Then the "What type of application do you need to make?" EPP page should have no accessibility violations
    When I choose the EPP application type "Amend a licence"
# Enter your licence number
    Then the "Enter your licence number" EPP page should have no accessibility violations
    When I enter the EPP amendment licence number "95/W/000000/2014"
# What is your name on the licence?
    Then the "What is your name on the licence?" EPP page should have no accessibility violations
    When I complete my EPP amendment name with first name "Alex"
# What is your date of birth?
    Then the "What is your date of birth?" EPP page should have no accessibility violations
    When I complete my EPP amendment date of birth as "01" "01" "1990"
# What is your home address?
    Then the "What is your home address?" EPP page should have no accessibility violations
    When I complete my EPP amendment address with postcode "SW1A 1AA"
# What are your contact details?
    Then the "What are your contact details?" EPP page should have no accessibility violations
    When I complete my EPP amendment contact details with phone "07123456789" and email "epp-validation@example.test"
# Amend your licence
    Then the "Amend your licence" EPP page should have no accessibility violations
    When I answer "No" to the EPP name amendment question
# Change in home address
    Then the "Change in home address" EPP page should have no accessibility violations
    When I answer "No" to the EPP address amendment question
# Change in substances
    Then the "Change in substances" EPP page should have no accessibility violations
    When I answer "No" to the EPP substance amendment question
# You do not need to use this form
    Then the "You do not need to use this form" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - Validate changes of name and address in an amendment
    Given I visit the EPP page
# What type of application do you need to make?
    Then the "What type of application do you need to make?" EPP page should have no accessibility violations
    When I choose the EPP application type "Amend a licence"
# Enter your licence number
    Then the "Enter your licence number" EPP page should have no accessibility violations
    When I enter the EPP amendment licence number "95/W/000000/2014"
# What is your name on the licence?
    Then the "What is your name on the licence?" EPP page should have no accessibility violations
    When I complete my EPP amendment name with first name "Alex"
# What is your date of birth?
    Then the "What is your date of birth?" EPP page should have no accessibility violations
    When I complete my EPP amendment date of birth as "01" "01" "1990"
# What is your home address?
    Then the "What is your home address?" EPP page should have no accessibility violations
    When I complete my EPP amendment address with postcode "SW1A 1AA"
# What are your contact details?
    Then the "What are your contact details?" EPP page should have no accessibility violations
    When I complete my EPP amendment contact details with phone "07123456789" and email "epp-validation@example.test"
# Amend your licence
    Then the "Amend your licence" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP name amendment question
# What is your new name?
    Then the "What is your new name?" EPP page should have no accessibility violations
    When I complete my new EPP amendment name with date "01" "01" "2010"
# Which identity document do you want to use?
    Then the "Which identity document do you want to use?" EPP page should have no accessibility violations
    When I enter my EPP British passport number "120897A"
# Upload British passport
    Then the "Upload British passport" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Change in home address
    Then the "Change in home address" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP address amendment question
# What is your new address?
    Then the "What is your new address?" EPP page should have no accessibility violations
    When I complete my new EPP amendment address with postcode "SW1A 1AA"
# Upload proof of address
    Then the "Upload proof of address" EPP page should have no accessibility violations
    When I upload 2 EPP test documents
# Change in substances
    Then the "Change in substances" EPP page should have no accessibility violations
    When I answer "No" to the EPP substance amendment question
# Countersignatory details
    Then the "Countersignatory details" EPP page should have no accessibility violations
    When I complete EPP amendment countersignatory details with first name "Sam"
# Countersignatory address
    Then the "Countersignatory address" EPP page should have no accessibility violations
    When I complete the EPP amendment countersignatory address with postcode "SW1A 1AA"
# Countersignatory's contact details
    Then the "Countersignatory's contact details" EPP page should have no accessibility violations
    When I complete EPP amendment countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
# What is your countersignatory’s identity document?
    Then the "What is your countersignatory’s identity document?" EPP page should have no accessibility violations
    When I enter the EPP amendment countersignatory British passport number "120897A"
# Check your answers
    Then the "Check your answers" EPP page should have no accessibility violations
    When I proceed to the EPP declaration page
# Declaration
    Then the "Declaration" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - Validate a replacement application for a stolen licence
    Given I visit the EPP page
# What type of application do you need to make?
    Then the "What type of application do you need to make?" EPP page should have no accessibility violations
    When I choose the EPP application type "Replace a licence"
# Why do you need a replacement licence?
    Then the "Why do you need a replacement licence?" EPP page should have no accessibility violations
    When I choose the EPP replacement reason "Licence was stolen"
# Have you reported the theft to the police?
    Then the "Have you reported the theft to the police?" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP theft report question
# Crime report details
    Then the "Crime report details" EPP page should have no accessibility violations
    When I complete the EPP crime report with number "TEST123"
# Enter your licence number (optional)
    Then the "Enter your licence number (optional)" EPP page should have no accessibility violations
    When I enter the EPP replacement licence number "95/W/000000/2014"
# What is your name on the licence?
    Then the "What is your name on the licence?" EPP page should have no accessibility violations
    When I complete my EPP replacement name with first name "Alex"
# What is your date of birth?
    Then the "What is your date of birth?" EPP page should have no accessibility violations
    When I complete my EPP replacement date of birth as "01" "01" "1990"
# What is your home address?
    Then the "What is your home address?" EPP page should have no accessibility violations
    When I complete my EPP replacement address with postcode "SW1A 1AA"
# What are your contact details?
    Then the "What are your contact details?" EPP page should have no accessibility violations
    When I complete my EPP replacement contact details with phone "07123456789" and email "epp-validation@example.test"
# Have any of your details changed since the licence was issued?
    Then the "Have any of your details changed since the licence was issued?" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP replacement details changed question
# Amend licence details
    Then the "Amend licence details" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP replacement name amendment question
# What is your new name?
    Then the "What is your new name?" EPP page should have no accessibility violations
    When I complete my new EPP replacement name with date "01" "01" "2010"
# Which identity document do you want to use?
    Then the "Which identity document do you want to use?" EPP page should have no accessibility violations
    When I enter my EPP British passport number "120897A"
# Upload British passport
    Then the "Upload British passport" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Change in home address
    Then the "Change in home address" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP replacement address amendment question
# What is your new address?
    Then the "What is your new address?" EPP page should have no accessibility violations
    When I complete my new EPP replacement address with postcode "SW1A 1AA"
# Upload proof of address
    Then the "Upload proof of address" EPP page should have no accessibility violations
    When I upload 2 EPP test documents
# Change in substances
    Then the "Change in substances" EPP page should have no accessibility violations
    When I answer "No" to the EPP replacement substance amendment question
# Countersignatory details
    Then the "Countersignatory details" EPP page should have no accessibility violations
    When I complete EPP replacement countersignatory details with first name "Sam"
# Countersignatory address
    Then the "Countersignatory address" EPP page should have no accessibility violations
    When I complete the EPP replacement countersignatory address with postcode "SW1A 1AA"
# Countersignatory's contact details
    Then the "Countersignatory's contact details" EPP page should have no accessibility violations
    When I complete EPP replacement countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
# What is your countersignatory’s identity document?
    Then the "What is your countersignatory’s identity document?" EPP page should have no accessibility violations
    When I enter the EPP replacement countersignatory British passport number "120897A"
# Check your answers
    Then the "Check your answers" EPP page should have no accessibility violations
    When I proceed to the EPP declaration page
# Declaration
    Then the "Declaration" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario Outline: Accessibility - changing substances in an EPP <journey>
    Given I visit the EPP page
    When I start an EPP "<journey>" substance change
# Regulated explosives precursors
    Then the "Regulated explosives precursors" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP "<journey>" precursor question
# Explosives precursors
    Then the "Explosives precursors" EPP page should have no accessibility violations
    When I select the EPP explosive precursor "Ammonium nitrate at or above 16% nitrogen"
# Ammonium nitrate at or above 16% nitrogen
    Then the "Ammonium nitrate at or above 16% nitrogen" EPP page should have no accessibility violations
    When I complete EPP precursor details with amount "1"
# Explosives precursors on your licence
    Then the "Explosives precursors on your licence" EPP page should have no accessibility violations
    When I submit the current EPP page
# Regulated poisons
    Then the "Regulated poisons" EPP page should have no accessibility violations
    When I answer "Yes" to the EPP "<journey>" poison question
# Poisons
    Then the "Poisons" EPP page should have no accessibility violations
    When I select the EPP poison "Barium salts"
# Barium salts
    Then the "Barium salts" EPP page should have no accessibility violations
    When I complete EPP poison details with amount "1"
# Poisons on your licence
    Then the "Poisons on your licence" EPP page should have no accessibility violations

    Examples:
      | journey     |
      | amendment   |
      | replacement |
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - EU identity and an applicant under 18
    Given I visit the EPP page
    When I choose the EPP application type "Apply for a new licence"
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | No   |
    When I complete EPP details for a minor
    When I complete my EPP home address with postcode "SW1A 1AA"
    When I upload 2 EPP test documents
    When I complete my EPP contact details with phone "07123456789" and email "epp-accessibility@example.test"
    When I enter an EPP EU passport number "120897A"
# Upload passport
    Then the "Upload passport" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Upload certificate of good conduct (optional)
    Then the "Upload certificate of good conduct (optional)" EPP page should have no accessibility violations
    When I submit the current EPP page
    When I answer the EPP other licence questions with no previous licences
    When I answer "No" to the EPP criminal record question
    When I agree to the EPP medical declaration
    When I answer yes to the EPP medical treatment question
# Upload your medical form (optional)
    Then the "Upload your medical form (optional)" EPP page should have no accessibility violations
    When I submit the current EPP page
    When I complete my EPP doctor's details with postcode "SW1A 1AA"
    When I answer "Yes" to the EPP explosives precursors question
    When I select the EPP explosive precursor "Ammonium nitrate at or above 16% nitrogen"
    When I complete EPP precursor details with amount "1"
    When I submit the current EPP page
    When I answer "No" to the EPP poisons question
    When I complete EPP parent countersignatory details
    When I complete the EPP countersignatory address with postcode "SW1A 1AA"
    When I complete EPP countersignatory contact details with phone "07123456789" and email "epp-countersignatory@example.test"
    When I enter the EPP countersignatory British passport number "120897A"
# Your countersignatory must be your parent or guardian
    Then the "Your countersignatory must be your parent or guardian" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Check your answers
    Then the "Check your answers" EPP page should have no accessibility violations
#
#
#
#***************************************************************************************************

  Scenario: Accessibility - UK driving licence identity
    Given I visit the EPP page
    When I choose the EPP application type "Apply for a new licence"
    When I complete my EPP name with:
      | Title        | Mr   |
      | First name   | Alex |
      | Middle names |      |
      | Last name    | Test |
      | Other names  | No   |
    When I complete my EPP details with height "170"
    When I complete my EPP home address with postcode "SW1A 1AA"
    When I upload 2 EPP test documents
    When I complete my EPP contact details with phone "07123456789" and email "epp-accessibility@example.test"
    When I enter an EPP UK driving licence number "MORGA657054SM9IJ"
# Upload UK driving licence
    Then the "Upload UK driving licence" EPP page should have no accessibility violations
    When I upload 1 EPP test document
# Other licences
    Then the "Other licences" EPP page should have no accessibility violations
