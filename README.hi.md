<div align="center">

# Tanmoy Das · Portfolio

[English](README.md) · **हिन्दी** · [বাংলা](README.bn.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [日本語](README.ja.md)

**जमशेदपुर, भारत के एक फ़ुल स्टैक डेवलपर और क्रिएटिव कोडर की तेज़, मज़ेदार और प्राइवेसी का सम्मान करने वाली पर्सनल वेबसाइट।**

[**लाइव साइट**](https://tanmoydas.runs-on.dev) · [डॉक्यूमेंटेशन](docs/README.md) · [चेंजलॉग](docs/CHANGELOG.md) · [समस्या बताएँ](docs/CONTRIBUTING.md)

टर्मिनल से हैलो कहें: `npx tanmoy-das`

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-R3F-000000?logo=threedotjs&logoColor=white)
![Hosted on Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?logo=vercel&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-ccff00)
<!-- Lighthouse scores for the live home page (Nov 2026). Refresh: run the PageSpeed link, update the numbers. Performance isn't shown until measured on PageSpeed (local runs vary too much). -->
[![Lighthouse Accessibility 100](https://img.shields.io/badge/Lighthouse_Accessibility-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse Best Practices 96](https://img.shields.io/badge/Lighthouse_Best_Practices-96-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)
[![Lighthouse SEO 100](https://img.shields.io/badge/Lighthouse_SEO-100-0cce6b?logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Ftanmoydas.runs-on.dev%2F)

<img src="docs/assets/preview.webp" alt="डार्क मोड में पोर्टफ़ोलियो का होम पेज: लिक्विड-मेटल नेवबार, 'I build fast, focused web apps from first idea to production' हेडलाइन, कार्टून अवतार, Resume बटन और घूमता हुआ ASCII टोरस दिखाती टर्मिनल विंडो" width="100%" />

</div>

> यह अनुवाद अंग्रेज़ी [README](README.md) से पीछे हो सकता है। कोई अंतर दिखे तो अंग्रेज़ी संस्करण को सही मानें।

---

## विषय-सूची

- [परिचय](#overview)
- [मुख्य बातें](#highlights)
- [टेक स्टैक](#tech-stack)
- [आर्किटेक्चर](#architecture)
- [प्रोजेक्ट संरचना](#project-structure)
- [शुरुआत करें](#getting-started)
- [एनवायरनमेंट वेरिएबल](#environment-variables)
- [स्क्रिप्ट](#scripts)
- [कंटेंट बदलना](#editing-content)
- [क्वालिटी, टेस्टिंग और CI](#quality)
- [सुरक्षा और प्राइवेसी](#security)
- [एक्सेसिबिलिटी, परफ़ॉर्मेंस और SEO](#accessibility)
- [डिप्लॉयमेंट](#deployment)
- [डॉक्यूमेंटेशन](#documentation)
- [योगदान](#contributing)
- [जुड़ें](#connect)
- [आभार](#credits)
- [लाइसेंस](#license)

<a name="overview"></a>
## परिचय

यह **तन्मय दास** का पर्सनल पोर्टफ़ोलियो है। यह कोई साधारण स्टैटिक पेज नहीं, बल्कि पूरा Next.js एप्लिकेशन है: लगभग 20 रूट, 10 सर्वर API रूट, छह बाहरी सेवाओं से लाइव डेटा, और कई इंटरैक्टिव प्रयोग (WebGL, हैंड ट्रैकिंग, सिंथेसाइज़्ड ऑडियो)।

यह कुछ सिद्धांतों पर बना है:

- **हर फ़ीचर वैकल्पिक है।** साइट बिना किसी API key के चलती है। हर इंटीग्रेशन (चैटबॉट, ईमेल, गेस्टबुक, आँकड़े, एनालिटिक्स, अलर्ट) अपनी key न होने पर अपने-आप बंद हो जाता है।
- **सीक्रेट कभी ब्राउज़र तक नहीं पहुँचते।** हर key सिर्फ़ सर्वर रूट में इस्तेमाल होती है।
- **भारी विज़ुअल देर से लोड होते हैं।** 3D सीन, शेडर और वेबकैम मॉडल तभी माउंट होते हैं जब वे दिखाई दें, और हर एनिमेशन का reduced-motion संस्करण है।
- **डिफ़ॉल्ट रूप से निजी।** न कुकी, न IP लॉगिंग। विज़िट गिनती गुमनाम दैनिक कुल है और एनालिटिक्स कुकी-रहित है।

<a name="highlights"></a>
## मुख्य बातें

**पेज**

| पेज | क्या है |
|---|---|
| **होम** `/` | कर्सर को देखता मैस्कॉट, घसीटकर घुमाया जा सकने वाला ASCII टोरस, टेक ऑर्बिट और चुना हुआ काम |
| **अबाउट** `/about` | प्रोफ़ाइल, करियर टाइमलाइन, मैग्नेटिक स्पॉटलाइट मार्की और जमशेदपुर पर पिन किया 3D ग्लोब |
| **प्रोजेक्ट्स** `/projects` | क्रमांकित "प्रदर्शनी" कार्ड: झुकी हुई 3D ब्राउज़र-विंडो स्क्रीनशॉट जो होवर पर सीधी हो जाती है, कर्सर स्पॉटलाइट, नियॉन किनारा, भूमिका और चुनौती |
| **कोडिंग प्रोफ़ाइल** `/developer` | LeetCode, GeeksforGeeks, CodeChef, HackerRank, Codolio, daily.dev और GitHub, **लाइव** हल किए सवाल और स्ट्रीक के साथ, बैज और सालाना रीकैप |
| **डैशबोर्ड** `/dashboard` | WakaTime कोडिंग समय, Codolio आँकड़े, GitHub गतिविधि और गुमनाम साइट ट्रैफ़िक |
| **Uses** `/uses` | डेस्क सेटअप और हर सामान के **WebGL छीलने वाले स्टिकर**, हस्तलिखित लेबल के साथ |
| **जेस्चर लैब** `/gestures` | वेबकैम से अपने हाथों द्वारा 3D आकृतियों को हिलाएँ, घुमाएँ और बड़ा-छोटा करें (MediaPipe, पूरी तरह ब्राउज़र में) |
| **ब्लॉग** `/blog` | RSS फ़ीड के साथ Markdown पोस्ट |
| **गेस्टबुक** `/guestbook` | पोस्टर जैसा फ़ॉर्म; संदेश एयरमेल लिफ़ाफ़ों के रूप में आते हैं जिनकी मोम की सील टूटकर खुलती है |
| **टर्मिनल** `/terminal` | कमांड टाइप करके साइट घूमें |
| **संपर्क** `/contact` | मालिक को ईमेल भेजने वाला फ़ॉर्म, झूलता 3D लैनयार्ड बैज और शहर का नक्शा |
| **Explore** `/explore`, **साइट ग्राफ़** `/graph` | हर पेज एक बेंटो ग्रिड में, और क्लिक करने योग्य फ़ोर्स-डायरेक्टेड तारामंडल के रूप में |
| और भी | जनरेटिव आर्ट गैलरी, गेम, उद्धरण, प्राइवेसी, शर्तें और ऑफ़लाइन पेज |

**पूरी साइट में**

- **कमांड पैलेट** (<kbd>Ctrl</kbd> + <kbd>K</kbd>) कहीं भी जाने के लिए, और `G` फिर एक अक्षर वाले पेज शॉर्टकट
- **AI चैटबॉट** (Groq) जो तन्मय के बारे में सवालों के जवाब देता है, एक 3D चैट पेट से खुलता है
- **एक बार आने के बाद ऑफ़लाइन चलती है**, सर्विस वर्कर और सेव किए पेजों की सूची के साथ
- **सिंथेसाइज़्ड आवाज़ और संगीत** (Web Audio, कोई ऑडियो फ़ाइल नहीं), संदर्भ के अनुसार बदलता कर्सर, एनिमेटेड फ़ेविकॉन और व्यू-ट्रांज़िशन पेज बदलाव
- **फ़ुटर** में ListenBrainz पर अभी चल रहा गाना, जमशेदपुर की घड़ी और मौसम, और पेज का लाइव कार्बन ग्रेड
- **Slack में मालिक के लिए अलर्ट**: संपर्क संदेश, गेस्टबुक एंट्री, रिज़्यूमे डाउनलोड, चैटबॉट दुरुपयोग और सर्वर या ब्राउज़र एरर

<a name="tech-stack"></a>
## टेक स्टैक

| क्षेत्र | टूल |
|---|---|
| फ़्रेमवर्क | [Next.js 16](https://nextjs.org) (App Router, Turbopack, React Server Components), [React 19](https://react.dev) |
| भाषा | TypeScript (strict), नेटिव TypeScript 7 कंपाइलर से टाइप-चेक |
| स्टाइलिंग | [Tailwind CSS 4](https://tailwindcss.com), डिज़ाइन टोकन `globals.css` में; फ़ॉन्ट Syne, Geist, Geist Mono, Instrument Serif |
| मोशन और ग्राफ़िक्स | GSAP, Motion, three.js (React Three Fiber और drei), OGL, Paper Shaders, Lenis, WebGL2 |
| ब्राउज़र API | MediaPipe हैंड ट्रैकिंग, Web Audio, Service Worker, View Transitions, IntersectionObserver |
| डेटा और सेवाएँ | Firestore (REST), Resend, Groq, WakaTime, Codolio, daily.dev Public API, ListenBrainz, Open-Meteo, Umami, Slack |
| क्वालिटी | ESLint 9 और jsx-a11y, Playwright + axe-core, लिंक चेकर, GitHub Actions, Dependabot |
| होस्टिंग | Vercel |

हर पैकेज क्यों है, इसकी पूरी सूची [docs/PACKAGES.md](docs/PACKAGES.md) में है।

<a name="architecture"></a>
## आर्किटेक्चर

```mermaid
flowchart LR
  B["Browser<br/>React 19 client components<br/>service worker"]
  subgraph Next["Next.js 16 on Vercel"]
    P["Pages<br/>Server Components + ISR"]
    A["API routes<br/>/api/*"]
  end
  B -->|HTML, RSC| P
  B -->|fetch, sendBeacon| A
  P -->|cached fetch, 6–12 h| C["Codolio · daily.dev"]
  A --> G["Groq<br/>chatbot"]
  A --> R["Resend<br/>contact email"]
  A --> F["Firestore<br/>guestbook, visits"]
  A --> W["WakaTime · ListenBrainz · Open-Meteo"]
  A -.->|after response| S["Slack<br/>alerts"]
  B -.-> U["Umami<br/>cookieless analytics"]
```

- **रेंडरिंग।** जहाँ हो सके पेज Server Components हैं; इंटरैक्टिव और भारी हिस्से क्लाइंट कंपोनेंट हैं जो देर से लोड होते हैं। लाइव आँकड़ों वाले पेज ISR (`revalidate`) इस्तेमाल करते हैं, यानी कैश से तुरंत मिलते हैं और पीछे अपडेट होते रहते हैं।
- **API परत।** हर बाहरी कॉल `src/app/api` के किसी रूट से जाती है, इनपुट जाँचती है, टाइमआउट (`AbortSignal.timeout`) और प्रति-IP रेट लिमिट के तहत चलती है, और सेवा बंद हो तो समझदारी भरा विकल्प देती है।
- **जवाब के बाद का काम।** Slack सूचनाएँ Next के `after()` में चलती हैं, इसलिए विज़िटर को कभी धीमा नहीं करतीं।
- **स्टोरेज।** Firestore में सिर्फ़ गेस्टबुक एंट्री और गुमनाम दैनिक विज़िट काउंटर हैं; बाकी सब रिपॉज़िटरी की फ़ाइलें हैं (`src/data`, `content/blog`, `public`)।

ज़्यादा जानकारी [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) और [docs/API.md](docs/API.md) में है।

<a name="project-structure"></a>
## प्रोजेक्ट संरचना

```text
.
├── content/blog/          Markdown blog posts (front matter + body)
├── docs/                  Project documentation (start at docs/README.md)
├── public/                Static files: images, stickers, models, sw.js, security.txt
├── scripts/               check-links.mjs, uses-stickers.mjs
├── src/
│   ├── app/               One folder per route, plus api/, layout.tsx, globals.css,
│   │                      sitemap.ts, robots.ts, manifest.ts, feed.xml, llms.txt, og
│   ├── components/        Site components; ui/ holds registry components
│   ├── config/            Route registry and SEO (seo.ts), person data
│   ├── data/              Editable content: site.ts, developer.ts, gallery.ts, uses.json
│   └── lib/               Server helpers (codolio, dailydev, slack, rate-limit, blog, seo)
├── tests/e2e/             Playwright specs
├── .github/               CI workflow, Dependabot, pull request template
├── next.config.ts         Security headers and Content-Security-Policy
└── AGENTS.md              Rules for AI coding agents
```

विस्तृत ट्री [docs/FILE_STRUCTURE.md](docs/FILE_STRUCTURE.md) में है।

<a name="getting-started"></a>
## शुरुआत करें

**ज़रूरी:** Node.js **22** (`.nvmrc` देखें) और npm।

```bash
git clone <repository-url> portfolio
cd portfolio
npm install
cp .env.example .env.local   # optional: every key is optional
npm run dev
```

[http://localhost:3000](http://localhost:3000) खोलें।

- हर ब्राउज़र सेशन की पहली विज़िट पर एक इंट्रो चलता है। इसे छोड़ने के लिए किसी भी URL में `?boot=off` जोड़ें, दोबारा देखने के लिए `?boot=on`।
- `npm run dev` चलते समय `npm run build` न चलाएँ: दोनों `.next` में लिखते हैं। डेवलपमेंट के दौरान `npm run typecheck` इस्तेमाल करें।
- सर्विस वर्कर (ऑफ़लाइन मोड) सिर्फ़ प्रोडक्शन बिल्ड में रजिस्टर होता है।

चरण-दर-चरण सेटअप और आम समस्याएँ: [docs/INSTALLATION.md](docs/INSTALLATION.md) और [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)।

<a name="environment-variables"></a>
## एनवायरनमेंट वेरिएबल

सभी वेरिएबल वैकल्पिक हैं। लोकल में इन्हें `.env.local` में और प्रोडक्शन में होस्ट की सेटिंग में रखें। असली वैल्यू कभी कमिट न करें।

| वेरिएबल | क्या चालू करता है |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | कैनॉनिकल URL, साइटमैप, फ़ीड और सोशल कार्ड। प्रोडक्शन में लाइव डोमेन रखें |
| `GROQ_API_KEY` | चैटबॉट के जवाब |
| `RESEND_API_KEY`, `CONTACT_EMAIL` | संपर्क फ़ॉर्म का ईमेल |
| `FIREBASE_PROJECT_ID`, `FIREBASE_API_KEY` | गेस्टबुक और गुमनाम विज़िट काउंटर (इनके बिना मेमोरी में) |
| `WAKATIME_API_KEY` | डैशबोर्ड पर कोडिंग समय |
| `LISTENBRAINZ_USERNAME` | फ़ुटर में "अभी चल रहा" |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_SRC` | कुकी-रहित एनालिटिक्स |
| `SLACK_WEBHOOK_URL` | Slack में मालिक के अलर्ट |
| `DAILY_DEV_TOKEN` | `/developer` पर daily.dev कार्ड |

हर वेरिएबल क्या करता है और उसके बिना क्या होता है: [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md)।

<a name="scripts"></a>
## स्क्रिप्ट

| कमांड | क्या करता है |
|---|---|
| `npm run dev` | पोर्ट 3000 पर Turbopack के साथ डेव सर्वर |
| `npm run build` / `npm run start` | प्रोडक्शन बिल्ड और सर्वर |
| `npm run typecheck` | टाइप-चेक (`tsc --noEmit`) |
| `npm run lint` | ESLint, एक्सेसिबिलिटी नियमों के साथ |
| `npm run test:e2e` | Playwright + axe टेस्ट (डिप्लॉय साइट के लिए `BASE_URL` दें) |
| `npm run check:links` | हर अंदरूनी और बाहरी लिंक जाँचें |
| `npm run analyze` | प्रोडक्शन बंडल देखें |
| `npm run uses:stickers` | `public/uses/` से `/uses` के स्टिकर और `src/data/uses.json` फिर से बनाएँ |

<a name="editing-content"></a>
## कंटेंट बदलना

ज़्यादातर कंटेंट सादा डेटा है, इसलिए साइट अपडेट करने के लिए कंपोनेंट बहुत कम छूने पड़ते हैं।

| क्या बदलना है | कहाँ |
|---|---|
| नाम, बायो, सोशल, स्किल, टाइमलाइन, **प्रोजेक्ट** | `src/data/site.ts` (स्क्रीनशॉट `public/projects/` में) |
| ब्लॉग पोस्ट | front matter के साथ `content/blog/<slug>.md` जोड़ें |
| कोडिंग प्रोफ़ाइल और उनकी इमेज | `src/data/developer.ts`, इमेज `public/developer/` में |
| `/uses` के सामान | `public/uses/` में `Company - Item.webp` रखें, फिर `npm run uses:stickers` चलाएँ |
| रिज़्यूमे | `public/resume.pdf` बदलें (डाउनलोड बटन तभी दिखते हैं जब यह मौजूद हो) |
| पेज टाइटल, विवरण और साइटमैप | `src/config/seo.ts` (हर रूट के लिए एक रजिस्ट्री) |

<a name="quality"></a>
## क्वालिटी, टेस्टिंग और CI

- **टाइप सेफ़्टी:** पूरे ऐप और API रूट में strict TypeScript।
- **लिंटिंग:** Next.js और `jsx-a11y` नियमों के साथ ESLint।
- **एंड-टू-एंड टेस्ट:** Playwright साइटमैप के हर पेज पर axe-core चलाता है, साथ ही skip-link, फ़ोकस, इमेज alt, कीबोर्ड शॉर्टकट, ऑफ़लाइन, Slack और Codolio की जाँच।
- **कंटिन्यूअस इंटीग्रेशन:** `.github/workflows/ci.yml` हर `main` पुश और पुल रिक्वेस्ट पर इंस्टॉल, टाइप-चेक, लिंट और प्रोडक्शन बिल्ड चलाता है।
- **डिपेंडेंसी:** Dependabot npm पैकेज और GitHub Actions के अपडेट के लिए पुल रिक्वेस्ट खोलता है।

देखें [docs/TESTING.md](docs/TESTING.md)।

<a name="security"></a>
## सुरक्षा और प्राइवेसी

- **सीक्रेट** सिर्फ़ एनवायरनमेंट वेरिएबल में रहते हैं और सिर्फ़ सर्वर कोड पढ़ता है। `.env` फ़ाइलें git-ignored हैं।
- **इनपुट जाँच** हर API सीमा पर (टाइप, लंबाई, अनुमत मान), और ईमेल में भेजी हर चीज़ HTML-escaped।
- **रेट लिमिट** प्रति IP: चैट 12 प्रति मिनट; संपर्क और गेस्टबुक 3 प्रति 10 मिनट, `Retry-After` के साथ `429`।
- **टाइमआउट** हर बाहरी कॉल पर, ताकि धीमी सेवा जल्दी फ़ेल हो।
- **हेडर:** हर बाहरी होस्ट को उद्देश्य सहित सूचीबद्ध करने वाली सख़्त Content-Security-Policy, साथ में `nosniff`, `Referrer-Policy`, फ़्रेम सुरक्षा और सीमित `Permissions-Policy`।
- **प्राइवेसी:** न कुकी, न IP स्टोर, गुमनाम विज़िट गिनती, कुकी-रहित एनालिटिक्स, और बाहरी API के जवाबों से निजी डेटा सर्वर पर ही हटा दिया जाता है।
- **ज़िम्मेदार खुलासा:** [`/.well-known/security.txt`](public/.well-known/security.txt)।

विवरण: [docs/SECURITY.md](docs/SECURITY.md)। विज़िटर को क्या बताया जाता है: साइट का `/privacy` पेज।

<a name="accessibility"></a>
## एक्सेसिबिलिटी, परफ़ॉर्मेंस और SEO

- **एक्सेसिबिलिटी:** skip link, दिखने वाला फ़ोकस, हर इमेज पर alt टेक्स्ट, लेबल वाले कंट्रोल, और हर एनिमेशन का reduced-motion संस्करण, axe से अपने-आप जाँचा गया। देखें [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)।
- **परफ़ॉर्मेंस:** सर्वर रेंडरिंग, कैश किया लाइव डेटा, `next/image` (AVIF/WebP), देर से माउंट होने वाले 3D और WebGL, और सीमित WebGL कॉन्टेक्स्ट। देखें [docs/PERFORMANCE.md](docs/PERFORMANCE.md)।
- **SEO:** एक रजिस्ट्री से हर रूट का मेटाडेटा, JSON-LD स्ट्रक्चर्ड डेटा (Person, WebSite, कलेक्शन, लेख), साइटमैप, RSS फ़ीड, `/og` पर डायनेमिक Open Graph इमेज, और AI टूल के लिए `llms.txt`। देखें [docs/SEO.md](docs/SEO.md)।

<a name="deployment"></a>
## डिप्लॉयमेंट

साइट GitHub से **Vercel** पर डिप्लॉय होती है: `main` पर हर पुश प्रोडक्शन में जाता है, और हर पुल रिक्वेस्ट को एक प्रीव्यू URL मिलता है। किसी डिप्लॉय वर्कफ़्लो की ज़रूरत नहीं।

1. Vercel में रिपॉज़िटरी इम्पोर्ट करें (फ़्रेमवर्क: Next.js, Node.js 22)।
2. ऊपर दिए एनवायरनमेंट वेरिएबल Production और Preview के लिए जोड़ें।
3. डोमेन `tanmoydas.runs-on.dev` जोड़ें और Vercel जो DNS रिकॉर्ड दिखाए उसे बनाएँ।

पूरी गाइड, रिलीज़ चेकलिस्ट और रोलबैक: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)।

<a name="documentation"></a>
## डॉक्यूमेंटेशन

[`docs/`](docs/README.md) फ़ोल्डर साइट के काम करने के तरीके का मुख्य स्रोत है (अंग्रेज़ी में)।

| विषय | दस्तावेज़ |
|---|---|
| प्रोडक्ट | [PRD](docs/PRD.md) · [Features](docs/FEATURES.md) · [Routes](docs/ROUTES.md) · [User guide](docs/USER_GUIDE.md) |
| इंजीनियरिंग | [Architecture](docs/ARCHITECTURE.md) · [API](docs/API.md) · [Database](docs/DATABASE.md) · [File structure](docs/FILE_STRUCTURE.md) · [Packages](docs/PACKAGES.md) · [Code style](docs/CODE_STYLE.md) |
| डिज़ाइन | [Design system](docs/DESIGN_SYSTEM.md) · [Design styles](docs/DESIGN_STYLES.md) · [Responsiveness](docs/RESPONSIVENESS.md) · [Media](docs/MEDIA.md) |
| ऑपरेशन | [Installation](docs/INSTALLATION.md) · [Environment](docs/ENVIRONMENT.md) · [Deployment](docs/DEPLOYMENT.md) · [Backup and recovery](docs/BACKUP_RECOVERY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) |
| क्वालिटी | [Testing](docs/TESTING.md) · [Security](docs/SECURITY.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Performance](docs/PERFORMANCE.md) · [SEO](docs/SEO.md) |
| प्रोजेक्ट | [Changelog](docs/CHANGELOG.md) · [Contributing](docs/CONTRIBUTING.md) · [License](docs/LICENSE.md) |

AI कोडिंग एजेंट पहले [`AGENTS.md`](AGENTS.md) पढ़ें।

<a name="contributing"></a>
## योगदान

यह एक पर्सनल पोर्टफ़ोलियो है, फिर भी बग रिपोर्ट और छोटे, केंद्रित पुल रिक्वेस्ट का स्वागत है। पहले [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) पढ़ें: ब्रांच नाम, जाँच सूची (टाइप-चेक, दोनों थीम, फ़ोन और डेस्कटॉप, reduced motion) और पुल रिक्वेस्ट टेम्पलेट।

<a name="connect"></a>
## जुड़ें

नमस्ते कहें, साथ जुड़ें, या देखें मैं क्या अभ्यास कर रहा हूँ।

**सोशल**

[![Portfolio](https://img.shields.io/badge/Portfolio-111111?style=for-the-badge&logo=googlechrome&logoColor=white)](https://tanmoydas.runs-on.dev)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/tanmoy-das-tan12d)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Tan12d)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/TanmoyDas478401)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/tanmoydas.dev/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@TanmoyDas-z7e)
[![Facebook](https://img.shields.io/badge/Facebook-0866FF?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/profile.php?id=100094377555124)

**कोडिंग प्रोफ़ाइल**

[![LeetCode](https://img.shields.io/badge/LeetCode-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/TANMOY_123)
[![GeeksforGeeks](https://img.shields.io/badge/GeeksforGeeks-2F8D46?style=for-the-badge&logo=geeksforgeeks&logoColor=white)](https://www.geeksforgeeks.org/profile/tanmoy6fh8)
[![CodeChef](https://img.shields.io/badge/CodeChef-5B4638?style=for-the-badge&logo=codechef&logoColor=white)](https://www.codechef.com/users/tan_234)
[![HackerRank](https://img.shields.io/badge/HackerRank-1BA94C?style=for-the-badge&logo=hackerrank&logoColor=white)](https://www.hackerrank.com/profile/tanmoy234am)
[![Codolio](https://img.shields.io/badge/Codolio-D9480F?style=for-the-badge)](https://codolio.com/profile/Tan12d)
[![daily.dev](https://img.shields.io/badge/daily.dev-7C3AED?style=for-the-badge&logo=dailydotdev&logoColor=white)](https://daily.dev/tanmoydas)

संदेश भेजना चाहते हैं? [संपर्क फ़ॉर्म](https://tanmoydas.runs-on.dev/contact) इस्तेमाल करें।

<a name="credits"></a>
## आभार

- **कंपोनेंट:** [Aceternity UI](https://ui.aceternity.com), [React Bits](https://reactbits.dev) (Sticker Peel और अन्य), Originkit (*Single Glass Keyboard*), Kokonut UI
- **इफ़ेक्ट:** लिक्विड-मेटल नेवबार के लिए [Paper Shaders](https://shaders.paper.design)
- **हैंड ट्रैकिंग:** Google [MediaPipe](https://ai.google.dev/edge/mediapipe)
- **डेटा:** [Codolio](https://codolio.com), [daily.dev](https://daily.dev), [WakaTime](https://wakatime.com), [ListenBrainz](https://listenbrainz.org), [Open-Meteo](https://open-meteo.com)
- **नक्शे:** © [OpenStreetMap](https://www.openstreetmap.org/copyright) योगदानकर्ता
- **कार्बन अनुमान:** The Green Web Foundation का [CO2.js](https://www.thegreenwebfoundation.org/co2-js/)

<a name="license"></a>
## लाइसेंस

सोर्स कोड [MIT License](LICENSE) के तहत जारी है। © 2026 Tanmoy Das।

निजी कंटेंट (टेक्स्ट, फ़ोटो, रिज़्यूमे, आर्टवर्क और अवतार) कोड लाइसेंस में शामिल नहीं है; बिना पूछे इसका दोबारा उपयोग न करें। देखें [docs/LICENSE.md](docs/LICENSE.md)।

<div align="center">

**[tanmoydas.runs-on.dev](https://tanmoydas.runs-on.dev)** · जमशेदपुर में बनाया गया

</div>
