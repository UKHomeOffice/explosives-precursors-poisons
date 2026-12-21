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
  await pages.homePageEppPage.openEPPPage();
  const title = await pages.whatTypeOfApplicationPage.expectedPageTitle();
  await expect(pages.whatTypeOfApplicationPage.page.locator('h1').first()).toHaveText(title);
});

When('I fill out my answers to the EPP questionnaire for {string}', async ({ pages }, description: string) => {
  switch (description) {
    case 'T1: Apply for a new licence - all answers no':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.uploadBritishPassportEppNLPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.criminalRecordWarningsEppNLPage.answerNoCriminalQuestions();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('No');
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('No');
      break;
    case 'T2: Apply for a new licence - EU passport':
    case 'T11: Apply for a new licence - EU passport - payment':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.otherNamesPageNLPage.answerOtherNameDetails(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.otherNamesSummaryPageNLPage.answerOtherNamesSummary();
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.otherNationalitiesEppNLPage.answerOtherNationalitiesQuestions(c.NATIONALITY_FRANCE);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.uploadEUPassportEvidenceEppNLPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.uploadCertificateOfConductEppNLPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'Yes');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'Yes');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'Yes');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateFirearmRefused(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.refusedLicenceHistoryEppNLPage.addAnotherRefusal();
      await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateShotGunRefused(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.refusedLicenceHistoryEppNLPage.revokedLicenceHistory();
      await pages.criminalRecordWarningsEppNLPage.answerYesCriminalQuestions();
      await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.criminalRecordSummaryEppNLPage.addAnotherCriminalRecord();
      await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.criminalRecordSummaryEppNLPage.reviewSummaryContinue();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'Yes');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.uploadMedicalFormEppNLPage.uploadMedicalFormEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('Yes');
      await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList('Nitric acid above 3% (weight by weight)');
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useUkAddress();
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.clickContinueButton();
      await pages.explosivesPrecursorSummaryNLPage.explosiveAndPrecursorsSummary();
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.poisonsAmendLicencePage.selectPoisonFromList('Barium salts');
      await pages.dNPPoisonEppNLPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.dNPPoisonEppNLPage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
      await pages.dNPPoisonEppNLPage.usePoisonOtherAddress(c.POISON_USE_OTHER_ADDRESS);
      await pages.dNPPoisonEppNLPage.clickContinueButton();
      await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
      await pages.counterDetailsEppNLPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressNLPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsEppNLPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsEppNLPage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
      if (description.endsWith('- payment')) {
        await pages.newAppDeclarationEppNLPage.clickCheckBoxNewApp();
      }
      break;
    case 'T3: Apply for a new licence - UK driving licence':
    case 'T12: Apply for a new licence - UK driving licence - payment':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Apply for a new licence');
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.uploadUKDrivingLicenceEvidenceEppNLPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.criminalRecordWarningsEppNLPage.answerNoCriminalQuestions();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('No');
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.poisonsAmendLicencePage.selectPoisonFromList('Calcium phosphide');
      await pages.dNPPoisonEppNLPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.dNPPoisonEppNLPage.storePoisonInUkAddress();
      await pages.dNPPoisonEppNLPage.usePoisonUkAddress();
      await pages.dNPPoisonEppNLPage.clickContinueButton();
      await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
      await pages.counterDetailsEppNLPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressNLPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsEppNLPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsEppNLPage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
      if (description.endsWith('- payment')) {
        await pages.newAppDeclarationEppNLPage.clickCheckBoxNewApp();
      }
      break;
    case 'T4: Renew a licence - British passport':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.enterYourLicenceNumberRLPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Male', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.uploadBritishPassportEppNLPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'Yes');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.criminalRecordWarningsEppNLPage.answerYesCriminalQuestions();
      await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.criminalRecordSummaryEppNLPage.addAnotherCriminalRecord();
      await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(c.OFFENCE_NAME, c.COUNTRY_ITALY, c.CRIMINAL_DATE_DAY, c.CRIMINAL_DATE_MONTH, c.CRIMINAL_DATE_YEAR);
      await pages.criminalRecordSummaryEppNLPage.reviewSummaryContinue();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'No');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('Yes');
      await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList('Sodium perchlorate above 40% (weight by weight)');
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInUkAddress();
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
      await pages.ammoniumNitrateOrAbove16NitrogenNLPage.clickContinueButton();
      await pages.explosivesPrecursorSummaryNLPage.explosiveAndPrecursorsSummary();
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('No');
      await pages.counterDetailsEppNLPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressNLPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsEppNLPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsEppNLPage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
      break;
    case 'T5: Renew a licence - EU passport':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.enterYourLicenceNumberRLPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'Yes');
      await pages.otherNamesPageNLPage.answerOtherNameDetails(c.OTHER_NAME_TITLE, c.OTHER_NAME_FIRST_NAME, c.OTHER_NAME_MIDDLE_NAME, c.OTHER_NAME_LAST_NAME, c.OTHER_NAME_START_DATE_DAY, c.OTHER_NAME_START_DATE_MONTH, c.OTHER_NAME_START_DATE_YEAR);
      await pages.otherNamesSummaryPageNLPage.answerOtherNamesSummary();
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'No', 'Female', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.uploadEUPassportEvidenceEppNLPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.uploadCertificateOfConductEppNLPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'Yes');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'Yes');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateFirearmRefused(c.REFUSED_REASON, c.REFUSED_FIREARM_DATE_DAY, c.REFUSED_FIREARM_DATE_MONTH, c.REFUSED_FIREARM_DATE_YEAR);
      await pages.refusedLicenceHistoryEppNLPage.addAnotherRefusal();
      await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateShotGunRefused(c.REFUSED_REASON, c.REFUSED_SHOTGUN_DATE_DAY, c.REFUSED_SHOTGUN_DATE_MONTH, c.REFUSED_SHOTGUN_DATE_YEAR);
      await pages.refusedLicenceHistoryEppNLPage.revokedLicenceHistory();
      await pages.criminalRecordWarningsEppNLPage.answerNoCriminalQuestions();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'Yes');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.uploadMedicalFormEppNLPage.uploadMedicalFormEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('No');
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('Yes');
      await pages.poisonsAmendLicencePage.selectPoisonFromList('Magnesium phosphide');
      await pages.dNPPoisonEppNLPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.dNPPoisonEppNLPage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
      await pages.dNPPoisonEppNLPage.usePoisonUkAddress();
      await pages.dNPPoisonEppNLPage.clickContinueButton();
      await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
      await pages.counterDetailsEppNLPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressNLPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsEppNLPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsEppNLPage.selectCounterSignatoryIdentityDocument('British passport', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
      break;
    case 'T6: Amend a licence - multiple changes':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.licenceNumberPage.enterLicenceNumberToAmend(c.LICENCE_NUMBER);
      await pages.whatIsNameOnLicencePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.dateOfBirthForLicencePage.answerDobLicence(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.whatIsYourHomeAddressAmendLicencePage.homeAddressAmendLicence(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.whatAreYourContactDetailsAmendLicencePage.whatAreYourContactDetailsAmend(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.amendLicenceDetailsPage.answerYesAmendLicenceDetails(c.YES);
      await pages.whatIsYourNewNameAmendLicencePage.answerYourNewName(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, c.NEW_NAME_DATE_DAY, c.NEW_NAME_DATE_MONTH, c.NEW_NAME_DATE_YEAR);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
      await pages.uploadBritishPassportEppNLPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.changeInHomeAddressAmendLicencePage.answerYesAmendHomeAddressOnLicence(c.YES);
      await pages.whatIsYourNewAddressAmendLicencePage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.uploadProofOfAddressAmendLicencePage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.changeInSubstanceAmendLicencePage.answerNeedToAmendSubstance('Yes');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.regulatedExplosivesPrecursorsPage.answerNeedToAmendExplosivePrecursors('Yes');
          if (shouldAmendExplosivePrecursors) {
            await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList('Sodium perchlorate above 40% (weight by weight)');
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInUkAddress();
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.clickContinueButton();
            await pages.explosivesPrecursorSummaryNLPage.explosiveAndPrecursorsSummary();
          }
          const shouldAmendPoisons = await pages.regulatedPoisonsAmendLicencePage.answerNeedToAmendPoison('Yes');
          if (shouldAmendPoisons) {
            await pages.poisonsAmendLicencePage.selectPoisonFromList('Bromomethane');
            await pages.dNPPoisonEppNLPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
            await pages.dNPPoisonEppNLPage.storePoisonInUkAddress();
            await pages.dNPPoisonEppNLPage.usePoisonOtherAddress(c.POISON_USE_OTHER_ADDRESS);
            await pages.dNPPoisonEppNLPage.clickContinueButton();
            await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
          }
        }
      }
      await pages.counterDetailsAmendLicencePage.answerCounterSignatoryDetailsAmendLicence(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressAmendLicencePage.answerCounterSignatoryAddressAmendLicence(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsAmendLicencePage.answerCounterSignatoryContactDetailsAmendLicence(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsAmendLicencePage.selectCounterSignatoryIdentityDocument('Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerAmendLicencePage.checkYourAnswers();
      await pages.declarationAmendLicencePage.answerDeclarationAmendLicence();
      break;
    case 'T7: Amend a licence - address only':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
      await pages.licenceNumberPage.enterLicenceNumberToAmend(c.LICENCE_NUMBER);
      await pages.whatIsNameOnLicencePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.dateOfBirthForLicencePage.answerDobLicence(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.whatIsYourHomeAddressAmendLicencePage.homeAddressAmendLicence(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.whatAreYourContactDetailsAmendLicencePage.whatAreYourContactDetailsAmend(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
      await pages.amendLicenceDetailsPage.answerNoAmendLicenceDetails(c.NO);
      await pages.changeInHomeAddressAmendLicencePage.answerYesAmendHomeAddressOnLicence(c.YES);
      await pages.whatIsYourNewAddressAmendLicencePage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.uploadProofOfAddressAmendLicencePage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      {
        const shouldAmendSubstance = await pages.changeInSubstanceAmendLicencePage.answerNeedToAmendSubstance('No');
        if (shouldAmendSubstance) {
          const shouldAmendExplosivePrecursors = await pages.regulatedExplosivesPrecursorsPage.answerNeedToAmendExplosivePrecursors('No');
          if (shouldAmendExplosivePrecursors) {
            await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList('N/A');
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
            await pages.ammoniumNitrateOrAbove16NitrogenNLPage.clickContinueButton();
            await pages.explosivesPrecursorSummaryNLPage.explosiveAndPrecursorsSummary();
          }
          const shouldAmendPoisons = await pages.regulatedPoisonsAmendLicencePage.answerNeedToAmendPoison('No');
          if (shouldAmendPoisons) {
            await pages.poisonsAmendLicencePage.selectPoisonFromList('Mercury and its compounds');
            await pages.dNPPoisonEppNLPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
            await pages.dNPPoisonEppNLPage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
            await pages.dNPPoisonEppNLPage.usePoisonUkAddress();
            await pages.dNPPoisonEppNLPage.clickContinueButton();
            await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
          }
        }
      }
      await pages.counterDetailsAmendLicencePage.answerCounterSignatoryDetailsAmendLicence(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressAmendLicencePage.answerCounterSignatoryAddressAmendLicence(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsAmendLicencePage.answerCounterSignatoryContactDetailsAmendLicence(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentsAmendLicencePage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswerAmendLicencePage.checkYourAnswers();
      await pages.declarationAmendLicencePage.answerDeclarationAmendLicence();
      break;
    case 'T8: Replace a licence - stolen':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.whyDoYouNeedReplacementLicenceRepPage.licenceWasStolen();
      await pages.haveYouReportedTheTheftRepPage.answerYesReportedTheft(c.YES);
      await pages.crimeReportDetailsRepPage.answerCrimeDetails(c.CRIME_POLICE_FORCE, c.CRIME_NUMBER);
      await pages.enterYourLicenceNumberRepPage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.whatIsYourNameOnTheLicenceRepPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.whatIsYourDOBRepPage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.whatIsYourHomeAddressRepPage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.whatAreYourContactDetailsRepPage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.haveAnyOfYourDetailsChangedRepPage.answerYesHaveDetailsChanged(c.YES);
      await pages.amendLicenceDetailsRepPage.answerYesLicenceDetails(c.YES);
      await pages.whatIsYourNewNameRepPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, c.NEW_NAME_DATE_DAY, c.NEW_NAME_DATE_MONTH, c.NEW_NAME_DATE_YEAR);
      await pages.whichIdentityDocumentDoYouUseRepPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
      await pages.uploadPassportRepPage.answerEUPassport(c.UPLOAD_EVIDENCE_FILE);
      await pages.uploadCertificateOfGoodConductRepPage.answerCertificateOfGoodConduct(c.UPLOAD_EVIDENCE_FILE);
      await pages.changeInHomeAddressRepPage.answerYesChangeInHomeAddress(c.YES);
      await pages.whatIsYourNewAddressRepPage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.uploadProofOfAddressRepPage.answerProofOfAddress(c.UPLOAD_EVIDENCE_FILE);
      await pages.changeInSubstancesRepPage.answerYesChangeInSubstances(c.YES);
      await pages.amendEPOnLicenceRepPage.answerYesAmendEPRep(c.YES);
      await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList('Nitromethane above 30% (weight by weight)');
      await pages.ePDetailsRepPage.answerAmmoniumNitrate(c.PRECURSOR_REASON, c.PRECURSOR_AMOUNT, c.PRECURSOR_AMOUNT_UNIT, c.PRECURSOR_CONCENTRATION);
      await pages.ePDetailsRepPage.storeInUkAddress();
      await pages.ePDetailsRepPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
      await pages.explosivesPrecursorsSummaryRepPage.explosiveAndPrecursorsSummaryRep();
      await basePage.clickContinueOn(pages.explosivesPrecursorsSummaryRepPage.page);
      await pages.regulatedPoisonsRepPage.answerYesRegulatedPoison(c.YES);
      await pages.poisonsAmendLicencePage.selectPoisonFromList('Thallium and its salts');
      await pages.poisonDetailsRepPage.answerDNP(c.POISON_REASON, c.POISON_AMOUNT, c.POISON_AMOUNT_UNIT, c.POISON_COMPOUND_OR_SALT, c.POISON_CONCENTRATION);
      await pages.poisonDetailsRepPage.storeInUkAddress();
      await pages.poisonDetailsRepPage.useOtherAddress(c.POISON_USE_OTHER_ADDRESS);
      await pages.poisonLicenceSummaryRepPage.PoisonOnLicenceSummaryRep();
      await basePage.clickContinueOn(pages.poisonLicenceSummaryRepPage.page);
      await pages.counterSignatoryDetailsRepPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressRepPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsRepPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentRepPage.selectCounterSignatoryIdentityDocument('British passport', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
      break;
    case 'T9: Replace a licence - lost':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.whyDoYouNeedReplacementLicenceRepPage.licenceIsLost();
      await pages.enterYourLicenceNumberRepPage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.whatIsYourNameOnTheLicenceRepPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.whatIsYourDOBRepPage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.whatIsYourHomeAddressRepPage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.whatAreYourContactDetailsRepPage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.haveAnyOfYourDetailsChangedRepPage.answerNoHaveDetailsChanged(c.NO);
      await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
      break;
    case 'T10: Replace a licence - damaged':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
      await pages.whyDoYouNeedReplacementLicenceRepPage.licenceIsDamaged();
      await pages.enterYourLicenceNumberRepPage.answerLicenceNumber(c.LICENCE_NUMBER);
      await pages.whatIsYourNameOnTheLicenceRepPage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
      await pages.whatIsYourDOBRepPage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
      await pages.whatIsYourHomeAddressRepPage.answerHomeAddress(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
      await pages.whatAreYourContactDetailsRepPage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.haveAnyOfYourDetailsChangedRepPage.answerYesHaveDetailsChanged(c.YES);
      await pages.amendLicenceDetailsRepPage.answerNoLicenceDetails(c.NO);
      await pages.changeInHomeAddressRepPage.answerYesChangeInHomeAddress(c.YES);
      await pages.whatIsYourNewAddressRepPage.answerNewAddress(c.NEW_ADDRESS_LINE_1, c.NEW_ADDRESS_LINE_2, c.NEW_ADDRESS_CITY, c.NEW_ADDRESS_COUNTY, c.NEW_ADDRESS_POSTCODE, c.COUNTRY_UK, c.NEW_ADDRESS_DATE_DAY, c.NEW_ADDRESS_DATE_MONTH, c.NEW_ADDRESS_DATE_YEAR);
      await pages.uploadProofOfAddressRepPage.answerProofOfAddress(c.UPLOAD_EVIDENCE_FILE);
      await pages.changeInSubstancesRepPage.answerNoChangeInSubstances(c.NO);
      await pages.counterSignatoryDetailsRepPage.answerCounterSignatoryDetails(c.TITLE_MR, c.COUNTERSIGNATORY_FIRST_NAME, c.COUNTERSIGNATORY_MIDDLE_NAME, c.COUNTERSIGNATORY_LAST_NAME, c.COUNTERSIGNATORY_KNOWN_FOR, c.COUNTERSIGNATORY_KNOWN_HOW, c.COUNTERSIGNATORY_OCCUPATION);
      await pages.counterSignatoryAddressRepPage.answerCounterSignatoryAddress(c.COUNTERSIGNATORY_ADDRESS_LINE_1, c.COUNTERSIGNATORY_ADDRESS_LINE_2, c.COUNTERSIGNATORY_CITY, c.COUNTERSIGNATORY_POSTCODE);
      await pages.counterSignatoryContactDetailsRepPage.answerCounterSignatoryContactDetails(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_COUNTERSIGNATORY);
      await pages.counterSignatoryIdentityDocumentRepPage.selectCounterSignatoryIdentityDocument('UK driving licence', c.IDENTITY_PASSPORT_UK_NUMBER, c.IDENTITY_PASSPORT_EU_NUMBER, c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
      break;
    case 'T13: Renew a licence - all answers no':
      await pages.whatTypeOfApplicationPage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Renew a licence');
      await pages.enterYourLicenceNumberRLPage.enterLicenceNumber(c.LICENCE_NUMBER);
      await pages.namePageNLPage.completeYourNamePage(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME, 'No');
      await pages.yourDetailsPageNLPage.completeYourDetailsPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR, c.APPLICANT_BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, 'Yes', 'X or other', c.APPLICANT_HEIGHT_CM, c.APPLICANT_OCCUPATION);
      await pages.otherNationalitiesEppNLPage.answerOtherNationalitiesQuestions(c.NATIONALITY_FRANCE);
      if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
        await pages.whatIsHomeAddressPageNLPage.completeWhatIsYourHomeAddressPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK, c.HOME_ADDRESS_DATE_DAY, c.HOME_ADDRESS_DATE_MONTH, c.HOME_ADDRESS_DATE_YEAR);
      } else {
        await pages.previousAddressPageNLPage.completePreviousHomeAddressPage(c.PREVIOUS_ADDRESS_LINE_1, c.PREVIOUS_ADDRESS_LINE_2, c.PREVIOUS_ADDRESS_CITY, c.PREVIOUS_ADDRESS_COUNTY, c.PREVIOUS_ADDRESS_POSTCODE, c.COUNTRY_UK, c.PREVIOUS_ADDRESS_DATE_DAY, c.PREVIOUS_ADDRESS_DATE_MONTH, c.PREVIOUS_ADDRESS_DATE_YEAR);
      }
      await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
      await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
      await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
      await pages.whichIdentityDocUseEppNLPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
      await pages.uploadUKDrivingLicenceEvidenceEppNLPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
      await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', 'Yes');
      await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', 'No');
      await pages.otherLicencesEppNLPage.selectOtherLicences('refused', 'No');
      await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);
      await pages.criminalRecordWarningsEppNLPage.answerNoCriminalQuestions();
      await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('has-seen-doctor', 'Yes');
      await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment('received-treatment', 'No');
      await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
      await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(c.DOCTOR_NAME, c.DOCTOR_ADDRESS_LINE_1, c.DOCTOR_ADDRESS_LINE_2, c.DOCTOR_CITY, c.DOCTOR_COUNTY, c.DOCTOR_POSTCODE, c.COUNTRY_UK);
      await pages.regulatedEpNLPage.selectRegulatedEPRadioButton('No');
      await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton('No');
      break;
    default:
      throw new Error(`Invalid EPP questionnaire description: ${description}`);
  }
});

Then('I see the EPP result {string}', async ({ pages, page }, expectedResult: string) => {
  switch (expectedResult) {
    case 'New licence not required': {
      const title = await pages.applicationSubmittedNewAppEppNLPage.expectedPageTitle();
      await expect(pages.applicationSubmittedNewAppEppNLPage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    case 'Renew licence not required': {
      const title = await pages.youDoNotNeedToApplyForLicencePage.expectedPageTitle();
      await expect(pages.youDoNotNeedToApplyForLicencePage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    case 'Amendment form submitted': {
      const title = await pages.amendmentSubmittedPage.expectedPageTitle();
      await expect(pages.amendmentSubmittedPage.page.locator('h1').first()).toHaveText(title);
      break;
    }
    default:
      await expect(page.locator('h1').first()).toContainText(expectedResult);
  }
});
