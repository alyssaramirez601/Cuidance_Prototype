// Profile copy, from the clickable prototype screens 20 to 25 (Profile, Your Attributes,
// Guidance History, Privacy / Trust Settings, Notifications, Account Settings).
// Lines marked "New" aren't in the prototype (approved by Alyssa, Nov 17).

export const profileCopy = {
  title: 'Profile',
  loading: 'Loading your profile',
  loadError: 'We couldn’t load your profile. Check your connection and try again.',
  edit: 'Edit',
  attributesTitle: 'Your attributes',
  updated: (date: string) => `Updated ${date}`,
  attributesHelper: 'These details help Cuidance explain fit.',
  viewAttributes: 'View attributes',
  // New: the prototype always has a sample person, so it never shows an empty attributes card
  noAttributes: 'Take the quiz to add your attributes.',
  rows: {
    history: 'Guidance history',
    // New
    products: 'Products you added',
    privacy: 'Privacy & trust',
    notifications: 'Notifications',
    account: 'Account settings',
  },
  signOut: 'Sign out',
  signingOut: 'Signing out',
  // Dec 1 blend: Ulta's account page (greeting and circle grid) with Sephora's Beauty Preferences card
  hello: (name: string) => (name ? `Hello, ${name}` : 'Hello'),
  grid: {
    results: 'Your results',
    lists: 'Saved lists',
    attributes: 'Your attributes',
    history: 'Guidance history',
    notifications: 'Notifications',
    privacy: 'Privacy',
  },
  prefsTitle: 'Beauty preferences',
  prefsCount: (done: number, total: number) => `${done} of ${total} done`,
  prefsBody: 'Share details for each care area so Cuidance can explain fit.',
  prefsDone: 'Thanks for sharing. Edit anytime.',
  moreRows: {
    appearance: 'Appearance',
    help: 'Help and support',
  },
  // Dec 1 audit: Profile in four groups, so the circles and the rows each have a clear job
  groups: {
    care: 'Your care',
    activity: 'Your activity',
    privacy: 'Privacy and preferences',
    account: 'Account and support',
  },
};

// Help and support (Dec 1). The Admin Web's Account Support handles these request types; until requests
// are connected, each topic answers the common question and points to the right setting
export const helpCopy = {
  title: 'Help and support',
  intro: 'Answers to common questions. Tap a topic to see what to do, or email us at the bottom.',
  topics: [
    { id: 'access', title: 'I can’t get into my account', body: 'On Sign in, use Forgot password to get a reset link by email. If the email doesn’t arrive, check your spam folder.', action: 'Go to Sign in', to: '/sign-in' },
    { id: 'privacy', title: 'A question about privacy settings', body: 'Your answers shape your guidance only. You can turn personalization and partner content on or off anytime.', action: 'Open Privacy & trust', to: '/profile/privacy' },
    { id: 'details', title: 'Update my account details', body: 'Change your name or password in Account settings. Light and dark mode are under Profile › Appearance.', action: 'Open Account settings', to: '/profile/account' },
    { id: 'guest', title: 'A question about the guest preview', body: 'In the guest preview you can try the quiz and explore, but nothing is saved until you create an account.', action: 'Create an account', to: '/create-account' },
  ],
  stillNeed: 'Still need help? Email the Cuidance team and we’ll get back to you.',
  emailLabel: 'Email help@cuidance.app',
  email: 'help@cuidance.app',
  emailSubject: 'Cuidance help',
};

export const attributesCopy = {
  title: 'Your attributes',
  intro: 'These details help Cuidance explain fit.',
  notShared: 'Not shared',
  note: 'Shown because you selected it. Edit anytime.',
  confidenceTitle: 'Confidence exploring',
  confidenceNote: 'Cuidance adjusts how much it explains. Change this anytime.',
  // Alyssa's wording (Nov 17), replacing the prototype's "Used in Explore" and "Used in your results"
  explore: 'Explore',
  inResults: 'Based on your results',
  // New: shown when one area is opened from Profile
  showAll: 'Show all attributes',
  editAttributes: 'Edit attributes',
  retake: 'Retake the quiz',
  // New: group titles reuse the quiz's own area names
  startingTitle: 'Getting started',
};

export const historyCopy = {
  title: 'Guidance history',
  intro: 'Your past results, newest first.',
  current: 'Current',
  reopenResult: 'Reopen result',
  reopen: 'Reopen',
  // New: the prototype always has history, so it has no empty line
  empty: 'Results you save will show up here.',
  takeQuiz: 'Take the quiz',
};

export const privacyCopy = {
  title: 'Privacy & trust',
  intro: 'Your quiz answers shape your guidance only. We do not sell your data, and partner brands never see your attributes.',
  toggles: ['Use my answers to personalize guidance', 'Show Partner Highlights on Home', 'Email guidance updates'],
  // Dec 1: one line under each switch saying what it does, so none of them overpromise
  details: [
    'Turn off to hide May fit tags and For you picks',
    'Turn off to hide partner content on Home',
    'Coming soon. Cuidance doesn’t send emails yet.',
  ],
  trustTitle: 'Trust & disclosure',
  privacyPolicy: 'Privacy policy',
  review: 'Save privacy settings',
  saved: 'Privacy settings saved',
};

export const notificationsCopy = {
  title: 'Notifications',
  intro: 'Choose which Cuidance updates you want to receive.',
  toggles: [
    { title: 'Guidance updates', detail: 'New notes on your saved results' },
    { title: 'Saved item reminders', detail: 'Reminders to revisit saved items' },
    { title: 'Partner Highlights', detail: 'Partner and commercial updates' },
    { title: 'Email guidance updates', detail: 'Coming soon. Cuidance doesn’t send emails yet.' },
  ],
  note: 'Controls app and email notification preferences only.',
  save: 'Save notification settings',
  saved: 'Notification settings saved',
};

export const accountCopy = {
  title: 'Account settings',
  infoTitle: 'Account information',
  name: 'Name',
  email: 'Email',
  securityTitle: 'Security',
  changePassword: 'Change password',
  resetSent: 'Password reset link sent to your email',
  actionsTitle: 'Account actions',
  deleteAccount: 'Delete account',
  deleteDetail: 'Removes your account and saved guidance',
  // Dec 1: the confirmation before deleting. It can't be undone, so it says exactly what goes
  deleteTitle: 'Delete your account?',
  deleteBody:
    'This removes your account, quiz answers, saved results, saved and owned products, boards and products you added. It can’t be undone.',
  deleteConfirm: 'Delete my account',
  deleting: 'Deleting',
  deleteCancel: 'Keep my account',
  save: 'Save account changes',
  saved: 'Account changes saved',
  // New: the prototype has no error states
  nameRequired: 'Enter your name.',
  // New (Nov 20): light and dark mode. System follows the phone's setting
  appearanceTitle: 'Appearance',
  appearanceIntro: 'Choose how Cuidance looks. Use system settings follows your phone’s light or dark mode.',
  appearanceSystem: 'Use system settings',
  appearanceLight: 'Light',
  appearanceDark: 'Dark',
  appearanceDetail: 'Saved on this device only.',
};

// Esme's Week 12 marketing illustrations, reused so the app matches the website and emails
// New: Products you added (from Scan's Add manually), with the review status from the Admin Web
export const yourProductsCopy = {
  title: 'Products you added',
  intro: 'Products you added from Scan. Each one is reviewed before it appears in Cuidance.',
  loading: 'Loading the products you added',
  added: (date: string) => `Added ${date}`,
  status: {
    pending: 'Waiting for review',
    approved: 'Approved',
    declined: 'Not approved',
  },
  emptyTitle: 'No products added yet',
  emptyBody: 'If Scan can’t find a product, you can add it by hand. It shows here while it’s reviewed.',
  scan: 'Scan a product',
};

export const profileArt = {
  banner: require('@/assets/art-library/profile-banner-sun-book.png'),
  attributes: require('@/assets/art-library/profile-attributes.png'),
  history: require('@/assets/art-library/profile-history.png'),
  privacy: require('@/assets/art-library/profile-privacy.png'),
  notifications: require('@/assets/art-library/profile-notifications.png'),
  account: require('@/assets/art-library/profile-account.png'),
  products: require('@/assets/art-library/area-products.png'),
  // One per care area. Skin, hair, makeup and body are Alyssa's ChatGPT set (Nov 17) in the same style;
  // products reuses Esme's bottle-and-jar spot illustration
  areas: {
    skin: require('@/assets/art-library/area-skin.png'),
    hair: require('@/assets/art-library/area-hair.png'),
    makeup: require('@/assets/art-library/area-makeup.png'),
    body: require('@/assets/art-library/area-body.png'),
    products: require('@/assets/art-library/area-products.png'),
  } as Record<string, number>,
};

// The bell's dropdown (Dec 1, Alyssa). Lists only real events, never sample ones
export const notificationsMenuCopy = {
  title: 'Notifications',
  close: 'Close notifications',
  loading: 'Loading notifications',
  empty: 'You’re all caught up. Updates about your guidance and products you add will show here.',
  partner: 'Partner',
  submission: (name: string, approved: boolean) => (approved ? `${name} was approved` : `${name} wasn’t approved`),
  submissionDetail: 'A product you added was reviewed',
  result: (name: string) => `${name} is saved`,
  resultDetail: 'Your latest result, ready to revisit',
  settings: 'Notification settings',
};
