/* Site settings. Fill these in; anything left empty is hidden or falls back safely. */
window.DABBLER = {
  appUrl: "https://app.dabbler.pro",
  iosUrl: "https://apps.apple.com/app/dabbler/id6779470410",
  androidUrl: "https://play.google.com/store/apps/details?id=com.dabbler.dabblerapp",
  // Public read-only feed (no names, no photos). Empty: Games, Classes and Venues sections stay hidden.
  // Expected JSON: { games:[{title,sport,when,area,venue,count,url}], classes:[{title,kind,sport,when,area,length,spots,price,url}], venues:[{name,area,sports:[...]}] }
  feedUrl: "",
  // Where forms go. Empty: the form opens an email to this address with the fields filled in.
  formEndpoint: "",
  email: "dabbler.sport@gmail.com"
};
