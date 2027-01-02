# dsh-contract-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**DeepSeek Harness के लिए केवल-इंस्टॉल अनुबंध संचालन सूट: ऑफ़लाइन सदस्य-रिज़ॉल्यूशन जांच के साथ एक कमांड में `dsh-legal-intake` और `dsh-legal-clause` के पिन किए गए संस्करण इंस्टॉल करता है।**

![dsh-contract-suite installed plugin card in DeepSeek Harness Web UI](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड समर्थित) · Node `^24.22.3 || >=26.13.1` · Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **4,651** (2026-10-31 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-contract-suite); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## अवलोकन

`dsh-contract-suite` एक **केवल-इंस्टॉल बंडल** है जो एक ही DeepSeek Harness प्रोफ़ाइल में `dsh-legal-intake` (`0.2.2`) और `dsh-legal-clause` (`0.2.3`) को इंस्टॉल और पिन करता है। सूट स्वयं शून्य टूल पंजीकृत करता है, कोई ग्राहक अनुबंध नहीं पढ़ता, शून्य नेटवर्क कॉल करता है, और एक ऑफ़लाइन स्व-जांच प्रदान करता है जो `cordis.patch.yml` और `package.json#dependencies` में `2/2 resolved` की पुष्टि करता है।

## त्वरित शुरुआत

1. सूट इंस्टॉल करें:

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. प्रोफ़ाइल पंजीकरण सत्यापित करें और ऑफ़लाइन स्व-जांच चलाएँ:

```sh
dsh --profile <profile> --dump-config | grep dsh-contract-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-contract-suite
node samples/quickstart/run.mjs
```

3. चैट में सत्यापित करें:

```text
Install the contract operations suite (intake and clause review), verify both member packages resolve, and list their pinned versions.
```

![dsh-contract-suite quickstart output](docs/assets/quickstart.png)

अनइंस्टॉल करने के लिए `dsh plugin --profile <profile> remove dsh-contract-suite` चलाएँ (केवल सूट पंक्ति हटाता है; सदस्य पैकेज स्वतंत्र रूप से इंस्टॉल रहते हैं)।

## मुख्य क्षमताएँ

- **एक-कमांड बंडल**: पैकेज नाम और संस्करण अलग-अलग ट्रैक किए बिना `dsh-legal-intake` और `dsh-legal-clause` को एक साथ इंस्टॉल करता है।
- **सटीक संस्करण पिनिंग**: `package.json#dependencies` में सदस्य संस्करण पिन करता है और विचलन होने पर `E_SUITE_VERSION_MISMATCH` चिह्नित करता है।
- **द्वि-दिशात्मक पैच मिलान**: `cordis.patch.yml` की `dependencies` से क्रॉस-जांच करता है और अनुपलब्ध, अतिरिक्त या असंगत पंक्तियों पर `E_SUITE_PATCH_MISMATCH` उत्पन्न करता है।
- **शून्य टूल सतह और ऑफ़लाइन जांच**: कोई टूल, कमांड या HTTP रूट नहीं जोड़ता; `samples/quickstart/run.mjs` शून्य लेखन और शून्य नेटवर्क कॉल के साथ केवल तीन स्थानीय फ़ाइलों का निरीक्षण करता है।

## यह कैसे काम करता है

![dsh-contract-suite reconciliation diagram](docs/assets/dsh-contract-suite-flow-v5-light.svg)

इंस्टॉल होने पर, होस्ट लक्ष्य प्रोफ़ाइल में दोनों सदस्य प्लगइन पंक्तियाँ सम्मिलित करने के लिए `cordis.patch.yml` लागू करता है। ऑफ़लाइन स्व-जांच पैच मैनिफ़ेस्ट, पिन की गई `dependencies` और हल किए गए सदस्य संस्करणों का मिलान कर `2/2 resolved` की पुष्टि करती है।

## कमांड, टूल और UI

यह सूट स्वयं कोई रनटाइम टूल नहीं खोलता; अनुबंध इनटेक और खंड समीक्षा टूल सदस्य प्लगइन द्वारा प्रदान किए जाते हैं:

| सदस्य / स्क्रिप्ट | पिन / कमांड | उद्देश्य |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | अनुबंध अनुरोध इनटेक और ट्राइएज सदस्य प्लगइन |
| `dsh-legal-clause` | `0.2.3` | अनुबंध खंड और प्लेबुक समीक्षा सदस्य प्लगइन |
| ऑफ़लाइन स्व-जांच | `node samples/quickstart/run.mjs --check` | गोल्डन JSON के विरुद्ध सदस्य पंक्तियों और पिन किए गए संस्करणों की पुष्टि करता है |
| सूट जांच | `pnpm run check` | सूट परीक्षण और गेट जांच चलाता है |

## कॉन्फ़िगरेशन

सूट कोई `Config` स्कीमा या रनटाइम कुंजी परिभाषित नहीं करता; प्रत्येक सदस्य प्लगइन को उसके अपने रिपॉज़िटरी README के अनुसार कॉन्फ़िगर करें। पैच मैनिफ़ेस्ट और त्रुटि कोड के लिए [docs/configuration.md](docs/configuration.md) देखें।

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **शून्य लेखन और शून्य नेटवर्क**: इंस्टॉलेशन और ऑफ़लाइन जांच कोई फ़ाइल नहीं लिखतीं, कोई ग्राहक अनुबंध नहीं पढ़तीं और कोई नेटवर्क या मॉडल कॉल नहीं करतीं।
- **दायरा**: केवल बंडलिंग और संस्करण पिनिंग; कोई OCR, CLM या ई-साइन एकीकरण नहीं करता। यदि आपको केवल एक सदस्य प्लगइन चाहिए, तो उसे सीधे इंस्टॉल करें।

## संगतता

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड समर्थित)
- **Node.js**: `^24.22.3 || >=26.13.1` (शुद्ध ESM, कोई बिल्ड चरण नहीं)
- **पिन की गई निर्भरताएँ**: `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## विस्तार और उन्नत उपयोग

मशीन-पठनीय सदस्य रिज़ॉल्यूशन आउटपुट के लिए `node samples/quickstart/run.mjs --json` चलाएँ, या `ACCEPTANCE.csv` में दर्ज सार्वजनिक जांचों को दोहराने के लिए `node scripts/acceptance.mjs` चलाएँ।

## सामान्य प्रश्न

- **इंस्टॉलेशन के बाद `dsh-contract-suite` नाम का कोई टूल क्यों नहीं दिखता?**
  यह शून्य टूल सतह वाला केवल-इंस्टॉल सूट है; रनटाइम टूल सीधे `dsh-legal-intake` और `dsh-legal-clause` से आते हैं।
- **क्या मुझे किसी एक सदस्य प्लगइन को अलग से अपग्रेड करना चाहिए?**
  नहीं। किसी सदस्य को स्वतंत्र रूप से अपग्रेड करने पर `E_SUITE_VERSION_MISMATCH` ट्रिगर होता है; दोनों पिन किए गए संस्करणों को एक साथ आगे बढ़ाने के लिए नई सूट रिलीज़ की प्रतीक्षा करें।
- **क्या `dsh-contract-suite` को अनइंस्टॉल करने से दोनों सदस्य प्लगइन हट जाते हैं?**
  नहीं। सदस्य प्लगइन स्वतंत्र रहते हैं और चाहें तो अलग-अलग हटाए जा सकते हैं।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`dsh-legal-intake` और `dsh-legal-clause` को बंडल करता है और अनुबंध संचालन के लिए `dsh-contract-renewal` तथा `dsh-docx-redline` के साथ जुड़ता है। सभी 99 प्लगइन की सूची [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

- स्थानीय सत्यापन: `pnpm run check` (`node scripts/check.mjs`) और `pnpm test`
- लाइसेंस: Apache-2.0 ([LICENSE](LICENSE) देखें)

<!-- automd:footer -->
© PerryLink · Apache-2.0 · [GitHub](https://github.com/PerryLink/dsh-contract-suite)
<!-- /automd:footer -->
