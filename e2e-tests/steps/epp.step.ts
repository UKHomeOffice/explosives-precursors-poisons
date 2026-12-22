import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test, type Pages } from '../fixture/fixtures';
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
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NO);
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.NO, 'Male', c.HEIGHT, c.OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.UK_PASSPORT_NO);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.NO, 'shotgun', c.NO, 'refused', c.NO);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.NO);
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.NO, 'received-treatment', c.NO);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.NO);
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.NO);
      break;
    case 'T2: Apply for a new licence - EU passport':
    case 'T11: Apply for a new licence - EU passport - payment':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.YES);
      await pages.eppOtherNamesPage.completeOtherNamesPage(c.OTHER_NAME_TITLE, c.OTHER_FIRST_NAME, c.OTHER_MIDDLE_NAME, c.OTHER_LAST_NAME, c.OTHER_START_DAY, c.OTHER_START_MONTH, c.OTHER_START_YEAR);
      await pages.eppOtherNamesSummaryPage.completeOtherNamesSummaryPage();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.YES, 'Male', c.HEIGHT, c.OCCUPATION);
      await pages.eppOtherNationalitiesPage.completeOtherNationalitiesPage(c.NATIONALITY);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocEU(c.EU_PASSPORT_NO);
      await pages.eppUploadPassportNewPage.completeUploadPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.completeUploadCertificateOfGoodConductOptionalNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.YES, 'shotgun', c.YES, 'refused', c.YES);
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceFirearmRefusedPage(c.REFUSED_REASON, c.REFUSED_FIREARM_DAY, c.REFUSED_FIREARM_MONTH, c.REFUSED_FIREARM_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceShotGunRefusedPage(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DAY, c.REFUSED_SHOTGUN_MONTH, c.REFUSED_SHOTGUN_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.clickContinueButton();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.YES);
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DAY, c.CRIMINAL_MONTH, c.CRIMINAL_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DAY, c.CRIMINAL_MONTH, c.CRIMINAL_YEAR);
      await pages.eppYourCriminalRecordPage.clickContinueButton();
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.YES, 'received-treatment', c.YES);
      await pages.eppUploadYourMedicalFormOptionalPage.completeUploadYourMedicalFormOptionalPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.YES);
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Nitric acid above 3% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in other address', 'Use in uk address', c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.YES);
      await pages.eppPoisonsPage.completePoisonsPage('Barium salts');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in other address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      if (description.endsWith('- payment')) {
        await pages.eppDeclarationNewPage.clickCheckBoxNewApp();
      }
      break;
    case 'T3: Apply for a new licence - UK driving licence':
    case 'T12: Apply for a new licence - UK driving licence - payment':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NO);
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.NO, 'Male', c.HEIGHT, c.OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityUKDrivingLicence(c.UK_DRIVING_LICENCE_NO);
      await pages.eppUploadUKDrivingLicenceNewPage.completeUploadUKDrivingLicenceNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.NO, 'shotgun', c.NO, 'refused', c.NO);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.NO);
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.NO, 'received-treatment', c.NO);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.NO);
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.YES);
      await pages.eppPoisonsPage.completePoisonsPage('Calcium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in uk address', 'Use poison in uk address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('UK driving licence', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      if (description.endsWith('- payment')) {
        await pages.eppDeclarationNewPage.clickCheckBoxNewApp();
      }
      break;
    case 'T4: Renew a licence - British passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NO);
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.NO, 'Male', c.HEIGHT, c.OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.UK_PASSPORT_NO);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.YES, 'shotgun', c.NO, 'refused', c.NO);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.YES);
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DAY, c.CRIMINAL_MONTH, c.CRIMINAL_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DAY, c.CRIMINAL_MONTH, c.CRIMINAL_YEAR);
      await pages.eppYourCriminalRecordPage.reviewSummaryContinue();
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.NO, 'received-treatment', c.NO);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.YES);
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Sodium perchlorate above 40% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in uk address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.NO);
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      break;
    case 'T5: Renew a licence - EU passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.YES);
      await pages.eppOtherNamesPage.completeOtherNamesPage(c.OTHER_NAME_TITLE, c.OTHER_FIRST_NAME, c.OTHER_MIDDLE_NAME, c.OTHER_LAST_NAME, c.OTHER_START_DAY, c.OTHER_START_MONTH, c.OTHER_START_YEAR);
      await pages.eppOtherNamesSummaryPage.completeOtherNamesSummaryPage();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.NO, 'Female', c.HEIGHT, c.OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocEU(c.EU_PASSPORT_NO);
      await pages.eppUploadPassportNewPage.completeUploadPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.completeUploadCertificateOfGoodConductOptionalNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.NO, 'shotgun', c.YES, 'refused', c.YES);
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceFirearmRefusedPage(c.REFUSED_REASON, c.REFUSED_FIREARM_DAY, c.REFUSED_FIREARM_MONTH, c.REFUSED_FIREARM_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceShotGunRefusedPage(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DAY, c.REFUSED_SHOTGUN_MONTH, c.REFUSED_SHOTGUN_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.revokedLicenceHistory();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.NO);
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.YES, 'received-treatment', c.YES);
      await pages.eppUploadYourMedicalFormOptionalPage.completeUploadYourMedicalFormOptionalPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.NO);
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.YES);
      await pages.eppPoisonsPage.completePoisonsPage('Magnesium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in uk address', c.OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
      await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage('British passport', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersNewPage.completeCheckYourAnswersNewPage();
      break;
    case 'T6: Amend a licence - multiple changes':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(c.SECONDARY_PHONE, c.SECONDARY_EMAIL);
      await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(c.YES);
      await pages.eppWhatIsYourNewNameAmendPage.completeWhatIsYourNewNameAmendPage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NEW_NAME_DAY, c.NEW_NAME_MONTH, c.NEW_NAME_YEAR);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(c.UK_PASSPORT_NO);
      await pages.eppUploadBritishPassportNewPage.completeUploadBritishPassportNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.completeWhatIsYourNewAddressAmendPage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DAY, c.NEW_ADDRESS_MONTH, c.NEW_ADDRESS_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.completeUploadProofOfAddressAmendPage(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage(c.YES);
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.completeRegulatedExplosivesPrecursorsAmendPage(c.YES);
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Sodium perchlorate above 40% (weight by weight)');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in uk address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.completeRegulatedPoisonsAmendPage(c.YES);
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.completePoisonsPage('Bromomethane');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in uk address', 'Use poison in other address', c.OTHER_ADDRESS);
            await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.completeCountersignatoryDetailsAmendPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.completeCountersignatoryAddressAmendPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.completeCountersignatorysContactDetailsAmendPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.completeWhatIsYourCountersignatorysIdentityDocumentAmendPage('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersAmendPage.completeCheckYourAnswersAmendPage();
      await pages.eppDeclarationAmendPage.completeDeclarationAmendPage();
      break;
    case 'T7: Amend a licence - address only':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(c.SECONDARY_PHONE, c.SECONDARY_EMAIL);
      await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(c.NO);
      await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.completeWhatIsYourNewAddressAmendPage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DAY, c.NEW_ADDRESS_MONTH, c.NEW_ADDRESS_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.completeUploadProofOfAddressAmendPage(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage(c.NO);
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.completeRegulatedExplosivesPrecursorsAmendPage(c.NO);
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('N/A');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'Store in other address', 'Use in other address', c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.completeExplosivesPrecursorsOnYourLicenceNewPage();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.completeRegulatedPoisonsAmendPage(c.NO);
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.completePoisonsPage('Mercury and its compounds');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'Store poison in other address', 'Use poison in uk address', c.OTHER_ADDRESS);
            await pages.eppPoisonsOnYourLicenceNewPage.completePoisonsOnYourLicenceNewPage();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.completeCountersignatoryDetailsAmendPage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.completeCountersignatoryAddressAmendPage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.completeCountersignatorysContactDetailsAmendPage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.completeWhatIsYourCountersignatorysIdentityDocumentAmendPage('UK driving licence', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersAmendPage.completeCheckYourAnswersAmendPage();
      await pages.eppDeclarationAmendPage.completeDeclarationAmendPage();
      break;
    case 'T8: Replace a licence - stolen':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.completeWhyDoYouNeedAReplacementLicencePage('Licence was stolen');
      await pages.eppHaveYouReportedTheTheftToThePolicePage.completeHaveYouReportedTheTheftToThePolicePage(c.YES);
      await pages.eppCrimeReportDetailsPage.completeCrimeReportDetailsPage(c.CRIME_POLICE_FORCE, c.CRIME_NUMBER);
      await pages.eppEnterYourLicenceNumberReplacePage.completeEnterYourLicenceNumberReplacePage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.completeWhatIsYourNameOnTheLicenceReplacePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.completeWhatIsYourDateOfBirthReplacePage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.completeWhatIsYourHomeAddressReplacePage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.completeWhatAreYourContactDetailsReplacePage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.completeHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(c.YES);
      await pages.eppAmendLicenceDetailsPage.completeAmendLicenceDetailsPage(c.YES);
      await pages.eppWhatIsYourNewNameReplacePage.completeWhatIsYourNewNameReplacePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NEW_NAME_DAY, c.NEW_NAME_MONTH, c.NEW_NAME_YEAR);
      await pages.eppWhichIdentityDocumentDoYouWantToUseReplacePage.completeWhichIdentityDocumentDoYouWantToUseReplacePageEUPassport(c.EU_PASSPORT_NO);
      await pages.eppUploadPassportReplacePage.completeUploadPassportReplacePage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalReplacePage.completeUploadCertificateOfGoodConductOptionalReplacePage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInHomeAddressReplacePage.completeChangeInHomeAddressReplacePage(c.YES);
      await pages.eppWhatIsYourNewAddressReplacePage.completeWhatIsYourNewAddressReplacePage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DAY, c.NEW_ADDRESS_MONTH, c.NEW_ADDRESS_YEAR);
      await pages.eppUploadProofOfAddressReplacePage.completeUploadProofOfAddressReplacePage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInSubstancesReplacePage.completeChangeInSubstancesReplacePage(c.YES);
      await pages.eppRegulatedExplosivesPrecursorsReplacePage.completeRegulatedExplosivesPrecursorsReplacePage(c.YES);
      await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage('Nitromethane above 30% (weight by weight)');
      await pages.eppNitromethaneAbove30WeightByWeightPage.completeNitromethaneAbove30WeightByWeightPage(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION, 'store in uk address', 'use in other address', c.OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceReplacePage.explosiveAndPrecursorsSummaryRep();
      await pages.eppRegulatedPoisonsReplacePage.completeRegulatedPoisonsReplacePage(c.YES);
      await pages.eppPoisonsPage.completePoisonsPage('Thallium and its salts');
      await pages.eppThalliumAndItsSaltsPage.completeThalliumAndItsSaltsPage(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION, 'store in uk address', 'use in other address', c.POISON_USE_OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceReplacePage.PoisonOnLicenceSummaryRep();
      await pages.eppCountersignatoryDetailsReplacePage.completeCountersignatoryDetailsReplacePage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressReplacePage.completeCountersignatoryAddressReplacePage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsReplacePage.completeCountersignatorysContactDetailsReplacePage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentReplacePage.completeWhatIsYourCountersignatorysIdentityDocumentReplacePage('British passport', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T9: Replace a licence - lost':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.completeWhyDoYouNeedAReplacementLicencePage('Licence is lost');
      await pages.eppEnterYourLicenceNumberReplacePage.completeEnterYourLicenceNumberReplacePage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.completeWhatIsYourNameOnTheLicenceReplacePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.completeWhatIsYourDateOfBirthReplacePage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.completeWhatIsYourHomeAddressReplacePage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.completeWhatAreYourContactDetailsReplacePage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.completeHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(c.NO);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T10: Replace a licence - damaged':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.eppWhyDoYouNeedAReplacementLicencePage.completeWhyDoYouNeedAReplacementLicencePage('Licence is damaged');
      await pages.eppEnterYourLicenceNumberReplacePage.completeEnterYourLicenceNumberReplacePage(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceReplacePage.completeWhatIsYourNameOnTheLicenceReplacePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthReplacePage.completeWhatIsYourDateOfBirthReplacePage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressReplacePage.completeWhatIsYourHomeAddressReplacePage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsReplacePage.completeWhatAreYourContactDetailsReplacePage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.completeHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(c.YES);
      await pages.eppAmendLicenceDetailsPage.completeAmendLicenceDetailsPage(c.NO);
      await pages.eppChangeInHomeAddressReplacePage.completeChangeInHomeAddressReplacePage(c.YES);
      await pages.eppWhatIsYourNewAddressReplacePage.completeWhatIsYourNewAddressReplacePage(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DAY, c.NEW_ADDRESS_MONTH, c.NEW_ADDRESS_YEAR);
      await pages.eppUploadProofOfAddressReplacePage.completeUploadProofOfAddressReplacePage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInSubstancesReplacePage.completeChangeInSubstancesReplacePage(c.NO);
      await pages.eppCountersignatoryDetailsReplacePage.completeCountersignatoryDetailsReplacePage(c.TITLE_MR, c.FIRST_NAME, c.MIDDLE_NAME, c.LAST_NAME, c.KNOWN_FOR_3YR, c.COUNTER_KNOWN_HOW, c.COUNTER_OCCUPATION);
      await pages.eppCountersignatoryAddressReplacePage.completeCountersignatoryAddressReplacePage(c.COUNTER_ADDRESS_LINE_1, c.COUNTER_ADDRESS_LINE_2, c.COUNTER_CITY, c.COUNTER_POSTCODE);
      await pages.eppCountersignatorysContactDetailsReplacePage.completeCountersignatorysContactDetailsReplacePage(c.SECONDARY_PHONE, c.COUNTER_EMAIL);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentReplacePage.completeWhatIsYourCountersignatorysIdentityDocumentReplacePage('UK driving licence', c.UK_PASSPORT_NO, c.EU_PASSPORT_NO, c.UK_DRIVING_LICENCE_NO);
      await pages.eppCheckYourAnswersReplacePage.replaceCheckYouAnswers();
      break;
    case 'T13: Renew a licence - all answers no':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME, c.NO);
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.YES, 'X or other', c.HEIGHT, c.OCCUPATION);
      await pages.eppOtherNationalitiesPage.completeOtherNationalitiesPage(c.NATIONALITY);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DAY, c.HOME_ADDRESS_MONTH, c.HOME_ADDRESS_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREV_ADDRESS_LINE_1, c.PREV_ADDRESS_LINE_2, c.PREV_ADDRESS_CITY, c.PREV_ADDRESS_COUNTY, c.PREV_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREV_ADDRESS_DAY, c.PREV_ADDRESS_MONTH, c.PREV_ADDRESS_YEAR);
      }
      await pages.eppUploadProofOfAddressNewPage.completeUploadProofOfAddressNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityUKDrivingLicence(c.UK_DRIVING_LICENCE_NO);
      await pages.eppUploadUKDrivingLicenceNewPage.completeUploadUKDrivingLicenceNewPage(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.YES, 'shotgun', c.NO, 'refused', c.NO);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(c.NO);
      await pages.eppMedicalDeclarationPage.completeMedicalDeclarationPage('I have read and agree to this medical declaration');
      await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.YES, 'received-treatment', c.NO);
      await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(c.NO);
      await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(c.NO);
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
