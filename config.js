/**
 * Senthil Auto Works — Central Configuration
 * Edit all shop details, prices, timings, services, bikes, FAQs, and translations here.
 * Unknown details are clearly marked as placeholders for the shop owner to update.
 */

window.SAW_CONFIG = {
  shop: {
    name: "Senthil Auto Works",
    nameTa: "செந்தில் ஆட்டோ ஒர்க்ஸ்",
    tagline: "Multi-Brand Two-Wheeler Service & Repair",
    taglineTa: "அனைத்து இருசக்கர வாகன பழுது மற்றும் பராமரிப்பு மையம்",
    establishedNote: "Independent multi-brand workshop",
    phoneDisplay: "+91 98765 43210",
    phoneRaw: "919876543210", // Country code + number without + or spaces (for tel: and wa.me)
    emergencyPhoneDisplay: "+91 98765 43210",
    emergencyPhoneRaw: "919876543210",
    whatsappNumber: "919876543210",
    email: "senthilautoworks@example.com", // Placeholder: update with real email
    address: {
      line1: "[Shop No. 12, Main Road, Placeholder Nagar]",
      line2: "[Near Bus Stand, Your City - 600001]",
      state: "Tamil Nadu, India",
      line1Ta: "[கடை எண். 12, மெயின் ரோடு, நகர்]",
      line2Ta: "[பேருந்து நிலையம் அருகில், தமிழ்நாடு - 600001]",
      mapQuery: "Tamil+Nadu+India", // Update with exact Google Maps query or coordinates
      mapEmbedUrl: "" // Optional: paste Google Maps iframe embed src URL here
    },
    timings: {
      // 24-hour format used for live Open / Closed badge (IST)
      openHour: 9,
      openMinute: 0,
      closeHour: 20,
      closeMinute: 30,
      closedDays: [0], // 0 = Sunday, 1 = Monday ... 6 = Saturday. Empty [] if open all 7 days.
      displayEn: "Mon – Sat: 9:00 AM – 8:30 PM | Sun: Closed",
      displayTa: "திங்கள் – சனி: காலை 9:00 – இரவு 8:30 | ஞாயிறு: விடுமுறை"
    },
    social: {
      instagram: "https://instagram.com/", // Placeholder: update profile URL
      facebook: "https://facebook.com/",   // Placeholder: update profile URL
      youtube: "https://youtube.com/"      // Placeholder: update channel URL
    }
  },

  heroScenes: [
    {
      id: "scene1",
      videoSrc: "assets/scene1.mp4",
      captionEn: "Quality work, every bike",
      captionTa: "ஒவ்வொரு பைக்கிற்கும் தரமான பணி",
      subEn: "Honest diagnostics, proper tools, and clean workmanship.",
      subTa: "நேர்மையான சோதனை, சரியான கருவிகள் மற்றும் சுத்தமான பணி.",
      code: "BAY 01 // ALL BRANDS"
    },
    {
      id: "scene2",
      videoSrc: "assets/scene2.mp4?v=2",
      captionEn: "Two-Stroke & Classic Experts",
      captionTa: "2-ஸ்ட்ரோக் & கிளாசிக் நிபுணர்கள்",
      subEn: "RX100, RXZ, Bullet & daily riders — carburettor tuning, engine rebuilds, and full restorations.",
      subTa: "RX100, RXZ, புல்லட் மற்றும் தினசரி பைக்குகளுக்கு இன்ஜின் டியூனிங் & முழு மறுசீரமைப்பு.",
      code: "BAY 02 // TWO-STROKE & CLASSICS"
    }
  ],

  services: [
    {
      id: "maintenance",
      labelEn: "Maintenance",
      labelTa: "பராமரிப்பு",
      ticketCode: "JOB-MNT",
      items: [
        { nameEn: "General Service", nameTa: "பொது சர்வீஸ்", noteEn: "Complete multi-point checkup & tuning", price: "Estimate on inspection" },
        { nameEn: "Oil Change", nameTa: "இன்ஜின் ஆயில் மாற்றம்", noteEn: "Mineral, semi-synthetic & synthetic grades", price: "Labour + oil" },
        { nameEn: "Oil Filter", nameTa: "ஆயில் ஃபில்டர்", noteEn: "OEM-spec filter replacement", price: "Parts extra" },
        { nameEn: "Air Filter", nameTa: "ஏர் ஃபில்டர்", noteEn: "Cleaning or replacement", price: "Parts extra" },
        { nameEn: "Spark Plug", nameTa: "ஸ்பார்க் பிளக்", noteEn: "Gap check, cleaning & replacement", price: "Parts extra" },
        { nameEn: "Coolant", nameTa: "கூலன்ட்", noteEn: "Flush & top-up for liquid-cooled bikes", price: "Parts extra" },
        { nameEn: "Water Wash", nameTa: "வாட்டர் வாஷ்", noteEn: "Pressure wash, underbody & drying", price: "Included in Full Service" }
      ]
    },
    {
      id: "engine",
      labelEn: "Engine",
      labelTa: "இன்ஜின்",
      ticketCode: "JOB-ENG",
      items: [
        { nameEn: "Engine Tuning", nameTa: "இன்ஜின் டியூனிங்", noteEn: "Idle, AFR & throttle response setup", price: "Estimate on inspection" },
        { nameEn: "Overhaul", nameTa: "இன்ஜின் ஓவர்ஹால்", noteEn: "Full top & bottom-end rebuild", price: "Estimate on inspection" },
        { nameEn: "Engine Reboring", nameTa: "இன்ஜின் ரீபோரிங்", noteEn: "Cylinder boring, honing & oversize piston fitment", price: "Estimate on inspection" },
        { nameEn: "Piston and Rings", nameTa: "பிஸ்டன் & ரிங்ஸ்", noteEn: "Bore check, piston & ring replacement", price: "Estimate on inspection" },
        { nameEn: "Valve Setting", nameTa: "வால்வ் செட்டிங்", noteEn: "Tappet clearance adjustment", price: "Estimate on inspection" },
        { nameEn: "Timing Chain", nameTa: "டைமிங் செயின்", noteEn: "Chain, tensioner & guide replacement", price: "Estimate on inspection" },
        { nameEn: "Carburettor", nameTa: "கார்புரேட்டர்", noteEn: "Strip-down, jet cleaning & tuning", price: "Estimate on inspection" },
        { nameEn: "FI Cleaning", nameTa: "FI கிளீனிங்", noteEn: "Fuel injector & throttle body cleaning", price: "Estimate on inspection" }
      ]
    },
    {
      id: "transmission",
      labelEn: "Transmission",
      labelTa: "டிரான்ஸ்மிஷன்",
      ticketCode: "JOB-TRN",
      items: [
        { nameEn: "Clutch Plates", nameTa: "கிளட்ச் பிளேட்", noteEn: "Friction & steel plate replacement", price: "Estimate on inspection" },
        { nameEn: "Clutch Cable", nameTa: "கிளட்ச் கேபிள்", noteEn: "Replacement & free-play setting", price: "Parts extra" },
        { nameEn: "Gearbox", nameTa: "கியர்பாக்ஸ்", noteEn: "Shift fork, dog & bearing repair", price: "Estimate on inspection" },
        { nameEn: "Chain and Sprocket", nameTa: "செயின் & ஸ்ப்ராக்கெட்", noteEn: "Kit replacement, tension & lubrication", price: "Parts extra" }
      ]
    },
    {
      id: "brakes",
      labelEn: "Brakes & Wheels",
      labelTa: "பிரேக் & சக்கரம்",
      ticketCode: "JOB-BRK",
      items: [
        { nameEn: "Brake Pads", nameTa: "பிரேக் பேட்", noteEn: "Disc pad replacement & caliper cleaning", price: "Parts extra" },
        { nameEn: "Brake Shoes", nameTa: "பிரேக் ஷூ", noteEn: "Drum shoe replacement & cam lubrication", price: "Parts extra" },
        { nameEn: "Disc", nameTa: "டிஸ்க் பிளேட்", noteEn: "Rotor inspection & replacement", price: "Parts extra" },
        { nameEn: "Brake Fluid", nameTa: "பிரேக் ஆயில்", noteEn: "DOT 3 / DOT 4 bleed & top-up", price: "Parts extra" },
        { nameEn: "Wheel Bearing", nameTa: "வீல் பேரிங்", noteEn: "Front & rear hub bearing replacement", price: "Parts extra" },
        { nameEn: "Alignment", nameTa: "வீல் அலைன்மென்ட்", noteEn: "Wheel truing & swingarm alignment", price: "Estimate on inspection" },
        { nameEn: "Tyre", nameTa: "டயர்", noteEn: "Tubeless & tube-type tyre fitting", price: "Parts extra" },
        { nameEn: "Tube", nameTa: "டியூப்", noteEn: "Tube replacement & rim strip check", price: "Parts extra" },
        { nameEn: "Puncture", nameTa: "பஞ்சர்", noteEn: "Mushroom plug & patch repair", price: "Standard rate" }
      ]
    },
    {
      id: "suspension",
      labelEn: "Suspension",
      labelTa: "சஸ்பென்ஷன்",
      ticketCode: "JOB-SUS",
      items: [
        { nameEn: "Fork Oil", nameTa: "ஃபோர்க் ஆயில்", noteEn: "Measured fork oil drain & refill", price: "Parts extra" },
        { nameEn: "Fork Seal", nameTa: "ஃபோர்க் சீல்", noteEn: "Oil seal & dust seal replacement", price: "Parts extra" },
        { nameEn: "Rear Shock", nameTa: "ரியர் ஷாக் அப்சார்பர்", noteEn: "Monoshock & twin-shock replacement", price: "Estimate on inspection" },
        { nameEn: "Steering Cone Set", nameTa: "ஸ்டீயரிங் கோன் செட்", noteEn: "Handlebar play & race bearing service", price: "Parts extra" }
      ]
    },
    {
      id: "electrical",
      labelEn: "Electrical",
      labelTa: "எலக்ட்ரிக்கல்",
      ticketCode: "JOB-ELC",
      items: [
        { nameEn: "Battery", nameTa: "பேட்டரி", noteEn: "Load test, charging & replacement", price: "Parts extra" },
        { nameEn: "Wiring", nameTa: "வயரிங்", noteEn: "Short-circuit trace & harness repair", price: "Estimate on inspection" },
        { nameEn: "Self Starter", nameTa: "செல்ஃப் ஸ்டார்ட்டர்", noteEn: "Starter motor carbon brush & relay", price: "Estimate on inspection" },
        { nameEn: "Horn", nameTa: "ஹார்ன்", noteEn: "Relay check & horn replacement", price: "Parts extra" },
        { nameEn: "Headlight", nameTa: "ஹெட்லைட்", noteEn: "Bulb, LED & focus adjustment", price: "Parts extra" },
        { nameEn: "Indicators", nameTa: "இண்டிகேட்டர்", noteEn: "Flasher relay & indicator replacement", price: "Parts extra" }
      ]
    },
    {
      id: "body",
      labelEn: "Body & Extras",
      labelTa: "பாடி & பிற பணிகள்",
      ticketCode: "JOB-BDY",
      items: [
        { nameEn: "Denting", nameTa: "டென்டிங்", noteEn: "Tank & panel dent removal", price: "Estimate on inspection" },
        { nameEn: "Painting", nameTa: "பெயின்டிங்", noteEn: "Touch-up & full body paint", price: "Estimate on inspection" },
        { nameEn: "Polishing", nameTa: "பாலிஷிங்", noteEn: "Paint & chrome buffing", price: "Estimate on inspection" },
        { nameEn: "Seat Work", nameTa: "சீட் வேலை", noteEn: "Foam & cover replacement", price: "Parts extra" },
        { nameEn: "Accessories", nameTa: "உபகரணங்கள்", noteEn: "Crash guards, mirrors, carriers", price: "Parts extra" },
        { nameEn: "Restoration", nameTa: "மறுசீரமைப்பு", noteEn: "Classic RX100 & Bullet rebuilds", price: "Custom quote" }
      ]
    }
  ],

  twoStrokeCorner: [
    { nameEn: "Engine rebuild", nameTa: "இன்ஜின் ரீபில்ட்", noteEn: "Complete two-stroke crankcase & top-end rebuild", serviceOption: "Two-stroke engine work" },
    { nameEn: "Piston and ring replacement", nameTa: "பிஸ்டன் & ரிங் மாற்றம்", noteEn: "Precision piston, gudgeon pin & ring fitment", serviceOption: "Two-stroke engine work" },
    { nameEn: "Cylinder reboring", nameTa: "சிலிண்டர் ரீபோரிங்", noteEn: "Accurate oversize boring & honing", serviceOption: "Two-stroke engine work" },
    { nameEn: "Crank work", nameTa: "கிராங்க் வேலை", noteEn: "Con-rod truing, crankpin & bearing alignment", serviceOption: "Two-stroke engine work" },
    { nameEn: "Reed valve service", nameTa: "ரீட் வால்வ் சர்வீஸ்", noteEn: "Petal inspection, cleaning & sealing", serviceOption: "Two-stroke engine work" },
    { nameEn: "Carburettor tuning", nameTa: "கார்புரேட்டர் டியூனிங்", noteEn: "Jetting, float level & crisp throttle response", serviceOption: "Two-stroke engine work" },
    { nameEn: "2T oil system check", nameTa: "2T ஆயில் சிஸ்டம் சோதனை", noteEn: "Autolube pump calibration & oil line bleed", serviceOption: "Two-stroke engine work" },
    { nameEn: "Spark plug and ignition setting", nameTa: "ஸ்பார்க் பிளக் & இக்னிஷன் செட்டிங்", noteEn: "CDI / point timing & heat-range plug check", serviceOption: "Two-stroke engine work" },
    { nameEn: "Expansion chamber and silencer cleaning", nameTa: "சைலன்சர் & எக்ஸ்பான்ஷன் சேம்பர் சுத்தம்", noteEn: "Decarbonising baffle & exhaust port flow", serviceOption: "Two-stroke engine work" },
    { nameEn: "Old RX100 restoration", nameTa: "பழைய RX100 மறுசீரமைப்பு", noteEn: "Full nut-and-bolt mechanical & body restoration", serviceOption: "Two-stroke restoration" }
  ],

  fullServicePackage: {
    titleEn: "Full Service Package",
    titleTa: "முழு சர்வீஸ் பேக்கேஜ்",
    priceDisplay: "Rs. 2,000",
    priceNoteEn: "Note: Spare parts & consumables extra",
    priceNoteTa: "குறிப்பு: உதிரி பாகங்கள் மற்றும் ஆயில் கட்டணம் தனி",
    checklist: [
      { en: "Engine oil change", ta: "இன்ஜின் ஆயில் மாற்றம்" },
      { en: "Air filter cleaning", ta: "ஏர் ஃபில்டர் சுத்தம்" },
      { en: "Spark plug check", ta: "ஸ்பார்க் பிளக் சோதனை" },
      { en: "Brake adjustment", ta: "பிரேக் அட்ஜஸ்ட்மென்ட்" },
      { en: "Chain lube", ta: "செயின் லூப்ரிகேஷன்" },
      { en: "Clutch and accelerator cable adjustment", ta: "கிளட்ச் & ஆக்சிலரேட்டர் கேபிள் செட்டிங்" },
      { en: "Battery and lights check", ta: "பேட்டரி & விளக்குகள் சோதனை" },
      { en: "Tyre pressure", ta: "டயர் காற்றழுத்தம்" },
      { en: "Bolt tightening", ta: "போல்ட் & நட் டைட்டனிங்" },
      { en: "Water wash", ta: "வாட்டர் வாஷ்" },
      { en: "Test ride", ta: "டெஸ்ட் ரைடு" },
      { en: "Engine reboring (on inspection)", ta: "இன்ஜின் ரீபோரிங் (சோதனைப்படி)" }
    ]
  },

  brandLogos: [
    { name: "Yamaha", logo: "assets/brands/yamaha.svg?v=3" },
    { name: "TVS", logo: "assets/brands/tvs.svg?v=2" },
    { name: "Royal Enfield", logo: "assets/brands/royal-enfield.svg?v=2" },
    { name: "Hero Honda", logo: "assets/brands/hero-honda.svg" },
    { name: "Pulsar", logo: "assets/brands/pulsar.svg" },
    { name: "Bajaj", logo: "assets/brands/bajaj.svg" },
    { name: "Kawasaki", logo: "assets/brands/kawasaki.png?v=2" }
  ],

  bikes: [
    {
      id: "royal-enfield",
      name: "Royal Enfield Classic / Bullet 350",
      subtitleEn: "349cc Single-Cylinder, Air-Oil Cooled, 5-Speed",
      subtitleTa: "349cc சிங்கிள் சிலிண்டர், 5-கியர்",
      specs: ["349 cc", "Air-Oil Cooled", "Drum / Dual Disc"],
      image: "bike-images/royal-enfield.webp",
      alt: "Royal Enfield Bullet 350 inside Senthil Auto Works garage",
      jobsEn: ["Tappet & rocker noise setting", "Clutch plate & primary chain service", "Rear wheel bearing & chain sprocket", "Crankcase gasket & oil leak sealing"],
      jobsTa: ["வால்வ் & டேப்பெட் சத்தம் செட்டிங்", "கிளட்ச் பிளேட் & செயின் சர்வீஸ்", "ரியர் வீல் பேரிங் & ஸ்ப்ராக்கெட்", "ஆயில் கசிவு & கேஸ்கட் மாற்றம்"]
    },
    {
      id: "yamaha-rx100",
      name: "Yamaha RX100",
      subtitleEn: "98cc 2-Stroke Reed-Valve, Air-Cooled, 4-Speed",
      subtitleTa: "98cc 2-ஸ்ட்ரோக் கிளாசிக், 4-கியர்",
      specs: ["98 cc", "2-Stroke", "4-Speed"],
      image: "bike-images/yamaha-rx100.webp",
      alt: "Yamaha RX100 two-stroke motorcycle in the workshop",
      jobsEn: ["Mikuni carburettor jetting & 2T oil pump check", "Bore, piston rings & crank seal rebuild", "Wiring harness, CDI & points/coil service", "Full nut-and-bolt classic restoration"],
      jobsTa: ["கார்புரேட்டர் & 2T ஆயில் பம்ப்", "போர், பிஸ்டன் ரிங்ஸ் & கிராங்க் சீல்", "வயரிங் & CDI இக்னிஷன் சர்வீஸ்", "முழு கிளாசிக் மறுசீரமைப்பு"]
    },
    {
      id: "yamaha-rxz",
      name: "Yamaha RXZ",
      subtitleEn: "132cc 2-Stroke YEIS Reed-Valve, Air-Cooled, 5-Speed",
      subtitleTa: "132cc 2-ஸ்ட்ரோக் YEIS கிளாசிக், 5-கியர்",
      specs: ["132 cc", "2-Stroke YEIS", "5-Speed"],
      image: "bike-images/yamaha-rxz.webp",
      alt: "Yamaha RXZ two-stroke motorcycle in Senthil Auto Works garage",
      jobsEn: ["Cylinder reboring, piston rings & crank truing", "Reed valve, Mikuni carburettor & 2T pump tuning", "Expansion chamber & silencer decarbonising", "Bikini fairing, CDI ignition & full restoration"],
      jobsTa: ["சிலிண்டர் போர், பிஸ்டன் & கிராங்க் வேலை", "ரீட் வால்வ், கார்புரேட்டர் & 2T ஆயில் டியூனிங்", "சைலன்சர் & எக்ஸ்பான்ஷன் சேம்பர் சுத்தம்", "ஃபேரிங், CDI இக்னிஷன் & முழு மறுசீரமைப்பு"]
    },
    {
      id: "yamaha-r15",
      name: "Yamaha R15 V4",
      subtitleEn: "155cc Liquid-Cooled SOHC 4-Valve VVA, 6-Speed",
      subtitleTa: "155cc லிக்விட்-கூல்டு VVA, 6-கியர்",
      specs: ["155 cc", "Liquid-Cooled VVA", "USD Forks / ABS"],
      image: "bike-images/yamaha-r15.webp",
      alt: "Yamaha R15 V4 sport motorcycle in the workshop",
      jobsEn: ["Fuel injector & throttle body cleaning", "Coolant flush, thermostat & radiator fan check", "USD front fork oil seal & cone set service", "Slipper clutch, chain kit & brake pad replacement"],
      jobsTa: ["FI & த்ராட்டில் பாடி சுத்தம்", "கூலன்ட் & ரேடியேட்டர் சோதனை", "USD ஃபோர்க் சீல் & கோன் செட்", "ஸ்லிப்பர் கிளட்ச் & டிஸ்க் பேட்"]
    },
    {
      id: "ktm-duke",
      name: "KTM 390 Duke",
      subtitleEn: "373cc Liquid-Cooled DOHC, Ride-by-Wire, 6-Speed",
      subtitleTa: "373cc லிக்விட்-கூல்டு DOHC, 6-கியர்",
      specs: ["373 cc", "DOHC 4-Valve", "WP USD / Dual ABS"],
      image: "bike-images/ktm-duke.webp",
      alt: "KTM 390 Duke naked motorcycle in the workshop",
      jobsEn: ["WP USD fork seal & measured fork oil refill", "Coolant bleed, water pump seal & fan check", "Timing chain, valve clearance & clutch plates", "Brake fluid bleed & ABS wheel sensor check"],
      jobsTa: ["WP USD ஃபோர்க் சீல் & ஆயில்", "கூலன்ட் & வாட்டர் பம்ப் சோதனை", "டைமிங் செயின் & வால்வ் செட்டிங்", "பிரேக் பிளீட் & ABS சென்சார்"]
    },
    {
      id: "ktm-rc",
      name: "KTM RC 390",
      subtitleEn: "373cc Liquid-Cooled Faired Supersport, 6-Speed",
      subtitleTa: "373cc லிக்விட்-கூல்டு ஸ்போர்ட்ஸ், 6-கியர்",
      specs: ["373 cc", "Liquid-Cooled", "Slipper Clutch"],
      image: "bike-images/ktm-rc.webp",
      alt: "KTM RC 390 supersport motorcycle in the workshop",
      jobsEn: ["Full fairing fitment & clip-on alignment", "FI cleaning, iridium spark plug & airbox check", "Front fork seal, steering race & monoshock", "Sintered brake pads & DOT 4 fluid bleed"],
      jobsTa: ["ஃபேரிங் & ஹேண்டில்பார் அலைன்மென்ட்", "FI கிளீனிங் & ஸ்பார்க் பிளக்", "ஃபோர்க் சீல் & ரியர் மோனோஷாக்", "டிஸ்க் பிரேக் பேட் & DOT 4 ஆயில்"]
    },
    {
      id: "hero-splendor",
      name: "Hero Honda Splendor",
      subtitleEn: "97.2cc 4-Stroke Sloper Engine, Air-Cooled, 4-Speed",
      subtitleTa: "97.2cc 4-ஸ்ட்ரோக் தினசரி பைக், 4-கியர்",
      specs: ["97.2 cc", "Air-Cooled", "4-Speed"],
      image: "bike-images/hero-splendor.webp",
      alt: "Hero Honda Splendor commuter motorcycle in the workshop",
      jobsEn: ["Mileage tuning & carburettor cleaning", "Drum brake shoes, cam lube & wheel bearings", "Clutch plates & enclosed chain cover service", "Battery, self-starter, horn & headlight wiring"],
      jobsTa: ["மைலேஜ் டியூனிங் & கார்புரேட்டர்", "பிரேக் ஷூ & வீல் பேரிங்", "கிளட்ச் பிளேட் & செயின் சர்வீஸ்", "பேட்டரி, செல்ஃப் & ஹார்ன் வயரிங்"]
    },
    {
      id: "bajaj-pulsar-ns200",
      name: "Bajaj Pulsar NS200",
      subtitleEn: "199.5cc Liquid-Cooled Triple-Spark, 6-Speed",
      subtitleTa: "199.5cc லிக்விட்-கூல்டு ட்ரிபிள்-ஸ்பார்க், 6-கியர்",
      specs: ["199.5 cc", "Liquid-Cooled", "6-Speed"],
      image: "bike-images/bajaj-pulsar-ns200.webp",
      alt: "Bajaj Pulsar NS200 streetfighter motorcycle in the workshop",
      jobsEn: ["Triple spark plug & carburettor / FI tuning", "Coolant flush & radiator hose inspection", "Nitrox monoshock & front fork seal service", "Chain sprocket kit & rear disc caliper service"],
      jobsTa: ["ட்ரிபிள் ஸ்பார்க் பிளக் & டியூனிங்", "கூலன்ட் & ரேடியேட்டர் சோதனை", "மோனோஷாக் & ஃபோர்க் சீல்", "செயின் கிட் & டிஸ்க் பிரேக் சர்வீஸ்"]
    },
    {
      id: "hero-cd100",
      name: "Hero Honda CD 100",
      subtitleEn: "97.2cc 4-Stroke Classic Commuter, 4-Speed",
      subtitleTa: "97.2cc 4-ஸ்ட்ரோக் கிளாசிக் பைக், 4-கியர்",
      specs: ["97.2 cc", "4-Stroke", "High Mileage"],
      image: "bike-images/hero-cd100.webp",
      alt: "Hero Honda CD 100 classic commuter motorcycle in the workshop",
      jobsEn: ["Carburettor overhaul & tappet valve setting", "Piston ring, timing chain & smoke-free rebuild", "Spoke wheel truing, tube & drum brake shoes", "Magneto coil, horn & 6V/12V lighting repair"],
      jobsTa: ["கார்புரேட்டர் & வால்வ் செட்டிங்", "பிஸ்டன் ரிங்ஸ் & டைமிங் செயின்", "ஸ்போக் வீல் & பிரேக் ஷூ", "மக்னெட்டோ காயில் & லைட் வயரிங்"]
    },
    {
      id: "tvs-50",
      name: "TVS 50",
      subtitleEn: "49.9cc 2-Stroke Moped, Automatic Single-Speed",
      subtitleTa: "49.9cc 2-ஸ்ட்ரோக் மொபட், ஆட்டோமேட்டிக்",
      specs: ["49.9 cc", "2-Stroke Moped", "Easy-Start"],
      image: "bike-images/tvs-50.webp",
      alt: "TVS 50 classic moped in the workshop",
      jobsEn: ["Carburettor cleaning & decarb exhaust service", "Centrifugal clutch shoe & drive chain repair", "Pedal crank, spokes & drum brake shoes", "Ignition coil, spark plug & headlamp wiring"],
      jobsTa: ["கார்புரேட்டர் & சைலன்சர் சுத்தம்", "கிளட்ச் ஷூ & டிரைவ் செயின்", "பெடல், ஸ்போக்ஸ் & பிரேக் ஷூ", "இக்னிஷன் காயில் & ஹெட்லைட்"]
    }
  ],

  processSteps: [
    { step: "01", titleEn: "Book", titleTa: "முன்பதிவு", descEn: "Call, WhatsApp, or submit the booking form.", descTa: "கால், வாட்ஸ்அப் அல்லது படிவம் மூலம் பதிவு செய்யுங்கள்." },
    { step: "02", titleEn: "Inspect", titleTa: "சோதனை", descEn: "We check the bike thoroughly with you.", descTa: "உங்கள் முன்னிலையில் பைக்கை முழுமையாக சோதனை செய்கிறோம்." },
    { step: "03", titleEn: "Estimate", titleTa: "மதிப்பீடு", descEn: "Clear written labour and parts estimate.", descTa: "உதிரி பாகம் மற்றும் கூலி விவரம் தெளிவாக வழங்கப்படும்." },
    { step: "04", titleEn: "Approval", titleTa: "அனுமதி", descEn: "No extra work starts without your OK.", descTa: "உங்கள் அனுமதி இன்றி கூடுதல் வேலை செய்யப்படாது." },
    { step: "05", titleEn: "Service", titleTa: "பணி", descEn: "Careful repair using proper tools.", descTa: "சரியான கருவிகளுடன் தரமான பழுதுபார்ப்பு." },
    { step: "06", titleEn: "Test Ride", titleTa: "டெஸ்ட் ரைடு", descEn: "Road check for brakes, engine & handling.", descTa: "பிரேக், இன்ஜின் மற்றும் ஓட்டுதல் சோதனை." },
    { step: "07", titleEn: "Delivery", titleTa: "டெலிவரி", descEn: "Old parts returned & bike handed over.", descTa: "பழைய பாகங்கள் திருப்பி அளிக்கப்பட்டு பைக் வழங்கப்படும்." }
  ],

  problemChecker: [
    {
      id: "not-starting",
      symptomEn: "Not Starting",
      symptomTa: "ஸ்டார்ட் ஆகவில்லை",
      causesEn: [
        "Weak or discharged battery / loose terminal",
        "Fouled spark plug or faulty ignition coil",
        "Clogged carburettor jet or fuel pump issue",
        "Faulty self-starter relay or carbon brush"
      ],
      causesTa: [
        "பேட்டரி சார்ஜ் குறைவு அல்லது தளர்ந்த இணைப்பு",
        "ஸ்பார்க் பிளக் அழுக்கு அல்லது இக்னிஷன் காயில் கோளாறு",
        "கார்புரேட்டர் அடைப்பு அல்லது ஃப்யூல் பம்ப் பிரச்சனை",
        "செல்ஃப் ஸ்டார்ட்டர் ரிலே அல்லது கார்பன் பிரஷ் கோளாறு"
      ],
      serviceEn: "Electrical Check / Spark Plug & Fuel System Service",
      serviceTa: "எலக்ட்ரிக்கல் சோதனை / ஸ்பார்க் பிளக் & ஃப்யூல் சர்வீஸ்"
    },
    {
      id: "low-mileage",
      symptomEn: "Low Mileage",
      symptomTa: "மைலேஜ் குறைவு",
      causesEn: [
        "Choked air filter restricting airflow",
        "Rich carburettor tuning or dirty fuel injector",
        "Dragging brakes or under-inflated tyres",
        "Worn clutch plates slipping under load"
      ],
      causesTa: [
        "ஏர் ஃபில்டர் அழுக்கு அடைப்பு",
        "கார்புரேட்டர் டியூனிங் அல்லது FI அழுக்கு",
        "பிரேக் பிடிப்பு அல்லது டயர் காற்றழுத்தம் குறைவு",
        "தேய்ந்த கிளட்ச் பிளேட்"
      ],
      serviceEn: "Full Service Package / Carburettor or FI Tuning",
      serviceTa: "முழு சர்வீஸ் / கார்புரேட்டர் அல்லது FI டியூனிங்"
    },
    {
      id: "engine-noise",
      symptomEn: "Engine Noise",
      symptomTa: "இன்ஜின் சத்தம்",
      causesEn: [
        "Low or degraded engine oil",
        "Loose valve / tappet clearance",
        "Stretched timing chain or worn tensioner",
        "Worn piston rings or crank bearing"
      ],
      causesTa: [
        "இன்ஜின் ஆயில் அளவு குறைவு அல்லது தரம் குறைவு",
        "வால்வ் / டேப்பெட் கேப் அதிகம்",
        "டைமிங் செயின் அல்லது டென்ஷனர் தேய்மானம்",
        "பிஸ்டன் ரிங்ஸ் அல்லது கிராங்க் பேரிங் தேய்மானம்"
      ],
      serviceEn: "Engine Inspection, Valve Setting & Timing Chain Service",
      serviceTa: "இன்ஜின் சோதனை, வால்வ் செட்டிங் & டைமிங் செயின் பணி"
    },
    {
      id: "weak-brakes",
      symptomEn: "Weak Brakes",
      symptomTa: "பிரேக் பிடிக்கவில்லை",
      causesEn: [
        "Worn brake pads or drum brake shoes",
        "Air bubbles or old moisture-filled brake fluid",
        "Glazed disc rotor or sticky caliper piston",
        "Stretched brake cable"
      ],
      causesTa: [
        "தேய்ந்த பிரேக் பேட் அல்லது பிரேக் ஷூ",
        "பிரேக் ஆயிலில் காற்று அல்லது பழைய ஆயில்",
        "டிஸ்க் பிளேட் அல்லது காலிபர் பிடிப்பு",
        "தளர்ந்த பிரேக் கேபிள்"
      ],
      serviceEn: "Brakes & Wheels Service (Pads, Shoes & Fluid Bleed)",
      serviceTa: "பிரேக் & சக்கர சர்வீஸ் (பேட், ஷூ & ஆயில் மாற்றம்)"
    },
    {
      id: "clutch-slipping",
      symptomEn: "Clutch Slipping",
      symptomTa: "கிளட்ச் ஸ்லிப் ஆகிறது",
      causesEn: [
        "Worn-out friction and steel clutch plates",
        "Zero free-play in clutch cable",
        "Weak clutch springs",
        "Wrong grade or overly slippery engine oil"
      ],
      causesTa: [
        "தேய்ந்த கிளட்ச் பிளேட்கள்",
        "கிளட்ச் கேபிள் ஃப்ரீ-பிளே இல்லாமை",
        "தளர்ந்த கிளட்ச் ஸ்பிரிங்",
        "தவறான கிரேடு இன்ஜின் ஆயில்"
      ],
      serviceEn: "Clutch Plate Replacement & Cable Adjustment",
      serviceTa: "கிளட்ச் பிளேட் மாற்றம் & கேபிள் செட்டிங்"
    },
    {
      id: "vibration",
      symptomEn: "Vibration",
      symptomTa: "அதிர்வு (வைப்ரேஷன்)",
      causesEn: [
        "Loose engine mounting or chassis bolts",
        "Unevenly stretched drive chain or worn sprocket",
        "Worn steering cone set or bent wheel rim",
        "Imbalanced wheels or uneven tyre wear"
      ],
      causesTa: [
        "தளர்ந்த இன்ஜின் மவுண்ட் அல்லது சேசிஸ் போல்ட்கள்",
        "தளர்ந்த செயின் அல்லது தேய்ந்த ஸ்ப்ராக்கெட்",
        "ஸ்டீயரிங் கோன் செட் தேய்மானம் அல்லது ரிம் வளைவு",
        "டயர் தேய்மானம் அல்லது வீல் அலைன்மென்ட்"
      ],
      serviceEn: "Bolt Tightening, Chain Kit & Suspension Alignment",
      serviceTa: "போல்ட் டைட்டனிங், செயின் கிட் & சஸ்பென்ஷன் சோதனை"
    }
  ],

  maintenanceTips: [
    {
      id: "oil",
      image: "assets/tips/oil.webp",
      titleEn: "Engine Oil Change",
      titleTa: "இன்ஜின் ஆயில் மாற்றம்",
      interval: "Every 2,500 – 3,000 km",
      tipEn: "Fresh oil protects piston rings, gearbox, and wet clutch. Always use the manufacturer-recommended viscosity grade.",
      tipTa: "புதிய ஆயில் பிஸ்டன், கியர்பாக்ஸ் மற்றும் கிளட்சை பாதுகாக்கும். சரியான கிரேடு ஆயிலை மட்டும் பயன்படுத்துங்கள்."
    },
    {
      id: "chain",
      image: "assets/tips/chain.webp",
      titleEn: "Chain Care",
      titleTa: "செயின் பராமரிப்பு",
      interval: "Every 500 km",
      tipEn: "Clean road grit with kerosene or chain cleaner and apply chain lube. Check slack so it neither slaps nor binds.",
      tipTa: "500 கி.மீ-க்கு ஒருமுறை செயினை சுத்தம் செய்து லூப் போடுங்கள். சரியான டென்ஷன் உள்ளதா என சரிபாருங்கள்."
    },
    {
      id: "tyre",
      image: "assets/tips/tyre.webp",
      titleEn: "Tyre Pressure",
      titleTa: "டயர் காற்றழுத்தம்",
      interval: "Every 2 weeks",
      tipEn: "Check cold tyre pressure fortnightly. Correct PSI improves mileage, braking grip, and prevents rim damage.",
      tipTa: "இரண்டு வாரங்களுக்கு ஒருமுறை குளிர்ந்த நிலையில் காற்றழுத்தம் சரிபார்க்கவும். இது மைலேஜ் மற்றும் பிரேக்கிங்கை மேம்படுத்தும்."
    },
    {
      id: "battery",
      image: "assets/tips/battery.webp",
      titleEn: "Battery Health",
      titleTa: "பேட்டரி பராமரிப்பு",
      interval: "Monthly check",
      tipEn: "Keep battery terminals clean and tight. If your bike sits unused for weeks, start it for 5 minutes or disconnect.",
      tipTa: "பேட்டரி டெர்மினல்களை சுத்தமாகவும் இறுக்கமாகவும் வைத்திருங்கள். நீண்ட நாள் ஓட்டாவிட்டால் வாரம் ஒருமுறை ஸ்டார்ட் செய்யுங்கள்."
    },
    {
      id: "monsoon",
      image: "assets/tips/monsoon.webp",
      titleEn: "Monsoon Care",
      titleTa: "மழைக்கால பராமரிப்பு",
      interval: "Rainy season",
      tipEn: "Inspect spark plug cap, air filter drain, and brake shoes after riding through water. Lube cables and chain more often.",
      tipTa: "மழையில் ஓட்டிய பிறகு ஸ்பார்க் பிளக் கேப், பிரேக் ஷூ மற்றும் செயினை சரிபார்த்து லூப் செய்யுங்கள்."
    }
  ],

  whyChooseUs: [
    {
      code: "01",
      image: "assets/why/estimate.webp",
      titleEn: "Clear Estimate",
      titleTa: "தெளிவான மதிப்பீடு",
      descEn: "You get a transparent breakdown of labour and expected parts cost before we touch a spanner.",
      descTa: "வேலை தொடங்கும் முன்பே கூலி மற்றும் உதிரி பாகங்களின் மதிப்பீடு தெளிவாக தெரிவிக்கப்படும்."
    },
    {
      code: "02",
      image: "assets/why/approval.webp",
      titleEn: "Approval Before Extra Work",
      titleTa: "கூடுதல் பணிக்கு அனுமதி",
      descEn: "If we spot a worn bearing or hidden issue during teardown, we call you first for approval.",
      descTa: "சோதனையின் போது கூடுதல் பழுது தெரிந்தால் உங்கள் அனுமதி பெற்ற பிறகே மாற்றப்படும்."
    },
    {
      code: "03",
      image: "assets/why/old-parts.webp",
      titleEn: "Old Parts Returned",
      titleTa: "பழைய பாகங்கள் ஒப்படைப்பு",
      descEn: "Every replaced part is packed and shown to you at delivery so you know what was changed.",
      descTa: "மாற்றப்பட்ட அனைத்து பழைய உதிரி பாகங்களும் டெலிவரியின் போது உங்களிடம் காட்டப்படும்."
    },
    {
      code: "04",
      image: "assets/why/test-ride.webp",
      titleEn: "Test Ride Before Delivery",
      titleTa: "டெலிவரிக்கு முன் டெஸ்ட் ரைடு",
      descEn: "We road-test braking, gear shifts, idle stability, and handling before handing back your keys.",
      descTa: "பிரேக், கியர் மற்றும் இன்ஜின் நிலையை சாலையில் ஓட்டி சரிபார்த்த பிறகே பைக் வழங்கப்படும்."
    }
  ],

  gallery: [
    { src: "bike-images/royal-enfield.webp", title: "Royal Enfield Bullet 350", caption: "Royal Enfield Bullet 350 — Tappet, clutch & periodic service", isPlaceholder: false },
    { src: "bike-images/yamaha-rx100.webp", title: "Yamaha RX100", caption: "Yamaha RX100 — 2-stroke tuning & classic restoration", isPlaceholder: false },
    { src: "bike-images/yamaha-r15.webp", title: "Yamaha R15 V4", caption: "Yamaha R15 V4 — FI cleaning & USD fork service", isPlaceholder: false },
    { src: "bike-images/ktm-duke.webp", title: "KTM 390 Duke", caption: "KTM 390 Duke — Coolant, WP USD fork & chain kit", isPlaceholder: false },
    { src: "bike-images/ktm-rc.webp", title: "KTM RC 390", caption: "KTM RC 390 — Brake bleed & fairing alignment", isPlaceholder: false },
    { src: "bike-images/hero-splendor.webp", title: "Hero Honda Splendor", caption: "Hero Honda Splendor — Mileage tuning & daily service", isPlaceholder: false },
    { src: "bike-images/bajaj-pulsar-ns200.webp", title: "Bajaj Pulsar NS200", caption: "Bajaj Pulsar NS200 — Triple-spark & coolant service", isPlaceholder: false },
    { src: "bike-images/hero-cd100.webp", title: "Hero Honda CD 100", caption: "Hero Honda CD 100 — Engine overhaul & spoke wheel service", isPlaceholder: false },
    { src: "bike-images/tvs-50.webp", title: "TVS 50", caption: "TVS 50 — Carburettor, clutch shoe & decarb service", isPlaceholder: false }
  ],

  faqs: [
    {
      qEn: "Do I need an appointment for general service?",
      qTa: "பொது சர்வீஸிற்கு முன்பதிவு அவசியமா?",
      aEn: "Walk-ins are welcome, but booking via WhatsApp or the form helps us reserve a bay and finish your bike faster.",
      aTa: "நேரடியாகவும் வரலாம், ஆனால் வாட்ஸ்அப் அல்லது படிவம் மூலம் முன்பதிவு செய்தால் விரைவாக சர்வீஸ் முடிக்க உதவும்."
    },
    {
      qEn: "Are spare parts included in the Rs. 2,000 Full Service package?",
      qTa: "ரூ. 2,000 முழு சர்வீஸ் பேக்கேஜில் உதிரி பாகங்கள் அடங்குமா?",
      aEn: "No, Rs. 2,000 covers the full service labour checklist including water wash and test ride. Engine oil, filters, and any replaced spare parts are billed separately after your approval.",
      aTa: "இல்லை. ரூ. 2,000 முழு சர்வீஸ் கூலி மற்றும் வாட்டர் வாஷ் கட்டணத்தை மட்டுமே உள்ளடக்கும். இன்ஜின் ஆயில் மற்றும் உதிரி பாகங்கள் உங்கள் அனுமதியுடன் தனியாக கணக்கிடப்படும்."
    },
    {
      qEn: "Do you use genuine / OEM spare parts?",
      qTa: "அசல் (OEM) உதிரி பாகங்கள் பயன்படுத்துகிறீர்களா?",
      aEn: "Yes, we source genuine OEM parts or trusted OE-grade alternatives based on your preference and budget, and return all old parts at delivery.",
      aTa: "ஆம், உங்கள் விருப்பம் மற்றும் பட்ஜெட்டிற்கு ஏற்ப அசல் (OEM) பாகங்களைப் பயன்படுத்துகிறோம். பழைய பாகங்கள் திருப்பி அளிக்கப்படும்."
    },
    {
      qEn: "How long does a full service take?",
      qTa: "முழு சர்வீஸ் செய்ய எவ்வளவு நேரம் ஆகும்?",
      aEn: "A standard full service typically takes 3 to 4 hours depending on workload and any additional repairs approved.",
      aTa: "சாதாரண முழு சர்வீஸ் வேலைப்பளுவைப் பொறுத்து சுமார் 3 முதல் 4 மணி நேரம் வரை ஆகும்."
    },
    {
      qEn: "Do you offer breakdown or puncture assistance?",
      qTa: "வழியில் பைக் நின்றால் அல்லது பஞ்சர் ஆனால் உதவி கிடைக்குமா?",
      aEn: "Yes, call our emergency breakdown number during working hours for nearby puncture or roadside assistance.",
      aTa: "ஆம், வேலை நேரங்களில் அருகிலுள்ள இடங்களுக்கு பஞ்சர் மற்றும் அவசர உதவிக்கு எங்களை அழைக்கலாம்."
    },
    {
      qEn: "Do you service old 2-stroke bikes like Yamaha RX100?",
      qTa: "Yamaha RX100 போன்ற பழைய 2-ஸ்ட்ரோக் பைக்குகளுக்கு சர்வீஸ் செய்கிறீர்களா?",
      aEn: "Yes, we handle carburettor tuning, 2T pump checks, bore/piston work, wiring, and full restorations for RX100 and classic Bullets.",
      aTa: "ஆம், RX100 மற்றும் பழைய புல்லட் பைக்குகளுக்கு கார்புரேட்டர், போர்/பிஸ்டன், வயரிங் மற்றும் முழு மறுசீரமைப்பு பணிகள் செய்கிறோம்."
    }
  ],

  imageCredits: [
    {
      bike: "Royal Enfield Classic 350",
      author: "Tirthrajnbarot",
      licence: "CC BY-SA 3.0",
      url: "https://commons.wikimedia.org/wiki/File:Royal_Enfield_Classic_350.jpg"
    },
    {
      bike: "Yamaha R15 V3.0",
      author: "Akshayanil919",
      licence: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Yamaha_R15_V3.0.jpg"
    },
    {
      bike: "KTM RC 390",
      author: "Dennis Bratland",
      licence: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:2015_KTM_RC390_right.JPG"
    },
    {
      bike: "Hero Honda Splendor",
      author: "Larry Tomlinson",
      licence: "CC BY 2.0",
      url: "https://commons.wikimedia.org/wiki/File:Hero_Honda_Splendor_2007.jpg"
    }
  ]
};
