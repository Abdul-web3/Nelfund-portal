/* ==========================================================================
   NELFUND Structured Datasets
   Official policy context grounded in Student Loans Act, 2024
   Interactive tracking IDs / calculator / portal forms are demo simulations
   ========================================================================== */

window.NELFUND_DATA = {
  tickerItems: [
    { inst: "UNILAG", amount: "₦3.82B", type: "Tuition & Upkeep Disbursed" },
    { inst: "ABU Zaria", amount: "₦5.14B", type: "Institutional Batch 14 Paid" },
    { inst: "UNN Nsukka", amount: "₦4.06B", type: "Tuition Fees Settled" },
    { inst: "OAU Ile-Ife", amount: "₦3.49B", type: "2026/2027 Upkeep Active" },
    { inst: "BUK Kano", amount: "₦4.31B", type: "Batch 12 Disbursed" },
    { inst: "UNIBEN", amount: "₦3.67B", type: "Tuition & Upkeep Settled" },
    { inst: "UI Ibadan", amount: "₦3.18B", type: "Verified Beneficiaries Paid" },
    { inst: "FUTA Akure", amount: "₦2.44B", type: "Batch 9 Confirmed" },
    { inst: "YABATECH", amount: "₦1.62B", type: "Polytechnic Batch Active" },
    { inst: "UNIMAID", amount: "₦2.89B", type: "Tuition Fees Disbursed" },
    { inst: "UNIABUJA", amount: "₦2.35B", type: "Upkeep Allowance Sent" }
  ],

  zones: [
    {
      id: "SW",
      name: "South-West",
      states: "Lagos, Oyo, Ogun, Osun, Ondo, Ekiti",
      disbursedB: 84.6,
      tuitionB: 48.2,
      upkeepB: 36.4,
      beneficiaries: 382400,
      institutions: 58,
      growth: "+18.4%",
      color: "#006632",
      topSchools: ["University of Lagos (UNILAG)", "University of Ibadan (UI)", "Obafemi Awolowo University (OAU)", "FUTA Akure"]
    },
    {
      id: "NW",
      name: "North-West",
      states: "Kano, Kaduna, Katsina, Sokoto, Kebbi, Zamfara, Jigawa",
      disbursedB: 96.4,
      tuitionB: 52.1,
      upkeepB: 44.3,
      beneficiaries: 468200,
      institutions: 69,
      growth: "+24.1%",
      color: "#15803d",
      topSchools: ["Ahmadu Bello University (ABU)", "Bayero University Kano (BUK)", "UDUS Sokoto", "Kaduna Polytechnic"]
    },
    {
      id: "NC",
      name: "North-Central",
      states: "FCT Abuja, Kwara, Plateau, Benue, Kogi, Niger, Nasarawa",
      disbursedB: 68.9,
      tuitionB: 37.8,
      upkeepB: 31.1,
      beneficiaries: 321500,
      institutions: 54,
      growth: "+19.7%",
      color: "#16a34a",
      topSchools: ["University of Abuja", "University of Ilorin", "University of Jos", "FUT Minna"]
    },
    {
      id: "SS",
      name: "South-South",
      states: "Rivers, Delta, Edo, Akwa Ibom, Cross River, Bayelsa",
      disbursedB: 58.2,
      tuitionB: 32.5,
      upkeepB: 25.7,
      beneficiaries: 274800,
      institutions: 51,
      growth: "+16.2%",
      color: "#22c55e",
      topSchools: ["University of Benin (UNIBEN)", "University of Port Harcourt", "University of Calabar", "University of Uyo"]
    },
    {
      id: "SE",
      name: "South-East",
      states: "Enugu, Anambra, Imo, Abia, Ebonyi",
      disbursedB: 51.8,
      tuitionB: 29.4,
      upkeepB: 22.4,
      beneficiaries: 231900,
      institutions: 47,
      growth: "+15.8%",
      color: "#d99b26",
      topSchools: ["University of Nigeria Nsukka (UNN)", "Nnamdi Azikiwe University", "FUTO Owerri", "Michael Okpara Univ."]
    },
    {
      id: "NE",
      name: "North-East",
      states: "Borno, Bauchi, Adamawa, Gombe, Taraba, Yobe",
      disbursedB: 46.42,
      tuitionB: 24.27,
      upkeepB: 22.15,
      beneficiaries: 215200,
      institutions: 46,
      growth: "+21.6%",
      color: "#0f766e",
      topSchools: ["University of Maiduguri", "ATBU Bauchi", "Modibbo Adama University", "Federal Univ. Kashere"]
    }
  ],

  institutionTypes: [
    { label: "Federal Universities", count: 53, share: 48, amountB: 195.03, color: "#006632" },
    { label: "State Universities", count: 62, share: 24, amountB: 97.52, color: "#16a34a" },
    { label: "Polytechnics", count: 96, share: 15, amountB: 60.95, color: "#22c55e" },
    { label: "Colleges of Education", count: 82, share: 9, amountB: 36.57, color: "#d99b26" },
    { label: "Vocational & TVET Centers", count: 32, share: 4, amountB: 16.25, color: "#0f766e" }
  ],

  monthlyTrend: [
    { period: "May '24", value: 8.4 },
    { period: "Aug '24", value: 24.8 },
    { period: "Nov '24", value: 58.2 },
    { period: "Feb '25", value: 112.5 },
    { period: "Jun '25", value: 184.0 },
    { period: "Oct '25", value: 248.6 },
    { period: "Feb '26", value: 304.2 },
    { period: "Jun '26", value: 356.9 },
    { period: "Dec '26", value: 406.3 }
  ],

  institutions: [
    { id: 1, name: "University of Lagos (UNILAG)", abbr: "UNILAG", state: "Lagos", zone: "SW", type: "Federal University", students: "42,800+", avgFee: 145000, status: "Onboarded" },
    { id: 2, name: "Ahmadu Bello University (ABU)", abbr: "ABU", state: "Kaduna", zone: "NW", type: "Federal University", students: "58,400+", avgFee: 78000, status: "Onboarded" },
    { id: 3, name: "University of Nigeria, Nsukka", abbr: "UNN", state: "Enugu", zone: "SE", type: "Federal University", students: "46,200+", avgFee: 118000, status: "Onboarded" },
    { id: 4, name: "University of Ibadan (UI)", abbr: "UI", state: "Oyo", zone: "SW", type: "Federal University", students: "34,900+", avgFee: 132000, status: "Onboarded" },
    { id: 5, name: "Obafemi Awolowo University", abbr: "OAU", state: "Osun", zone: "SW", type: "Federal University", students: "36,100+", avgFee: 125000, status: "Onboarded" },
    { id: 6, name: "Bayero University, Kano", abbr: "BUK", state: "Kano", zone: "NW", type: "Federal University", students: "44,500+", avgFee: 82000, status: "Onboarded" },
    { id: 7, name: "University of Benin (UNIBEN)", abbr: "UNIBEN", state: "Edo", zone: "SS", type: "Federal University", students: "40,600+", avgFee: 120000, status: "Onboarded" },
    { id: 8, name: "University of Ilorin", abbr: "UNILORIN", state: "Kwara", zone: "NC", type: "Federal University", students: "49,200+", avgFee: 110000, status: "Onboarded" },
    { id: 9, name: "University of Abuja", abbr: "UNIABUJA", state: "FCT", zone: "NC", type: "Federal University", students: "29,700+", avgFee: 140000, status: "Onboarded" },
    { id: 10, name: "University of Maiduguri", abbr: "UNIMAID", state: "Borno", zone: "NE", type: "Federal University", students: "38,300+", avgFee: 76000, status: "Onboarded" },
    { id: 11, name: "University of Port Harcourt", abbr: "UNIPORT", state: "Rivers", zone: "SS", type: "Federal University", students: "33,400+", avgFee: 138000, status: "Onboarded" },
    { id: 12, name: "Nnamdi Azikiwe University", abbr: "UNIZIK", state: "Anambra", zone: "SE", type: "Federal University", students: "37,500+", avgFee: 115000, status: "Onboarded" },
    { id: 13, name: "Federal University of Technology, Akure", abbr: "FUTA", state: "Ondo", zone: "SW", type: "Federal University", students: "22,400+", avgFee: 130000, status: "Onboarded" },
    { id: 14, name: "Abubakar Tafawa Balewa University", abbr: "ATBU", state: "Bauchi", zone: "NE", type: "Federal University", students: "24,900+", avgFee: 88000, status: "Onboarded" },
    { id: 15, name: "Federal University of Technology, Owerri", abbr: "FUTO", state: "Imo", zone: "SE", type: "Federal University", students: "26,800+", avgFee: 122000, status: "Onboarded" },
    { id: 16, name: "Lagos State University", abbr: "LASU", state: "Lagos", zone: "SW", type: "State University", students: "39,100+", avgFee: 165000, status: "Onboarded" },
    { id: 17, name: "Rivers State University", abbr: "RSU", state: "Rivers", zone: "SS", type: "State University", students: "28,300+", avgFee: 150000, status: "Onboarded" },
    { id: 18, name: "Ebonyi State University", abbr: "EBSU", state: "Ebonyi", zone: "SE", type: "State University", students: "21,200+", avgFee: 142000, status: "Onboarded" },
    { id: 19, name: "Yaba College of Technology", abbr: "YABATECH", state: "Lagos", zone: "SW", type: "Polytechnic", students: "21,600+", avgFee: 68000, status: "Onboarded" },
    { id: 20, name: "Kaduna Polytechnic", abbr: "KADPOLY", state: "Kaduna", zone: "NW", type: "Polytechnic", students: "27,400+", avgFee: 56000, status: "Onboarded" },
    { id: 21, name: "Federal Polytechnic Nekede", abbr: "FPNO", state: "Imo", zone: "SE", type: "Polytechnic", students: "19,800+", avgFee: 62000, status: "Onboarded" },
    { id: 22, name: "Federal College of Education, Zaria", abbr: "FCEZ", state: "Kaduna", zone: "NW", type: "College of Education", students: "16,500+", avgFee: 42000, status: "Onboarded" },
    { id: 23, name: "Adeyemi Federal Univ. of Education", abbr: "AFUED", state: "Ondo", zone: "SW", type: "College of Education", students: "14,200+", avgFee: 52000, status: "Onboarded" },
    { id: 24, name: "Industrial Training Fund Skills Center", abbr: "ITF-TVET", state: "Plateau", zone: "NC", type: "Vocational Center", students: "8,400+", avgFee: 45000, status: "Onboarded" }
  ],

  sampleTracking: {
    "NELF-2026-104829": {
      id: "NELF-2026-104829",
      student: "Amina Bello (Demo Record)",
      institution: "Ahmadu Bello University (ABU)",
      session: "2026/2027",
      tuition: 78000,
      upkeep: true,
      upkeepMonthly: 20000,
      step: 5,
      statusText: "Disbursed",
      updatedAt: "Dec 21, 2026",
      batch: "BATCH-2026-14"
    },
    "NELF-2026-552104": {
      id: "NELF-2026-552104",
      student: "Chinedu Okafor (Demo Record)",
      institution: "University of Nigeria, Nsukka",
      session: "2026/2027",
      tuition: 118000,
      upkeep: true,
      upkeepMonthly: 20000,
      step: 4,
      statusText: "Approved — Queued for Disbursement",
      updatedAt: "Dec 26, 2026",
      batch: "BATCH-2026-15"
    },
    "NELF-2026-889312": {
      id: "NELF-2026-889312",
      student: "Toluwani Adeyemi (Demo Record)",
      institution: "University of Lagos (UNILAG)",
      session: "2026/2027",
      tuition: 145000,
      upkeep: false,
      upkeepMonthly: 0,
      step: 3,
      statusText: "Awaiting Institution Confirmation",
      updatedAt: "Dec 28, 2026",
      batch: "PENDING"
    }
  },

  news: [
    {
      id: 1,
      category: "Disbursements",
      date: "December 23, 2026",
      readTime: "3 min read",
      title: "NELFUND Crosses ₦406.32 Billion Cumulative Disbursement Across 325+ Public Institutions",
      excerpt: "Over 1.89 million Nigerian students have now received interest-free tuition settlements and monthly upkeep stipends since portal launch.",
      body: "The Nigerian Education Loan Fund (NELFUND) has announced that cumulative disbursements under the Student Loans (Access to Higher Education) Act, 2024 have reached ₦406.32 billion as of late December 2026.\n\nOf the total sum, ₦224.27 billion has been paid directly to verified federal and state tertiary institutions to settle student institutional charges, while ₦182.05 billion has been transferred directly to student bank accounts as monthly ₦20,000 upkeep allowances.\n\nSpeaking in Abuja, Managing Director/CEO Akintunde Sawyerr reaffirmed that the Fund remains committed to zero-interest, paperless, transparent verification powered by NIN, BVN, and institutional portal integration across all 36 states and the FCT."
    },
    {
      id: 2,
      category: "Deadlines",
      date: "December 15, 2026",
      readTime: "2 min read",
      title: "2026/2027 Academic Session Portal Open for Fresh & Returning Public Institution Students",
      excerpt: "Students seeking upkeep allowances are reminded to toggle the optional stipend at the time of submitting their institutional fee application.",
      body: "NELFUND reminds eligible Nigerian students admitted into public universities, polytechnics, colleges of education, and approved vocational centers that the 2026/2027 application cycle is open.\n\nApplications must correspond to a current active academic session. Requests for retroactively completed or closed sessions cannot be processed.\n\nTo receive the optional ₦20,000 monthly upkeep allowance, applicants must select both institutional charges and upkeep simultaneously during submission."
    },
    {
      id: 3,
      category: "Policy",
      date: "December 04, 2026",
      readTime: "4 min read",
      title: "Vocational & Technical (TVET) Skills Centers Expand Onboarding for Youths Nationwide",
      excerpt: "Thirty-two accredited technical and vocational acquisition centers are now fully integrated into the zero-interest student loan ecosystem.",
      body: "In alignment with federal human-capital priorities, NELFUND has expanded onboarding to accredited Technical and Vocational Education and Training (TVET) centers across the six geopolitical zones.\n\nYoung Nigerians pursuing robotics, solar installation, industrial welding, precision machining, and software engineering tracks can now access structured funding without financial barriers."
    },
    {
      id: 4,
      category: "Security Alerts",
      date: "November 28, 2026",
      readTime: "2 min read",
      title: "Public Advisory: Apply Strictly Through nelf.gov.ng — Zero Application Fees Required",
      excerpt: "NELFUND warns students against third-party agents, fake WhatsApp links, and phishing portals demanding registration payments.",
      body: "The Fund reiterates that applying for a Nigerian Education Loan is completely free. NELFUND will never ask applicants for processing fees, agent commissions, or OTP codes via phone calls or social media.\n\nAlways verify that your browser address bar displays the official government domain https://nelf.gov.ng before entering your NIN, BVN, or JAMB registration details."
    }
  ],

  stories: [
    {
      name: "Zainab Musa",
      role: "Mechatronics Engineering, ABU Zaria",
      quote: "Knowing my tuition was paid straight to the university — and receiving ₦20,000 monthly for lab materials and transport — meant I never missed a single practical session this year.",
      image: "assets/images/robotics-lab.jpg",
      tag: "Engineering & TVET",
      amount: "₦78,000 Tuition + ₦20k/mo Upkeep"
    },
    {
      name: "David & Adaobi Team",
      role: "Computer Science & Pharmacy, UNILAG",
      quote: "The entire process took under ten minutes using our NIN, BVN, and JAMB details. Zero paperwork, zero collateral, and zero interest while we focus on graduating strong.",
      image: "assets/images/hero-students.jpg",
      tag: "Undergraduate Loan",
      amount: "100% Tuition Covered"
    },
    {
      name: "Oluwatobi Adebayo",
      role: "Final-Year Law Student, UI Ibadan",
      quote: "The two-year post-NYSC grace period gives every graduate real breathing room to build a career before contributing back 10% through PAYE. It's genuinely built for Nigerian students.",
      image: "assets/images/graduate-portrait.jpg",
      tag: "Class of 2026",
      amount: "Zero-Interest Beneficiary"
    }
  ],

  faqs: [
    {
      cat: "General",
      q: "Is the NELFUND student loan truly interest-free?",
      a: "Yes. Under the Student Loans (Access to Higher Education) Act, 2024, all NELFUND loans carry a strict 0% interest rate with zero hidden administrative or application fees."
    },
    {
      cat: "General",
      q: "What is the official website to apply for NELFUND?",
      a: "The only official portal is https://nelf.gov.ng. This showcase website provides interactive planning tools, calculators, and a simulated demo application wizard — always submit real applications directly on nelf.gov.ng."
    },
    {
      cat: "Eligibility",
      q: "Who qualifies to apply for a NELFUND loan?",
      a: "Any Nigerian citizen admitted into a public tertiary institution (federal or state university, polytechnic, college of education) or accredited vocational/skills acquisition center for a current, active academic session."
    },
    {
      cat: "Eligibility",
      q: "Are private universities or part-time students eligible?",
      a: "No. Currently, the scheme covers full-time students in public Nigerian tertiary institutions and approved vocational training centers. Past/completed academic sessions cannot be applied for retroactively."
    },
    {
      cat: "Eligibility",
      q: "What documents and identifiers do I need?",
      a: "You need your valid National Identification Number (NIN), Bank Verification Number (BVN), JAMB admission/registration details, institutional matriculation number, and an active Nigerian bank account in your own name."
    },
    {
      cat: "Upkeep",
      q: "How much is the monthly upkeep allowance?",
      a: "The approved baseline upkeep stipend is ₦20,000 per month, paid directly into the beneficiary's personal bank account during active academic months to help cover books, data, feeding, and transport."
    },
    {
      cat: "Upkeep",
      q: "Is the upkeep allowance mandatory?",
      a: "No, upkeep is completely optional. You may apply strictly for institutional tuition fees. However, if you want upkeep, you must select both tuition and upkeep together during your session application."
    },
    {
      cat: "Repayment",
      q: "When do beneficiaries start repaying the loan?",
      a: "Repayment begins two (2) years after completing the mandatory National Youth Service Corps (NYSC) programme (or receiving an official exemption certificate)."
    },
    {
      cat: "Repayment",
      q: "How is repayment deducted if I am employed or self-employed?",
      a: "Employed beneficiaries repay 10% of their monthly salary deducted at source via PAYE by their employer. Self-employed beneficiaries must declare their business details within 60 days of commencing operations and remit structured repayments."
    },
    {
      cat: "Technical & Security",
      q: "Why does my application show 'Pending Institution Verification'?",
      a: "After your NIN/BVN and student records are validated, your school's registry must confirm your active enrollment and institutional fee schedule before NELFUND batches disbursement."
    },
    {
      cat: "Technical & Security",
      q: "What if someone asks me for a fee to fast-track my loan?",
      a: "Do not pay anyone. Application and processing are 100% free. Report suspicious links, agents, or phishing messages immediately and never share your OTP or BVN PIN."
    }
  ]
};
