import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "en" | "hi" | "ta";

const STORAGE_KEY = "smart-path-locale";

const translations = {
  en: {
    header: {
      brand: "Smart Path",
      scan: "Scan",
      destinations: "Destinations",
      shortestPath: "Shortest Path",
      indoor: "Indoor",
      occupancy: "Occupancy",
      admin: "Admin",
      map: "Map",
      emergency: "Emergency",
    },
    home: {
      heroLabel: "Indoor campus wayfinding",
      heroTitle: "Smart Path Navigation for Our Campus",
      heroBody:
        "Scan the QR code at the main gate, choose where you want to go, and follow the shortest route to any classroom, lab, or office — across every floor.",
      scanQr: "Scan QR Code",
      startNavigation: "Start Navigation",
      quickActions: "Quick actions",
      actionCards: {
        emergency: {
          title: "Emergency",
          body: "Emergency contacts, call buttons and the nearest safe exit route.",
        },
        shortestPath: {
          title: "Shortest Path",
          body: "Pick a start and destination to see distance and walking time.",
        },
        indoorNavigation: {
          title: "Indoor Navigation",
          body: "Choose building, floor and room for an indoor route.",
        },
        liveOccupancy: {
          title: "Live Occupancy",
          body: "See how crowded the library, canteen and labs are right now.",
        },
        campusMap: {
          title: "Campus Map",
          body: "Explore the interactive indoor map floor by floor.",
        },
        adminDashboard: {
          title: "Admin Dashboard",
          body: "Manage buildings, floor plans, locations, QR codes and occupancy.",
        },
      },
      features: {
        interactiveIndoorMap: {
          title: "Interactive indoor map",
          body: "Buildings, corridors, stairs and lifts across every floor.",
        },
        shortestPath: {
          title: "Shortest path",
          body: "A*-powered routing with distance and walking time.",
        },
        multiFloorNavigation: {
          title: "Multi-floor navigation",
          body: "Automatic staircase and lift transitions between floors.",
        },
        accessibleRoutes: {
          title: "Accessible routes",
          body: "Wheelchair-friendly routing that avoids staircases.",
        },
        emergencyExits: {
          title: "Emergency exits",
          body: "One-tap route to the nearest emergency exit.",
        },
        qrOnboarding: {
          title: "QR-first onboarding",
          body: "Scan at the gate and start navigating instantly.",
        },
      },
    },
    occupancy: {
      title: "Live Occupancy",
      description: "Anonymous crowd levels across campus. No personal information is shown or stored.",
      yourScannedLocation: "Your scanned location",
      notScanned: "Not scanned yet",
      notTracked: "This location is not occupancy-tracked.",
      checkOutOf: "Check out of {location}",
      checkInAt: "Check in at {location}",
      checkOut: "Check out",
      checkIn: "Check in",
      locations: "Locations",
      floors: "Floors",
      crowdBands:
        "Crowd bands: 0–40% Low · 41–70% Medium · 71–100% High · above 100% Over Capacity.",
      resetDemoData: "Reset demo data",
      route: "Route",
    },
    navigate: {
      title: "Destination",
      changeDestination: "Change destination",
      routePreferences: "Route preferences",
      currentLocation: "Current location",
      followingRoute: "following route",
      distance: "Distance",
      walkTime: "Walk time",
      floors: "Floors",
      modes: {
        shortest: "Shortest",
        fastest: "Fastest",
        lift: "Lift",
        stair: "Staircase",
        accessible: "Wheelchair",
        "less-crowded": "Less Crowded",
      },
      voice: {
        calculatingRoute: "Calculating route to {destination}. Starting route. Proceed to the highlighted route.",
        arrivedAtDestination: "You have arrived at your destination: {destination}.",
        walkTo: "Walk to {destination} ({meters} meters).",
        stairUp: "Go up the staircase to {destination}.",
        stairDown: "Go down the staircase to {destination}.",
        liftUp: "Take the lift up to {destination}.",
        liftDown: "Take the lift down to {destination}.",
        turnRightThen: "Turn right, then {instruction}.",
        turnLeftThen: "Turn left, then {instruction}.",
        continueStraightAnd: "Continue straight and {instruction}.",
        voiceOn: "Voice on",
        voiceOff: "Voice off",
        repeat: "Repeat",
        noRoute: "No route available for the {mode} preference — every path may be blocked right now.",
      },
    },
  },
  hi: {
    header: {
      brand: "स्मार्ट पाथ",
      scan: "स्कैन",
      destinations: "गंतव्य",
      shortestPath: "सबसे छोटा रास्ता",
      indoor: "भीतरी",
      occupancy: "भीड़",
      admin: "प्रशासन",
      map: "नक्शा",
      emergency: "आपात",
    },
    home: {
      heroLabel: "इनडोर कैंपस वेफाइंडिंग",
      heroTitle: "हमारे कैंपस के लिए स्मार्ट पाथ नेविगेशन",
      heroBody:
        "मुख्य गेट पर QR कोड स्कैन करें, गंतव्य चुनें, और कक्षा, लैब या कार्यालय तक सबसे छोटा मार्ग देखें — हर मंज़िल पर।",
      scanQr: "QR कोड स्कैन करें",
      startNavigation: "नेविगेशन शुरू करें",
      quickActions: "त्वरित कार्य",
      actionCards: {
        emergency: {
          title: "आपात",
          body: "आपात संबंधी संपर्क, कॉल बटन और निकटतम सुरक्षित निकास मार्ग।",
        },
        shortestPath: {
          title: "सबसे छोटा रास्ता",
          body: "दूरी और चलने का समय देखने के लिए शुरुआत और गंतव्य चुनें।",
        },
        indoorNavigation: {
          title: "इनडोर नेविगेशन",
          body: "इनडोर मार्ग के लिए भवन, मंज़िल और कमरा चुनें।",
        },
        liveOccupancy: {
          title: "लाइव भीड़",
          body: "लाइब्रेरी, कैंटीन और लैब कितने भीड़ हैं अभी देखें।",
        },
        campusMap: {
          title: "कैंपस नक्शा",
          body: "हर मंज़िल पर इंटरैक्टिव इनडोर नक्शा देखें।",
        },
        adminDashboard: {
          title: "एडमिन डैशबोर्ड",
          body: "भवन, मंज़िल योजना, स्थान, QR कोड और भीड़ प्रबंधित करें।",
        },
      },
      features: {
        interactiveIndoorMap: {
          title: "इंटरैक्टिव इनडोर नक्शा",
          body: "हर मंज़िल पर भवन, गलियारे, सीढ़ियाँ और लिफ्ट।",
        },
        shortestPath: {
          title: "सबसे छोटा मार्ग",
          body: "A*-पावर्ड रूटिंग दूरी और समय के साथ।",
        },
        multiFloorNavigation: {
          title: "मल्टी-फ़्लोर नेविगेशन",
          body: "मंज़िल के बीच सीढ़ी और लिफ्ट बदलाव।",
        },
        accessibleRoutes: {
          title: "सुलभ मार्ग",
          body: "व्हीलचेयर फ्रेंडली रूट जो सीढ़ियों से बचता है।",
        },
        emergencyExits: {
          title: "आपात निकास",
          body: "निकटतम आपात निकास के लिए एक टैप मार्ग।",
        },
        qrOnboarding: {
          title: "QR-फर्स्ट ऑनबोर्डिंग",
          body: "गेट पर स्कैन करें और तुरंत नेविगेट करना शुरू करें।",
        },
      },
    },
    occupancy: {
      title: "लाइव भीड़",
      description: "कैंपस भर में गुमनाम भीड़ स्तर। कोई व्यक्तिगत जानकारी नहीं दिखाई देती या संग्रहित नहीं होती।",
      yourScannedLocation: "आपका स्कैन किया स्थान",
      notScanned: "अभी तक स्कैन नहीं किया गया",
      notTracked: "यह स्थान भीड़-ट्रैकित नहीं है।",
      checkOutOf: "{location} से चेक आउट करें",
      checkInAt: "{location} पर चेक इन करें",
      checkOut: "चेक आउट",
      checkIn: "चेक इन",
      locations: "स्थान",
      floors: "मंज़िलें",
      crowdBands:
        "भीड़ बैंड: 0–40% कम · 41–70% मध्यम · 71–100% अधिक · 100% से ऊपर अधिक क्षमता।",
      resetDemoData: "डेमो डेटा रीसेट करें",
      route: "मार्ग",
    },
    navigate: {
      title: "गंतव्य",
      changeDestination: "गंतव्य बदलें",
      routePreferences: "रूट प्राथमिकताएँ",
      currentLocation: "वर्तमान स्थान",
      followingRoute: "रूट का पालन हो रहा है",
      distance: "दूरी",
      walkTime: "चलने का समय",
      floors: "मंज़िलें",
      modes: {
        shortest: "सबसे छोटा",
        fastest: "सबसे तेज़",
        lift: "लिफ्ट",
        stair: "सीढ़ी",
        accessible: "व्हीलचेयर",
        "less-crowded": "कम भीड़",
      },
      voice: {
        calculatingRoute: "{destination} के लिए मार्ग की गणना की जा रही है। मार्ग शुरू हो रहा है। हाइलाइट किए गए मार्ग का पालन करें।",
        arrivedAtDestination: "आप अपनी मंज़िल पर पहुंच चुके हैं: {destination}।",
        walkTo: "{destination} तक चलें ({meters} मीटर)।",
        stairUp: "सीढ़ी चढ़कर {destination} पर जाएँ।",
        stairDown: "सीढ़ी उतरकर {destination} पर जाएँ।",
        liftUp: "लिफ्ट लेकर ऊपर जाकर {destination} पर जाएँ।",
        liftDown: "लिफ्ट लेकर नीचे जाकर {destination} पर जाएँ।",
        turnRightThen: "दाएँ मुड़ें, फिर {instruction}।",
        turnLeftThen: "बाएँ मुड़ें, फिर {instruction}।",
        continueStraightAnd: "सीधे आगे बढ़ें और {instruction}।",
        voiceOn: "वॉइस चालू",
        voiceOff: "वॉइस बंद",
        repeat: "दोहराएँ",
        noRoute: "{mode} वरीयता के लिए कोई मार्ग उपलब्ध नहीं है — अभी हर मार्ग ब्लॉक्ड हो सकता है।",
      },
    },
  },
  ta: {
    header: {
      brand: "ஸ்மார்ட் பாதை",
      scan: "ஸ்கேன்",
      destinations: "இறுதிக் குறிக்கோள்",
      shortestPath: "குறுகிய பாதை",
      indoor: "உள்",
      occupancy: "மக்களவை",
      admin: "நிர்வாகம்",
      map: "வரைபடம்",
      emergency: "அவசரம்",
    },
    home: {
      heroLabel: "உள்நாட்டு பாடசாலை வழிசெலுத்தல்",
      heroTitle: "எங்கள் கண்காபஸ் க்கான ஸ்மார்ட் பாதை வழிசெலுத்தல்",
      heroBody:
        "முக்கிய வாயிலில் QR குறியீட்டை ஸ்கேன் செய்து, நீங்கள் எங்கு செல்ல வேண்டும் என்பதைத் தேர்வு செய்து, வகுப்பு, ஆய்வ critique, அல்லது அலுவலகம் வரை குறுகிய பாதையை பின்பற்றவும்.",
      scanQr: "QR குறியீட்டை ஸ்கேன் செய்",
      startNavigation: "வழிசெலுத்தலை தொடங்கு",
      quickActions: "விரைவான செயல்கள்",
      actionCards: {
        emergency: {
          title: "அவசரம்",
          body: "அவசர தொடர்புகள், அழைப்பு பொத்தான்கள் மற்றும் அருகிலுள்ள பாதுகாப்பான வெளியேறும் வழி.",
        },
        shortestPath: {
          title: "குறுகிய பாதை",
          body: "தூரம் மற்றும் நடக்கும்வை காண தொடக்கம் மற்றும் இலக்கை தேர்வு செய்க.",
        },
        indoorNavigation: {
          title: "உள் வழிசெலுத்தல்",
          body: "உள் வழிக்காக கட்டிடம், மாடி மற்றும் அறையை தேர்வு செய்க.",
        },
        liveOccupancy: {
          title: "நேரடி கூட்டம்",
          body: "துப்புரவு, உணவகம் மற்றும் ஆய்வகங்கள் இப்போது எவ்வளவு கூட்டமாக உள்ளன என்பதை காண்க.",
        },
        campusMap: {
          title: "கண்டகம் வரைபடம்",
          body: "மாடி மற்றும் இடங்களுக்கு இடையே இன்டர்ஆக்டிவ் விளக்கப்படத்தை ஆராய்க.",
        },
        adminDashboard: {
          title: "நிர்வாக டாஷ்போர்டு",
          body: "கட்டிடங்கள், மாடி திட்டங்கள், இடங்கள், QR குறியீடுகள் மற்றும் கூட்டம் நிர்வகிக்கவும்.",
        },
      },
      features: {
        interactiveIndoorMap: {
          title: "இணையிடப்பயன்படுத்தும் உள்நாட்டு வரைபடம்",
          body: "ஒவ்வொரு மாடியிலும் கட்டிடங்கள், பாதைகள், படிக்கட்டுக்கள் மற்றும் லிப்டுகள்.",
        },
        shortestPath: {
          title: "குறுகிய பாதை",
          body: "A*-ஆல் இயக்கப்படும் வழிசெலுத்தல் தொலைவு மற்றும் நேரத்துடன்.",
        },
        multiFloorNavigation: {
          title: "பல மாடி வழிசெலுத்தல்",
          body: "மாடிகள் இடையே தாவல் மற்றும் லிப்ட் மாற்றங்கள்.",
        },
        accessibleRoutes: {
          title: "அணுகக்கூடிய வழிகள்",
          body: " மென்பொருள் சவாரி நண்பர் வழிகள், படிகளைக் கைவிடும்.",
        },
        emergencyExits: {
          title: "அவசர வெளியேறல்",
          body: "அகத்தை அருகிலுள்ள அவசர வெளியேறும் வழியை ஒரே ஸ்பரிசில் பெறுங்கள்.",
        },
        qrOnboarding: {
          title: "QR முதலில் onboard ",
          body: "வாயிலில் ஸ்கேன் செய்க மற்றும் உடனடியாக வழிசெலுத்தலை துவங்குக.",
        },
      },
    },
    occupancy: {
      title: "நேரடி கூட்டம்",
      description: "கல்லூரி வளாகம் முழுவதும் பெயரில்லா கூட்ட நிலைகள். எந்த தனிப்பட்ட தகவலும் காட்சிப்படுத்தப்படாது அல்லது சேமிக்கப்படாது.",
      yourScannedLocation: "உங்கள் ஸ்கேன் செய்யப்பட்ட இடம்",
      notScanned: "இன்னும் ஸ்கேன் செய்யப்படவில்லை",
      notTracked: "இந்த இடம் கூட்டம் கண்காணிக்கப்படவில்லை.",
      checkOutOf: "{location} இருந்து வெளியேறு",
      checkInAt: "{location} இல் பதிவு செய்க",
      checkOut: "வெளியேறு",
      checkIn: "பதிவு செய்க",
      locations: "இடங்கள்",
      floors: "மாடிகள்",
      crowdBands:
        "கூட்ட அணி: 0–40% குறைவு · 41–70% நடுத்தரம் · 71–100% அதிகம் · 100% மேல் அதிக திறன்.",
      resetDemoData: "டைமோ தரவை மீட்டமைக்கவும்",
      route: "வழி",
    },
    navigate: {
      title: "இலக்கு",
      changeDestination: "இலக்கை மாற்று",
      routePreferences: "வழி முன்னுரிமைகள்",
      currentLocation: "தற்போதைய இடம்",
      followingRoute: "வழியை பின்பற்றி வருகிறது",
      distance: "தூரம்",
      walkTime: "நடை நேரம்",
      floors: "மாடிகள்",
      modes: {
        shortest: "குறுகிய",
        fastest: "அதிக வேகம்",
        lift: "லிப்ட்",
        stair: "படிகள்",
        accessible: "சவாரி",
        "less-crowded": "குறைவான கூட்டம்",
      },
      voice: {
        calculatingRoute: "{destination} வரைக்கு வழியை கணக்கிடுகிறோம். வழி துவங்குகிறது. குறிக்கப்பட்ட வழியை தொடரவும்.",
        arrivedAtDestination: "நீங்கள் உங்கள் இலக்கிற்கு வந்துவிட்டீர்கள்: {destination}.",
        walkTo: "{destination} வரைக்குப் நடக்கவும் ({meters} மீட்டர்).",
        stairUp: "படிக்கூடத்தின் மேல் செல்ல {destination} வழியாக செல்லவும்.",
        stairDown: "படிக்கூடத்தின் கீழ் செல்ல {destination} வழியாக செல்லவும்.",
        liftUp: "லிப்ட் கொண்டு மேலே {destination} செல்லவும்.",
        liftDown: "லிப்ட் கொண்டு கீழே {destination} செல்லவும்.",
        turnRightThen: "வலப்புறம் திரும்பவும், பிறகு {instruction}.",
        turnLeftThen: "இடப்புறம் திரும்பவும், பிறகு {instruction}.",
        continueStraightAnd: "நேராக செல்லவும், மேலும் {instruction}.",
        voiceOn: "ஒலி இயல்பாக்கப்பட்டது",
        voiceOff: "ஒலி முடக்கப்பட்டது",
        repeat: "மீண்டும்",
        noRoute: "{mode} முன்னுரிமைக்கு வழி கிடைக்கவில்லை — இப்போது அனைத்து பாதைகளும் தடங்கல் செய்யப்பட்டிருக்கலாம்.",
      },
    },
  },
} as const;

type TranslationData = typeof translations[Locale];

function getTranslation(locale: Locale, path: string): string | undefined {
  return path.split(".").reduce<string | undefined>((value, key) => {
    if (typeof value === "object" && value !== null && key in value) {
      return (value as Record<string, unknown>)[key] as string | undefined;
    }
    return undefined;
  }, translations[locale] as unknown as string | undefined);
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (path: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && translations[stored]) {
      setLocaleState(stored);
    }
  }, []);

  const value = useMemo<I18nContextValue>(() => {
    const setLocale = (nextLocale: Locale) => {
      setLocaleState(nextLocale);
      window.localStorage.setItem(STORAGE_KEY, nextLocale);
    };

    const t = (path: string, params?: Record<string, string | number>) => {
      let translated = getTranslation(locale, path);
      if (translated === undefined) return path;
      if (params) {
        translated = translated.replace(/\{(\w+)\}/g, (match, key) => {
          const value = params[key];
          return value !== undefined ? String(value) : match;
        });
      }
      return translated;
    };

    return { locale, setLocale, t };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useTranslation must be used within I18nProvider");
  }
  return context;
}

export function useLocale() {
  return useTranslation().locale;
}
