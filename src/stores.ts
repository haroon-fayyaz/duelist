// Fill in once each app is live. A button appears only when its value is set.
// Each value takes either the store ID or the full store URL.
const appStore = ''; // numeric App Store ID, e.g. '1234567890'
const googlePlay = ''; // Android package name, e.g. 'com.example.app'

const toUrl = (value: string, prefix: string) => {
  const v = value.trim();
  if (!v) return '';
  return v.startsWith('https://') ? v : prefix + v;
};

export const storeLinks = [
  { label: 'Download on the App Store', href: toUrl(appStore, 'https://apps.apple.com/app/id') },
  { label: 'Get it on Google Play', href: toUrl(googlePlay, 'https://play.google.com/store/apps/details?id=') },
].filter((store) => store.href);
