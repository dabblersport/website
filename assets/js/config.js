/* Site settings. Fill these in; anything left empty is hidden or falls back safely. */
window.DABBLER = {
  appUrl: "https://app.dabbler.pro",
  iosUrl: "https://apps.apple.com/app/dabbler/id6779470410",
  androidUrl: "https://play.google.com/store/apps/details?id=com.dabbler.dabblerapp",
  // Public read-only feed (no names, no photos). Empty: Games, Classes and Venues sections stay hidden.
  // Expected JSON: { games:[{title,sport,when,area,venue,count,url}], classes:[{title,kind,sport,when,area,length,spots,price,url}], venues:[{name,area,sports:[...]}] }
  feedUrl: "https://wtncuzcskpigqpmnxwws.supabase.co/rest/v1/rpc/website_public_feed",
  // Forms are saved to the Supabase table public.website_messages (insert only; nobody can read it with this key).
  // Empty: the form opens an email to the address below instead.
  formEndpoint: "https://wtncuzcskpigqpmnxwws.supabase.co/rest/v1/website_messages",
  formKey: "sb_publishable_Yu3mrg94sf_yJS-hT_cW7w_lzGOCLz-",
  email: "dabbler.sport@gmail.com"
};
