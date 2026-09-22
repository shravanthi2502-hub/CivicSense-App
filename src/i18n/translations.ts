import type { Language } from "@/types";

export interface Translations {
  appName: string;
  appTagline: string;
  navReport: string;
  navTrack: string;
  languageToggle: string;

  reportTitle: string;
  reportSubtitle: string;
  pipelineReport: string;
  pipelineClassify: string;
  pipelineTrack: string;

  reportTypeCivic: string;
  reportTypeDelayed: string;
  reportTypeDelayedDesc: string;

  photoLabel: string;
  photoCamera: string;
  photoGallery: string;
  photoRetake: string;
  photoHint: string;

  noteLabel: string;
  notePlaceholder: string;

  locationLabel: string;
  useLocation: string;
  gettingLocation: string;
  locationError: string;
  areaLabel: string;
  areaPlaceholder: string;
  streetLabel: string;
  streetPlaceholder: string;
  dateLabel: string;

  submitReport: string;
  classifying: string;
  submitting: string;

  classifiedAs: string;
  routedTo: string;
  routingReason: string;
  draftLetter: string;
  draftHint: string;
  rtiApplication: string;
  saveAndTrack: string;
  editDraft: string;

  markAsSent: string;
  savedSuccess: string;

  trackTitle: string;
  trackSubtitle: string;
  trackEmpty: string;
  trackEmptyHint: string;
  trackNewReport: string;
  viewLetter: string;
  viewEscalation: string;
  linkedDuplicates: string;
  linkedSingular: string;

  statusSent: string;
  statusAwaiting: string;
  statusOverdue: string;
  statusEscalated: string;
  statusResolved: string;

  filterAll: string;
  filterPending: string;
  filterActive: string;
  filterDone: string;

  areaLabel_colon: string;
  dateObserved: string;
  category: string;
  department: string;
  daysAgo: string;
  daysAgoOne: string;
  today: string;

  adminTitle: string;
  adminSubtitle: string;
  adminBack: string;
  adminTotalComplaints: string;
  adminAvgDaysOpen: string;
  adminOverdueCount: string;
  adminEscalatedCount: string;
  adminResolvedCount: string;
  adminDensityByArea: string;
  adminPriorityRanking: string;
  adminPriorityScore: string;
  adminDaysOpen: string;
  adminLinkedCount: string;
  adminComplaintsList: string;
  adminNoLinked: string;
  adminReports: string;
  adminAwaiting: string;

  errorGeneric: string;
  errorClassify: string;
  errorSave: string;
  errorLoad: string;
  retry: string;
  back: string;
  backToReport: string;
}

const en: Translations = {
  appName: "CivicSense",
  appTagline: "Coimbatore civic complaint assistant",
  navReport: "Report",
  navTrack: "Track",
  languageToggle: "தமிழ்",

  reportTitle: "Report a civic issue",
  reportSubtitle: "Take a photo, add details, and we'll classify and draft your complaint",
  pipelineReport: "Report",
  pipelineClassify: "Classify",
  pipelineTrack: "Track",

  reportTypeCivic: "Civic issue",
  reportTypeDelayed: "Delayed service",
  reportTypeDelayedDesc: "Certificates, pensions, and other delayed civic services",

  photoLabel: "Photo",
  photoCamera: "Take photo",
  photoGallery: "Choose from gallery",
  photoRetake: "Retake",
  photoHint: "A clear photo helps us identify the issue type",

  noteLabel: "Note (optional)",
  notePlaceholder: "Describe the issue in English or தமிழ்…",

  locationLabel: "Location",
  useLocation: "Use my current location",
  gettingLocation: "Locating…",
  locationError: "Could not get your location. Please select your area manually.",
  areaLabel: "Area",
  areaPlaceholder: "Select your area",
  streetLabel: "Street / Landmark",
  streetPlaceholder: "e.g., Near bus stand",
  dateLabel: "Date observed",

  submitReport: "Submit and classify",
  classifying: "Classifying…",
  submitting: "Submitting…",

  classifiedAs: "Classified as",
  routedTo: "Routed to",
  routingReason: "Reason",
  draftLetter: "Complaint letter draft",
  draftHint: "You can edit this draft before saving",
  rtiApplication: "RTI application draft",
  saveAndTrack: "Save and track",
  editDraft: "Edit draft",

  markAsSent: "Mark as sent",
  savedSuccess: "Complaint saved successfully",

  trackTitle: "Your complaints",
  trackSubtitle: "Track the status of complaints you've submitted",
  trackEmpty: "No complaints yet",
  trackEmptyHint: "Your submitted complaints will appear here",
  trackNewReport: "New report",
  viewLetter: "View letter",
  viewEscalation: "View escalation letter",
  linkedDuplicates: "linked complaints",
  linkedSingular: "linked complaint",

  statusSent: "Sent",
  statusAwaiting: "Awaiting",
  statusOverdue: "Overdue",
  statusEscalated: "Escalated",
  statusResolved: "Resolved",

  filterAll: "All",
  filterPending: "Pending",
  filterActive: "Active",
  filterDone: "Resolved",

  areaLabel_colon: "Area",
  dateObserved: "Date observed",
  category: "Category",
  department: "Department",
  daysAgo: "days ago",
  daysAgoOne: "day ago",
  today: "today",

  adminTitle: "Admin dashboard",
  adminSubtitle: "City-wide complaint overview for Coimbatore municipal corporation",
  adminBack: "Back to citizen view",
  adminTotalComplaints: "Total complaints",
  adminAvgDaysOpen: "Avg. days open",
  adminOverdueCount: "Overdue",
  adminEscalatedCount: "Escalated",
  adminResolvedCount: "Resolved",
  adminDensityByArea: "Complaint density by area",
  adminPriorityRanking: "Priority ranking",
  adminPriorityScore: "Priority score",
  adminDaysOpen: "Days open",
  adminLinkedCount: "Linked",
  adminComplaintsList: "All complaints",
  adminNoLinked: "—",
  adminReports: "Reports",
  adminAwaiting: "Awaiting",

  errorGeneric: "Something went wrong",
  errorClassify: "Could not classify the complaint. Please try again.",
  errorSave: "Could not save the complaint. Please try again.",
  errorLoad: "Could not load complaints. Please try again.",
  retry: "Try again",
  back: "Back",
  backToReport: "Back to report",
};

const ta: Translations = {
  appName: "CivicSense",
  appTagline: "கோயம்புத்தூர் மாநகராட்சி புகார் உதவியாளர்",
  navReport: "புகார்",
  navTrack: "கண்காணிப்பு",
  languageToggle: "English",

  reportTitle: "புகார் தெரிவிக்க",
  reportSubtitle: "புகைப்படம் எடுத்து, விவரங்களைச் சேர்த்து, உங்கள் புகாரை நாங்கள் வகைப்படுத்தி எழுதுவோம்",
  pipelineReport: "புகார்",
  pipelineClassify: "வகைப்படுத்தல்",
  pipelineTrack: "கண்காணிப்பு",

  reportTypeCivic: "பொதுப் பிரச்சனை",
  reportTypeDelayed: "தாமதமான சேவை",
  reportTypeDelayedDesc: "சான்றிதழ்கள், ஓய்வூதியம் மற்றும் பிற தாமதமான சேவைகள்",

  photoLabel: "புகைப்படம்",
  photoCamera: "புகைப்படம் எடு",
  photoGallery: "கேலரியிலிருந்து தேர்",
  photoRetake: "மீண்டும் எடு",
  photoHint: "தெளிவான புகைப்படம் பிரச்சனையை அடையாளம் காண உதவும்",

  noteLabel: "குறிப்பு (விரும்பினால்)",
  notePlaceholder: "பிரச்சனையை ஆங்கிலம் அல்லது தமிழில் விவரிக்கவும்…",

  locationLabel: "இடம்",
  useLocation: "எனது தற்போதைய இடத்தைப் பயன்படுத்து",
  gettingLocation: "இடத்தைக் கண்டறிகிறோம்…",
  locationError: "உங்கள் இடத்தைப் பெல முடியவில்லை. தயவுசெய்து பகுதியைக் கைமுறையாகத் தேர்ந்தெடுக்கவும்.",
  areaLabel: "பகுதி",
  areaPlaceholder: "உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்",
  streetLabel: "தெரு / அடையாளச் சின்னம்",
  streetPlaceholder: "உதா., பேருந்து நிலையம் அருகே",
  dateLabel: "கவனித்த தேதி",

  submitReport: "சமர்ப்பித்து வகைப்படுத்து",
  classifying: "வகைப்படுத்துகிறோம்…",
  submitting: "சமர்ப்பிக்கிறோம்…",

  classifiedAs: "வகைப்படுத்தப்பட்டது",
  routedTo: "அனுப்பப்பட்ட துறை",
  routingReason: "காரணம்",
  draftLetter: "புகார் கடித வரைவு",
  draftHint: "சேமிப்பதற்கு முன் இந்த வரைவைத் திருத்தலாம்",
  rtiApplication: "RTI விண்ணப்ப வரைவு",
  saveAndTrack: "சேமித்து கண்காணி",
  editDraft: "வரைவைத் திருத்து",

  markAsSent: "அனுப்பியதாகக் குறி",
  savedSuccess: "புகார் வெற்றிகரமாகச் சேமிக்கப்பட்டது",

  trackTitle: "உங்கள் புகார்கள்",
  trackSubtitle: "நீங்கள் சமர்ப்பித்த புகார்களின் நிலையைக் கண்காணிக்கவும்",
  trackEmpty: "இன்னும் புகார்கள் இல்லை",
  trackEmptyHint: "நீங்கள் சமர்ப்பித்த புகார்கள் இங்கே தோன்றும்",
  trackNewReport: "புதிய புகார்",
  viewLetter: "கடிதத்தைப் பார்",
  viewEscalation: "உயர்த்தப்பட்ட கடிதத்தைப் பார்",
  linkedDuplicates: "இணைக்கப்பட்ட புகார்கள்",
  linkedSingular: "இணைக்கப்பட்ட புகார்",

  statusSent: "அனுப்பப்பட்டது",
  statusAwaiting: "காத்திருக்கிறது",
  statusOverdue: "காலதாமதம்",
  statusEscalated: "உயர்த்தப்பட்டது",
  statusResolved: "தீர்க்கப்பட்டது",

  filterAll: "அனைத்தும்",
  filterPending: "நிலுவையில்",
  filterActive: "செயலில்",
  filterDone: "தீர்க்கப்பட்டது",

  areaLabel_colon: "பகுதி",
  dateObserved: "கவனித்த தேதி",
  category: "வகை",
  department: "துறை",
  daysAgo: "நாட்களுக்கு முன்",
  daysAgoOne: "நாளுக்கு முன்",
  today: "இன்று",

  adminTitle: "நிர்வாக டாஷ்போர்டு",
  adminSubtitle: "கோயம்புத்தூர் மாநகராட்சிக்கான நகரம் தழுவிய புகார் கண்ணோட்டம்",
  adminBack: "குடிமக்கள் பார்வைக்குத் திரும்பு",
  adminTotalComplaints: "மொத்த புகார்கள்",
  adminAvgDaysOpen: "சராசரி நாட்கள்",
  adminOverdueCount: "காலதாமதம்",
  adminEscalatedCount: "உயர்த்தப்பட்டது",
  adminResolvedCount: "தீர்க்கப்பட்டது",
  adminDensityByArea: "பகுதி வாரியான புகார் அடர்த்தி",
  adminPriorityRanking: "முன்னுரிமை தரவரிசை",
  adminPriorityScore: "முன்னுரிமை மதிப்பெண்",
  adminDaysOpen: "நாட்கள்",
  adminLinkedCount: "இணைக்கப்பட்டது",
  adminComplaintsList: "அனைத்து புகார்களும்",
  adminNoLinked: "—",
  adminReports: "புகார்கள்",
  adminAwaiting: "காத்திருக்கிறது",

  errorGeneric: "ஏதோ தவறு நிகழ்ந்தது",
  errorClassify: "புகாரை வகைப்படுத்த முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
  errorSave: "புகாரைச் சேமிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
  errorLoad: "புகார்களை ஏற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
  retry: "மீண்டும் முயற்சி",
  back: "பின்செல்",
  backToReport: "புகாருக்குத் திரும்பு",
};

export const translations: Record<Language, Translations> = { en, ta };

export function getT(lang: Language): Translations {
  return translations[lang];
}
