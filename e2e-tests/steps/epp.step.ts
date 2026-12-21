import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test, type Pages } from '../fixture/fixtures';
import { basePage } from '../pages/base-page';
import { ConstantsLib as c } from '../utility-helper/constants-lib';

export const { Given, When, Then } = createBdd(test);

//**************************************************************************************************************************************************************************//
//********************************************************************  Journey Test start from here ***********************************************************************//
//**************************************************************************************************************************************************************************//

Given('I visit the EPP page', async ({ pages }) => {
  await pages.eppWhatTypeOfApplicationDoYouNeedToMakeHomePage.openEPPPage();
});

When('I fill out my answers to the EPP questionnaire for {string}', async ({ pages }, description: string) => {
  switch (description) {
    case 'T1: Apply for a new licence - all answers no':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'No', 'shotgun', 'No', 'refused', 'No');
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('No');
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'No', 'received-treatment', 'No');
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('No');
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('No');
      break;
    case 'T2: Apply for a new licence - EU passport':
    case 'T11: Apply for a new licence - EU passport - payment':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.eppOtherNamesPage.completeOtherNamesPage(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.eppOtherNamesSummaryPage.completeOtherNamesSummaryPage();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.eppOtherNationalitiesPage.completeOtherNationalitiesPage(c.NATIONALITY_FRANCE);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.eppUploadPassportNewPage.completeUploadPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.completeUploadCertificateOfGoodConductOptionalNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'Yes', 'shotgun', 'Yes', 'refused', 'Yes');
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceFirearmRefusedPage(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceShotGunRefusedPage(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.clickContinueButton();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('Yes');
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.clickContinueButton();
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'Yes', 'received-treatment', 'Yes');
      await pages.eppUploadYourMedicalFormOptionalPage.completeUploadYourMedicalFormOptionalPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('Yes');
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Nitric acid above 3% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in other address', 'Use in uk address', c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('Yes');
      await pages.eppPoisonsPage.completePoisonsPage('Barium salts');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in other address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      if (description.endsWith('- payment')) {
        await pages.eppDeclarationNewPage.clickCheckBoxNewApp();
      }
      break;
    case 'T3: Apply for a new licence - UK driving licence':
    case 'T12: Apply for a new licence - UK driving licence - payment':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppUploadUKDrivingLicenceNewPage.completeUploadUKDrivingLicenceNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'No', 'shotgun', 'No', 'refused', 'No');
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('No');
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'No', 'received-treatment', 'No');
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('No');
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('Yes');
      await pages.eppPoisonsPage.completePoisonsPage('Calcium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in uk address', 'Use poison in uk address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      if (description.endsWith('- payment')) {
        await pages.eppDeclarationNewPage.clickCheckBoxNewApp();
      }
      break;
    case 'T4: Renew a licence - British passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'Yes', 'shotgun', 'No', 'refused', 'No');
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('Yes');
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.reviewSummaryContinue();
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'No', 'received-treatment', 'No');
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('Yes');
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Sodium perchlorate above 40% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in uk address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('No');
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      break;
    case 'T5: Renew a licence - EU passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.eppOtherNamesPage.completeOtherNamesPage(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.eppOtherNamesSummaryPage.completeOtherNamesSummaryPage();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Female', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.eppUploadPassportNewPage.completeUploadPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.completeUploadCertificateOfGoodConductOptionalNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'No', 'shotgun', 'Yes', 'refused', 'Yes');
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceFirearmRefusedPage(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceShotGunRefusedPage(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.revokedLicenceHistory();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('No');
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'Yes', 'received-treatment', 'Yes');
      await pages.eppUploadYourMedicalFormOptionalPage.completeUploadYourMedicalFormOptionalPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('No');
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('Yes');
      await pages.eppPoisonsPage.completePoisonsPage('Magnesium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in uk address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('British passport', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      break;
    case 'T6: Amend a licence - multiple changes':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(c.YES);
      await pages.eppWhatIsYourNewNameAmendPage.answerYourNewName(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, c.NEW_NAME_DATE_DAY, c.NEW_NAME_DATE_MONTH, c.NEW_NAME_DATE_YEAR);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.completeWhatIsYourNewAddressAmendPage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.completeUploadProofOfAddressAmendPage(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage('Yes');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.completeRegulatedExplosivesPrecursorsAmendPage('Yes');
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Sodium perchlorate above 40% (weight by weight)');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in uk address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.completeRegulatedPoisonsAmendPage('Yes');
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.completePoisonsPage('Bromomethane');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in uk address', 'Use poison in other address', c.OTHER_ADDRESS);
            await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.completeCountersignatoryDetailsAmendPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.completeCountersignatoryAddressAmendPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.completeCountersignatorysContactDetailsAmendPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.completeWhatIsYourCountersignatorysIdentityDocumentAmendPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersAmendPage.completeCheckYourAnswersAmendPage();
      await pages.eppDeclarationAmendPage.completeDeclarationAmendPage();
      break;
    case 'T7: Amend a licence - address only':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(c.NO);
      await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.completeWhatIsYourNewAddressAmendPage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.completeUploadProofOfAddressAmendPage(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage('No');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.completeRegulatedExplosivesPrecursorsAmendPage('No');
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('N/A');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in other address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.completeRegulatedPoisonsAmendPage('No');
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.completePoisonsPage('Mercury and its compounds');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in uk address', c.OTHER_ADDRESS);
            await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.completeCountersignatoryDetailsAmendPage(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.completeCountersignatoryAddressAmendPage(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.completeCountersignatorysContactDetailsAmendPage(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.completeWhatIsYourCountersignatorysIdentityDocumentAmendPage('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersAmendPage.completeCheckYourAnswersAmendPage();
      await pages.eppDeclarationAmendPage.completeDeclarationAmendPage();
      break;
    case 'T8: Replace a licence - stolen':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.licenceWasStolen();
      await pages.eppHaveYouReportedTheTheftToThePolicePage.answerYesReportedTheft(c.YES);
      await pages.eppCrimeReportDetailsPage.answerCrimeDetails(c.CRIME_POLICE_FORCE, c.CRIME_NUMBER);
      await pages.eppEnterYourLicenceNumberReplacePage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.answerYesHaveDetailsChanged(c.YES);
      await pages.eppAmendLicenceDetailsPage.answerYesLicenceDetails(c.YES);
      await pages.eppWhatIsYourNewNameReplacePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, c.NEW_NAME_DATE_DAY, c.NEW_NAME_DATE_MONTH, c.NEW_NAME_DATE_YEAR);
      await pages.eppWhichIdentityDocumentDoYouWantToUseReplacePage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.eppUploadPassportReplacePage.answerEUPassport(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalReplacePage.answerCertificateOfGoodConduct(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInHomeAddressReplacePage.answerYesChangeInHomeAddress(c.YES);
      await pages.eppWhatIsYourNewAddressReplacePage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressReplacePage.answerProofOfAddress(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInSubstancesReplacePage.answerYesChangeInSubstances(c.YES);
      await pages.eppRegulatedExplosivesPrecursorsReplacePage.answerYesAmendEPRep(c.YES);
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Nitromethane above 30% (weight by weight)');
      await pages.eppNitromethaneAbove30WeightByWeightPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.eppNitromethaneAbove30WeightByWeightPage.storeInUkAddress();
      await pages.eppNitromethaneAbove30WeightByWeightPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceReplacePage.explosiveAndPrecursorsSummaryRep();
      await pages.eppExplosivesPrecursorsOnYourLicenceReplacePage.clickContinueButton();
      await pages.eppRegulatedPoisonsReplacePage.answerYesRegulatedPoison(c.YES);
      await pages.eppPoisonsPage.completePoisonsPage('Thallium and its salts');
      await pages.eppThalliumAndItsSaltsPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.eppThalliumAndItsSaltsPage.storeInUkAddress();
      await pages.eppThalliumAndItsSaltsPage.useOtherAddress(c.POISON_USE_OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceReplacePage.PoisonOnLicenceSummaryRep();
      await pages.eppPoisonsOnYourLicenceReplacePage.clickContinueButton();
      await pages.eppCountersignatoryDetailsReplacePage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressReplacePage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsReplacePage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentReplacePage.selectCounterSignatoryIdentityDocument('British passport', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T9: Replace a licence - lost':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.licenceIsLost();
      await pages.eppEnterYourLicenceNumberReplacePage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.answerNoHaveDetailsChanged(c.NO);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T10: Replace a licence - damaged':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.licenceIsDamaged();
      await pages.eppEnterYourLicenceNumberReplacePage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.answerYesHaveDetailsChanged(c.YES);
      await pages.eppAmendLicenceDetailsPage.answerNoLicenceDetails(c.NO);
      await pages.eppChangeInHomeAddressReplacePage.answerYesChangeInHomeAddress(c.YES);
      await pages.eppWhatIsYourNewAddressReplacePage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressReplacePage.answerProofOfAddress(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInSubstancesReplacePage.answerNoChangeInSubstances(c.NO);
      await pages.eppCountersignatoryDetailsReplacePage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressReplacePage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsReplacePage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentReplacePage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T13: Renew a licence - all answers no':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'X or other', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.eppOtherNationalitiesPage.completeOtherNationalitiesPage(c.NATIONALITY_FRANCE);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppUploadUKDrivingLicenceNewPage.completeUploadUKDrivingLicenceNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'Yes', 'shotgun', 'No', 'refused', 'No');
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage('No');
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'Yes', 'received-treatment', 'No');
      await pages.eppYourMedicalHistoryPage.clickContinueButton();
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage('No');
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage('No');
      break;
    default:
      throw new Error(`Invalid EPP questionnaire description: ${description}`);
  }
});

Then('I see the EPP result {string}', async ({ pages, page }, expectedResult: string) => {
  switch (expectedResult) {
    case 'New licence not required': {
      const title = await pages.eppYouDoNotNeedToApplyForALicenceNewPage.expectedPageTitle();
      await expect(pages.eppYouDoNotNeedToApplyForALicenceNewPage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    case 'Renew licence not required': {
      const title = await pages.eppYouDoNotNeedToApplyForALicenceRenewPage.expectedPageTitle();
      await expect(pages.eppYouDoNotNeedToApplyForALicenceRenewPage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    case 'Amendment form submitted': {
      const title = await pages.eppAmendmentSubmittedPage.expectedPageTitle();
      await expect(pages.eppAmendmentSubmittedPage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    default:
      await expect(page.locator('h1').first()).toContainText(expectedResult);
  }
});
