/* ==========================================================================
   NELFUND Multilingual Engine (i18n)
   Languages: English (EN), Hausa (HA), Yorùbá (YO), Igbo (IG), Pidgin (PCM)
   Persists selection in localStorage and broadcasts 'nelfund:langchange'
   ========================================================================== */

(function () {
  const STORAGE_LANG = "nelfund_lang_v1";

  const LANG_META = {
    en: { code: "EN", name: "English", native: "English", flag: "🇳🇬" },
    ha: { code: "HA", name: "Hausa", native: "Harshen Hausa", flag: "🇳🇬" },
    yo: { code: "YO", name: "Yorùbá", native: "Èdè Yorùbá", flag: "🇳🇬" },
    ig: { code: "IG", name: "Igbo", native: "Asụsụ Igbo", flag: "🇳🇬" },
    pcm: { code: "PCM", name: "Pidgin", native: "Naija Pidgin", flag: "🇳🇬" }
  };

  const DICT = {
    en: {
      brand_sub: "Education Loan Fund",
      nav_programs: "Programs",
      nav_impact: "Impact",
      nav_calculator: "Calculator",
      nav_tools: "Check & Track",
      nav_dashboard: "Dashboard",
      nav_institutions: "Institutions",
      nav_faq: "FAQ",
      nav_apply: "Apply Now",
      search_label: "Search",
      ticker_live: "Live Feed",

      hero_badge: "2026/2027 Session Open • Student Loans Act, 2024",
      hero_title_1: "Financing",
      hero_title_2: "Nigeria’s",
      hero_title_3: "Next Generation",
      hero_title_4: "of Scholars.",
      hero_kinetic_prefix: "Built for every student:",
      hero_subtitle: "The Nigerian Education Loan Fund empowers eligible students in public universities, polytechnics, colleges of education, and vocational centers with zero-interest tuition coverage and optional monthly upkeep allowances.",
      hero_cta_primary: "Start Demo Application",
      hero_cta_secondary: "Open Student Dashboard",
      trust_portal: "Official Portal: nelf.gov.ng",
      trust_verify: "NIN, BVN & JAMB Verified",
      trust_free: "Zero Application Fees",

      stat_disbursed: "Cumulative Disbursed",
      stat_beneficiaries: "Active Beneficiaries",
      stat_institutions: "Onboarded Institutions",
      stat_interest: "Interest Rate",

      dash_eyebrow: "Student Portal Workspace",
      dash_title: "Your Interactive Student Dashboard",
      dash_desc: "Manage your loan overview, inspect tuition and upkeep disbursements, view submitted applications, upload documents, and customize your bank profile — all synced locally.",
      dash_welcome: "Welcome back",
      dash_tab_overview: "Overview",
      dash_tab_ledger: "Disbursement Ledger",
      dash_tab_apps: "My Applications",
      dash_tab_repay: "Repayment Plan",
      dash_tab_docs: "Documents Vault",
      dash_tab_settings: "Profile & Bank",
      dash_new_app: "New Application",
      dash_statement: "Print Statement",

      prog_eyebrow: "Loan Structure & Pillars",
      prog_title: "Designed for Every Public Campus in Nigeria",
      impact_eyebrow: "National Transparency",
      impact_title: "Interactive Disbursement Explorer",
      calc_eyebrow: "Smart Planning Tool",
      calc_title: "Loan & Repayment Calculator",
      tools_eyebrow: "Self-Service Portal Demo",
      tools_title: "Check Eligibility & Track Applications",
      journey_eyebrow: "How It Works",
      journey_title: "From Registration to Direct Disbursement",
      repay_eyebrow: "Repayment Framework",
      repay_title: "Fair, Deferred, Income-Based Repayment",
      inst_eyebrow: "325+ Public Campuses",
      inst_title: "Participating Institutions Directory",
      stories_eyebrow: "Real Impact",
      stories_title: "Voices from Across Nigerian Campuses",
      news_eyebrow: "Press & Circulars",
      news_title: "Latest Updates & Official Advisories",
      faq_eyebrow: "Knowledge Base",
      faq_title: "Frequently Asked Questions",

      bot_greeting: "Hi! I'm <strong>Nelfy</strong>, your NELFUND assistant. Ask me anything about 0% interest student loans, upkeep, eligibility, or repayment!",
      toast_switched: "Language switched to English"
    },

    ha: {
      brand_sub: "Asusun Lamunin Ilimi",
      nav_programs: "Shirye-shirye",
      nav_impact: "Tasiri",
      nav_calculator: "Lissafi",
      nav_tools: "Duba & Bi",
      nav_dashboard: "Shafina",
      nav_institutions: "Makarantu",
      nav_faq: "Tambayoyi",
      nav_apply: "Nemi Yanzu",
      search_label: "Bincika",
      ticker_live: "Sabbin Labarai",

      hero_badge: "Zangon 2026/2027 A Buɗe • Dokar Lamunin Ɗalibai, 2024",
      hero_title_1: "Tallafawa",
      hero_title_2: "Matasan",
      hero_title_3: "Najeriya Masu",
      hero_title_4: "Neman Ilimi.",
      hero_kinetic_prefix: "An gina don kowane ɗalibi:",
      hero_subtitle: "Asusun Lamunin Ilimi na Najeriya (NELFUND) yana ba ɗalibai a jami'o'in gwamnati, kwalejoji da cibiyoyin koyon sana'o'i lamuni ba tare da ruwa ba domin biyan kuɗin makaranta da alawus na wata-wata.",
      hero_cta_primary: "Fara Neman Lamuni",
      hero_cta_secondary: "Buɗe Shafin Ɗalibi",
      trust_portal: "Shafin Hukuma: nelf.gov.ng",
      trust_verify: "An Tabbatar da NIN, BVN & JAMB",
      trust_free: "Babu Kuɗin Nema",

      stat_disbursed: "Jimillar Kuɗin Da Aka Raba",
      stat_beneficiaries: "Ɗaliban Da Suka Amfana",
      stat_institutions: "Makarantun Da Aka Haɗa",
      stat_interest: "Kashi Na Ruwa",

      dash_eyebrow: "Shafin Aikin Ɗalibi",
      dash_title: "Shafin Binciken Lamunin Ɗalibi",
      dash_desc: "Duba bayanan lamuninka, biyan kuɗin makaranta da alawus, takardun da ka nemi lamuni, da bayananka na banki a wuri guda.",
      dash_welcome: "Barka da dawowa",
      dash_tab_overview: "Taƙaice",
      dash_tab_ledger: "Tarihin Biya",
      dash_tab_apps: "Bukatuna",
      dash_tab_repay: "Tsarin Biyan Bashi",
      dash_tab_docs: "Ajiyar Takardu",
      dash_tab_settings: "Bayani & Banki",
      dash_new_app: "Sabuwar Bukata",
      dash_statement: "Buga Takarda",

      prog_eyebrow: "Ginshiƙan Lamuni",
      prog_title: "An Tsara Don Kowace Makarantar Gwamnati",
      impact_eyebrow: "Gaskiya da Riƙon Amana",
      impact_title: "Binciken Rarraba Kuɗi Na Ƙasa",
      calc_eyebrow: "Kayan Aikin Lissafi",
      calc_title: "Na'urar Lissafin Lamuni & Biya",
      tools_eyebrow: "Gwajin Cancanta",
      tools_title: "Duba Cancanta & Bi Matsayin Bukata",
      journey_eyebrow: "Yadda Ake Yi",
      journey_title: "Daga Rajista Zuwa Biyan Kuɗi Kai Tsaye",
      repay_eyebrow: "Tsarin Biyan Bashi",
      repay_title: "Biya Mai Sauƙi Bayan Shekaru 2 Na NYSC",
      inst_eyebrow: "Makarantu 325+",
      inst_title: "Jerin Makarantun Da Suka Shiga",
      stories_eyebrow: "Tasiri Na Gaske",
      stories_title: "Ra'ayoyin Ɗalibai Daga Faɗin Najeriya",
      news_eyebrow: "Labarai & Sanarwa",
      news_title: "Sabbin Labarai & Gargadin Hukuma",
      faq_eyebrow: "Tambayoyi",
      faq_title: "Tambayoyin Da Ake Yawan Yi",

      bot_greeting: "Sannu! Ni ne <strong>Nelfy</strong>, mataimakin NELFUND. Ka tambaye ni game da lamunin 0% ruwa, alawus na ₦20,000, cancanta ko biyan bashi!",
      toast_switched: "An canza harshe zuwa Hausa"
    },

    yo: {
      brand_sub: "Àbò Ewò Àwìn Ẹ̀kọ́",
      nav_programs: "Ètò",
      nav_impact: "Ipa",
      nav_calculator: "Ìṣirò",
      nav_tools: "Ṣàyẹ̀wò",
      nav_dashboard: "Pẹpẹ Mi",
      nav_institutions: "Ilé-ẹ̀kọ́",
      nav_faq: "Ìbéèrè",
      nav_apply: "Bèrè Nísinsìnyí",
      search_label: "Wá",
      ticker_live: "Ìròyìn Lọ́wọ́lọ́wọ́",

      hero_badge: "Sáà 2026/2027 Ṣí • Òfin Àwìn Akẹ́kọ̀ọ́, 2024",
      hero_title_1: "Ṣíṣètìlẹ́yìn",
      hero_title_2: "Fún Àwọn",
      hero_title_3: "Ìran Àkẹ́kọ̀ọ́",
      hero_title_4: "Nàìjíríà.",
      hero_kinetic_prefix: "A kọ́ ọ fún gbogbo akẹ́kọ̀ọ́:",
      hero_subtitle: "NELFUND ń pèsè àwìn ẹ̀kọ́ láìsí èlé fún àwọn akẹ́kọ̀ọ́ tó yẹ ní yunifásítì, polìtẹ́kíníìkì, kọ́lẹ́jì ìkọ́ni àti ilé-ẹ̀kọ́ iṣẹ́-ọwọ́ ìjọba pẹ̀lú owó oṣù ìtọ́jú.",
      hero_cta_primary: "Bẹ̀rẹ̀ Ìforúkọsílẹ̀",
      hero_cta_secondary: "Ṣí Pẹpẹ Akẹ́kọ̀ọ́",
      trust_portal: "Ojú-ewé Ìjọba: nelf.gov.ng",
      trust_verify: "Ìdánimọ̀ NIN, BVN & JAMB",
      trust_free: "Kò Sí Owó Ìforúkọsílẹ̀",

      stat_disbursed: "Àpapọ̀ Owó Tí A Ti Sàn",
      stat_beneficiaries: "Àwọn Akẹ́kọ̀ọ́ Tí Ó Jàǹfààní",
      stat_institutions: "Àwọn Ilé-ẹ̀kọ́ Tí Ó Darapọ̀",
      stat_interest: "Ìwọ̀n Èlé",

      dash_eyebrow: "Pẹpẹ Iṣẹ́ Akẹ́kọ̀ọ́",
      dash_title: "Pẹpẹ Akẹ́kọ̀ọ́ Rẹ Tí Ó Lè Ṣiṣẹ́",
      dash_desc: "Ṣàkóso àkópọ̀ àwìn rẹ, wo ìsanwó ilé-ẹ̀kọ́ àti owó ìtọ́jú, wo àwọn ìbéèrè rẹ, gbé ìwé sórí ayélujára, kí o sì ṣàtúnṣe ìròyìn báńkì rẹ.",
      dash_welcome: "Kú àbọ̀ padà",
      dash_tab_overview: "Àkópọ̀",
      dash_tab_ledger: "Àkọsílẹ̀ Ìsanwó",
      dash_tab_apps: "Àwọn Ìbéèrè Mi",
      dash_tab_repay: "Ètò Ìsanpadà",
      dash_tab_docs: "Àpótí Ìwé",
      dash_tab_settings: "Báńkì & Àkọọ́lẹ̀",
      dash_new_app: "Ìbéèrè Tuntun",
      dash_statement: "Tẹ Àkọsílẹ̀",

      prog_eyebrow: "Ètò Àwìn",
      prog_title: "Tí A Ṣe Fún Gbogbo Ilé-ẹ̀kọ́ Ìjọba Nàìjíríà",
      impact_eyebrow: "Ìṣípayá Orílẹ̀-èdè",
      impact_title: "Olùwádìí Ìsanwó Lágbègbè",
      calc_eyebrow: "Irinṣẹ́ Ìṣirò",
      calc_title: "Ẹ̀rọ Ìṣirò Àwìn & Ìsanpadà",
      tools_eyebrow: "Ìṣàyẹ̀wò Ara-ẹni",
      tools_title: "Ṣàyẹ̀wò Yíyẹ & Tọpinpin Ìbéèrè",
      journey_eyebrow: "Bí Ó Ṣe Ń Ṣiṣẹ́",
      journey_title: "Láti Ìforúkọsílẹ̀ Dé Ìsanwó Tààrà",
      repay_eyebrow: "Ìlànà Ìsanpadà",
      repay_title: "Ìsanpadà Ìrọ̀rùn Lẹ́yìn Ọdún 2 NYSC",
      inst_eyebrow: "Ilé-ẹ̀kọ́ 325+",
      inst_title: "Àtòjọ Àwọn Ilé-ẹ̀kọ́ Tí Ó Darapọ̀",
      stories_eyebrow: "Ipa Gidi",
      stories_title: "Ohùn Láti Oríṣiríṣi Ilé-ẹ̀kọ́ Nàìjíríà",
      news_eyebrow: "Ìròyìn & Ìkéde",
      news_title: "Ìròyìn Tuntun & Ìkìlọ̀ Ààbò",
      faq_eyebrow: "Ìbéèrè",
      faq_title: "Àwọn Ìbéèrè Tí Àwọn Ènìyàn Sábà Máa Ń Bi",

      bot_greeting: "Báwo! Èmi ni <strong>Nelfy</strong>, olùrànlọ́wọ́ NELFUND. Béèrè ohunkóhun nípa àwìn 0% èlé, owó ìtọ́jú ₦20,000, yíyẹ tàbí ìsanpadà!",
      toast_switched: "A ti yí èdè padà sí Yorùbá"
    },

    ig: {
      brand_sub: "Ego Mgbe-Agụmakwụkwọ",
      nav_programs: "Mmemme",
      nav_impact: "Mmetụta",
      nav_calculator: "Mgbakọ",
      nav_tools: "Lelee & Soro",
      nav_dashboard: "Pọtalụ M",
      nav_institutions: "Ụlọ Akwụkwọ",
      nav_faq: "Ajụjụ",
      nav_apply: "Tinye Ugbu a",
      search_label: "Chọọ",
      ticker_live: "Ozi Ugbu a",

      hero_badge: "Oge 2026/2027 Mepee • Iwu Mgbe Ụmụ Akwụkwọ, 2024",
      hero_title_1: "Ịkwado",
      hero_title_2: "Ọgbọ",
      hero_title_3: "Ụmụ Akwụkwọ",
      hero_title_4: "Naịjirịa.",
      hero_kinetic_prefix: "Emebere maka nwa akwụkwọ ọ bụla:",
      hero_subtitle: "NELFUND na-enye ụmụ akwụkwọ tozuru etozu n'ụlọ akwụkwọ gọọmentị mgbe ego na-enweghị ọmụrụ nwa maka ụgwọ akwụkwọ na ego nkwado kwa ọnwa.",
      hero_cta_primary: "Malite Ntinye Akwụkwọ",
      hero_cta_secondary: "Mepee Pọtalụ Nwa Akwụkwọ",
      trust_portal: "Saịtị Gọọmentị: nelf.gov.ng",
      trust_verify: "Enyochara NIN, BVN & JAMB",
      trust_free: "Ọ Bụ N'efu",

      stat_disbursed: "Ngụkọta Ego Enyerela",
      stat_beneficiaries: "Ụmụ Akwụkwọ Riterela Uru",
      stat_institutions: "Ụlọ Akwụkwọ Sonyere",
      stat_interest: "Ọmụrụ Nwa",

      dash_eyebrow: "Ebe Ọrụ Nwa Akwụkwọ",
      dash_title: "Pọtalụ Nwa Akwụkwọ Gị",
      dash_desc: "Hụ nchịkọta mgbe ego gị, lelee ụgwọ akwụkwọ na ego nkwado ekesara, bulite akwụkwọ gị ma dezie nkọwa ụlọ akụ gị.",
      dash_welcome: "Nnọọ ọzọ",
      dash_tab_overview: "Nchịkọta",
      dash_tab_ledger: "Akụkọ Ịkwụ Ụgwọ",
      dash_tab_apps: "Ngwa M",
      dash_tab_repay: "Atụmatụ Nkwụghachi",
      dash_tab_docs: "Nchekwa Akwụkwọ",
      dash_tab_settings: "Profaịlụ & Akụ",
      dash_new_app: "Ngwa Ọhụrụ",
      dash_statement: "Bipụta Nkwupụta",

      prog_eyebrow: "Ọdịdị Mgbe Ego",
      prog_title: "Emebere Maka Ụlọ Akwụkwọ Gọọmentị Nile",
      impact_eyebrow: "Ịdị Ọcha Mba",
      impact_title: "Nnyocha Ekesa Ego Naịjirịa",
      calc_eyebrow: "Ngwa Atụmatụ",
      calc_title: "Ngwa Mgbakọ Mgbe & Nkwụghachi",
      tools_eyebrow: "Nnyocha Onwe Gị",
      tools_title: "Lelee Ogo & Soro Ọnọdụ Ngwa",
      journey_eyebrow: "Otu O Si Arụ Ọrụ",
      journey_title: "Site Na Ndebanye Aha Ruo Ịkwụ Ụgwọ",
      repay_eyebrow: "Usoro Nkwụghachi",
      repay_title: "Nkwụghachi Dị Mfe Afọ 2 Mgbe NYSC Gasịrị",
      inst_eyebrow: "Ụlọ Akwụkwọ 325+",
      inst_title: "Ndepụta Ụlọ Akwụkwọ Sonyere",
      stories_eyebrow: "Ezigbo Mmetụta",
      stories_title: "Olu Site N'ụlọ Akwụkwọ Naịjirịa",
      news_eyebrow: "Akụkọ & Ozi",
      news_title: "Ozi Ọhụrụ & Ndụmọdụ Nchebe",
      faq_eyebrow: "Ajụjụ",
      faq_title: "Ajụjụ A Na-ajụkarị",

      bot_greeting: "Kedu! Abụ m <strong>Nelfy</strong>, onye enyemaka NELFUND. Jụọ m gbasara mgbe 0% ọmụrụ nwa, ₦20,000 kwa ọnwa, ogo ma ọ bụ nkwụghachi!",
      toast_switched: "Agbanweela asụsụ gaa na Igbo"
    },

    pcm: {
      brand_sub: "Education Loan Fund",
      nav_programs: "Programs",
      nav_impact: "Impact",
      nav_calculator: "Calculate",
      nav_tools: "Check & Track",
      nav_dashboard: "My Dashboard",
      nav_institutions: "Schools",
      nav_faq: "FAQ",
      nav_apply: "Apply Sharp",
      search_label: "Find",
      ticker_live: "Live gist",

      hero_badge: "2026/2027 Session Don Open • Student Loans Act, 2024",
      hero_title_1: "Backing",
      hero_title_2: "Naija’s",
      hero_title_3: "Next Level",
      hero_title_4: "Students.",
      hero_kinetic_prefix: "Built for every student:",
      hero_subtitle: "NELFUND dey give students inside public university, polytechnic, COE, and skills center zero-interest school fees loan plus optional ₦20,000 monthly upkeep money.",
      hero_cta_primary: "Try Demo Application",
      hero_cta_secondary: "Open My Dashboard",
      trust_portal: "Real Portal: nelf.gov.ng",
      trust_verify: "NIN, BVN & JAMB Confirmed",
      trust_free: "No Agent Fee At All",

      stat_disbursed: "Total Money Wey Dem Don Pay",
      stat_beneficiaries: "Students Wey Don Collect",
      stat_institutions: "Schools Wey Join",
      stat_interest: "Interest Rate",

      dash_eyebrow: "Student Portal Corner",
      dash_title: "Your Own Student Dashboard",
      dash_desc: "Check your loan summary, see tuition and upkeep alerts, manage your applications, upload documents, and update your bank details right here.",
      dash_welcome: "How far,",
      dash_tab_overview: "Overview",
      dash_tab_ledger: "Payment History",
      dash_tab_apps: "My Forms",
      dash_tab_repay: "Payback Plan",
      dash_tab_docs: "My Documents",
      dash_tab_settings: "Profile & Bank",
      dash_new_app: "New Request",
      dash_statement: "Print Receipt",

      prog_eyebrow: "How Loan Be",
      prog_title: "Made For Every Public Campus For Naija",
      impact_eyebrow: "Open Books",
      impact_title: "See How Money Dey Flow",
      calc_eyebrow: "Sharp Tool",
      calc_title: "Loan & Payback Calculator",
      tools_eyebrow: "Do Am Yourself",
      tools_title: "Check If You Qualify & Track Form",
      journey_eyebrow: "Step By Step",
      journey_title: "From Register Reach Direct Payment",
      repay_eyebrow: "Payback Rules",
      repay_title: "Easy Payback 2 Years After NYSC",
      inst_eyebrow: "325+ Public Schools",
      inst_title: "All Participating Schools List",
      stories_eyebrow: "Real Toris",
      stories_title: "Wetin Students Dey Talk Nationwide",
      news_eyebrow: "Updates",
      news_title: "Fresh News & Scam Alerts",
      faq_eyebrow: "Questions",
      faq_title: "Questions People Dey Ask Pass",

      bot_greeting: "How far! Na me be <strong>Nelfy</strong>. Ask me anything about zero-interest loan, ₦20k upkeep, how to apply, or payback after NYSC!",
      toast_switched: "Language don switch to Naija Pidgin"
    }
  };

  let currentLang = "en";

  function applyLanguage(lang, announce = false) {
    if (!DICT[lang]) lang = "en";
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    document.documentElement.setAttribute("lang", lang === "pcm" ? "en-NG" : lang);

    const strings = DICT[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (strings[key] !== undefined) {
        el.textContent = strings[key];
      }
    });

    const labelEl = document.getElementById("currentLangCode");
    if (labelEl) labelEl.textContent = LANG_META[lang].code;

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.langChoice === lang);
    });

    document.dispatchEvent(new CustomEvent("nelfund:langchange", { detail: { lang, strings } }));

    if (announce && window.showToast) {
      window.showToast(`${LANG_META[lang].flag} ${strings.toast_switched}`);
    }
  }

  function initLanguageSwitcher() {
    const saved = localStorage.getItem(STORAGE_LANG) || "en";
    const toggleBtn = document.getElementById("langToggleBtn");
    const menu = document.getElementById("langDropdownMenu");

    if (toggleBtn && menu) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(menu.classList.contains("is-open")));
      });

      document.addEventListener("click", (e) => {
        if (!e.target.closest("#langSwitcherWrap")) {
          menu.classList.remove("is-open");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.langChoice, true);
        if (menu) menu.classList.remove("is-open");
      });
    });

    applyLanguage(saved, false);
  }

  window.NELFUND_I18N = {
    init: initLanguageSwitcher,
    t: (key) => (DICT[currentLang] && DICT[currentLang][key]) || DICT.en[key] || key,
    getLang: () => currentLang,
    apply: applyLanguage,
    LANG_META
  };
})();
