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
  await expect(pages.whatTypeOfApplicationPage.page).toHaveTitle(title + ' – GOV.UK');
});

When('I fill out my answers to the EPP questionnaire for {string}', async ({ pages }, description: string) => {
  switch (description) {
    case 'Apply for a new licence - all answers no':
      await visitEppApplication(pages, 'Apply for a new licence');
      await fillNewApplicationAnswers(
        pages, false, 'No', 'No', 'Male', 'British passport', 'No', 'No', 'No', 'No', 'No', 'No', 'No',
        'Hexamine', 'Home address', 'Other address', 'No',
        '2,4-dinitrophenol and its compounds including dinitrophenolate', 'Home address', 'Home address', 'British passport',
      );
      break;
    case 'Apply for a new licence - EU passport':
    case 'Apply for a new licence - EU passport - payment':
      await visitEppApplication(pages, 'Apply for a new licence');
      await fillNewApplicationAnswers(
        pages, true, 'Yes', 'Yes', 'Female', 'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein',
        'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes', 'Nitric acid above 3% (weight by weight)',
        'Other address', 'Home address', 'Yes', 'Barium salts', 'Other address', 'Other address',
        'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein',
      );
      if (description.endsWith('- payment')) {
        await pages.newAppDeclarationEppNLPage.clickCheckBoxNewApp();
      }
      break;
    case 'Apply for a new licence - UK driving licence':
    case 'Apply for a new licence - UK driving licence - payment':
      await visitEppApplication(pages, 'Apply for a new licence');
      await fillNewApplicationAnswers(
        pages, true, 'No', 'No', 'X or other', 'UK driving licence', 'No', 'No', 'No', 'No', 'No', 'No', 'No',
        'Potassium perchlorate above 40% (weight by weight)', 'Home address', 'Home address', 'Yes',
        'Calcium phosphide', 'Home address', 'Home address', 'UK driving licence',
      );
      if (description.endsWith('- payment')) {
        await pages.newAppDeclarationEppNLPage.clickCheckBoxNewApp();
      }
      break;
    case 'Renew a licence - British passport':
      await visitEppApplication(pages, 'Renew a licence');
      await fillRenewApplicationAnswers(
        pages, true, 'No', 'No', 'Male', 'British passport', 'Yes', 'No', 'No', 'Yes', 'No', 'No', 'Yes',
        'Sodium perchlorate above 40% (weight by weight)', 'Home address', 'Other address', 'No',
        'Hydrogen cyanide and metal cyanides', 'Other address', 'Home address',
        'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein',
      );
      break;
    case 'Renew a licence - EU passport':
      await visitEppApplication(pages, 'Renew a licence');
      await fillRenewApplicationAnswers(
        pages, true, 'Yes', 'No', 'Female', 'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein',
        'No', 'Yes', 'Yes', 'No', 'Yes', 'Yes', 'No', 'Potassium perchlorate above 40% (weight by weight)',
        'Other address', 'Home address', 'Yes', 'Magnesium phosphide', 'Home address', 'Other address', 'British passport',
      );
      break;
    case 'Renew a licence - all answers no':
      await visitEppApplication(pages, 'Renew a licence');
      await fillRenewApplicationAnswers(
        pages, false, 'No', 'Yes', 'X or other', 'UK driving licence', 'Yes', 'No', 'No', 'No', 'Yes', 'No', 'No',
        'Sodium perchlorate above 40% (weight by weight)', 'Other address', 'Home address', 'No',
        'Calcium phosphide', 'Other address', 'Home address', 'UK driving licence',
      );
      break;
    case 'Amend a licence - multiple changes':
      await visitEppApplication(pages, 'Amend a licence');
      await fillAmendApplicationAnswers(
        pages, 'Yes', 'British passport', 'Yes', 'Yes', 'Yes', 'Sodium perchlorate above 40% (weight by weight)',
        'Home address', 'Other address', 'Yes', 'Bromomethane', 'Other address', 'Home address',
        'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein',
      );
      break;
    case 'Amend a licence - address only':
      await visitEppApplication(pages, 'Amend a licence');
      await fillAmendApplicationAnswers(
        pages, 'No', 'UK driving licence', 'Yes', 'No', 'No', 'N/A', 'N/A', 'N/A', 'No',
        'Mercury and its compounds', 'Home address', 'Other address', 'UK driving licence',
      );
      break;
    case 'Replace a licence - stolen':
      await visitReplacementApplication(pages, 'Licence was stolen', 'Yes', 'Yes', 'Yes', 'Passport from the EU, Switzerland, Norway, Iceland or Liechtenstein');
      await fillStolenReplacementAnswers(
        pages, 'Yes', 'Yes', 'Yes', 'Nitromethane above 30% (weight by weight)', 'Home address', 'Other address',
        'Yes', 'Thallium and its salts', 'Other address', 'Home address', 'British passport',
      );
      break;
    case 'Replace a licence - lost':
      await visitReplacementApplication(pages, 'Licence is lost', 'No', 'No', 'No', 'British passport');
      await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
      break;
    case 'Replace a licence - damaged':
      await visitReplacementApplication(pages, 'Licence is damaged', 'No', 'Yes', 'No', 'UK driving licence');
      await fillDamagedReplacementAnswers(pages, 'Yes', 'No', 'UK driving licence');
      break;
    default:
      throw new Error(`Invalid EPP questionnaire description: ${description}`);
  }
});

Then('I see the EPP result {string}', async ({ pages, page }, expectedResult: string) => {
  switch (expectedResult) {
    case 'New licence not required': {
      const title = await pages.applicationSubmittedNewAppEppNLPage.expectedPageTitle();
      await expect(pages.applicationSubmittedNewAppEppNLPage.page).toHaveTitle(title + ' – GOV.UK');
      break;
    }
    case 'Renew licence not required': {
      const title = await pages.youDoNotNeedToApplyForLicencePage.expectedPageTitle();
      await expect(pages.youDoNotNeedToApplyForLicencePage.page).toHaveTitle(title + ' – GOV.UK');
      break;
    }
    case 'Amendment form submitted': {
      const title = await pages.amendmentSubmittedPage.expectedPageTitle();
      await expect(pages.amendmentSubmittedPage.page).toHaveTitle(title + ' – GOV.UK');
      break;
    }
    default:
      await expect(page.locator('h1').first()).toContainText(expectedResult);
  }
});


Then('I see page that says you don\'t need to apply for new licence', async ({ pages }) => {
  const title = await pages.applicationSubmittedNewAppEppNLPage.expectedPageTitle();
  await expect(pages.applicationSubmittedNewAppEppNLPage.page).toHaveTitle(title + ' – GOV.UK');
});

Then('I see page that says you don\'t need to apply for renew licence', async ({ pages }) => {
  const title = await pages.youDoNotNeedToApplyForLicencePage.expectedPageTitle();
  await expect(pages.youDoNotNeedToApplyForLicencePage.page).toHaveTitle(title + ' – GOV.UK');
});

Then('I am able to see Amendment form submitted page', async ({ pages }) => {
  const title = await pages.amendmentSubmittedPage.expectedPageTitle();
  await expect(pages.amendmentSubmittedPage.page).toHaveTitle(title + ' – GOV.UK');
});

Then('I am navigated to {string} page', async ({ page }, pageName: string) => {
  await expect(page.locator('h1').first()).toContainText(pageName);
});

Then('I should see {string} page', async ({ page }, pageName: string) => {
  await expect(page.locator('h1').first()).toContainText(pageName);
});

//**************************************************************************************************************************************************************************//
//********************************************************************  Helper functions start from here *****************************************************************//
//**************************************************************************************************************************************************************************//

async function visitEppApplication(pages: Pages, applicationType: string) {
  switch (applicationType) {
    case 'Apply for a new licence':
      await pages.whatTypeOfApplicationPage.clickApplyNewLicence();
      break;
    case 'Amend a licence':
      await pages.whatTypeOfApplicationPage.clickAmendLicence();
      break;
    case 'Renew a licence':
      await pages.whatTypeOfApplicationPage.clickRenewApplication();
      break;
    default:
      throw new Error(`Invalid EPP application type: ${applicationType}`);
  }
}

async function fillNewApplicationAnswers(
  pages: Pages,
  completeSummary: boolean,
  otherNames: 'Yes' | 'No',
  moreNationalities: 'Yes' | 'No',
  sex: 'Male' | 'Female' | 'X or other',
  identityDocument: string,
  firearmsLicence: 'Yes' | 'No',
  shotgunLicence: 'Yes' | 'No',
  refusedRevoked: 'Yes' | 'No',
  criminalRecord: 'Yes' | 'No',
  seenDoctor: 'Yes' | 'No',
  treatmentDrugAlcohol: 'Yes' | 'No',
  coverExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
  coverPoisons: 'Yes' | 'No',
  poison: string,
  useDnp: string,
  storeDnp: string,
  countersignatoryIdentityDocument: string,
) {
  await pages.namePageNLPage.answerNameDetails(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
  await answerAnyOtherNamesNL(pages, otherNames);
  await answerYourDetailsSectionNL(pages, moreNationalities, sex);
  await answerAddressDetailsNL(pages);
  await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
  await chooseIdentityDocumentAndUploadEvidenceNL(pages, identityDocument);
  await answerOtherLicenceNL(pages, firearmsLicence, shotgunLicence, refusedRevoked);
  await answerCriminalRecordNL(pages, criminalRecord);
  await answerMedicalQuestions(pages, seenDoctor, treatmentDrugAlcohol);
  await doesYourLicenceNeedCoverEPNL(pages, coverExplosivesPrecursors, explosivePrecursor, storeAmmonium, useAmmonium);
  await doesYourLicenceNeedCoverRegulatedPoisonsNL(pages, coverPoisons, poison, storeDnp, useDnp);

  if (completeSummary) {
    await counterSignatoryDetailsNL(pages, countersignatoryIdentityDocument);
    await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
  }
}

async function fillRenewApplicationAnswers(
  pages: Pages,
  completeSummary: boolean,
  otherNames: 'Yes' | 'No',
  moreNationalities: 'Yes' | 'No',
  sex: 'Male' | 'Female' | 'X or other',
  identityDocument: string,
  firearmsLicence: 'Yes' | 'No',
  shotgunLicence: 'Yes' | 'No',
  refusedRevoked: 'Yes' | 'No',
  criminalRecord: 'Yes' | 'No',
  seenDoctor: 'Yes' | 'No',
  treatmentDrugAlcohol: 'Yes' | 'No',
  coverExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
  coverPoisons: 'Yes' | 'No',
  poison: string,
  useDnp: string,
  storeDnp: string,
  countersignatoryIdentityDocument: string,
) {
  await pages.enterYourLicenceNumberRLPage.enterLicenceNumber(c.LICENCE_NUMBER);
  await pages.namePageNLPage.answerNameDetails(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
  await answerAnyOtherNamesNL(pages, otherNames);
  await answerYourDetailsSectionNL(pages, moreNationalities, sex);
  await answerAddressDetailsNL(pages);
  await pages.whatAreYourContactDetailsNLPage.whatAreYourContactDetailsEPP(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
  await chooseIdentityDocumentAndUploadEvidenceNL(pages, identityDocument);
  await answerOtherLicenceNL(pages, firearmsLicence, shotgunLicence, refusedRevoked);
  await answerCriminalRecordNL(pages, criminalRecord);
  await answerMedicalQuestions(pages, seenDoctor, treatmentDrugAlcohol);
  await doesYourLicenceNeedCoverEPNL(pages, coverExplosivesPrecursors, explosivePrecursor, storeAmmonium, useAmmonium);
  await doesYourLicenceNeedCoverRegulatedPoisonsNL(pages, coverPoisons, poison, storeDnp, useDnp);

  if (completeSummary) {
    await counterSignatoryDetailsNL(pages, countersignatoryIdentityDocument);
    await pages.checkYourAnswerNewAppEppNLPage.newAppSummaryPage();
  }
}

async function fillAmendApplicationAnswers(
  pages: Pages,
  amendName: 'Yes' | 'No',
  identityDocument: string,
  amendHomeAddress: 'Yes' | 'No',
  amendSubstance: 'Yes' | 'No',
  amendExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
  amendPoisons: 'Yes' | 'No',
  poison: string,
  useDnp: string,
  storeDnp: string,
  countersignatoryIdentityDocument: string,
) {
  await pages.licenceNumberPage.enterLicenceNumberToAmend(c.LICENCE_NUMBER);
  await pages.whatIsNameOnLicencePage.answerNameOnLicence(c.TITLE_MR, c.APPLICANT_FIRST_NAME, c.APPLICANT_MIDDLE_NAME, c.APPLICANT_LAST_NAME);
  await pages.dateOfBirthForLicencePage.answerDobLicence(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
  await pages.whatIsYourHomeAddressAmendLicencePage.homeAddressAmendLicence(
    c.HOME_ADDRESS_LINE_1,
    c.HOME_ADDRESS_LINE_2,
    c.HOME_ADDRESS_CITY,
    c.HOME_ADDRESS_COUNTY,
    c.HOME_ADDRESS_POSTCODE,
    c.COUNTRY_UK,
  );
  await pages.whatAreYourContactDetailsAmendLicencePage.whatAreYourContactDetailsAmend(c.CONTACT_PHONE_SECONDARY, c.CONTACT_EMAIL_SECONDARY);
  await doYouNeedToAmendNameOnLicence(pages, amendName, identityDocument);
  await doYouNeedToAmendHomeAddressOnLicence(pages, amendHomeAddress);
  await highLevelChangeInSubstanceAmendLicence(
    pages,
    amendSubstance,
    amendExplosivesPrecursors,
    explosivePrecursor,
    storeAmmonium,
    useAmmonium,
    amendPoisons,
    poison,
    useDnp,
    storeDnp,
  );
  await counterSignatoryDetailsAmendLicence(pages, countersignatoryIdentityDocument);
  await pages.checkYourAnswerAmendLicencePage.checkYourAnswers();
  await pages.declarationAmendLicencePage.answerDeclarationAmendLicence();
}

async function visitReplacementApplication(
  pages: Pages,
  replacementReason: string,
  theftReported: 'Yes' | 'No',
  detailsChanged: 'Yes' | 'No',
  amendName: 'Yes' | 'No',
  identityDocument: string,
) {
  await pages.whatTypeOfApplicationPage.clickReplaceApplication();
  await answerWhyDoYouNeedRepLicence(pages, replacementReason, theftReported);
  await replaceCommonQuestions(pages, detailsChanged, amendName, identityDocument);
}

async function fillStolenReplacementAnswers(
  pages: Pages,
  amendHomeAddress: 'Yes' | 'No',
  amendSubstance: 'Yes' | 'No',
  amendExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
  amendPoisons: 'Yes' | 'No',
  poison: string,
  useDnp: string,
  storeDnp: string,
  countersignatoryIdentityDocument: string,
) {
  await answerChangeInHomeAddress(pages, amendHomeAddress);
  await answerChangeInSubstances(pages, amendSubstance);
  await answerRegulatedEP(pages, amendExplosivesPrecursors, explosivePrecursor, storeAmmonium, useAmmonium);
  await answerRegulatedPoison(pages, amendPoisons, poison, storeDnp, useDnp);
  await replaceCounterSignatoryDetails(pages, countersignatoryIdentityDocument);
  await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
}

async function fillDamagedReplacementAnswers(
  pages: Pages,
  amendHomeAddress: 'Yes' | 'No',
  amendSubstance: 'Yes' | 'No',
  countersignatoryIdentityDocument: string,
) {
  await answerChangeInHomeAddress(pages, amendHomeAddress);
  await answerChangeInSubstances(pages, amendSubstance);
  await replaceCounterSignatoryDetails(pages, countersignatoryIdentityDocument);
  await pages.checkYourAnswersRepPage.replaceCheckYouAnswers();
}

async function answerAnyOtherNamesNL(pages: Pages, otherNames: 'Yes' | 'No') {
  if (otherNames === c.YES) {
    await pages.namePageNLPage.answerYesToOtherNameQuestion();
    await pages.otherNamesPageNLPage.answerOtherNameDetails(
      c.OTHER_NAME_TITLE,
      c.OTHER_NAME_FIRST_NAME,
      c.OTHER_NAME_MIDDLE_NAME,
      c.OTHER_NAME_LAST_NAME,
      c.OTHER_NAME_START_DATE_DAY,
      c.OTHER_NAME_START_DATE_MONTH,
      c.OTHER_NAME_START_DATE_YEAR,
    );
    await pages.otherNamesSummaryPageNLPage.answerOtherNamesSummary();
    return;
  }
  await pages.namePageNLPage.answerNoToOtherNameQuestion();
}

async function answerYourDetailsSectionNL(
  pages: Pages,
  moreNationalities: 'Yes' | 'No',
  sex: 'Male' | 'Female' | 'X or other',
) {
  await pages.yourDetailsPageNLPage.answerYourDetails(
    c.DOB_DAY,
    c.DOB_MONTH,
    c.DOB_YEAR,
    c.APPLICANT_BIRTH_PLACE,
    c.COUNTRY_UK,
    c.COUNTRY_UK,
  );
  await basePage.chooseYesNoForNameFragment(pages.yourDetailsPageNLPage.page, 'more-nationalities', moreNationalities);
  await pages.yourDetailsPageNLPage.answerSexAndHeightQuestion(
    sex,
    c.APPLICANT_HEIGHT_CM,
    c.APPLICANT_OCCUPATION,
  );
  if (moreNationalities === c.YES) {
    await pages.otherNationalitiesEppNLPage.answerOtherNationalitiesQuestions(c.NATIONALITY_FRANCE);
  }
}

async function answerAddressDetailsNL(pages: Pages) {
  if (await pages.whatIsHomeAddressPageNLPage.line1Input.isVisible().catch(() => true)) {
    await pages.whatIsHomeAddressPageNLPage.answerHomeAddress(
      c.HOME_ADDRESS_LINE_1,
      c.HOME_ADDRESS_LINE_2,
      c.HOME_ADDRESS_CITY,
      c.HOME_ADDRESS_COUNTY,
      c.HOME_ADDRESS_POSTCODE,
      c.COUNTRY_UK,
      c.HOME_ADDRESS_DATE_DAY,
      c.HOME_ADDRESS_DATE_MONTH,
      c.HOME_ADDRESS_DATE_YEAR,
    );
  } else {
    await pages.previousAddressPageNLPage.answerPreviousHomeAddress(
      c.PREVIOUS_ADDRESS_LINE_1,
      c.PREVIOUS_ADDRESS_LINE_2,
      c.PREVIOUS_ADDRESS_CITY,
      c.PREVIOUS_ADDRESS_COUNTY,
      c.PREVIOUS_ADDRESS_POSTCODE,
      c.COUNTRY_UK,
      c.PREVIOUS_ADDRESS_DATE_DAY,
      c.PREVIOUS_ADDRESS_DATE_MONTH,
      c.PREVIOUS_ADDRESS_DATE_YEAR,
    );
  }
  await pages.summaryPreviousAddressLast5YearsEppNLPage.answerSummaryForPreviousAddress();
  await pages.uploadProofOfAddressEppNLPage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
}

async function chooseIdentityDocumentAndUploadEvidenceNL(pages: Pages, identityDocument: string) {
  if (identityDocument === 'British passport') {
    await pages.whichIdentityDocUseEppNLPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
    await pages.uploadBritishPassportEppNLPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  if (identityDocument.includes('Passport from the EU')) {
    await pages.whichIdentityDocUseEppNLPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
    await pages.uploadEUPassportEvidenceEppNLPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
    await pages.uploadCertificateOfConductEppNLPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  await pages.whichIdentityDocUseEppNLPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
  await pages.uploadUKDrivingLicenceEvidenceEppNLPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
}

async function answerOtherLicenceNL(
  pages: Pages,
  firearmsLicence: 'Yes' | 'No',
  shotgunLicence: 'Yes' | 'No',
  refusedRevoked: 'Yes' | 'No',
) {
  await pages.otherLicencesEppNLPage.selectOtherLicences('firearms', firearmsLicence);
  await pages.otherLicencesEppNLPage.selectOtherLicences('shotgun', shotgunLicence);
  await pages.otherLicencesEppNLPage.selectOtherLicences('refused', refusedRevoked);
  await basePage.clickContinueOn(pages.otherLicencesEppNLPage.page);

  if (refusedRevoked === c.YES) {
    await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateFirearmRefused(
      c.REFUSED_REASON,
      c.REFUSED_FIREARM_DATE_DAY,
      c.REFUSED_FIREARM_DATE_MONTH,
      c.REFUSED_FIREARM_DATE_YEAR,
    );
    await pages.refusedLicenceHistoryEppNLPage.addAnotherRefusal();
    await pages.addRefusedRevokedLicenceEppNLPage.reasonAndDateShotGunRefused(
      c.REFUSED_REASON,
      c.REFUSED_SHOTGUN_DATE_DAY,
      c.REFUSED_SHOTGUN_DATE_MONTH,
      c.REFUSED_SHOTGUN_DATE_YEAR,
    );
    await pages.refusedLicenceHistoryEppNLPage.revokedLicenceHistory();
  }
}

async function answerCriminalRecordNL(pages: Pages, criminalRecord: 'Yes' | 'No') {
  if (criminalRecord === c.YES) {
    await pages.criminalRecordWarningsEppNLPage.answerYesCriminalQuestions();
    await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(
      c.OFFENCE_NAME,
      c.COUNTRY_ITALY,
      c.CRIMINAL_DATE_DAY,
      c.CRIMINAL_DATE_MONTH,
      c.CRIMINAL_DATE_YEAR,
    );
    await pages.criminalRecordSummaryEppNLPage.addAnotherCriminalRecord();
    await pages.addCriminalRecordEntryEppNLPage.answerCriminalRecordEntry(
      c.OFFENCE_NAME,
      c.COUNTRY_ITALY,
      c.CRIMINAL_DATE_DAY,
      c.CRIMINAL_DATE_MONTH,
      c.CRIMINAL_DATE_YEAR,
    );
    await pages.criminalRecordSummaryEppNLPage.reviewSummaryContinue();
    return;
  }

  await pages.criminalRecordWarningsEppNLPage.answerNoCriminalQuestions();
}

async function answerMedicalQuestions(
  pages: Pages,
  seenDoctor: 'Yes' | 'No',
  treatmentDrugAlcohol: 'Yes' | 'No',
) {
  await pages.medicalDeclarationEppNLPage.MedicalDeclareEpp();
  await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment(
    'has-seen-doctor',
    seenDoctor,
  );
  await pages.yourMedicalHistoryEppNLPage.selectMedicalAdviceAndReceivedTreatment(
    'received-treatment',
    treatmentDrugAlcohol,
  );
  await basePage.clickContinueOn(pages.yourMedicalHistoryEppNLPage.page);
  if (treatmentDrugAlcohol === c.YES) {
    await pages.uploadMedicalFormEppNLPage.uploadMedicalFormEpp(c.UPLOAD_EVIDENCE_FILE);
  }
  await pages.doctorContactDetailsEppNLPage.answerDoctorContactDetails(
    c.DOCTOR_NAME,
    c.DOCTOR_ADDRESS_LINE_1,
    c.DOCTOR_ADDRESS_LINE_2,
    c.DOCTOR_CITY,
    c.DOCTOR_COUNTY,
    c.DOCTOR_POSTCODE,
    c.COUNTRY_UK,
  );
}

async function doesYourLicenceNeedCoverEPNL(
  pages: Pages,
  coverExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
) {
  await pages.regulatedEpNLPage.selectRegulatedEPRadioButton(coverExplosivesPrecursors);
  if (coverExplosivesPrecursors === c.YES) {
    await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList(explosivePrecursor);
    await answerCoverLicenceDetailsExPreNL(pages, storeAmmonium, useAmmonium);
  }
}

async function answerCoverLicenceDetailsExPreNL(pages: Pages, storeAmmonium: string, useAmmonium: string) {
  await pages.ammoniumNitrateOrAbove16NitrogenNLPage.answerAmmoniumNitrate(
    c.PRECURSOR_REASON,
    c.PRECURSOR_AMOUNT,
    c.PRECURSOR_AMOUNT_UNIT,
    c.PRECURSOR_CONCENTRATION,
  );
  if (storeAmmonium === 'Home address') {
    await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInUkAddress();
  } else {
    await pages.ammoniumNitrateOrAbove16NitrogenNLPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
  }

  if (useAmmonium === 'Home address') {
    await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useUkAddress();
  } else {
    await pages.ammoniumNitrateOrAbove16NitrogenNLPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
  }

  await pages.ammoniumNitrateOrAbove16NitrogenNLPage.clickContinueButton();
  await pages.explosivesPrecursorSummaryNLPage.explosiveAndPrecursorsSummary();
}

async function doesYourLicenceNeedCoverRegulatedPoisonsNL(
  pages: Pages,
  coverPoisons: 'Yes' | 'No',
  poison: string,
  storeDnp: string,
  useDnp: string,
) {
  await pages.regulatedPoisonsEppNLPage.selectRegulatedPoisonRadioButton(coverPoisons);
  if (coverPoisons === c.YES) {
    await pages.poisonsAmendLicencePage.selectPoisonFromList(poison);
    await answerCoverLicenceDetailsForPoisonNL(pages, storeDnp, useDnp);
  }
}

async function answerCoverLicenceDetailsForPoisonNL(pages: Pages, storeDnp: string, useDnp: string) {
  await pages.dNPPoisonEppNLPage.answerDNP(
    c.POISON_REASON,
    c.POISON_AMOUNT,
    c.POISON_AMOUNT_UNIT,
    c.POISON_COMPOUND_OR_SALT,
    c.POISON_CONCENTRATION,
  );

  if (storeDnp === 'Home address') {
    await pages.dNPPoisonEppNLPage.storePoisonInUkAddress();
  } else {
    await pages.dNPPoisonEppNLPage.storePoisonInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
  }

  if (useDnp === 'Home address') {
    await pages.dNPPoisonEppNLPage.usePoisonUkAddress();
  } else {
    await pages.dNPPoisonEppNLPage.usePoisonOtherAddress(c.POISON_USE_OTHER_ADDRESS);
  }

  await pages.dNPPoisonEppNLPage.clickContinueButton();
  await pages.poisonsOnLicenceSummaryNLPage.PoisonOnLicenceSummary();
}

async function counterSignatoryDetailsNL(pages: Pages, countersignatoryIdentityDocument: string) {
  await pages.counterDetailsEppNLPage.answerCounterSignatoryDetails(
    c.TITLE_MR,
    c.COUNTERSIGNATORY_FIRST_NAME,
    c.COUNTERSIGNATORY_MIDDLE_NAME,
    c.COUNTERSIGNATORY_LAST_NAME,
    c.COUNTERSIGNATORY_KNOWN_FOR,
    c.COUNTERSIGNATORY_KNOWN_HOW,
    c.COUNTERSIGNATORY_OCCUPATION,
  );
  await pages.counterSignatoryAddressNLPage.answerCounterSignatoryAddress(
    c.COUNTERSIGNATORY_ADDRESS_LINE_1,
    c.COUNTERSIGNATORY_ADDRESS_LINE_2,
    c.COUNTERSIGNATORY_CITY,
    c.COUNTERSIGNATORY_POSTCODE,
  );
  await pages.counterSignatoryContactDetailsEppNLPage.answerCounterSignatoryContactDetails(
    c.CONTACT_PHONE_SECONDARY,
    c.CONTACT_EMAIL_COUNTERSIGNATORY,
  );

  await pages.counterSignatoryIdentityDocumentsEppNLPage.selectCounterSignatoryIdentityDocument(
    countersignatoryIdentityDocument,
    c.IDENTITY_PASSPORT_UK_NUMBER,
    c.IDENTITY_PASSPORT_EU_NUMBER,
    c.IDENTITY_UK_DRIVING_LICENCE_NUMBER,
  );
}

async function highLevelChangeInSubstanceAmendLicence(
  pages: Pages,
  amendSubstance: 'Yes' | 'No',
  amendExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
  amendPoisons: 'Yes' | 'No',
  poison: string,
  useDnp: string,
  storeDnp: string,
) {
  const shouldAmendSubstance = await pages.changeInSubstanceAmendLicencePage.answerNeedToAmendSubstance(amendSubstance);
  if (!shouldAmendSubstance) {
    return;
  }

  const shouldAmendExplosivePrecursors = await pages.regulatedExplosivesPrecursorsPage.answerNeedToAmendExplosivePrecursors(
    amendExplosivesPrecursors,
  );
  if (shouldAmendExplosivePrecursors) {
    await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList(explosivePrecursor);
    await answerCoverLicenceDetailsExPreNL(pages, storeAmmonium, useAmmonium);
  }

  const shouldAmendPoisons = await pages.regulatedPoisonsAmendLicencePage.answerNeedToAmendPoison(amendPoisons);
  if (shouldAmendPoisons) {
    await pages.poisonsAmendLicencePage.selectPoisonFromList(poison);
    await answerCoverLicenceDetailsForPoisonNL(pages, storeDnp, useDnp);
  }
}

async function chooseIdentityDocumentAndUploadEvidenceAmendLicence(pages: Pages, identityDocument: string) {
  if (identityDocument === 'British passport') {
    await pages.whichIdentityDocUseEppNLPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
    await pages.uploadBritishPassportEppNLPage.uploadBritishPassportEpp(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  if (identityDocument.includes('Passport from the EU')) {
    await pages.whichIdentityDocUseEppNLPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
    await pages.uploadEUPassportEvidenceEppNLPage.uploadEUPassportEvidenceEpp(c.UPLOAD_EVIDENCE_FILE);
    await pages.uploadCertificateOfConductEppNLPage.uploadCertificateConductEpp(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  await pages.whichIdentityDocUseEppNLPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
  await pages.uploadUKDrivingLicenceEvidenceEppNLPage.uploadUKDrivingLicenceEpp(c.UPLOAD_EVIDENCE_FILE);
}

async function counterSignatoryDetailsAmendLicence(pages: Pages, countersignatoryIdentityDocument: string) {
  await pages.counterDetailsAmendLicencePage.answerCounterSignatoryDetailsAmendLicence(
    c.TITLE_MR,
    c.COUNTERSIGNATORY_FIRST_NAME,
    c.COUNTERSIGNATORY_MIDDLE_NAME,
    c.COUNTERSIGNATORY_LAST_NAME,
    c.COUNTERSIGNATORY_KNOWN_FOR,
    c.COUNTERSIGNATORY_KNOWN_HOW,
    c.COUNTERSIGNATORY_OCCUPATION,
  );
  await pages.counterSignatoryAddressAmendLicencePage.answerCounterSignatoryAddressAmendLicence(
    c.COUNTERSIGNATORY_ADDRESS_LINE_1,
    c.COUNTERSIGNATORY_ADDRESS_LINE_2,
    c.COUNTERSIGNATORY_CITY,
    c.COUNTERSIGNATORY_POSTCODE,
  );
  await pages.counterSignatoryContactDetailsAmendLicencePage.answerCounterSignatoryContactDetailsAmendLicence(
    c.CONTACT_PHONE_SECONDARY,
    c.CONTACT_EMAIL_COUNTERSIGNATORY,
  );
  await pages.counterSignatoryIdentityDocumentsAmendLicencePage.selectCounterSignatoryIdentityDocument(
    countersignatoryIdentityDocument,
    c.IDENTITY_PASSPORT_UK_NUMBER,
    c.IDENTITY_PASSPORT_EU_NUMBER,
    c.IDENTITY_UK_DRIVING_LICENCE_NUMBER,
  );
}

async function doYouNeedToAmendNameOnLicence(pages: Pages, amendName: 'Yes' | 'No', identityDocument: string) {
  if (amendName === c.YES) {
    await pages.amendLicenceDetailsPage.answerYesAmendLicenceDetails(c.YES);
    await pages.whatIsYourNewNameAmendLicencePage.answerYourNewName(
      c.TITLE_MR,
      c.APPLICANT_FIRST_NAME,
      c.APPLICANT_MIDDLE_NAME,
      c.APPLICANT_LAST_NAME,
      c.NEW_NAME_DATE_DAY,
      c.NEW_NAME_DATE_MONTH,
      c.NEW_NAME_DATE_YEAR,
    );
    await chooseIdentityDocumentAndUploadEvidenceAmendLicence(pages, identityDocument);
    return;
  }
  await pages.amendLicenceDetailsPage.answerNoAmendLicenceDetails(c.NO);
}

async function doYouNeedToAmendHomeAddressOnLicence(pages: Pages, amendHomeAddress: 'Yes' | 'No') {
  if (amendHomeAddress === c.YES) {
    await pages.changeInHomeAddressAmendLicencePage.answerYesAmendHomeAddressOnLicence(c.YES);
    await pages.whatIsYourNewAddressAmendLicencePage.answerNewAddress(
      c.NEW_ADDRESS_LINE_1,
      c.NEW_ADDRESS_LINE_2,
      c.NEW_ADDRESS_CITY,
      c.NEW_ADDRESS_COUNTY,
      c.NEW_ADDRESS_POSTCODE,
      c.COUNTRY_UK,
      c.NEW_ADDRESS_DATE_DAY,
      c.NEW_ADDRESS_DATE_MONTH,
      c.NEW_ADDRESS_DATE_YEAR,
    );
    await pages.uploadProofOfAddressAmendLicencePage.answerEPPAddressProofUpload(c.UPLOAD_EVIDENCE_FILE);
    return;
  }
  await pages.changeInHomeAddressAmendLicencePage.answerNoAmendHomeAddressOnLicence(c.NO);
}

async function replaceCommonQuestions(
  pages: Pages,
  detailsChanged: 'Yes' | 'No',
  amendName: 'Yes' | 'No',
  identityDocument: string,
) {
  await pages.enterYourLicenceNumberRepPage.answerLicenceNumber(c.LICENCE_NUMBER);
  await pages.whatIsYourNameOnTheLicenceRepPage.answerNameOnLicence(
    c.TITLE_MR,
    c.APPLICANT_FIRST_NAME,
    c.APPLICANT_MIDDLE_NAME,
    c.APPLICANT_LAST_NAME,
  );
  await pages.whatIsYourDOBRepPage.answerDOB(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
  await pages.whatIsYourHomeAddressRepPage.answerHomeAddress(
    c.HOME_ADDRESS_LINE_1,
    c.HOME_ADDRESS_LINE_2,
    c.HOME_ADDRESS_CITY,
    c.HOME_ADDRESS_COUNTY,
    c.HOME_ADDRESS_POSTCODE,
    c.COUNTRY_UK,
  );
  await pages.whatAreYourContactDetailsRepPage.answerContactDetails(c.CONTACT_PHONE_PRIMARY, c.CONTACT_EMAIL_PRIMARY);
  await answerDetailsChangedSinceIssued(pages, detailsChanged, amendName, identityDocument);
}

async function replaceCounterSignatoryDetails(pages: Pages, countersignatoryIdentityDocument: string) {
  await pages.counterSignatoryDetailsRepPage.answerCounterSignatoryDetails(
    c.TITLE_MR,
    c.COUNTERSIGNATORY_FIRST_NAME,
    c.COUNTERSIGNATORY_MIDDLE_NAME,
    c.COUNTERSIGNATORY_LAST_NAME,
    c.COUNTERSIGNATORY_KNOWN_FOR,
    c.COUNTERSIGNATORY_KNOWN_HOW,
    c.COUNTERSIGNATORY_OCCUPATION,
  );
  await pages.counterSignatoryAddressRepPage.answerCounterSignatoryAddress(
    c.COUNTERSIGNATORY_ADDRESS_LINE_1,
    c.COUNTERSIGNATORY_ADDRESS_LINE_2,
    c.COUNTERSIGNATORY_CITY,
    c.COUNTERSIGNATORY_POSTCODE,
  );
  await pages.counterSignatoryContactDetailsRepPage.answerCounterSignatoryContactDetails(
    c.CONTACT_PHONE_SECONDARY,
    c.CONTACT_EMAIL_COUNTERSIGNATORY,
  );
  await pages.counterSignatoryIdentityDocumentRepPage.selectCounterSignatoryIdentityDocument(
    countersignatoryIdentityDocument,
    c.IDENTITY_PASSPORT_UK_NUMBER,
    c.IDENTITY_PASSPORT_EU_NUMBER,
    c.IDENTITY_UK_DRIVING_LICENCE_NUMBER,
  );
}

async function answerWhyDoYouNeedRepLicence(pages: Pages, replacementReason: string, theftReported: 'Yes' | 'No') {
  if (replacementReason === 'Licence was stolen') {
    await pages.whyDoYouNeedReplacementLicenceRepPage.licenceWasStolen();
    await answerHaveYouReportedTheTheft(pages, theftReported);
  } else if (replacementReason === 'Licence is lost') {
    await pages.whyDoYouNeedReplacementLicenceRepPage.licenceIsLost();
  } else if (replacementReason === 'Licence is damaged') {
    await pages.whyDoYouNeedReplacementLicenceRepPage.licenceIsDamaged();
  } else {
    await pages.whyDoYouNeedReplacementLicenceRepPage.licenceIsDestroyed();
  }
}

async function answerHaveYouReportedTheTheft(pages: Pages, theftReported: 'Yes' | 'No') {
  if (theftReported === c.YES) {
    await pages.haveYouReportedTheTheftRepPage.answerYesReportedTheft(c.YES);
    await pages.crimeReportDetailsRepPage.answerCrimeDetails(c.CRIME_POLICE_FORCE, c.CRIME_NUMBER);
    return;
  }
  await pages.haveYouReportedTheTheftRepPage.answerNoReportedTheft(c.NO);
}

async function answerDetailsChangedSinceIssued(
  pages: Pages,
  detailsChanged: 'Yes' | 'No',
  amendName: 'Yes' | 'No',
  identityDocument: string,
) {
  if (detailsChanged === c.YES) {
    await pages.haveAnyOfYourDetailsChangedRepPage.answerYesHaveDetailsChanged(c.YES);
    await answerAmendLicenceDetails(pages, amendName, identityDocument);
    return;
  }
  await pages.haveAnyOfYourDetailsChangedRepPage.answerNoHaveDetailsChanged(c.NO);
}

async function answerAmendLicenceDetails(pages: Pages, amendName: 'Yes' | 'No', identityDocument: string) {
  if (amendName === c.YES) {
    await pages.amendLicenceDetailsRepPage.answerYesLicenceDetails(c.YES);
    await pages.whatIsYourNewNameRepPage.answerNameOnLicence(
      c.TITLE_MR,
      c.APPLICANT_FIRST_NAME,
      c.APPLICANT_MIDDLE_NAME,
      c.APPLICANT_LAST_NAME,
      c.NEW_NAME_DATE_DAY,
      c.NEW_NAME_DATE_MONTH,
      c.NEW_NAME_DATE_YEAR,
    );
    await answerIdentityDocumentRep(pages, identityDocument);
    return;
  }
  await pages.amendLicenceDetailsRepPage.answerNoLicenceDetails(c.NO);
}

async function answerIdentityDocumentRep(pages: Pages, identityDocument: string) {
  if (identityDocument === 'British passport') {
    await pages.whichIdentityDocumentDoYouUseRepPage.answerIdentityDocBritishPassport(c.IDENTITY_PASSPORT_UK_NUMBER);
    await pages.uploadBritishPassportRepPage.answerBritishPassport(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  if (identityDocument.includes('Passport from the EU')) {
    await pages.whichIdentityDocumentDoYouUseRepPage.answerIdentityDocEU(c.IDENTITY_PASSPORT_EU_NUMBER);
    await pages.uploadPassportRepPage.answerEUPassport(c.UPLOAD_EVIDENCE_FILE);
    await pages.uploadCertificateOfGoodConductRepPage.answerCertificateOfGoodConduct(c.UPLOAD_EVIDENCE_FILE);
    return;
  }

  await pages.whichIdentityDocumentDoYouUseRepPage.answerIdentityUKDrivingLicence(c.IDENTITY_UK_DRIVING_LICENCE_NUMBER);
  await pages.uploadUKDrivingLicenceRepPage.answerUKDrivingLicence(c.UPLOAD_EVIDENCE_FILE);
}

async function answerChangeInHomeAddress(pages: Pages, amendHomeAddress: 'Yes' | 'No') {
  if (amendHomeAddress === c.YES) {
    await pages.changeInHomeAddressRepPage.answerYesChangeInHomeAddress(c.YES);
    await pages.whatIsYourNewAddressRepPage.answerNewAddress(
      c.NEW_ADDRESS_LINE_1,
      c.NEW_ADDRESS_LINE_2,
      c.NEW_ADDRESS_CITY,
      c.NEW_ADDRESS_COUNTY,
      c.NEW_ADDRESS_POSTCODE,
      c.COUNTRY_UK,
      c.NEW_ADDRESS_DATE_DAY,
      c.NEW_ADDRESS_DATE_MONTH,
      c.NEW_ADDRESS_DATE_YEAR,
    );
    await pages.uploadProofOfAddressRepPage.answerProofOfAddress(c.UPLOAD_EVIDENCE_FILE);
    return;
  }
  await pages.changeInHomeAddressRepPage.answerNoChangeInHomeAddress(c.NO);
}

async function answerChangeInSubstances(pages: Pages, amendSubstance: 'Yes' | 'No') {
  if (amendSubstance === c.YES) {
    await pages.changeInSubstancesRepPage.answerYesChangeInSubstances(c.YES);
    return;
  }
  await pages.changeInSubstancesRepPage.answerNoChangeInSubstances(c.NO);
}

async function answerRegulatedEP(
  pages: Pages,
  amendExplosivesPrecursors: 'Yes' | 'No',
  explosivePrecursor: string,
  storeAmmonium: string,
  useAmmonium: string,
) {
  if (amendExplosivesPrecursors === c.YES) {
    await pages.amendEPOnLicenceRepPage.answerYesAmendEPRep(c.YES);
    await pages.explosivesPrecursorsAmendLicencePage.selectPrecursorFromList(explosivePrecursor);
    await explosivePrecursorDetailsRep(pages, storeAmmonium, useAmmonium);
    return;
  }
  await pages.amendEPOnLicenceRepPage.answerNoAmendEPRep(c.NO);
}

async function explosivePrecursorDetailsRep(pages: Pages, storeAmmonium: string, useAmmonium: string) {
  await pages.ePDetailsRepPage.answerAmmoniumNitrate(
    c.PRECURSOR_REASON,
    c.PRECURSOR_AMOUNT,
    c.PRECURSOR_AMOUNT_UNIT,
    c.PRECURSOR_CONCENTRATION,
  );
  if (storeAmmonium === 'Home address') {
    await pages.ePDetailsRepPage.storeInUkAddress();
  } else {
    await pages.ePDetailsRepPage.storeInOtherAddress(c.PRECURSOR_STORE_OTHER_ADDRESS);
  }

  if (useAmmonium === 'Home address') {
    await pages.ePDetailsRepPage.useUkAddress();
  } else {
    await pages.ePDetailsRepPage.useOtherAddress(c.PRECURSOR_USE_OTHER_ADDRESS);
  }

  await pages.explosivesPrecursorsSummaryRepPage.explosiveAndPrecursorsSummaryRep();
  await basePage.clickContinueOn(pages.explosivesPrecursorsSummaryRepPage.page);
}

async function answerRegulatedPoison(
  pages: Pages,
  amendPoisons: 'Yes' | 'No',
  poison: string,
  storeDnp: string,
  useDnp: string,
) {
  if (amendPoisons === c.YES) {
    await pages.regulatedPoisonsRepPage.answerYesRegulatedPoison(c.YES);
    await pages.poisonsAmendLicencePage.selectPoisonFromList(poison);
    await poisonDetailsReplace(pages, storeDnp, useDnp);
    return;
  }
  await pages.regulatedPoisonsRepPage.answerNoRegulatedPoison(c.NO);
}

async function poisonDetailsReplace(pages: Pages, storeDnp: string, useDnp: string) {
  await pages.poisonDetailsRepPage.answerDNP(
    c.POISON_REASON,
    c.POISON_AMOUNT,
    c.POISON_AMOUNT_UNIT,
    c.POISON_COMPOUND_OR_SALT,
    c.POISON_CONCENTRATION,
  );

  if (storeDnp === 'Home address') {
    await pages.poisonDetailsRepPage.storeInUkAddress();
  } else {
    await pages.poisonDetailsRepPage.storeInOtherAddress(c.POISON_STORE_OTHER_ADDRESS);
  }

  if (useDnp === 'Home address') {
    await pages.poisonDetailsRepPage.useUkAddress();
  } else {
    await pages.poisonDetailsRepPage.useOtherAddress(c.POISON_USE_OTHER_ADDRESS);
  }

  await pages.poisonLicenceSummaryRepPage.PoisonOnLicenceSummaryRep();
  await basePage.clickContinueOn(pages.poisonLicenceSummaryRepPage.page);
}
