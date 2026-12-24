import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';


const { When, Then } = createBdd(test);

When('I proceed to the EPP declaration page', async ({ pages }) => {
  await expect(pages.basePage.page.getByRole('heading', { level: 1 })).toHaveText('Check your answers');
  await pages.basePage.clickContinueButton();
});

When('I complete EPP details for a minor', async ({ pages }) => {
  const birthYear = String(new Date().getFullYear() - 20);
  await pages.eppYourDetailsPage.completeYourDetailsPage('01', '01', birthYear, c.BIRTH_PLACE, c.COUNTRY_UK, c.COUNTRY_UK, c.NO, 'Male', c.HEIGHT, c.OCCUPATION);
});

When('I enter an EPP EU passport number {string}', async ({ pages }, passportNumber: string) => {
  await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocEU(passportNumber);
});

When('I enter an EPP UK driving licence number {string}', async ({ pages }, licenceNumber: string) => {
  await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityUKDrivingLicence(licenceNumber);
});

When('I answer the EPP other licence questions with no previous licences', async ({ pages }) => {
  await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', c.NO, 'shotgun', c.NO, 'refused', c.NO);
});

When('I answer yes to the EPP medical treatment question', async ({ pages }) => {
  await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', c.NO, 'received-treatment', c.YES);
});

When('I complete EPP parent countersignatory details', async ({ pages }) => {
  await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(c.TITLE_MR, c.FIRST_NAME, '', c.LAST_NAME, c.KNOWN_FOR_3YR, 'Parent', c.COUNTER_OCCUPATION);
});

When('I start an EPP {string} substance change', async ({ pages }, journey: string) => {
  if (journey === 'amendment') {
    await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Amend a licence');
    await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(c.LICENCE_NUMBER);
    await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
    await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
    await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
    await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
    await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(c.NO);
    await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(c.NO);
    await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage(c.YES);
  } else if (journey === 'replacement') {
    await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage('Replace a licence');
    await pages.eppWhyDoYouNeedAReplacementLicencePage.completeWhyDoYouNeedAReplacementLicencePage('Licence is lost');
    await pages.eppEnterYourLicenceNumberReplacePage.completeEnterYourLicenceNumberReplacePage(c.LICENCE_NUMBER);
    await pages.eppWhatIsYourNameOnTheLicenceReplacePage.completeWhatIsYourNameOnTheLicenceReplacePage(c.TITLE_MR, c.APP_FIRST_NAME, c.APP_MIDDLE_NAME, c.APP_LAST_NAME);
    await pages.eppWhatIsYourDateOfBirthReplacePage.completeWhatIsYourDateOfBirthReplacePage(c.DOB_DAY, c.DOB_MONTH, c.DOB_YEAR);
    await pages.eppWhatIsYourHomeAddressReplacePage.completeWhatIsYourHomeAddressReplacePage(c.HOME_ADDRESS_LINE_1, c.HOME_ADDRESS_LINE_2, c.HOME_ADDRESS_CITY, c.HOME_ADDRESS_COUNTY, c.HOME_ADDRESS_POSTCODE, c.COUNTRY_UK);
    await pages.eppWhatAreYourContactDetailsReplacePage.completeWhatAreYourContactDetailsReplacePage(c.PRIMARY_PHONE, c.PRIMARY_EMAIL);
    await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.completeHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(c.YES);
    await pages.eppAmendLicenceDetailsPage.completeAmendLicenceDetailsPage(c.NO);
    await pages.eppChangeInHomeAddressReplacePage.completeChangeInHomeAddressReplacePage(c.NO);
    await pages.eppChangeInSubstancesReplacePage.completeChangeInSubstancesReplacePage(c.YES);
  } else {
    throw new Error(`Unsupported EPP journey: ${journey}`);
  }
});

When('I answer {string} to the EPP {string} precursor question', async ({ pages }, answer: string, journey: string) => {
  if (journey === 'amendment') {
    await pages.eppRegulatedExplosivesPrecursorsAmendPage.completeRegulatedExplosivesPrecursorsAmendPage(answer);
  } else if (journey === 'replacement') {
    await pages.eppRegulatedExplosivesPrecursorsReplacePage.completeRegulatedExplosivesPrecursorsReplacePage(answer);
  } else {
    throw new Error(`Unsupported EPP journey: ${journey}`);
  }
});

When('I answer {string} to the EPP {string} poison question', async ({ pages }, answer: string, journey: string) => {
  if (journey === 'amendment') {
    await pages.eppRegulatedPoisonsAmendPage.completeRegulatedPoisonsAmendPage(answer);
  } else if (journey === 'replacement') {
    await pages.eppRegulatedPoisonsReplacePage.completeRegulatedPoisonsReplacePage(answer);
  } else {
    throw new Error(`Unsupported EPP journey: ${journey}`);
  }
});

Then('the {string} EPP page should have no accessibility violations', async ({ pages }, pageName: string) => {
  await expect(pages.basePage.page.getByRole('heading', { level: 1 })).toHaveText(pageName);
  await pages.basePage.assertAccessibility(pageName, 'default');
});

