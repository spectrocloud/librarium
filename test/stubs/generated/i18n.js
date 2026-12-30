// Stand-in for the locale settings that Docusaurus writes to .docusaurus/. The site is English only.
const i18n = {
  defaultLocale: "en",
  locales: ["en"],
  path: "i18n",
  currentLocale: "en",
  localeConfigs: {
    en: { label: "English", direction: "ltr", htmlLang: "en", calendar: "gregory", path: "en", translate: false },
  },
};

export default i18n;
