// ============================================================================
//  CLINIC CONFIG  â€”  real details filled in. Edit here anytime.
//  Everything the website shows about the clinic comes from this file.
// ============================================================================

const clinic = {
    // Clinic + doctor names
    name: { en: "Zaidi Homoeo Clinic", ur: "Ø²ÛŒØ¯ÛŒ ÛÙˆÙ…ÛŒÙˆ Ú©Ù„ÛŒÙ†Ú©" },
    doctor: { en: "Dr. Syed Faraz Ahmed Zaidi", ur: "ÚˆØ§Ú©Ù¹Ø± Ø³ÛŒØ¯ ÙØ±Ø§Ø² Ø§Ø­Ù…Ø¯ Ø²ÛŒØ¯ÛŒ" },
    doctorTitle: {
        en: "Homeopathic Physician",
        ur: "ÛÙˆÙ…ÛŒÙˆÙ¾ÛŒØªÚ¾Ú© ÙØ²ÛŒØ´Ù†",
    },
    // Qualifications & registration (from the doctor's card)
    qualifications: {
        en: "DHMS, RHMP, B.Sc, M.A",
        ur: "ÚˆÛŒ Ø§ÛŒÚ† Ø§ÛŒÙ… Ø§ÛŒØ³ØŒ Ø¢Ø± Ø§ÛŒÚ† Ø§ÛŒÙ… Ù¾ÛŒØŒ Ø¨ÛŒ Ø§ÛŒØ³ Ø³ÛŒØŒ Ø§ÛŒÙ… Ø§Û’",
    },
    regNo: "156186",
    shcc: "SHCC/RSUK/0211", // Sindh Health Care Commission no.
    tagline: {
        en: "Gentle, natural homeopathic care for the whole family.",
        ur: "Ù¾ÙˆØ±Û’ Ø®Ø§Ù†Ø¯Ø§Ù† Ú©Û’ Ù„ÛŒÛ’ Ù†Ø±Ù… Ø§ÙˆØ± Ù‚Ø¯Ø±ØªÛŒ ÛÙˆÙ…ÛŒÙˆÙ¾ÛŒØªÚ¾Ú© Ø¹Ù„Ø§Ø¬Û”",
    },
    established: "", // e.g. "2008" â€” leave "" to hide

    // --- Contact --------------------------------------------------------------
    phone: "0300 3139170", // primary (also on WhatsApp)
    phone2: "0311 3139170", // secondary
    // WhatsApp number in international format, digits only (0300â€¦ â†’ 92300â€¦)
    whatsapp: "923003139170",
    email: "zaidihomoeoclinic@gmail.com", // change if you have a different email
    address: {
        en: "Dhak Bazar, Rohri, Sindh, Pakistan",
        ur: "ÚˆÚ¾Ú© Ø¨Ø§Ø²Ø§Ø±ØŒ Ø±ÙˆÛÚ‘ÛŒØŒ Ø³Ù†Ø¯Ú¾ØŒ Ù¾Ø§Ú©Ø³ØªØ§Ù†",
    },

    // Opening hours - two daily sessions
    hours: [
        {
            day: { en: "Morning", ur: "صبح" },
            time: { en: "10:00 AM - 1:30 PM", ur: "صبح 10:00 - دوپہر 1:30" },
        },
        {
            day: { en: "Evening", ur: "شام" },
            time: { en: "5:30 PM - 9:30 PM", ur: "شام 5:30 - رات 9:30" },
        },
        {
            day: { en: "Friday", ur: "جمعہ" },
            time: { en: "Off", ur: "بند" },
            off: true,
        },
    ],

    // --- Map ------------------------------------------------------------------
    // "Get directions" opens the exact Google Maps place you shared:
    mapLink: "https://maps.app.goo.gl/93AR99B2yv8raHvY7",
    // Embedded preview (no API key needed). Searches for the clinic by name + area.
    mapEmbedSrc: "https://www.google.com/maps?q=Zaidi+Homoeo+Clinic+Dhak+Bazar+Rohri&output=embed",

    // Optional social links â€” leave "" to hide the icon
    social: {
        facebook: "",
        instagram: "",
    },

    // Logo (the image you provided)
    logo: "/images/Untitled-design.png",

    // --- Hero medallion: rotating product photos --------------------------
    // The circle on the homepage can show your product photos instead of the
    // logo, auto-changing one after another. Upload photos (transparent PNG
    // works best) to https://imgbb.com and paste the links below â€” 3 or 4 is
    // ideal. Leave the array empty ([]) to keep showing the logo.
    heroImages: [
        "/images/05b20b99-c464-40bc-8a99-0a6953f8d8de.png",
        "/images/Untitled-design.png",
        "/images/8a7c4572-b050-4d5c-b5d3-5dcb26fbcce1.png",
        "/images/Untitled-design.png",
        "/images/c2c17079-ceed-4b41-b515-9530c50cb50e.png",
        "/images/Untitled-design.png",
    ],

    // Photo of the doctor (shown in the About section)
    doctorPhoto: "/images/f21fde13-57b0-4a06-997f-b485fa082495.png",

    // --- Gallery: clinic photos + certificates ----------------------------------
    // Upload your images to a free host like https://imgbb.com (same as the
    // logo/doctorPhoto above), then paste the direct image links here.
    // Photos of the clinic itself (exterior/interior/reception, waiting area,
    // dispensary, etc.) â€” add as many as you like, the gallery shows them all.
    clinicPhoto: [
        "/images/image.png",
        // "/images/placeholder.svg",
        // "/images/placeholder.svg",
    ],

    // Doctor's certificates / degrees / registration documents.
    // Add as many as you like â€” each needs an "image" link and an optional caption.
    certificates: [{
            image: "/images/certificate-with-new-photo.png",
            caption: { en: "Authority Certificate", ur: "Ø§Ø³Ù†Ø§Ø¯ Ùˆ Ø³Ø±Ù¹ÛŒÙÚ©ÛŒÙ¹Ø³" },
        },
        {
            image: "/images/03e01a05-f773-4dbd-89b5-b731c12a0f1e.png",
            caption: { en: "SHCC Registration", ur: "Ø§ÛŒØ³ Ø§ÛŒÚ† Ø³ÛŒ Ø³ÛŒ Ø±Ø¬Ø³Ù¹Ø±ÛŒØ´Ù†" },
        },
    ],

    // Small trust points shown in the hero (edit freely; leave value "" to hide)
    stats: [
        { value: "100%", label: { en: "Natural remedies", ur: "Ù‚Ø¯Ø±ØªÛŒ Ø§Ø¯ÙˆÛŒØ§Øª" } },
        { value: "All ages", label: { en: "Safe & gentle care", ur: "ÛØ± Ø¹Ù…Ø± Ú©Û’ Ù„ÛŒÛ’" } },
        { value: "2", label: { en: "Daily sessions (AM/PM)", ur: "Ø±ÙˆØ²Ø§Ù†Û Ø¯Ùˆ Ø§ÙˆÙ‚Ø§Øª" } },
    ],

    // --- Services / Treatments -------------------------------------------------
    // The real conditions the clinic specialises in (from the doctor's card).
    // icon must be one of the keys defined in components/Icons.jsx (serviceIcons)
    services: [{
            icon: "stone",
            en: { title: "Stones â€” Without Surgery", desc: "Kidney, bladder and gallbladder stones cleared with homeopathic medicine â€” no operation needed." },
            ur: { title: "Ù¾ØªÚ¾Ø±ÛŒ â€” Ø¨ØºÛŒØ± Ø¢Ù¾Ø±ÛŒØ´Ù†", desc: "Ú¯Ø±Ø¯ÛØŒ Ù…Ø«Ø§Ù†Û Ø§ÙˆØ± Ù¾ØªÛ Ú©ÛŒ Ù¾ØªÚ¾Ø±ÛŒ Ú©Ø§ ÛÙˆÙ…ÛŒÙˆÙ¾ÛŒØªÚ¾Ú© Ø¹Ù„Ø§Ø¬ â€” Ø¨ØºÛŒØ± Ø¢Ù¾Ø±ÛŒØ´Ù†ØŒ Ø¨ØºÛŒØ± Ú†ÛŒØ± Ù¾Ú¾Ø§Ú‘Û”" },
        },
        {
            icon: "kidney",
            en: { title: "Kidney & Bladder Stones", desc: "Renal and bladder stones treated gently and dissolved naturally." },
            ur: { title: "Ú¯Ø±Ø¯Û Ùˆ Ù…Ø«Ø§Ù†Û Ú©ÛŒ Ù¾ØªÚ¾Ø±ÛŒ", desc: "Ú¯Ø±Ø¯Û’ Ø§ÙˆØ± Ù…Ø«Ø§Ù†Û’ Ú©ÛŒ Ù¾ØªÚ¾Ø±ÛŒ Ú©Ø§ Ù†Ø±Ù… Ø§ÙˆØ± Ù‚Ø¯Ø±ØªÛŒ Ø¹Ù„Ø§Ø¬Û”" },
        },
        {
            icon: "liver",
            en: { title: "Liver Diseases", desc: "Fatty liver, hepatitis, jaundice and other liver complaints." },
            ur: { title: "Ø¬Ú¯Ø± Ú©Û’ Ø§Ù…Ø±Ø§Ø¶", desc: "ÙÛŒÙ¹ÛŒ Ù„ÛŒÙˆØ±ØŒ ÛŒØ±Ù‚Ø§Ù†ØŒ ÛÛŒÙ¾Ø§Ù¹Ø§Ø¦Ù¹Ø³ Ø§ÙˆØ± Ø¬Ú¯Ø± Ú©ÛŒ Ø¯ÛŒÚ¯Ø± Ø´Ú©Ø§ÛŒØ§ØªÛ”" },
        },
        {
            icon: "digestive",
            en: { title: "Stomach & Gastric", desc: "Acidity, ulcer, gas, indigestion and long-standing gastric trouble." },
            ur: { title: "Ù…Ø¹Ø¯Û Ú©Û’ Ø§Ù…Ø±Ø§Ø¶", desc: "ØªÛŒØ²Ø§Ø¨ÛŒØªØŒ Ø§Ù„Ø³Ø±ØŒ Ú¯ÛŒØ³ØŒ Ø¨Ø¯ÛØ¶Ù…ÛŒ Ø§ÙˆØ± Ù…Ø¹Ø¯Û’ Ú©Û’ Ù¾Ø±Ø§Ù†Û’ Ø§Ù…Ø±Ø§Ø¶Û”" },
        },
        {
            icon: "intestine",
            en: { title: "Piles (Bawaseer)", desc: "Bleeding and non-bleeding piles, fissure and fistula â€” treated without surgery." },
            ur: { title: "Ø¨ÙˆØ§Ø³ÛŒØ±", desc: "Ø®ÙˆÙ†ÛŒ Ùˆ Ø¨Ø§Ø¯ÛŒ Ø¨ÙˆØ§Ø³ÛŒØ±ØŒ Ø´Ú¯Ø§Ù Ø§ÙˆØ± Ù†Ø§Ø³ÙˆØ± Ú©Ø§ Ø¹Ù„Ø§Ø¬ â€” Ø¨ØºÛŒØ± Ø¢Ù¾Ø±ÛŒØ´Ù†Û”" },
        },
        {
            icon: "respiratory",
            en: { title: "Asthma & Breathing", desc: "Asthma, allergic cough, chest tightness and shortness of breath." },
            ur: { title: "Ø¯Ù…Û Ùˆ ØªÙ†ÙØ³", desc: "Ø¯Ù…ÛØŒ Ø§Ù„Ø±Ø¬ÛŒ ÙˆØ§Ù„ÛŒ Ú©Ú¾Ø§Ù†Ø³ÛŒØŒ Ø³ÛŒÙ†Û’ Ú©ÛŒ Ø¬Ú©Ú‘Ù† Ø§ÙˆØ± Ø³Ø§Ù†Ø³ Ú©ÛŒ ØªÚ©Ù„ÛŒÙÛ”" },
        },
        {
            icon: "joints",
            en: { title: "Joint Pain", desc: "Arthritis, gout and joint stiffness eased gently over time." },
            ur: { title: "Ø¬ÙˆÚ‘ÙˆÚº Ú©Ø§ Ø¯Ø±Ø¯", desc: "Ú¯Ù¹Ú¾ÛŒØ§ØŒ Ø¬ÙˆÚ‘ÙˆÚº Ú©Ø§ Ø¯Ø±Ø¯ Ø§ÙˆØ± Ø§Ú©Ú‘Ù† Ù…ÛŒÚº Ù†Ø±Ù… Ø¹Ù„Ø§Ø¬Û”" },
        },
        {
            icon: "spine",
            en: { title: "Back & Leg Pain", desc: "Backache, sciatica and leg pain relieved without harsh medicines." },
            ur: { title: "Ú©Ù…Ø± Ùˆ Ù¹Ø§Ù†Ú¯ÙˆÚº Ú©Ø§ Ø¯Ø±Ø¯", desc: "Ú©Ù…Ø± Ø¯Ø±Ø¯ØŒ Ø¹Ø±Ù‚ Ø§Ù„Ù†Ø³Ø§ Ø§ÙˆØ± Ù¹Ø§Ù†Ú¯ÙˆÚº Ú©Û’ Ø¯Ø±Ø¯ Ú©Ø§ Ù†Ø±Ù… Ø¹Ù„Ø§Ø¬Û”" },
        },
        {
            icon: "brain",
            en: { title: "Children's Fits & Nerves", desc: "Fits, seizures and other nervous complaints in children." },
            ur: { title: "Ø¨Ú†ÙˆÚº Ú©Û’ Ø¯Ù…Ø§ØºÛŒ Ø¬Ú¾Ù¹Ú©Û’", desc: "Ø¨Ú†ÙˆÚº Ú©Û’ Ø¯Ù…Ø§ØºÛŒ Ø¬Ú¾Ù¹Ú©Û’ (Ù…Ø±Ú¯ÛŒ) Ø§ÙˆØ± Ø¯ÛŒÚ¯Ø± Ø§Ø¹ØµØ§Ø¨ÛŒ Ø§Ù…Ø±Ø§Ø¶Û”" },
        },
        {
            icon: "shield",
            en: { title: "Men's & Women's Private Care", desc: "Confidential homeopathic treatment for men's and women's private health concerns." },
            ur: { title: "Ù…Ø±Ø¯Ø§Ù†Û Ùˆ Ø²Ù†Ø§Ù†Û Ù¾ÙˆØ´ÛŒØ¯Û Ø§Ù…Ø±Ø§Ø¶", desc: "Ù…Ø±Ø¯Ø§Ù†Û Ùˆ Ø²Ù†Ø§Ù†Û Ù¾ÙˆØ´ÛŒØ¯Û Ø§Ù…Ø±Ø§Ø¶ Ú©Ø§ Ø±Ø§Ø²Ø¯Ø§Ø±Ø§Ù†Û Ø§ÙˆØ± Ù¾ÙØ± Ø§Ø¹ØªÙ…Ø§Ø¯ Ø¹Ù„Ø§Ø¬Û”" },
        },
    ],
};

export default clinic;


