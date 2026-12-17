export class ConstantsLib {
  static readonly UPLOAD_EVIDENCE_FILE = 'e2e-tests/test-data/ho-logo.png';

  static readonly YES = 'Yes';
  static readonly NO = 'No';

  static readonly TITLE_MR = 'Mr';
  static readonly OTHER_NAME_TITLE = 'Mr';
  static readonly APPLICANT_FIRST_NAME = 'HOF';
  static readonly APPLICANT_MIDDLE_NAME = 'Test';
  static readonly APPLICANT_LAST_NAME = 'User';
  static readonly OTHER_NAME_FIRST_NAME = 'HOF OTHER';
  static readonly OTHER_NAME_MIDDLE_NAME = 'Automation';
  static readonly OTHER_NAME_LAST_NAME = 'Selenium';
  static readonly LICENCE_NUMBER = '95/W/000000/2014';

  static readonly COUNTRY_UK = 'United Kingdom';
  static readonly COUNTRY_ITALY = 'Italy';
  static readonly NATIONALITY_FRANCE = 'France';

  static readonly CONTACT_PHONE_PRIMARY = '01234567890';
  static readonly CONTACT_PHONE_SECONDARY = '07123456789';
  static readonly CONTACT_EMAIL_PRIMARY = requiredEnv('SAS_HOF_EMAIL'); 
  static readonly CONTACT_EMAIL_SECONDARY = requiredEnv('SAS_HOF_EMAIL');
  static readonly CONTACT_EMAIL_COUNTERSIGNATORY = 'counter@example.com';
  static readonly IDENTITY_PASSPORT_UK_NUMBER = '120897A';
  static readonly IDENTITY_PASSPORT_EU_NUMBER = '120897B';
  static readonly IDENTITY_UK_DRIVING_LICENCE_NUMBER = 'MORGA657054SM9IJ';
  static readonly OFFENCE_NAME = 'HOF Felony';
  static readonly CRIME_POLICE_FORCE = 'City of London';
  static readonly CRIME_NUMBER = '12345';
  static readonly REFUSED_REASON = 'The firearms licence was refused as a result of licence expiry';
  static readonly DOB_DAY = '01';
  static readonly DOB_MONTH = '01';
  static readonly DOB_YEAR = '1990';
  static readonly OTHER_NAME_START_DATE_DAY = '23';
  static readonly OTHER_NAME_START_DATE_MONTH = '02';
  static readonly OTHER_NAME_START_DATE_YEAR = '1990';
  static readonly CRIMINAL_DATE_DAY = '02';
  static readonly CRIMINAL_DATE_MONTH = '02';
  static readonly CRIMINAL_DATE_YEAR = '1999';
  static readonly REFUSED_FIREARM_DATE_DAY = '21';
  static readonly REFUSED_FIREARM_DATE_MONTH = '3';
  static readonly REFUSED_FIREARM_DATE_YEAR = '2020';
  static readonly REFUSED_SHOTGUN_DATE_DAY = '01';
  static readonly REFUSED_SHOTGUN_DATE_MONTH = '4';
  static readonly REFUSED_SHOTGUN_DATE_YEAR = '2020';
  static readonly PREVIOUS_ADDRESS_DATE_DAY = '01';
  static readonly PREVIOUS_ADDRESS_DATE_MONTH = '01';
  static readonly PREVIOUS_ADDRESS_DATE_YEAR = '2005';
  static readonly HOME_ADDRESS_DATE_DAY = '01';
  static readonly HOME_ADDRESS_DATE_MONTH = '01';
  static readonly HOME_ADDRESS_DATE_YEAR = '2010';
  static readonly NEW_NAME_DATE_DAY = '01';
  static readonly NEW_NAME_DATE_MONTH = '01';
  static readonly NEW_NAME_DATE_YEAR = '2020';
  static readonly NEW_ADDRESS_DATE_DAY = '01';
  static readonly NEW_ADDRESS_DATE_MONTH = '02';
  static readonly NEW_ADDRESS_DATE_YEAR = '2020';
  static readonly PRECURSOR_REASON = 'We need to Ep for industrial purpose';
  static readonly PRECURSOR_AMOUNT = '10';
  static readonly PRECURSOR_AMOUNT_UNIT = 'litres';
  static readonly PRECURSOR_CONCENTRATION = '3';
  static readonly PRECURSOR_STORE_OTHER_ADDRESS = 'store 243, chesterfield cr04wr';
  static readonly PRECURSOR_USE_OTHER_ADDRESS = 'use 243, chesterfield cr04wr';
  static readonly POISON_REASON = 'Need for industrial purpose';
  static readonly POISON_AMOUNT = '5';
  static readonly POISON_AMOUNT_UNIT = 'grams';
  static readonly POISON_COMPOUND_OR_SALT = 'DNP salt needed';
  static readonly POISON_CONCENTRATION = '8';
  static readonly POISON_STORE_OTHER_ADDRESS = 'store 243, chesterfield cr04wr';
  static readonly POISON_USE_OTHER_ADDRESS = 'use 243, chesterfield cr04wr';
  static readonly HOME_ADDRESS_LINE_1 = '1 Test Street';
  static readonly HOME_ADDRESS_LINE_2 = 'Test Area';
  static readonly HOME_ADDRESS_CITY = 'London';
  static readonly HOME_ADDRESS_COUNTY = 'London';
  static readonly HOME_ADDRESS_POSTCODE = 'SW1A 1AA';
  static readonly NEW_ADDRESS_LINE_1 = '2 New Street';
  static readonly NEW_ADDRESS_LINE_2 = 'New Area';
  static readonly NEW_ADDRESS_CITY = 'London';
  static readonly NEW_ADDRESS_COUNTY = 'London';
  static readonly NEW_ADDRESS_POSTCODE = 'SW1A 2AA';
  static readonly PREVIOUS_ADDRESS_LINE_1 = '2 Previous Street';
  static readonly PREVIOUS_ADDRESS_LINE_2 = 'Previous Area';
  static readonly PREVIOUS_ADDRESS_CITY = 'Leeds';
  static readonly PREVIOUS_ADDRESS_COUNTY = 'West Yorkshire';
  static readonly PREVIOUS_ADDRESS_POSTCODE = 'LS1 1AA';
  static readonly COUNTERSIGNATORY_FIRST_NAME = 'HOF Counter';
  static readonly COUNTERSIGNATORY_MIDDLE_NAME = 'Test';
  static readonly COUNTERSIGNATORY_LAST_NAME = 'Signer';
  static readonly COUNTERSIGNATORY_KNOWN_FOR = '3 years';
  static readonly COUNTERSIGNATORY_KNOWN_HOW = 'Work colleague';
  static readonly COUNTERSIGNATORY_OCCUPATION = 'Manager';
  static readonly COUNTERSIGNATORY_ADDRESS_LINE_1 = '3 Counter Street';
  static readonly COUNTERSIGNATORY_ADDRESS_LINE_2 = 'Counter Area';
  static readonly COUNTERSIGNATORY_CITY = 'London';
  static readonly COUNTERSIGNATORY_POSTCODE = 'SW1A 3AA';
  static readonly DOCTOR_NAME = 'Mr HOF Doctor';
  static readonly DOCTOR_ADDRESS_LINE_1 = '6kt';
  static readonly DOCTOR_ADDRESS_LINE_2 = 'Berk road';
  static readonly DOCTOR_CITY = 'East Croydon';
  static readonly DOCTOR_COUNTY = 'Croydon';
  static readonly DOCTOR_POSTCODE = 'CR0 9XT';
  static readonly APPLICANT_BIRTH_PLACE = 'London';
  static readonly APPLICANT_HEIGHT_CM = '170';
  static readonly APPLICANT_OCCUPATION = 'Tester';
}


function requiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is not configured`);
    }
    return value;
}