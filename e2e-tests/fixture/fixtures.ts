import { test as base } from 'playwright-bdd';
import { eppAddCriminalRecordEntryPage } from '../pages/epp-add-criminal-record-entry-page';
import { eppAddARefusedOrRevokedLicencePage } from '../pages/epp-add-a-refused-or-revoked-licence-page';
import { eppRegulatedExplosivesPrecursorsReplacePage } from '../pages/epp-regulated-explosives-precursors-replace-page';
import { eppAmendYourLicencePage } from '../pages/epp-amend-your-licence-page';
import { eppAmendLicenceDetailsPage } from '../pages/epp-amend-licence-details-page';
import { eppAmendmentSubmittedPage } from '../pages/epp-amendment-submitted-page';
import { eppAmmoniumNitrateAtOrAbove16NitrogenPage } from '../pages/epp-ammonium-nitrate-at-or-above-16-nitrogen-page';
import { eppYouDoNotNeedToApplyForALicenceNewPage } from '../pages/epp-you-do-not-need-to-apply-for-a-licence-new-page';
import { eppChangeInHomeAddressAmendPage } from '../pages/epp-change-in-home-address-amend-page';
import { eppChangeInHomeAddressReplacePage } from '../pages/epp-change-in-home-address-replace-page';
import { eppChangeInSubstancesAmendPage } from '../pages/epp-change-in-substances-amend-page';
import { eppChangeInSubstancesReplacePage } from '../pages/epp-change-in-substances-replace-page';
import { eppCheckYourAnswersAmendPage } from '../pages/epp-check-your-answers-amend-page';
import { eppCheckYourAnswersNewPage } from '../pages/epp-check-your-answers-new-page';
import { eppCheckYourAnswersReplacePage } from '../pages/epp-check-your-answers-replace-page';
import { eppCountersignatoryDetailsAmendPage } from '../pages/epp-countersignatory-details-amend-page';
import { eppCountersignatoryDetailsNewPage } from '../pages/epp-countersignatory-details-new-page';
import { eppCountersignatoryAddressAmendPage } from '../pages/epp-countersignatory-address-amend-page';
import { eppCountersignatoryAddressNewPage } from '../pages/epp-countersignatory-address-new-page';
import { eppCountersignatoryAddressReplacePage } from '../pages/epp-countersignatory-address-replace-page';
import { eppCountersignatorysContactDetailsAmendPage } from '../pages/epp-countersignatorys-contact-details-amend-page';
import { eppCountersignatorysContactDetailsNewPage } from '../pages/epp-countersignatorys-contact-details-new-page';
import { eppCountersignatorysContactDetailsReplacePage } from '../pages/epp-countersignatorys-contact-details-replace-page';
import { eppCountersignatoryDetailsReplacePage } from '../pages/epp-countersignatory-details-replace-page';
import { eppWhatIsYourCountersignatorysIdentityDocumentReplacePage } from '../pages/epp-what-is-your-countersignatorys-identity-document-replace-page';
import { eppWhatIsYourCountersignatorysIdentityDocumentAmendPage } from '../pages/epp-what-is-your-countersignatorys-identity-document-amend-page';
import { eppWhatIsYourCountersignatorysIdentityDocumentNewPage } from '../pages/epp-what-is-your-countersignatorys-identity-document-new-page';
import { eppCrimeReportDetailsPage } from '../pages/epp-crime-report-details-page';
import { eppYourCriminalRecordPage } from '../pages/epp-your-criminal-record-page';
import { eppCriminalRecordsWarningsAndCautionsPage } from '../pages/epp-criminal-records-warnings-and-cautions-page';
import { eppWhatIsYourDateOfBirthAmendPage } from '../pages/epp-what-is-your-date-of-birth-amend-page';
import { eppDeclarationAmendPage } from '../pages/epp-declaration-amend-page';
import { eppDeclarationReplacePage } from '../pages/epp-declaration-replace-page';
import { epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage } from '../pages/epp-2-4-dinitrophenol-dnp-and-its-compounds-including-dinitrophenolate-page';
import { eppYourDoctorsContactDetailsPage } from '../pages/epp-your-doctors-contact-details-page';
import { eppEnterYourLicenceNumberReplacePage } from '../pages/epp-enter-your-licence-number-replace-page';
import { eppEnterYourLicenceNumberRenewPage } from '../pages/epp-enter-your-licence-number-renew-page';
import { eppNitromethaneAbove30WeightByWeightPage } from '../pages/epp-nitromethane-above-30-weight-by-weight-page';
import { eppExplosivesPrecursorsPage } from '../pages/epp-explosives-precursors-page';
import { eppExplosivesPrecursorsOnYourLicenceReplacePage } from '../pages/epp-explosives-precursors-on-your-licence-replace-page';
import { eppExplosivesPrecursorsOnYourLicenceAmendPage } from '../pages/epp-explosives-precursors-on-your-licence-amend-page';
import { eppExplosivesPrecursorsOnYourLicenceNewPage } from '../pages/epp-explosives-precursors-on-your-licence-new-page';
import { eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage } from '../pages/epp-have-any-of-your-details-changed-since-the-licence-was-issued-page';
import { eppHaveYouReportedTheTheftToThePolicePage } from '../pages/epp-have-you-reported-the-theft-to-the-police-page';
import { eppWhatTypeOfApplicationDoYouNeedToMakeHomePage } from '../pages/epp-what-type-of-application-do-you-need-to-make-home-page';
import { eppEnterYourLicenceNumberAmendPage } from '../pages/epp-enter-your-licence-number-amend-page';
import { eppMedicalDeclarationPage } from '../pages/epp-medical-declaration-page';
import { eppYourNamePage } from '../pages/epp-your-name-page';
import { eppDeclarationNewPage } from '../pages/epp-declaration-new-page';
import { eppOtherLicencesPage } from '../pages/epp-other-licences-page';
import { eppOtherNamesPage } from '../pages/epp-other-names-page';
import { eppOtherNamesSummaryPage } from '../pages/epp-other-names-summary-page';
import { eppOtherNationalitiesPage } from '../pages/epp-other-nationalities-page';
import { eppThalliumAndItsSaltsPage } from '../pages/epp-thallium-and-its-salts-page';
import { eppPoisonsOnYourLicenceReplacePage } from '../pages/epp-poisons-on-your-licence-replace-page';
import { eppPoisonsPage } from '../pages/epp-poisons-page';
import { eppPoisonsOnYourLicenceNewPage } from '../pages/epp-poisons-on-your-licence-new-page';
import { eppPreviousAddressPage } from '../pages/epp-previous-address-page';
import { eppRevokedOrRefusedLicenceHistoryPage } from '../pages/epp-revoked-or-refused-licence-history-page';
import { eppRegulatedExplosivesPrecursorsNewPage } from '../pages/epp-regulated-explosives-precursors-new-page';
import { eppRegulatedExplosivesPrecursorsAmendPage } from '../pages/epp-regulated-explosives-precursors-amend-page';
import { eppRegulatedPoisonsAmendPage } from '../pages/epp-regulated-poisons-amend-page';
import { eppRegulatedPoisonsNewPage } from '../pages/epp-regulated-poisons-new-page';
import { eppRegulatedPoisonsReplacePage } from '../pages/epp-regulated-poisons-replace-page';
import { eppPreviousAddressesForLast5YearsPage } from '../pages/epp-previous-addresses-for-last-5-years-page';
import { eppUploadBritishPassportNewPage } from '../pages/epp-upload-british-passport-new-page';
import { eppUploadBritishPassportReplacePage } from '../pages/epp-upload-british-passport-replace-page';
import { eppUploadCertificateOfGoodConductOptionalNewPage } from '../pages/epp-upload-certificate-of-good-conduct-optional-new-page';
import { eppUploadCertificateOfGoodConductOptionalReplacePage } from '../pages/epp-upload-certificate-of-good-conduct-optional-replace-page';
import { eppUploadPassportNewPage } from '../pages/epp-upload-passport-new-page';
import { eppUploadYourMedicalFormOptionalPage } from '../pages/epp-upload-your-medical-form-optional-page';
import { eppUploadPassportReplacePage } from '../pages/epp-upload-passport-replace-page';
import { eppUploadProofOfAddressAmendPage } from '../pages/epp-upload-proof-of-address-amend-page';
import { eppUploadProofOfAddressNewPage } from '../pages/epp-upload-proof-of-address-new-page';
import { eppUploadProofOfAddressReplacePage } from '../pages/epp-upload-proof-of-address-replace-page';
import { eppUploadUKDrivingLicenceNewPage } from '../pages/epp-upload-uk-driving-licence-new-page';
import { eppUploadUKDrivingLicenceReplacePage } from '../pages/epp-upload-uk-driving-licence-replace-page';
import { eppWhatAreYourContactDetailsAmendPage } from '../pages/epp-what-are-your-contact-details-amend-page';
import { eppWhatAreYourContactDetailsNewPage } from '../pages/epp-what-are-your-contact-details-new-page';
import { eppWhatAreYourContactDetailsReplacePage } from '../pages/epp-what-are-your-contact-details-replace-page';
import { eppWhatIsYourHomeAddressNewPage } from '../pages/epp-what-is-your-home-address-new-page';
import { eppWhatIsYourNameOnTheLicenceAmendPage } from '../pages/epp-what-is-your-name-on-the-licence-amend-page';
import { eppWhatIsYourDateOfBirthReplacePage } from '../pages/epp-what-is-your-date-of-birth-replace-page';
import { eppWhatIsYourHomeAddressAmendPage } from '../pages/epp-what-is-your-home-address-amend-page';
import { eppWhatIsYourHomeAddressReplacePage } from '../pages/epp-what-is-your-home-address-replace-page';
import { eppWhatIsYourNameOnTheLicenceReplacePage } from '../pages/epp-what-is-your-name-on-the-licence-replace-page';
import { eppWhatIsYourNewAddressAmendPage } from '../pages/epp-what-is-your-new-address-amend-page';
import { eppWhatIsYourNewAddressReplacePage } from '../pages/epp-what-is-your-new-address-replace-page';
import { eppWhatIsYourNewNameAmendPage } from '../pages/epp-what-is-your-new-name-amend-page';
import { eppWhatIsYourNewNameReplacePage } from '../pages/epp-what-is-your-new-name-replace-page';
import { eppWhatTypeOfApplicationDoYouNeedToMakePage } from '../pages/epp-what-type-of-application-do-you-need-to-make-page';
import { eppWhichIdentityDocumentDoYouWantToUseReplacePage } from '../pages/epp-which-identity-document-do-you-want-to-use-replace-page';
import { eppWhichIdentityDocumentDoYouWantToUseNewPage } from '../pages/epp-which-identity-document-do-you-want-to-use-new-page';
import { eppWhyDoYouNeedAReplacementLicencePage } from '../pages/epp-why-do-you-need-a-replacement-licence-page';
import { eppYouDoNotNeedToApplyForALicenceRenewPage } from '../pages/epp-you-do-not-need-to-apply-for-a-licence-renew-page';
import { eppYourDetailsPage } from '../pages/epp-your-details-page';
import { eppYourMedicalHistoryPage } from '../pages/epp-your-medical-history-page';

export type Pages = {
  eppAddCriminalRecordEntryPage: eppAddCriminalRecordEntryPage;
  eppAddARefusedOrRevokedLicencePage: eppAddARefusedOrRevokedLicencePage;
  eppRegulatedExplosivesPrecursorsReplacePage: eppRegulatedExplosivesPrecursorsReplacePage;
  eppAmendYourLicencePage: eppAmendYourLicencePage;
  eppAmendLicenceDetailsPage: eppAmendLicenceDetailsPage;
  eppAmendmentSubmittedPage: eppAmendmentSubmittedPage;
  eppAmmoniumNitrateAtOrAbove16NitrogenPage: eppAmmoniumNitrateAtOrAbove16NitrogenPage;
  eppYouDoNotNeedToApplyForALicenceNewPage: eppYouDoNotNeedToApplyForALicenceNewPage;
  eppChangeInHomeAddressAmendPage: eppChangeInHomeAddressAmendPage;
  eppChangeInHomeAddressReplacePage: eppChangeInHomeAddressReplacePage;
  eppChangeInSubstancesAmendPage: eppChangeInSubstancesAmendPage;
  eppChangeInSubstancesReplacePage: eppChangeInSubstancesReplacePage;
  eppCheckYourAnswersAmendPage: eppCheckYourAnswersAmendPage;
  eppCheckYourAnswersNewPage: eppCheckYourAnswersNewPage;
  eppCheckYourAnswersReplacePage: eppCheckYourAnswersReplacePage;
  eppCountersignatoryDetailsAmendPage: eppCountersignatoryDetailsAmendPage;
  eppCountersignatoryDetailsNewPage: eppCountersignatoryDetailsNewPage;
  eppCountersignatoryAddressAmendPage: eppCountersignatoryAddressAmendPage;
  eppCountersignatoryAddressNewPage: eppCountersignatoryAddressNewPage;
  eppCountersignatoryAddressReplacePage: eppCountersignatoryAddressReplacePage;
  eppCountersignatorysContactDetailsAmendPage: eppCountersignatorysContactDetailsAmendPage;
  eppCountersignatorysContactDetailsNewPage: eppCountersignatorysContactDetailsNewPage;
  eppCountersignatorysContactDetailsReplacePage: eppCountersignatorysContactDetailsReplacePage;
  eppCountersignatoryDetailsReplacePage: eppCountersignatoryDetailsReplacePage;
  eppWhatIsYourCountersignatorysIdentityDocumentReplacePage: eppWhatIsYourCountersignatorysIdentityDocumentReplacePage;
  eppWhatIsYourCountersignatorysIdentityDocumentAmendPage: eppWhatIsYourCountersignatorysIdentityDocumentAmendPage;
  eppWhatIsYourCountersignatorysIdentityDocumentNewPage: eppWhatIsYourCountersignatorysIdentityDocumentNewPage;
  eppCrimeReportDetailsPage: eppCrimeReportDetailsPage;
  eppYourCriminalRecordPage: eppYourCriminalRecordPage;
  eppCriminalRecordsWarningsAndCautionsPage: eppCriminalRecordsWarningsAndCautionsPage;
  eppWhatIsYourDateOfBirthAmendPage: eppWhatIsYourDateOfBirthAmendPage;
  eppDeclarationAmendPage: eppDeclarationAmendPage;
  eppDeclarationReplacePage: eppDeclarationReplacePage;
  epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage: epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage;
  eppYourDoctorsContactDetailsPage: eppYourDoctorsContactDetailsPage;
  eppEnterYourLicenceNumberReplacePage: eppEnterYourLicenceNumberReplacePage;
  eppEnterYourLicenceNumberRenewPage: eppEnterYourLicenceNumberRenewPage;
  eppNitromethaneAbove30WeightByWeightPage: eppNitromethaneAbove30WeightByWeightPage;
  eppExplosivesPrecursorsPage: eppExplosivesPrecursorsPage;
  eppExplosivesPrecursorsOnYourLicenceReplacePage: eppExplosivesPrecursorsOnYourLicenceReplacePage;
  eppExplosivesPrecursorsOnYourLicenceAmendPage: eppExplosivesPrecursorsOnYourLicenceAmendPage;
  eppExplosivesPrecursorsOnYourLicenceNewPage: eppExplosivesPrecursorsOnYourLicenceNewPage;
  eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage: eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage;
  eppHaveYouReportedTheTheftToThePolicePage: eppHaveYouReportedTheTheftToThePolicePage;
  eppWhatTypeOfApplicationDoYouNeedToMakeHomePage: eppWhatTypeOfApplicationDoYouNeedToMakeHomePage;
  eppEnterYourLicenceNumberAmendPage: eppEnterYourLicenceNumberAmendPage;
  eppMedicalDeclarationPage: eppMedicalDeclarationPage;
  eppYourNamePage: eppYourNamePage;
  eppDeclarationNewPage: eppDeclarationNewPage;
  eppOtherLicencesPage: eppOtherLicencesPage;
  eppOtherNamesPage: eppOtherNamesPage;
  eppOtherNamesSummaryPage: eppOtherNamesSummaryPage;
  eppOtherNationalitiesPage: eppOtherNationalitiesPage;
  eppThalliumAndItsSaltsPage: eppThalliumAndItsSaltsPage;
  eppPoisonsOnYourLicenceReplacePage: eppPoisonsOnYourLicenceReplacePage;
  eppPoisonsPage: eppPoisonsPage;
  eppPoisonsOnYourLicenceNewPage: eppPoisonsOnYourLicenceNewPage;
  eppPreviousAddressPage: eppPreviousAddressPage;
  eppRevokedOrRefusedLicenceHistoryPage: eppRevokedOrRefusedLicenceHistoryPage;
  eppRegulatedExplosivesPrecursorsNewPage: eppRegulatedExplosivesPrecursorsNewPage;
  eppRegulatedExplosivesPrecursorsAmendPage: eppRegulatedExplosivesPrecursorsAmendPage;
  eppRegulatedPoisonsAmendPage: eppRegulatedPoisonsAmendPage;
  eppRegulatedPoisonsNewPage: eppRegulatedPoisonsNewPage;
  eppRegulatedPoisonsReplacePage: eppRegulatedPoisonsReplacePage;
  eppPreviousAddressesForLast5YearsPage: eppPreviousAddressesForLast5YearsPage;
  eppUploadBritishPassportNewPage: eppUploadBritishPassportNewPage;
  eppUploadBritishPassportReplacePage: eppUploadBritishPassportReplacePage;
  eppUploadCertificateOfGoodConductOptionalNewPage: eppUploadCertificateOfGoodConductOptionalNewPage;
  eppUploadCertificateOfGoodConductOptionalReplacePage: eppUploadCertificateOfGoodConductOptionalReplacePage;
  eppUploadPassportNewPage: eppUploadPassportNewPage;
  eppUploadYourMedicalFormOptionalPage: eppUploadYourMedicalFormOptionalPage;
  eppUploadPassportReplacePage: eppUploadPassportReplacePage;
  eppUploadProofOfAddressAmendPage: eppUploadProofOfAddressAmendPage;
  eppUploadProofOfAddressNewPage: eppUploadProofOfAddressNewPage;
  eppUploadProofOfAddressReplacePage: eppUploadProofOfAddressReplacePage;
  eppUploadUKDrivingLicenceNewPage: eppUploadUKDrivingLicenceNewPage;
  eppUploadUKDrivingLicenceReplacePage: eppUploadUKDrivingLicenceReplacePage;
  eppWhatAreYourContactDetailsAmendPage: eppWhatAreYourContactDetailsAmendPage;
  eppWhatAreYourContactDetailsNewPage: eppWhatAreYourContactDetailsNewPage;
  eppWhatAreYourContactDetailsReplacePage: eppWhatAreYourContactDetailsReplacePage;
  eppWhatIsYourHomeAddressNewPage: eppWhatIsYourHomeAddressNewPage;
  eppWhatIsYourNameOnTheLicenceAmendPage: eppWhatIsYourNameOnTheLicenceAmendPage;
  eppWhatIsYourDateOfBirthReplacePage: eppWhatIsYourDateOfBirthReplacePage;
  eppWhatIsYourHomeAddressAmendPage: eppWhatIsYourHomeAddressAmendPage;
  eppWhatIsYourHomeAddressReplacePage: eppWhatIsYourHomeAddressReplacePage;
  eppWhatIsYourNameOnTheLicenceReplacePage: eppWhatIsYourNameOnTheLicenceReplacePage;
  eppWhatIsYourNewAddressAmendPage: eppWhatIsYourNewAddressAmendPage;
  eppWhatIsYourNewAddressReplacePage: eppWhatIsYourNewAddressReplacePage;
  eppWhatIsYourNewNameAmendPage: eppWhatIsYourNewNameAmendPage;
  eppWhatIsYourNewNameReplacePage: eppWhatIsYourNewNameReplacePage;
  eppWhatTypeOfApplicationDoYouNeedToMakePage: eppWhatTypeOfApplicationDoYouNeedToMakePage;
  eppWhichIdentityDocumentDoYouWantToUseReplacePage: eppWhichIdentityDocumentDoYouWantToUseReplacePage;
  eppWhichIdentityDocumentDoYouWantToUseNewPage: eppWhichIdentityDocumentDoYouWantToUseNewPage;
  eppWhyDoYouNeedAReplacementLicencePage: eppWhyDoYouNeedAReplacementLicencePage;
  eppYouDoNotNeedToApplyForALicenceRenewPage: eppYouDoNotNeedToApplyForALicenceRenewPage;
  eppYourDetailsPage: eppYourDetailsPage;
  eppYourMedicalHistoryPage: eppYourMedicalHistoryPage;
};

export const test = base.extend<{ pages: Pages }>({
  pages: async ({ page }, use) => {
    await use({
      eppAddCriminalRecordEntryPage: new eppAddCriminalRecordEntryPage(page),
      eppAddARefusedOrRevokedLicencePage: new eppAddARefusedOrRevokedLicencePage(page),
      eppRegulatedExplosivesPrecursorsReplacePage: new eppRegulatedExplosivesPrecursorsReplacePage(page),
      eppAmendYourLicencePage: new eppAmendYourLicencePage(page),
      eppAmendLicenceDetailsPage: new eppAmendLicenceDetailsPage(page),
      eppAmendmentSubmittedPage: new eppAmendmentSubmittedPage(page),
      eppAmmoniumNitrateAtOrAbove16NitrogenPage: new eppAmmoniumNitrateAtOrAbove16NitrogenPage(page),
      eppYouDoNotNeedToApplyForALicenceNewPage: new eppYouDoNotNeedToApplyForALicenceNewPage(page),
      eppChangeInHomeAddressAmendPage: new eppChangeInHomeAddressAmendPage(page),
      eppChangeInHomeAddressReplacePage: new eppChangeInHomeAddressReplacePage(page),
      eppChangeInSubstancesAmendPage: new eppChangeInSubstancesAmendPage(page),
      eppChangeInSubstancesReplacePage: new eppChangeInSubstancesReplacePage(page),
      eppCheckYourAnswersAmendPage: new eppCheckYourAnswersAmendPage(page),
      eppCheckYourAnswersNewPage: new eppCheckYourAnswersNewPage(page),
      eppCheckYourAnswersReplacePage: new eppCheckYourAnswersReplacePage(page),
      eppCountersignatoryDetailsAmendPage: new eppCountersignatoryDetailsAmendPage(page),
      eppCountersignatoryDetailsNewPage: new eppCountersignatoryDetailsNewPage(page),
      eppCountersignatoryAddressAmendPage: new eppCountersignatoryAddressAmendPage(page),
      eppCountersignatoryAddressNewPage: new eppCountersignatoryAddressNewPage(page),
      eppCountersignatoryAddressReplacePage: new eppCountersignatoryAddressReplacePage(page),
      eppCountersignatorysContactDetailsAmendPage: new eppCountersignatorysContactDetailsAmendPage(page),
      eppCountersignatorysContactDetailsNewPage: new eppCountersignatorysContactDetailsNewPage(page),
      eppCountersignatorysContactDetailsReplacePage: new eppCountersignatorysContactDetailsReplacePage(page),
      eppCountersignatoryDetailsReplacePage: new eppCountersignatoryDetailsReplacePage(page),
      eppWhatIsYourCountersignatorysIdentityDocumentReplacePage: new eppWhatIsYourCountersignatorysIdentityDocumentReplacePage(page),
      eppWhatIsYourCountersignatorysIdentityDocumentAmendPage: new eppWhatIsYourCountersignatorysIdentityDocumentAmendPage(page),
      eppWhatIsYourCountersignatorysIdentityDocumentNewPage: new eppWhatIsYourCountersignatorysIdentityDocumentNewPage(page),
      eppCrimeReportDetailsPage: new eppCrimeReportDetailsPage(page),
      eppYourCriminalRecordPage: new eppYourCriminalRecordPage(page),
      eppCriminalRecordsWarningsAndCautionsPage: new eppCriminalRecordsWarningsAndCautionsPage(page),
      eppWhatIsYourDateOfBirthAmendPage: new eppWhatIsYourDateOfBirthAmendPage(page),
      eppDeclarationAmendPage: new eppDeclarationAmendPage(page),
      eppDeclarationReplacePage: new eppDeclarationReplacePage(page),
      epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage: new epp24DinitrophenolDNPAndItsCompoundsIncludingDinitrophenolatePage(page),
      eppYourDoctorsContactDetailsPage: new eppYourDoctorsContactDetailsPage(page),
      eppEnterYourLicenceNumberReplacePage: new eppEnterYourLicenceNumberReplacePage(page),
      eppEnterYourLicenceNumberRenewPage: new eppEnterYourLicenceNumberRenewPage(page),
      eppNitromethaneAbove30WeightByWeightPage: new eppNitromethaneAbove30WeightByWeightPage(page),
      eppExplosivesPrecursorsPage: new eppExplosivesPrecursorsPage(page),
      eppExplosivesPrecursorsOnYourLicenceReplacePage: new eppExplosivesPrecursorsOnYourLicenceReplacePage(page),
      eppExplosivesPrecursorsOnYourLicenceAmendPage: new eppExplosivesPrecursorsOnYourLicenceAmendPage(page),
      eppExplosivesPrecursorsOnYourLicenceNewPage: new eppExplosivesPrecursorsOnYourLicenceNewPage(page),
      eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage: new eppHaveAnyOfYourDetailsChangedSinceTheLicenceWasIssuedPage(page),
      eppHaveYouReportedTheTheftToThePolicePage: new eppHaveYouReportedTheTheftToThePolicePage(page),
      eppWhatTypeOfApplicationDoYouNeedToMakeHomePage: new eppWhatTypeOfApplicationDoYouNeedToMakeHomePage(page),
      eppEnterYourLicenceNumberAmendPage: new eppEnterYourLicenceNumberAmendPage(page),
      eppMedicalDeclarationPage: new eppMedicalDeclarationPage(page),
      eppYourNamePage: new eppYourNamePage(page),
      eppDeclarationNewPage: new eppDeclarationNewPage(page),
      eppOtherLicencesPage: new eppOtherLicencesPage(page),
      eppOtherNamesPage: new eppOtherNamesPage(page),
      eppOtherNamesSummaryPage: new eppOtherNamesSummaryPage(page),
      eppOtherNationalitiesPage: new eppOtherNationalitiesPage(page),
      eppThalliumAndItsSaltsPage: new eppThalliumAndItsSaltsPage(page),
      eppPoisonsOnYourLicenceReplacePage: new eppPoisonsOnYourLicenceReplacePage(page),
      eppPoisonsPage: new eppPoisonsPage(page),
      eppPoisonsOnYourLicenceNewPage: new eppPoisonsOnYourLicenceNewPage(page),
      eppPreviousAddressPage: new eppPreviousAddressPage(page),
      eppRevokedOrRefusedLicenceHistoryPage: new eppRevokedOrRefusedLicenceHistoryPage(page),
      eppRegulatedExplosivesPrecursorsNewPage: new eppRegulatedExplosivesPrecursorsNewPage(page),
      eppRegulatedExplosivesPrecursorsAmendPage: new eppRegulatedExplosivesPrecursorsAmendPage(page),
      eppRegulatedPoisonsAmendPage: new eppRegulatedPoisonsAmendPage(page),
      eppRegulatedPoisonsNewPage: new eppRegulatedPoisonsNewPage(page),
      eppRegulatedPoisonsReplacePage: new eppRegulatedPoisonsReplacePage(page),
      eppPreviousAddressesForLast5YearsPage: new eppPreviousAddressesForLast5YearsPage(page),
      eppUploadBritishPassportNewPage: new eppUploadBritishPassportNewPage(page),
      eppUploadBritishPassportReplacePage: new eppUploadBritishPassportReplacePage(page),
      eppUploadCertificateOfGoodConductOptionalNewPage: new eppUploadCertificateOfGoodConductOptionalNewPage(page),
      eppUploadCertificateOfGoodConductOptionalReplacePage: new eppUploadCertificateOfGoodConductOptionalReplacePage(page),
      eppUploadPassportNewPage: new eppUploadPassportNewPage(page),
      eppUploadYourMedicalFormOptionalPage: new eppUploadYourMedicalFormOptionalPage(page),
      eppUploadPassportReplacePage: new eppUploadPassportReplacePage(page),
      eppUploadProofOfAddressAmendPage: new eppUploadProofOfAddressAmendPage(page),
      eppUploadProofOfAddressNewPage: new eppUploadProofOfAddressNewPage(page),
      eppUploadProofOfAddressReplacePage: new eppUploadProofOfAddressReplacePage(page),
      eppUploadUKDrivingLicenceNewPage: new eppUploadUKDrivingLicenceNewPage(page),
      eppUploadUKDrivingLicenceReplacePage: new eppUploadUKDrivingLicenceReplacePage(page),
      eppWhatAreYourContactDetailsAmendPage: new eppWhatAreYourContactDetailsAmendPage(page),
      eppWhatAreYourContactDetailsNewPage: new eppWhatAreYourContactDetailsNewPage(page),
      eppWhatAreYourContactDetailsReplacePage: new eppWhatAreYourContactDetailsReplacePage(page),
      eppWhatIsYourHomeAddressNewPage: new eppWhatIsYourHomeAddressNewPage(page),
      eppWhatIsYourNameOnTheLicenceAmendPage: new eppWhatIsYourNameOnTheLicenceAmendPage(page),
      eppWhatIsYourDateOfBirthReplacePage: new eppWhatIsYourDateOfBirthReplacePage(page),
      eppWhatIsYourHomeAddressAmendPage: new eppWhatIsYourHomeAddressAmendPage(page),
      eppWhatIsYourHomeAddressReplacePage: new eppWhatIsYourHomeAddressReplacePage(page),
      eppWhatIsYourNameOnTheLicenceReplacePage: new eppWhatIsYourNameOnTheLicenceReplacePage(page),
      eppWhatIsYourNewAddressAmendPage: new eppWhatIsYourNewAddressAmendPage(page),
      eppWhatIsYourNewAddressReplacePage: new eppWhatIsYourNewAddressReplacePage(page),
      eppWhatIsYourNewNameAmendPage: new eppWhatIsYourNewNameAmendPage(page),
      eppWhatIsYourNewNameReplacePage: new eppWhatIsYourNewNameReplacePage(page),
      eppWhatTypeOfApplicationDoYouNeedToMakePage: new eppWhatTypeOfApplicationDoYouNeedToMakePage(page),
      eppWhichIdentityDocumentDoYouWantToUseReplacePage: new eppWhichIdentityDocumentDoYouWantToUseReplacePage(page),
      eppWhichIdentityDocumentDoYouWantToUseNewPage: new eppWhichIdentityDocumentDoYouWantToUseNewPage(page),
      eppWhyDoYouNeedAReplacementLicencePage: new eppWhyDoYouNeedAReplacementLicencePage(page),
      eppYouDoNotNeedToApplyForALicenceRenewPage: new eppYouDoNotNeedToApplyForALicenceRenewPage(page),
      eppYourDetailsPage: new eppYourDetailsPage(page),
      eppYourMedicalHistoryPage: new eppYourMedicalHistoryPage(page),
    });
  },
});

export const expect = test.expect;



