import { DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';

const { When, Then } = createBdd(test);

When('I submit the current EPP page', async ({ pages }) => {
  await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.clickContinueButton();
});

When('I choose the EPP application type {string}', async ({ pages }, applicationType: string) => {
  await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.completeWhatTypeOfApplicationDoYouNeedToMakePage(applicationType);
});

When('I complete my EPP name with:', async ({ pages }, table: DataTable) => {
  const data = table.rowsHash();
  await pages.eppYourNamePage.completeYourNamePage(
    data['Title'],
    data['First name'],
    data['Middle names'],
    data['Last name'],
    data['Other names'],
  );
});

When('I complete my EPP details with height {string}', async ({ pages }, height: string) => {
  await pages.eppYourDetailsPage.completeYourDetailsPage(
    '01', '01', '1990', 'London', 'United Kingdom', 'United Kingdom',
    'No', 'Male', height, 'Tester',
  );
});

When('I complete my EPP home address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(
    '1 Test Street', '', 'London', '', postcode, 'United Kingdom', '01', '01', '2010',
  );
});

When('I upload {int} EPP test document(s)', async ({ page, pages }, count: number) => {
  const image = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=',
    'base64',
  );
  for (let index = 1; index <= count; index++) {
    const name = `epp-validation-${index}.png`;
    await page.locator('#file-upload').setInputFiles({ name, mimeType: 'image/png', buffer: image });
    await expect(page.locator('#uploaded-documents')).toContainText(name);
  }
  await pages.eppWhatTypeOfApplicationDoYouNeedToMakePage.clickContinueButton();
});

When('I complete my EPP contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppWhatAreYourContactDetailsNewPage.completeWhatAreYourContactDetailsNewPage(phone, email);
});

When('I enter my EPP British passport number {string}', async ({ pages }, passportNumber: string) => {
  await pages.eppWhichIdentityDocumentDoYouWantToUseNewPage.completeIdentityDocBritishPassport(passportNumber);
});

When('I answer the EPP other licence questions with a previous refusal', async ({ pages }) => {
  await pages.eppOtherLicencesPage.completeOtherLicencesPage('firearms', 'No', 'shotgun', 'No', 'refused', 'Yes');
});

When('I complete an EPP licence refusal with reason {string}', async ({ pages }, reason: string) => {
  await pages.eppAddARefusedOrRevokedLicencePage.completeAddARefusedOrRevokedLicenceFirearmRefusedPage(reason, '01', '01', '2010');
});

When('I answer {string} to the EPP criminal record question', async ({ pages }, answer: string) => {
  await pages.eppCriminalRecordsWarningsAndCautionsPage.completeCriminalRecordsWarningsAndCautionsPage(answer);
});

When('I complete an EPP criminal record entry with name {string}', async ({ pages }, offenceName: string) => {
  await pages.eppAddCriminalRecordEntryPage.completeAddCriminalRecordEntryPage(offenceName, 'United Kingdom', '01', '01', '2010');
});

When('I agree to the EPP medical declaration', async ({ page, pages }) => {
  await page.locator('#medical-declaration').check();
  await pages.eppMedicalDeclarationPage.clickContinueButton();
});

When('I answer no to the EPP medical history questions', async ({ pages }) => {
  await pages.eppYourMedicalHistoryPage.completeYourMedicalHistoryPage('has-seen-doctor', 'No', 'received-treatment', 'No');
});

When("I complete my EPP doctor's details with postcode {string}", async ({ pages }, postcode: string) => {
  await pages.eppYourDoctorsContactDetailsPage.completeYourDoctorsContactDetailsPage(
    'Test Practice', '1 Test Street', '', 'London', '', postcode, 'United Kingdom',
  );
});

When('I answer {string} to the EPP explosives precursors question', async ({ pages }, answer: string) => {
  await pages.eppRegulatedExplosivesPrecursorsNewPage.completeRegulatedExplosivesPrecursorsNewPage(answer);
});

When('I select the EPP explosive precursor {string}', async ({ pages }, precursor: string) => {
  await pages.eppExplosivesPrecursorsPage.completeExplosivesPrecursorsPage(precursor);
});

When('I complete EPP precursor details with amount {string}', async ({ pages }, amount: string) => {
  await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.completeSelectedChemicalPage(
    'Test application', amount, 'litres', '20', 'Store in uk address', 'Use in uk address', '',
  );
});

When('I change the EPP precursor amount to {string}', async ({ page, pages }, amount: string) => {
  await page.locator('#how-much-precursor-amount').fill(amount);
  await pages.eppAmmoniumNitrateAtOrAbove16NitrogenPage.clickContinueButton();
});

When('I answer {string} to the EPP poisons question', async ({ pages }, answer: string) => {
  await pages.eppRegulatedPoisonsNewPage.completeRegulatedPoisonsNewPage(answer);
});

When('I select the EPP poison {string}', async ({ pages }, poison: string) => {
  await pages.eppPoisonsPage.completePoisonsPage(poison);
});

When('I complete EPP poison details with amount {string}', async ({ pages }, amount: string) => {
  await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.completePoisonSelectionPage(
    'Test application', amount, 'litres', 'Test compound', '20',
    'Store poison in uk address', 'Use poison in uk address', '',
  );
});

When('I change the EPP poison amount to {string}', async ({ page, pages }, amount: string) => {
  await page.locator('#how-much-poison-amount').fill(amount);
  await pages.epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage.clickContinueButton();
});

When('I complete EPP countersignatory details with first name {string}', async ({ pages }, firstName: string) => {
  await pages.eppCountersignatoryDetailsNewPage.completeCountersignatoryDetailsNewPage(
    'Mr', firstName, '', 'Test', '3 years', 'Friend', 'Teacher',
  );
});

When('I complete the EPP countersignatory address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppCountersignatoryAddressNewPage.completeCountersignatoryAddressNewPage('1 Test Street', '', 'London', postcode);
});

When('I complete EPP countersignatory contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppCountersignatorysContactDetailsNewPage.completeCountersignatorysContactDetailsNewPage(phone, email);
});

When('I enter the EPP countersignatory British passport number {string}', async ({ pages }, passportNumber: string) => {
  await pages.eppWhatIsYourCountersignatorysIdentityDocumentNewPage.completeWhatIsYourCountersignatorysIdentityDocumentNewPage(
    'British passport', passportNumber, '', '',
  );
});

When('I enter the EPP renewal licence number {string}', async ({ pages }, licenceNumber: string) => {
  await pages.eppEnterYourLicenceNumberRenewPage.completeEnterYourLicenceNumberRenewPage(licenceNumber);
});

When('I complete my EPP other name with start date {string} {string} {string}', async ({ pages }, day: string, month: string, year: string) => {
  await pages.eppOtherNamesPage.completeOtherNamesPage('Mr', 'Alex', '', 'Test', day, month, year);
});

When('I complete my EPP details with another nationality', async ({ pages }) => {
  await pages.eppYourDetailsPage.completeYourDetailsPage(
    '01', '01', '1990', 'London', 'United Kingdom', 'United Kingdom',
    'Yes', 'Male', '170', 'Tester',
  );
});

When('I enter my other EPP nationality {string}', async ({ pages }, nationality: string) => {
  await pages.eppOtherNationalitiesPage.completeOtherNationalitiesPage(nationality);
});

When('I complete my recent EPP home address', async ({ pages }) => {
  await pages.eppWhatIsYourHomeAddressNewPage.completeWhatIsYourHomeAddressPage(
    '1 Test Street', '', 'London', '', 'SW1A 1AA', 'United Kingdom',
    '01', '01', String(new Date().getFullYear() - 1),
  );
});

When('I complete my EPP previous address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppPreviousAddressPage.completePreviousHomeAddressPage(
    '2 Test Street', '', 'London', '', postcode, 'United Kingdom', '01', '01', '2010',
  );
});

When('I enter the EPP amendment licence number {string}', async ({ pages }, licenceNumber: string) => {
  await pages.eppEnterYourLicenceNumberAmendPage.completeEnterYourLicenceNumberAmendPage(licenceNumber);
});

When('I complete my EPP amendment name with first name {string}', async ({ pages }, firstName: string) => {
  await pages.eppWhatIsYourNameOnTheLicenceAmendPage.completeWhatIsYourNameOnTheLicenceAmendPage('Mr', firstName, '', 'Test');
});

When('I complete my EPP amendment date of birth as {string} {string} {string}', async ({ pages }, day: string, month: string, year: string) => {
  await pages.eppWhatIsYourDateOfBirthAmendPage.completeWhatIsYourDateOfBirthAmendPage(day, month, year);
});

When('I complete my EPP amendment address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppWhatIsYourHomeAddressAmendPage.completeWhatIsYourHomeAddressAmendPage(
    '1 Test Street', '', 'London', '', postcode, 'United Kingdom',
  );
});

When('I complete my EPP amendment contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppWhatAreYourContactDetailsAmendPage.completeWhatAreYourContactDetailsAmendPage(phone, email);
});

When('I answer {string} to the EPP name amendment question', async ({ pages }, answer: string) => {
  await pages.eppAmendYourLicencePage.completeAmendYourLicencePage(answer);
});

When('I complete my new EPP amendment name with date {string} {string} {string}', async ({ pages }, day: string, month: string, year: string) => {
  await pages.eppWhatIsYourNewNameAmendPage.completeWhatIsYourNewNameAmendPage('Mr', 'Alex', '', 'Test', day, month, year);
});

When('I answer {string} to the EPP address amendment question', async ({ pages }, answer: string) => {
  await pages.eppChangeInHomeAddressAmendPage.completeChangeInHomeAddressAmendPage(answer);
});

When('I complete my new EPP amendment address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppWhatIsYourNewAddressAmendPage.completeWhatIsYourNewAddressAmendPage(
    '2 Test Street', '', 'London', '', postcode, 'United Kingdom', '01', '01', '2010',
  );
});

When('I answer {string} to the EPP substance amendment question', async ({ pages }, answer: string) => {
  await pages.eppChangeInSubstancesAmendPage.completeChangeInSubstancesAmendPage(answer);
});

When('I complete EPP amendment countersignatory details with first name {string}', async ({ pages }, firstName: string) => {
  await pages.eppCountersignatoryDetailsAmendPage.completeCountersignatoryDetailsAmendPage(
    'Mr', firstName, '', 'Test', '3 years', 'Friend', 'Teacher',
  );
});

When('I complete the EPP amendment countersignatory address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppCountersignatoryAddressAmendPage.completeCountersignatoryAddressAmendPage('1 Test Street', '', 'London', postcode);
});

When('I complete EPP amendment countersignatory contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppCountersignatorysContactDetailsAmendPage.completeCountersignatorysContactDetailsAmendPage(phone, email);
});

When('I enter the EPP amendment countersignatory British passport number {string}', async ({ pages }, passportNumber: string) => {
  await pages.eppWhatIsYourCountersignatorysIdentityDocumentAmendPage.completeWhatIsYourCountersignatorysIdentityDocumentAmendPage(
    'British passport', passportNumber, '', '',
  );
});

When('I choose the EPP replacement reason {string}', async ({ pages }, reason: string) => {
  await pages.eppWhyDoYouNeedAReplacementLicencePage.completeWhyDoYouNeedAReplacementLicencePage(reason);
});

When('I answer {string} to the EPP theft report question', async ({ pages }, answer: string) => {
  await pages.eppHaveYouReportedTheTheftToThePolicePage.completeHaveYouReportedTheTheftToThePolicePage(answer);
});

When('I complete the EPP crime report with number {string}', async ({ pages }, crimeNumber: string) => {
  await pages.eppCrimeReportDetailsPage.completeCrimeReportDetailsPage('City of London', crimeNumber);
});

When('I enter the EPP replacement licence number {string}', async ({ pages }, licenceNumber: string) => {
  await pages.eppEnterYourLicenceNumberReplacePage.completeEnterYourLicenceNumberReplacePage(licenceNumber);
});

When('I complete my EPP replacement name with first name {string}', async ({ pages }, firstName: string) => {
  await pages.eppWhatIsYourNameOnTheLicenceReplacePage.completeWhatIsYourNameOnTheLicenceReplacePage('Mr', firstName, '', 'Test');
});

When('I complete my EPP replacement date of birth as {string} {string} {string}', async ({ pages }, day: string, month: string, year: string) => {
  await pages.eppWhatIsYourDateOfBirthReplacePage.completeWhatIsYourDateOfBirthReplacePage(day, month, year);
});

When('I complete my EPP replacement address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppWhatIsYourHomeAddressReplacePage.completeWhatIsYourHomeAddressReplacePage(
    '1 Test Street', '', 'London', '', postcode, 'United Kingdom',
  );
});

When('I complete my EPP replacement contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppWhatAreYourContactDetailsReplacePage.completeWhatAreYourContactDetailsReplacePage(phone, email);
});

When('I answer {string} to the EPP replacement details changed question', async ({ pages }, answer: string) => {
  await pages.eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage.completeHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(answer);
});

When('I answer {string} to the EPP replacement name amendment question', async ({ pages }, answer: string) => {
  await pages.eppAmendLicenceDetailsPage.completeAmendLicenceDetailsPage(answer);
});

When('I complete my new EPP replacement name with date {string} {string} {string}', async ({ pages }, day: string, month: string, year: string) => {
  await pages.eppWhatIsYourNewNameReplacePage.completeWhatIsYourNewNameReplacePage('Mr', 'Alex', '', 'Test', day, month, year);
});

When('I answer {string} to the EPP replacement address amendment question', async ({ pages }, answer: string) => {
  await pages.eppChangeInHomeAddressReplacePage.completeChangeInHomeAddressReplacePage(answer);
});

When('I complete my new EPP replacement address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppWhatIsYourNewAddressReplacePage.completeWhatIsYourNewAddressReplacePage(
    '2 Test Street', '', 'London', '', postcode, 'United Kingdom', '01', '01', '2010',
  );
});

When('I answer {string} to the EPP replacement substance amendment question', async ({ pages }, answer: string) => {
  await pages.eppChangeInSubstancesReplacePage.completeChangeInSubstancesReplacePage(answer);
});

When('I complete EPP replacement countersignatory details with first name {string}', async ({ pages }, firstName: string) => {
  await pages.eppCountersignatoryDetailsReplacePage.completeCountersignatoryDetailsReplacePage(
    'Mr', firstName, '', 'Test', '3 years', 'Friend', 'Teacher',
  );
});

When('I complete the EPP replacement countersignatory address with postcode {string}', async ({ pages }, postcode: string) => {
  await pages.eppCountersignatoryAddressReplacePage.completeCountersignatoryAddressReplacePage('1 Test Street', '', 'London', postcode);
});

When('I complete EPP replacement countersignatory contact details with phone {string} and email {string}', async ({ pages }, phone: string, email: string) => {
  await pages.eppCountersignatorysContactDetailsReplacePage.completeCountersignatorysContactDetailsReplacePage(phone, email);
});

When('I enter the EPP replacement countersignatory British passport number {string}', async ({ pages }, passportNumber: string) => {
  await pages.eppWhatIsYourCountersignatorysIdentityDocumentReplacePage.completeWhatIsYourCountersignatorysIdentityDocumentReplacePage(
    'British passport', passportNumber, '', '',
  );
});

Then('I should see {string} error message displayed', async ({ pages }, expectedErrorMessage: string) => {
  const actualErrorMessageLocator = await pages.basePage.getThereIsAProblemTextErrorText();
  expect(expectedErrorMessage).toEqual(actualErrorMessageLocator!);
});


Then('I should see {string} error summary', async ({ pages }, expectedErrorMessage: string) => {
  const expectedErrorArray = expectedErrorMessage.trim().split('¬');

  const actualText = await pages.basePage.getErrorSummaryListText();
  const actualErrorArray = actualText!
    .replaceAll('\t', '') // remove ALL tabs
    .trim()             // remove leading/trailing whitespace
    .split(/\r?\n/);    // handle all newline types

  expect(actualErrorArray).toEqual(expectedErrorArray);
});

Then('I see the following EPP error summary:', async ({ pages }, table: DataTable) => {
  await expect(pages.basePage.errorSummaryItems)
    .toHaveText(table.raw().map(row => row[0]));
});

Then('I see the EPP page heading {string}', async ({ page }, heading: string) => {
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
});
