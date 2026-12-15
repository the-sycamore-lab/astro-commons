import type { GroupPack } from "./group-pack";

/**
 * Punjabi wording for what a group with several sites adds: the calls to
 * action, industries, locations, sales offices, history and equipment. Spread into the
 * locale's pack in ./pa.ts.
 */
export function paGroupText(): GroupPack {
  return {
    cta: {
      salesDesk: {
        title: "ਆਪਣੇ ਖੇਤਰ ਦੇ ਵਿਕਰੀ ਦਫ਼ਤਰ ਨਾਲ ਗੱਲ ਕਰੋ",
        intro:
          "ਹਰ ਖੇਤਰ ਦੀ ਆਪਣੀ ਵਿਕਰੀ ਟੀਮ ਹੈ, ਆਪਣੇ ਸਮਾਂ ਖੇਤਰ ਅਤੇ ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ। ਉਨ੍ਹਾਂ ਨੂੰ ਪੁਰਜ਼ਾ ਅਤੇ ਮਾਤਰਾ ਦੱਸੋ, ਉਹ ਕੋਟੇਸ਼ਨ ਦੇਣਗੇ।",
      },
      correspondence: {
        title: "ਸਾਨੂੰ ਲਿਖੋ, ਜਾਂ ਫ਼ੋਨ ਕਰੋ",
        writeTitle: "ਸਾਨੂੰ ਲਿਖੋ",
        writeBody:
          "ਪਾਰਟ ਨੰਬਰ, ਮਾਤਰਾਵਾਂ ਅਤੇ ਡਿਲੀਵਰੀ ਵਾਲਾ ਦੇਸ਼ ਭੇਜੋ। ਕੋਟੇਸ਼ਨ ਦੋ ਕੰਮਕਾਜੀ ਦਿਨਾਂ ਵਿੱਚ ਮੁੜ ਆਉਂਦੀ ਹੈ।",
        callTitle: "ਸਾਨੂੰ ਫ਼ੋਨ ਕਰੋ",
        callBody:
          "ਚੱਲ ਰਹੇ ਪ੍ਰੋਗਰਾਮ, ਡਿਲੀਵਰੀ ਦੀ ਤਾਰੀਖ਼ ਜਾਂ ਡਰਾਇੰਗ ਬਾਰੇ ਸਵਾਲ ਲਈ।",
      },
    },
    industries: {
      title: "ਅਸੀਂ ਜਿਨ੍ਹਾਂ ਉਦਯੋਗਾਂ ਦੀ ਸੇਵਾ ਕਰਦੇ ਹਾਂ",
      intro:
        "ਉਹ ਬਾਜ਼ਾਰ ਜਿੱਥੇ ਸਾਡੇ ਪੁਰਜ਼ੇ ਜਾਂਦੇ ਹਨ, ਅਤੇ ਅਸੀਂ ਹਰ ਇੱਕ ਲਈ ਕੀ ਬਣਾਉਂਦੇ ਹਾਂ।",
      seeAll: "ਸਾਰੇ ਉਦਯੋਗ",
      more: "{industry}: ਉਤਪਾਦ ਅਤੇ ਕੇਸ ਸਟੱਡੀਆਂ",
      products: "ਇਸ ਉਦਯੋਗ ਲਈ ਉਤਪਾਦ",
      works: "ਕੇਸ ਸਟੱਡੀਆਂ",
    },
    locations: {
      title: "ਪਲਾਂਟ ਅਤੇ ਦਫ਼ਤਰ",
      intro:
        "ਜਿੱਥੇ ਅਸੀਂ ਬਣਾਉਂਦੇ, ਸਟਾਕ ਕਰਦੇ ਅਤੇ ਵੇਚਦੇ ਹਾਂ, ਹਰ ਥਾਂ ਕੀ ਹੈ ਅਤੇ ਉਹ ਕਿੱਥੇ ਮਿਲੇਗੀ।",
      seeAll: "ਸਾਰੇ ਟਿਕਾਣੇ",
      site: "ਥਾਂ",
      role: "ਭੂਮਿਕਾ",
      address: "ਪਤਾ",
      headcount: "ਲੋਕ",
      certificates: "ਪ੍ਰਮਾਣ-ਪੱਤਰ",
      coordinates: "ਧੁਰੇ-ਅੰਕ",
      map: "ਨਕਸ਼ੇ ’ਤੇ {name}",
      position: "{latitude}, {longitude}",
    },
    sales: {
      title: "ਵਿਕਰੀ ਦਫ਼ਤਰ",
      intro:
        "ਪਹਿਲਾਂ ਆਪਣੇ ਖੇਤਰ ਦੀ ਟੀਮ ਨਾਲ ਗੱਲ ਕਰੋ: ਤੁਹਾਡੀਆਂ ਕੀਮਤਾਂ, ਸਟਾਕ ਅਤੇ ਡਿਲੀਵਰੀ ਦੀਆਂ ਤਾਰੀਖ਼ਾਂ ਉਨ੍ਹਾਂ ਕੋਲ ਹਨ।",
      phone: "ਫ਼ੋਨ",
      email: "ਈਮੇਲ",
    },
    timeline: {
      title: "ਸਾਡਾ ਇਤਿਹਾਸ",
      intro: "",
    },
    equipment: {
      title: "ਲਾਈਨਾਂ ਅਤੇ ਮਸ਼ੀਨਾਂ",
      intro: "ਸਾਡੇ ਪਲਾਂਟਾਂ ਵਿੱਚ ਕੀ ਚੱਲਦਾ ਹੈ।",
    },
  };
}
