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
  const title = await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.expectedPageTitle();
  await expect(pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.page.locator('h1').first()).toHaveText(title);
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
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerNoCriminalQuestions();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('No');
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('No');
      break;
    case 'T2: Apply for a new licence - EU passport':
    case 'T11: Apply for a new licence - EU passport - payment':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.eppOtherNamesPage.answerOtherNameDetails(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.eppOtherNamesSummaryPage.answerOtherNamesSummary();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.eppOtherNationalitiesPage.answerOtherNationalitiesQuestions(c.NATIONALITY_FRANCE);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.eppUploadPassportNewPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'Yes');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'Yes');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'Yes');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppAddARefusedOrRevokedLicencePage.reasonAndDateFirearmRefused(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.reasonAndDateShotGunRefused(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.revokedLicenceHistory();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerYesCriminalQuestions();
      await pages.eppAddCriminalRecordEntryPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.reviewSummaryContinue();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'Yes');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppUploadYourMedicalFormOptionalPage.uploadMedicalFormEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('Yes');
      await pages.eppExplosivesPrecursorsPage.selectPrecursorFromList('Nitric acid above 3% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.useUkAddress();
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.clickContinueButton();
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.explosiveAndPrecursorsSummary();
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.eppPoisonsPage.selectPoisonFromList('Barium salts');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.usePoisonOtherAddress(c.POISON_USE_OTHER_ADDRESS);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
      await pages.eppPoisonsOnYourLicenceNewPage.PoisonOnLicenceSummary();
      await pages.eppCountersignatoryDetailsNewPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.newAppSummaryPage();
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
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppUploadUKDrivingLicenceNewPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerNoCriminalQuestions();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('No');
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.eppPoisonsPage.selectPoisonFromList('Calcium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.storePoisonInUkAddress();
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.usePoisonUkAddress();
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
      await pages.eppPoisonsOnYourLicenceNewPage.PoisonOnLicenceSummary();
      await pages.eppCountersignatoryDetailsNewPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.newAppSummaryPage();
      if (description.endsWith('- payment')) {
        await pages.eppDeclarationNewPage.clickCheckBoxNewApp();
      }
      break;
    case 'T4: Renew a licence - British passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'Yes');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerYesCriminalQuestions();
      await pages.eppAddCriminalRecordEntryPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.addAnotherCriminalRecord();
      await pages.eppAddCriminalRecordEntryPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.eppYourCriminalRecordPage.reviewSummaryContinue();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('Yes');
      await pages.eppExplosivesPrecursorsPage.selectPrecursorFromList('Sodium perchlorate above 40% (weight by weight)');
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.storeInUkAddress();
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
      await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.clickContinueButton();
      await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.explosiveAndPrecursorsSummary();
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('No');
      await pages.eppCountersignatoryDetailsNewPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.newAppSummaryPage();
      break;
    case 'T5: Renew a licence - EU passport':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.eppEnterYourLicenceNumberRenewPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.eppOtherNamesPage.answerOtherNameDetails(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.eppOtherNamesSummaryPage.answerOtherNamesSummary();
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Female', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.eppUploadPassportNewPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppUploadCertificateOfGoodConductOptionalNewPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'Yes');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'Yes');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppAddARefusedOrRevokedLicencePage.reasonAndDateFirearmRefused(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.addAnotherRefusal();
      await pages.eppAddARefusedOrRevokedLicencePage.reasonAndDateShotGunRefused(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.eppRevokedOrRefusedLicenceHistoryPage.revokedLicenceHistory();
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerNoCriminalQuestions();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'Yes');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppUploadYourMedicalFormOptionalPage.uploadMedicalFormEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('No');
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.eppPoisonsPage.selectPoisonFromList('Magnesium phosphide');
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.usePoisonUkAddress();
      await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
      await pages.eppPoisonsOnYourLicenceNewPage.PoisonOnLicenceSummary();
      await pages.eppCountersignatoryDetailsNewPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressNewPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsNewPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.selectCounterSignatoryIdentityDocument('British passport', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersNewPage.newAppSummaryPage();
      break;
    case 'T6: Amend a licence - multiple changes':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.enterLicenceNumberToAmend(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.answerDobLicence(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.homeAddressAmendLicence(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.whatAreYourContactDetailsAmend(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.eppAmendYourLicencePage.answerYesAmendLicenceDetails(c.YES);
      await pages.eppWhatIsYourNewNameAmendPage.answerYourNewName(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, c.NEW_NAME_DATE_DAY, c.NEW_NAME_DATE_MONTH, c.NEW_NAME_DATE_YEAR);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.eppUploadBritishPassportNewPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppChangeInHomeAddressAmendPage.answerYesAmendHomeAddressOnLicence(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.answerNeedToAmendSubstance('Yes');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.answerNeedToAmendExplosivePrecursors('Yes');
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.selectPrecursorFromList('Sodium perchlorate above 40% (weight by weight)');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.storeInUkAddress();
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.clickContinueButton();
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.explosiveAndPrecursorsSummary();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.answerNeedToAmendPoison('Yes');
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.selectPoisonFromList('Bromomethane');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.storePoisonInUkAddress();
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.usePoisonOtherAddress(c.POISON_USE_OTHER_ADDRESS);
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
            await pages.eppPoisonsOnYourLicenceNewPage.PoisonOnLicenceSummary();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.answerCounterSignatoryDetailsAmendLicence(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.answerCounterSignatoryAddressAmendLicence(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.answerCounterSignatoryContactDetailsAmendLicence(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersAmendPage.checkYourAnswers();
      await pages.eppDeclarationAmendPage.answerDeclarationAmendLicence();
      break;
    case 'T7: Amend a licence - address only':
      await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.eppEnterYourLicenceNumberAmendPage.enterLicenceNumberToAmend(c.LICENCE_NUMBER);
      await pages.eppWhatIsYourNameOnTheLicenceAmendPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.eppWhatIsYourDateOfBirthAmendPage.answerDobLicence(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.eppWhatIsYourHomeAddressAmendPage.homeAddressAmendLicence(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.eppWhatAreYourContactDetailsAmendPage.whatAreYourContactDetailsAmend(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.eppAmendYourLicencePage.answerNoAmendLicenceDetails(c.NO);
      await pages.eppChangeInHomeAddressAmendPage.answerYesAmendHomeAddressOnLicence(c.YES);
      await pages.eppWhatIsYourNewAddressAmendPage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.eppUploadProofOfAddressAmendPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.eppChangeInSubstancesAmendPage.answerNeedToAmendSubstance('No');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.eppRegulatedExplosivesPrecursorsAmendPage.answerNeedToAmendExplosivePrecursors('No');
          if (shouldAmendExplosivePrecursors) {
            await pages.eppExplosivesPrecursorsPage.selectPrecursorFromList('N/A');
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
            await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.clickContinueButton();
            await pages.eppExplosivesPrecursorsOnYourLicenceNewPage.explosiveAndPrecursorsSummary();
          }
          const shouldAmendPoisons = await pages.eppRegulatedPoisonsAmendPage.answerNeedToAmendPoison('No');
          if (shouldAmendPoisons) {
            await pages.eppPoisonsPage.selectPoisonFromList('Mercury and its compounds');
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.usePoisonUkAddress();
            await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
            await pages.eppPoisonsOnYourLicenceNewPage.PoisonOnLicenceSummary();
          }
        }
      }
      await pages.eppCountersignatoryDetailsAmendPage.answerCounterSignatoryDetailsAmendLicence(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.eppCountersignatoryAddressAmendPage.answerCounterSignatoryAddressAmendLicence(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.eppCountersignatorysContactDetailsAmendPage.answerCounterSignatoryContactDetailsAmendLicence(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppCheckYourAnswersAmendPage.checkYourAnswers();
      await pages.eppDeclarationAmendPage.answerDeclarationAmendLicence();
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
      await pages.eppExplosivesPrecursorsPage.selectPrecursorFromList('Nitromethane above 30% (weight by weight)');
      await pages.eppNitromethaneAbove30WeightByWeightPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.eppNitromethaneAbove30WeightByWeightPage.storeInUkAddress();
      await pages.eppNitromethaneAbove30WeightByWeightPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
      await pages.eppExplosivesPrecursorsOnYourLicenceReplacePage.explosiveAndPrecursorsSummaryRep();
      await basePage.clickContinueOn(pages.eppExplosivesPrecursorsOnYourLicenceReplacePage.page);
      await pages.eppRegulatedPoisonsReplacePage.answerYesRegulatedPoison(c.YES);
      await pages.eppPoisonsPage.selectPoisonFromList('Thallium and its salts');
      await pages.eppThalliumAndItsSaltsPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.eppThalliumAndItsSaltsPage.storeInUkAddress();
      await pages.eppThalliumAndItsSaltsPage.useOtherAddress(c.POISON_USE_OTHER_ADDRESS);
      await pages.eppPoisonsOnYourLicenceReplacePage.PoisonOnLicenceSummaryRep();
      await basePage.clickContinueOn(pages.eppPoisonsOnYourLicenceReplacePage.page);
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
      await pages.eppEnterYourLicenceNumberRenewPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.eppYourNamePage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.eppYourDetailsPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'X or other', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.eppOtherNationalitiesPage.answerOtherNationalitiesQuestions(c.NATIONALITY_FRANCE);
      if (await pages.eppWhatIsYourHomeAddressNewPage.line1Input.isVisible().catch(() => true)) {
        await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.eppPreviousAddressesForLast5YearsPage.answerSummaryForPreviousAddress();
      await pages.eppUploadProofOfAddressNewPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppWhatAreYourContactDetailsNewPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.eppUploadUKDrivingLicenceNewPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.eppOtherLicencesPage.selectOtherLicences('firearms', 'Yes');
      await pages.eppOtherLicencesPage.selectOtherLicences('shotgun', 'No');
      await pages.eppOtherLicencesPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.eppOtherLicencesPage.page);
      await pages.eppCriminalRecordsWarningsAndCautionsPage.answerNoCriminalQuestions();
      await pages.eppMedicalDeclarationPage.MedicalDeclareEpp();
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.eppYourMedicalHistoryPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.eppYourMedicalHistoryPage.page);
      await pages.eppYourDoctorsContactDetailsPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.eppRegulatedExplosivesPrecursorsNewPage.selectRegulatedEPRadioButton('No');
      await pages.eppRegulatedPoisonsNewPage.selectRegulatedPoisonRadioButton('No');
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
