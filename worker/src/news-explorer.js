import { researchPolicyNews } from "./industry-news.js";

// The Worker and the browser use the same rules.
export function createNewsExplorer(describeResearchPolicy = researchPolicyNews) {
  const categories = [
    "실적·사업전략", "임상·파이프라인", "허가·약가·정책",
    "계약·기술이전·해외진출", "투자·M&A", "품질·공급·리스크", "기타",
  ];
  const events = [
    ["safety", 5, /회수|판매\s*중지|공급\s*(?:중단|부족|차질)|품절|품질\s*문제|제조\s*정지|부작용|소송|행정\s*처분/],
    ["license-deal", 3, /기술\s*(?:이전|수출|도입)|라이선스\s*(?:계약|아웃|인)/],
    ["acquisition", 4, /(?:인수|흡수|신설)\s*합병|(?<![가-힣])합병(?!증|원)|인수\s*(?:계약|결정|추진|완료)|m\s*&\s*a|경영권\s*(?:인수|매각)/i],
    ["filing", 2, /(?:품목\s*)?허가\s*(?:신청|접수|제출)|승인\s*신청|(?:NDA|BLA)\s*(?:제출|접수)/i],
    ["approval", 2, /품목\s*허가|허가\s*(?:획득|승인)|승인\s*(?:획득|받)|시판\s*허가/],
    ["product-launch", 0, /출시(?!\s*(?:예정|전망|기대))|츨시|발매|시판\s*개시/],
    ["policy", 2, /약가|급여|(?:건강보험|건보)\s*적용|입법\s*예고|행정\s*예고|규제\s*(?:개정|완화|강화)|제도\s*(?:개편|변경)/],
    ["trial-result", 1, /(?:임상|[1-4][ab]?\s*상).{0,20}(?:결과|데이터|유효성|평가지표|실패)|톱\s*라인|탑\s*라인/i],
    ["trial-start", 1, /(?:임상|[1-4][ab]?\s*상).{0,20}(?:개시|진입|착수|첫\s*투약|환자\s*등록)|임상시험\s*계획\s*승인/i],
    ["trial-phase", 1, /임상\s*(?:시험\s*)?3\s*(?:[ab]\s*)?상|3\s*(?:[ab]\s*)?상\s*임상/i],
    ["earnings", 0, /잠정\s*실적|영업이익|당기순이익|매출(?:액)?\s*[\d,]+\s*(?:조|억)|실적\s*(?:발표|공개)|흑자\s*전환|적자\s*전환/],
    ["funding", 4, /유상\s*증자|전환\s*사채|지분\s*(?:취득|투자|매각)|투자\s*(?:유치|결정)|공장\s*(?:건설|증설)|설비\s*투자/],
    ["commercial-deal", 3, /공급\s*계약|판매\s*계약|유통\s*계약|계약\s*체결|공동\s*개발\s*계약|해외\s*(?:진출|출시)/],
    ["leadership", 0, /(?:대표(?:이사)?|CEO|수장).{0,8}(?:선임|임명|취임|교체|내정|후보|사임|해임)|신임\s*대표|새\s*대표|호\s*출범/i],
    ["strategy", 0, /사업\s*(?:철수|매각|재편)|제품\s*출시/],
  ];
  const hints = [
    [0, /실적|매출|영업이익|사업전략|포트폴리오/],
    [1, /임상|신약|파이프라인|연구개발|R&D/i],
    [2, /허가|약가|급여|식약처|FDA|정책/i],
    [3, /공급|계약|수출|파트너|기술이전|라이선스/],
    [4, /투자|지분|경영권|증자|주주/],
    [5, /소송|리스크|품질|안전|회수/],
  ];
  const stop = new Set(["단독", "속보", "종합", "관련", "기자", "바이오", "제약", "헬스", "소식", "회사", "이번", "오늘", "발표", "공개", "전망", "추진", "본격", "성공", "확대", "강화", "체결", "계약", "공급", "임상", "결과", "신약", "품목", "허가", "매출", "실적", "영업이익"]);
  const genericIssueWords = /^(?:약가|급여|건강보험|건보|식약처|복지부|제약사|의약품|치료제|바이오텍|기술이전|기술수출|인수합병|공급중단|품목허가|등재|적용|인하|개편|고시|시행|회수|중단|부족|품절|라이선스|임상3상|3상|대표|대표이사|부사장|부문장|신임|선임|임명|취임|내정|회사측|이사회|관계자|이날|통해|기록|예정|확정|강조|전문가|경영|조직|[0-9]+(?:년|월|일|억원|건))$/;
  const broker = /(?:^|\.)(?:naver\.com|daum\.net)$/i;
  const companyAliases = { "JW중외제약": ["JW중외", "제이더블유중외제약"] };
  const professional = ["yakupt|약업신문", "dailypharm|데일리팜", "bosa|의학신문", "medipana|메디파나", "hitnews|히트뉴스", "biospectator|바이오스펙테이터", "docdocdoc|청년의사", "medicaltimes|메디칼타임즈", "pharmnews|팜뉴스", "medigatenews|메디게이트", "medifonews|메디포뉴스", "dongascience|동아사이언스"];
  const general = ["hankyung|한국경제", "mk|매일경제", "sedaily|서울경제", "edaily|이데일리", "mt|머니투데이", "yna|연합뉴스"];
  const surname = "[김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민나진지엄채원천방공현변여추도소석선설]";
  const productLabel = /후보\s*물질|치료제|항암제|의약품|신약|백신|복합제|점안제|점안액|안약|주사제|제품명|상품명|디지털\s*치료기기/;
  const roundupHeadline = /^\s*\[[^\]]*(?:브리핑|브리프|동향|트렌드|리뷰|레이더|오늘의|제약\+)|(?:\s|[.,…])[외外]\s*$/i;
  const backgroundHeadline = /인터뷰|일문일답|기자수첩|후보\s*유력|선임\s*논의/;
  const permitNoun = /품목\s*허가|시판\s*(?:허가|승인)|(?:국내|해외|미국|일본|유럽)\s*허가|(?:제|점안액|안약|치료기기)(?:의)?\s*허가|(?:식약처|식품의약품안전처)\s*허가/;
  const permitDecision = new RegExp(`(?:${permitNoun.source})(?:\\s*(?:를|을))?\\s*(?:받았|받고|받아|받으며|획득|취득|확보|승인됐|승인받았)|(?:식약처|식품의약품안전처|\\bFDA\\b|\\bEMA\\b).{0,35}(?:품목|시판)\\s*(?:허가|승인)(?!\\s*(?:신청|예정|검토|보류|변경))`, "i");
  const pendingDecision = /(?:허가|승인)(?:을|를)?\s*(?:신청|접수|대기|심사\s*중|예정|검토|보류|반려|취소|철회)|변경\s*(?:허가|승인)/;
  const completedLaunch = /(?:출시|발매|시판|판매)(?:를|을)?\s*(?:완료|개시|시작|했다고|했다|했으며|했다는)|(?:정식|본격)\s*(?:출시|판매)(?!\s*(?:예정|계획|예고|전망|앞두))/;
  const scheduledLaunch = /(?:내년|내달|다음\s*달)(?=[^.!?]{0,18}(?:출시|발매|시판))|(?:출시|발매).{0,4}(?:예정|예고|계획|전망)|출시할/;
  const productActions = [
    ["filing", /(?:품목\s*허가|시판\s*허가)\s*(?:를|을)?\s*(?:신청|접수|제출)(?:했|됐|하였|되었)/],
    ["approval", /(?:품목\s*허가|시판\s*허가|시판\s*승인)\s*(?:를|을)?\s*(?:받았|획득했|취득했|승인받았)|(?:품목|시판)\s*허가했/],
    ["product-launch", /(?:출시|발매)(?:했|됐|하였|되었)|시판(?:을)?\s*개시했/],
    ["trial-start", /(?:첫\s*(?:환자\s*)?투약|(?:임상시험|임상)\s*개시)(?:을|를)?\s*(?:했|완료했|하였)|(?:환자\s*)?등록(?:을)?\s*(?:시작했|개시했)/],
    ["trial-result", /(?:임상(?:시험)?\s*[1-4][ab]?\s*상|[1-4][ab]?\s*상\s*임상(?:시험)?).{0,18}(?:결과|톱\s*라인|탑\s*라인)(?:를|을)?\s*(?:발표했|공개했|발표하였|공개하였)/i],
    ["recall", /(?:자진\s*|자율\s*)?회수(?:를|조치를)?\s*(?:결정했|명령했|실시했|시작했)/],
  ];
  const renewablePower = /재생\s*에너지|친환경\s*전력|녹색\s*전력/;
  const trialPlan = /\bIND\b|(?:임상(?:시험)?\s*)?시험\s*계획|임상시험\s*계획/i;
  const trialPlanApproval = /(?:승인(?:을|의)?\s*(?:받았|획득했|획득|확정|통과)|승인받았|승인했|승인됐|승인\s*$)/;
  const trialPlanSubmission = /(?:신청|접수|제출)(?:했|됐|하였|되었|\s*$)/;
  const facilityLabel = /제조\s*센터|생산\s*센터|스마트\s*플랜트|제조\s*공장|공장|사업장/;
  const genericSites = new Set(["국내", "해외", "신규", "기존", "전국", "주요", "생산", "제조", "물류", "연구", "지방", "친환경", "핵심", "회사", "모든"]);
  const facilityStages = [
    ["facility-completion", /준공(?!\s*(?:을\s*)?(?:예정|계획|목표|검토|앞두|예고))|건설(?:을|이)?\s*완료/],
    ["facility-expansion", /증설(?:을|이)?\s*(?:완료|마쳤)/],
    ["facility-start", /(?:가동|생산)(?:을|이)?\s*(?:개시|시작)(?!\s*(?:예정|계획|목표))/],
    ["facility-stop", /(?:가동|생산)(?:을|이)?\s*(?:중단|정지)(?!\s*(?:예정|계획|검토))/],
    ["facility-restart", /(?:가동|생산)(?:을|이)?\s*재개(?!\s*(?:예정|계획|목표))/],
  ];

  function outletKey(item) {
    const media = String(item.media || item.source || "").trim().toLowerCase();
    const outlet = [...professional, ...general].find((entry) => entry.split("|").some((alias) => media === alias || alias.length > 2 && media.includes(alias)));
    if (outlet) return outlet.split("|")[0];
    if (media && !/^(?:naver|daum|네이버|다음)$/.test(media)) return media;
    try {
      const url = new URL(item.link || item.url);
      const portalOutlet = broker.test(url.hostname) ? url.pathname.match(/\/article\/(\d{3})\//)?.[1] || url.searchParams.get("oid") : "";
      return portalOutlet ? `${url.hostname}:${portalOutlet}` : url.hostname.replace(/^www\./, "");
    } catch { return "unknown"; }
  }

  function sourcePriority(item) {
    if (item.source_type === "official") return 400;
    const key = outletKey(item);
    const specialist = professional.findIndex((entry) => entry.startsWith(key + "|"));
    if (specialist >= 0) return 300 - specialist;
    const major = general.findIndex((entry) => entry.startsWith(key + "|"));
    return major >= 0 ? 200 - major : 100;
  }

  function headlineCompanies(title, knownCompanies) {
    const compact = title.toLowerCase().replace(/\s+/g, "");
    return knownCompanies.filter((name) => {
      if (name === "보령") {
        return /(?<!충남)(?<!충청남도)보령(?!시|군|머드|해수욕장|화력|앞바다)/.test(compact);
      }
      if (name === "동아에스티") return /동아\s*(?:st(?![a-z0-9])|에스티)/i.test(title);
      return [name, ...(companyAliases[name] || [])].some((alias) => compact.includes(alias.toLowerCase()));
    });
  }

  function launchMarkets(title) {
    const matches = title.matchAll(/(?:^|[^가-힣])((?:국내|한국|미국|캐나다|일본|중국|인도|태국|베트남|인도네시아|싱가포르|대만|호주|독일|프랑스|영국|이탈리아|스페인|브라질|멕시코|쿠웨이트|사우디(?:아라비아)?|이집트|요르단|레바논))(?=$|[^가-힣]|(?:에서|에|서|과|와|도|로|의)(?=$|[^가-힣]))/g);
    return new Set([...matches].map((match) => match[1] === "국내" ? "한국" : match[1] === "사우디" ? "사우디아라비아" : match[1]));
  }

  function dayKey(time = Date.now()) {
    return new Date(time + 9 * 3600000).toISOString().slice(0, 10);
  }

  function published(raw) {
    const normalized = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(raw) ? raw.replace(" ", "T") + "+09:00"
      : /^\d{8}$/.test(raw) ? raw.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3") : raw;
    const time = Date.parse(normalized);
    return Number.isFinite(time) ? time : null;
  }

  function reportedEventDay(sentence, publishedDay) {
    const date = sentence.match(/(?:\b(20\d{2})\s*년\s*)?(?:(\d{1,2})\s*월\s*)?(?<!\d)(\d{1,2})\s*일(?!\s*(?:간|째|이내|이상|이하))/);
    if (!date) return /이날|당일/.test(sentence) ? publishedDay : "";
    const [year, month] = publishedDay.split("-");
    const guess = `${date[1] || year}-${(date[2] || month).padStart(2, "0")}-${date[3].padStart(2, "0")}`;
    const parsed = Date.parse(guess);
    const distance = Math.abs(parsed - Date.parse(publishedDay));
    return Number.isFinite(distance) && distance <= 3 * 86400000 ? guess : null;
  }

  function appointmentSubject(title, sentence) {
    if (/일문일|인터뷰|기자수첩|취임\s*(?:첫|일성)|대표\s*후보|차기\s*대표.{0,12}(?:논의|유력)|선임\s*안건.{0,10}논의|(?:사임|사퇴|해임)\s*(?:요청|발표|결정)|대표(?:이사)?\s*(?:사임|사퇴|해임)/.test(title)) return "";
    const decision = /(?:신임\s*|신규\s*|새\s*)?(?:대표이사|대표|CEO)(?:로|에)\s*(?:최종\s*)?(?:선임|임명|결정|확정|발탁)(?:했|하였)/i.exec(sentence);
    if (!decision) return "";
    const object = sentence.slice(0, decision.index).trimEnd().match(/([^,.!?;]{1,56})(?:을|를)\s*$/)?.[1] || "";
    const full = [...object.matchAll(new RegExp(`(?<![가-힣])(${surname}[가-힣]{2})(?=$|씨(?:$|[^가-힣])|\\s*(?:[가-힣]{2,12}부문장|부사장|전무|사장|부문장|센터장|본부장|이사|\\())`, "g"))].at(-1)?.[1];
    if (full) return full;
    const shorthand = object.match(new RegExp(`(?:^|[^가-힣])(${surname})\\s*(?:부사장|전무|사장|부문장|센터장|본부장)\\s*$`))?.[1];
    if (!shorthand || !/대표|수장|CEO|체제|[호號]\s*(?:출범|출항)/i.test(title)) return "";
    const named = new Set([...title.matchAll(new RegExp(`(?<![가-힣])(${shorthand}[가-힣]{2})(?=$|[^가-힣]|(?:씨|호|號|부사장)(?:$|[^가-힣]))`, "g"))].map((match) => match[1]));
    return named.size === 1 ? [...named][0] : "";
  }

  function productSubjects(sentence) {
    const codes = [...sentence.matchAll(/\b([A-Z]{2,6})[- ]?(\d{2,6}[A-Z]?)\b/g)]
      .map((match) => `${match[1]}${match[2]}`.toLowerCase()).filter((code) => !/^(?:glp|covid|sars)\d/.test(code));
    const quoted = [...sentence.matchAll(/['"‘“]([가-힣A-Za-z0-9-]{2,24})(?:\([A-Za-z][A-Za-z0-9 -]{1,35}\))?['"’”]/g)]
      .filter((match) => productLabel.test(sentence.slice(Math.max(0, match.index - 20), match.index)))
      .map((match) => match[1]);
    const unquoted = [...sentence.matchAll(new RegExp(`(?:${productLabel.source})\\s+([가-힣A-Za-z0-9-]{2,24})(?=의\\s*(?:국내\\s*)?(?:품목\\s*허가|시판\\s*(?:허가|승인)|임상)|(?:을|를)\\s*(?:국내\\s*)?(?:출시|발매|회수))`, "g"))]
      .map((match) => match[1]);
    const names = [...quoted, ...unquoted].map((name) => normalizeProduct(name.toLowerCase()))
      .filter((name) => !stop.has(name) && !genericIssueWords.test(name));
    if (new Set(codes).size > 1 || new Set(names).size > 1) return [];
    return [...new Set([...names, ...codes])];
  }

  function quotedProducts(text, requireLabel) {
    const values = new Map();
    for (const match of text.matchAll(/['‘“\"]([가-힣A-Za-z0-9][^'’”\"\r\n]{1,70}?)(?:['’”\"]|(?=\.{3}$|…$))/g)) {
      const left = text.slice(Math.max(0, match.index - 26), match.index);
      const raw = match[1].split(/[(（]/, 1)[0].trim();
      if (requireLabel && !productLabel.test(left) && !/(?:점안액|주사액|캡슐|연고|패치|정)\s*\d/.test(raw)) continue;
      const name = normalizeProduct(raw.toLowerCase());
      if (!/^[가-힣a-z0-9-]{2,24}$/.test(name) || stop.has(name) || genericIssueWords.test(name)) continue;
      const strength = raw.match(/(?:점안액|주사액|액|정|캡슐|정제|시럽|연고|패치)\s*(\d+(?:\.\d+)?\s*(?:%|mg|mcg|μg|ml|iu))/i)?.[1] || "";
      values.set(name, strength.toLowerCase().replace(/\s+/g, "") || values.get(name) || "");
    }
    return values;
  }

  function authorizationEvidence(title, excerpt, companies, knownCompanies, day) {
    if (!day || roundupHeadline.test(title) || backgroundHeadline.test(title) || pendingDecision.test(title) ||
      (completedLaunch.test(title) && !scheduledLaunch.test(title)) || /(?:급여|보험\s*약가).{0,8}(?:등재|적용)|첫\s*(?:환자\s*)?투약|임상\s*결과/.test(title)) return null;
    const lead = excerpt.slice(0, 270);
    const headline = quotedProducts(title, false);
    const permitHeadline = permitNoun.test(title) || productLabel.test(title) && /허가/.test(title) ||
      headline.size === 1 && /식약처\s*허가|\bFDA\b\s*(?:허가|승인)/i.test(title);
    if (!permitHeadline && !permitDecision.test(lead)) return null;
    const sentences = lead.split(/(?<=[.!?])\s+|[\r\n]+/u).slice(0, 3);
    const decision = sentences.find((sentence) => permitDecision.test(sentence) && !pendingDecision.test(sentence) &&
      !/과거|지난해|작년|오래전|당시/.test(sentence));
    if (!decision && (!permitHeadline || /국내외\s*제약사.{0,16}(?:잇단|경쟁)/.test(lead))) return null;
    const introOwners = headlineCompanies(decision || lead, knownCompanies);
    const owners = companies.length ? companies : introOwners;
    if (owners.length !== 1 || (introOwners.length === 1 && !introOwners.includes(owners[0]))) return null;
    const directNames = quotedProducts(decision || "", true);
    const leadNames = quotedProducts(lead, true);
    const namedLead = lead.match(/^\s*([가-힣A-Za-z0-9-]{2,24}),\s*(?:\d{1,2}\s*월\s*)?\d{1,2}\s*일\s+(?:식약처|식품의약품안전처|FDA|EMA)/i)?.[1] ||
      (decision && lead.match(/(?:^|[^\p{L}])제품\s+([가-힣A-Za-z0-9-]{2,24}?)(?:을|를)\s+(?:내년|내달|이달|[0-9]{1,2}\s*월)/u)?.[1]);
    if (!leadNames.size && namedLead && !stop.has(namedLead) && !genericIssueWords.test(namedLead)) {
      leadNames.set(normalizeProduct(namedLead.toLowerCase()), "");
    }
    const names = directNames.size ? directNames : leadNames.size ? leadNames : headline;
    if (names.size !== 1 || (leadNames.size && headline.size && ![...leadNames.keys()].some((name) => headline.has(name)) &&
      quotedProducts(title, true).size)) return null;
    const [subject] = names.keys();
    const authority = trialRegulator(decision || "") || trialRegulator(title) || trialRegulator(lead);
    if (!authority) return null;
    const explicitDate = sentences.map((sentence) => sentence.match(/(?:지난\s*|이달\s*|(?:(\d{1,2})\s*월\s*))(?<!\d)(\d{1,2})\s*일(?=[^.!?]{0,85}(?:품목\s*허가|시판\s*(?:허가|승인)|식약처|식품의약품안전처|\bFDA\b|\bEMA\b))/i))
      .find(Boolean);
    const date = explicitDate ? dayOfReportedAction(explicitDate, day) : "";
    if (date === null) return null;
    const dose = names.get(subject) || leadNames.get(subject) || headline.get(subject) || "";
    return { company: owners[0], subjects: [subject], kind: "marketing-authorization", date, authority, scope: dose };
  }

  function dayOfReportedAction(match, publicationDay) {
    const [year, month] = publicationDay.split("-").map(Number);
    const day = Number(match?.[2]);
    if (!day) return "";
    const publicationTime = Date.parse(publicationDay);
    const actionMonth = match[1] ? Number(match[1]) : month;
    let actionTime = Date.UTC(year, actionMonth - 1, day);
    if (actionTime > publicationTime) {
      actionTime = match[1] ? Date.UTC(year - 1, actionMonth - 1, day) : Date.UTC(year, actionMonth - 2, day);
    }
    if (new Date(actionTime).getUTCDate() !== day || publicationTime - actionTime > 31 * 86400000) return null;
    return new Date(actionTime).toISOString().slice(0, 10);
  }

  function facilityNames(text, companies) {
    for (const company of companies) text = text.replaceAll(company, " ");
    const names = new Set();
    const sites = new RegExp(`(?<![가-힣])([가-힣]{2,5}(?:(?:\\s*[·ㆍ,/]\\s*|[과와]\\s+|\\s+이어\\s+)[가-힣]{2,5}){0,2})\\s*(?:${facilityLabel.source})`, "g");
    for (const match of text.matchAll(sites)) {
      for (const name of match[1].split(/\s*[·ㆍ,/]|[과와]\s+|\s+이어\s+/).map((part) => part.trim())) {
        if (name && !genericSites.has(name)) names.add(name);
      }
    }
    // Some headlines omit the shared facility label before naming a pair of sites.
    if (!names.size) {
      const pair = /(?<![가-힣])([가-힣]{2,4})\s*[·ㆍ]\s*([가-힣]{2,4}?)(?:에서|까지|에)?\s*(?=재생\s*에너지|친환경\s*전력|녹색\s*전력)/g;
      for (const match of text.matchAll(pair)) {
        if (!genericSites.has(match[1]) && !genericSites.has(match[2])) {
          names.add(match[1]);
          names.add(match[2]);
        }
      }
    }
    return [...names].sort();
  }

  function renewableStage(text, headline) {
    const supply = new RegExp(`(?:${renewablePower.source})(?:\\s*(?:전력|전기))?(?:을|를|의)?\\s*(?:본격적으로\\s*)?(?:공급|도입)(?:을|이)?\\s*(.*)`, "i").exec(text);
    if (supply) {
      const tail = supply[1];
      const stage = /^(재개|중단|확대|개시|시작|완료|본격화)/.exec(tail)?.[1] || "";
      const afterStage = tail.slice(stage.length).trimStart();
      if (/^(?:을\s*|를\s*)?(?:예정|계획|목표|검토|추진|예고|위해|앞두)/.test(afterStage)) return "renewable-plan";
      if (stage === "재개") return "renewable-resume";
      if (stage === "중단") return "renewable-stop";
      if (stage === "확대") return /^(?:했|됐다|했다|완료|시행)/.test(afterStage) ? "renewable-expand" : "";
      if (stage || /^(?:하며|해\s|했다)/.test(tail)) return "renewable-start";
      if (headline && /^(?:$|[.,…⋯-]|20\d{2})/.test(tail)) return "renewable-start";
    }
    if (renewablePower.test(text) && /전환\s*(?:착수|돌입|본격화|개시|시작|이행)(?!\s*(?:예정|계획|검토))|전력.{0,28}전환하기\s*시작했/.test(text)) return "renewable-start";
    if (headline && new RegExp(`(?:${renewablePower.source})(?:\\s*전력)?(?:으로|로)?\\s*전환(?=$|[.,…⋯-])`).test(text)) return "renewable-start";
    if (renewablePower.test(text) && /(?:목표|계획|로드맵)(?:을|를)?\s*(?:발표했|공개했|수립했)(?!던)/.test(text)) return "renewable-plan";
    return "";
  }

  function operationsEvidence(title, excerpt, titleCompanies, knownCompanies, day) {
    if (!day || roundupHeadline.test(title) || /\broundup\b/.test(title)) return null;
    const phrases = excerpt.slice(0, 240).split(/(?<=[.!?])\s+|[\r\n]+/u).slice(0, 2);
    const titleSites = facilityNames(title, titleCompanies);
    const energy = renewablePower.test(title) || (/공급|도입|전환|로드맵|착수|실행|이행/.test(title) && renewablePower.test(excerpt));
    if (!energy && !facilityLabel.test(title)) return null;
    for (const [text, headline] of [[title, true], ...phrases.map((phrase) => [phrase, false])]) {
      if (!text) continue;
      const names = headlineCompanies(text, knownCompanies);
      const owners = names.length ? names : titleCompanies;
      if (owners.length !== 1 || (titleCompanies.length && !titleCompanies.includes(owners[0]))) continue;
      const kind = energy ? renewableStage(text, headline) : facilityStages.find(([, pattern]) => pattern.test(text))?.[0];
      if (!kind) continue;
      if (!headline && energy && /(?:공급|도입|전환)\s*(?:계획|목표|예정|검토)/.test(title) && kind !== "renewable-plan") continue;
      if (!headline && !energy && /(?:준공|증설|가동|생산).{0,6}(?:예정|계획|목표|검토|앞두)/.test(title)) continue;
      const namedSites = facilityNames(text, owners);
      if (namedSites.length && titleSites.length && namedSites.some((site) => !titleSites.includes(site))) continue;
      let sites = namedSites.length ? namedSites : titleSites;
      if (!sites.length && headline && kind === "renewable-start") {
        const support = phrases.find((phrase) => renewablePower.test(phrase) && headlineCompanies(phrase, knownCompanies).join() === owners[0] &&
          facilityNames(phrase, owners).length > 0 && !/(?:공급|도입|전환)\s*(?:예정|목표|계획|검토)/.test(phrase));
        if (support) sites = facilityNames(support, owners);
      }
      if (!sites.length) continue;
      return { company: owners[0], subjects: [sites.join("·")], kind, date: "", authority: "", scope: "", publicationDay: true };
    }
    return null;
  }

  function excerptEvidence(title, excerpt, titleCompanies, knownCompanies, day, titleEvent) {
    if (!day || !excerpt) return null;
    const sentences = excerpt.slice(0, 240).split(/(?<=[.!?])\s+|[\r\n]+/u).slice(0, 2);
    for (const sentence of sentences) {
      if (/과거|지난해|작년|당시|지난\s*\d{1,2}\s*월|이력|배경으로|라는\s*계획/.test(sentence)) continue;
      const companies = headlineCompanies(sentence, knownCompanies);
      if (companies.length !== 1 || (titleCompanies.length && !titleCompanies.includes(companies[0]))) continue;
      const date = reportedEventDay(sentence, day);
      if (date === null) continue;
      const person = appointmentSubject(title, sentence);
      if (person) {
        const authority = /이사회/.test(sentence) ? "이사회" : "";
        const scope = /공동\s*대표(?:이사)?로\s*(?:선임|임명|결정)/.test(sentence) ? "공동대표" : /단독\s*대표(?:이사)?로\s*(?:선임|임명|결정)/.test(sentence) ? "단독대표" : "";
        if (date || authority) return { company: companies[0], subjects: [person], kind: "appointment", date, authority, scope };
      }
      const actions = productActions.filter(([, pattern]) => pattern.test(sentence));
      if (actions.length !== 1) continue;
      const kind = actions[0][0];
      if (titleEvent && titleEvent !== kind && !(titleEvent === "trial-phase" && kind.startsWith("trial-")) && !(titleEvent === "safety" && kind === "recall")) continue;
      const subjects = productSubjects(sentence);
      if (!subjects.length) continue;
      const authority = /식약처|식품의약품안전처|\bMFDS\b/i.test(sentence) ? "MFDS"
        : /\bFDA\b|미국\s*식품의약국/i.test(sentence) ? "FDA" : /\bEMA\b|유럽의약품청/i.test(sentence) ? "EMA" : "";
      const markets = [...launchMarkets(sentence)];
      if (markets.length > 1) continue;
      const phase = sentence.match(/(?:임상\s*(?:시험\s*)?)?([1-4][ab]?)\s*상(?!품|장|승)/i)?.[1] || "";
      const lot = sentence.match(/(?:제조번호|로트(?:번호)?)\s*[:：]?\s*([A-Z0-9-]{4,})/i)?.[1]?.toUpperCase() || "";
      if ((kind.startsWith("trial-") && !phase) || (kind === "recall" && !lot)) continue;
      if (!date && !authority) continue;
      return { company: companies[0], subjects, kind, date, authority, scope: [markets[0] || "", phase, lot].join("|") };
    }
    return null;
  }

  function trialRegulator(text) {
    const authorities = [
      ["MFDS", /식품의약품안전처|식약처|\bMFDS\b/i, /국내/],
      ["FDA", /\bFDA\b|미국\s*식품의약국/i, /미국/],
      ["PMDA", /\bPMDA\b/i, /일본/],
      ["EMA", /\bEMA\b|유럽의약품청/i, /유럽/],
      ["NMPA", /\bNMPA\b/i, /중국/],
    ];
    const explicit = authorities.filter(([, name]) => name.test(text));
    const matches = explicit.length ? explicit : authorities.filter(([, , market]) => market.test(text));
    return matches.length === 1 ? matches[0][0] : "";
  }

  function trialIndication(text) {
    if (/당뇨/.test(text) && /비만/.test(text)) return null;
    if (/당뇨/.test(text)) {
      const subtype = text.match(/([12])\s*형\s*당뇨/)?.[1] || "";
      return ["당뇨병", subtype];
    }
    if (/비만/.test(text)) return ["비만", ""];
    const condition = text.match(/(?:^|[^가-힣])([가-힣]{2,18})\s*적응증(?:은|으로|에|인|의|을|이|과|이자)?(?=$|[^가-힣])/u)?.[1];
    return condition && !/^(?:해당|기존|신규|추가|복수|임상|질환|치료|주요|국내|승인|여러|적용|확대)$/.test(condition)
      ? [condition, ""] : null;
  }

  function trialCompound(text, title) {
    const labelled = text.match(/(?:후보\s*물질|치료제|신약)\s+([가-힣]{3,24})(?=\s*(?:의\s|\([A-Za-z]|[을를]\s))/)?.[1];
    const names = productSubjects(text);
    if (labelled) names.push(labelled);
    // A short headline can name the compound in quotes without a product label.
    if (!names.length && title) {
      names.push(...[...text.matchAll(/['"‘“]([가-힣]{3,24})(?:\([A-Za-z][A-Za-z -]{1,35}\))?['"’”]/g)].map((match) => match[1]));
    }
    const unique = [...new Set(names.filter((name) => !genericIssueWords.test(name)))];
    return unique.length === 1 ? unique[0] : "";
  }

  function unrelatedTrialHeadline(title) {
    return roundupHeadline.test(title) || backgroundHeadline.test(title) ||
      /품목\s*허가|출시|발매|첫\s*(?:환자\s*)?투약|임상.{0,12}결과|시험\s*계획.{0,8}(?:변경|취소|보류)|변경\s*승인/.test(title);
  }

  function trialPlanEvidence(title, excerpt, companies, knownCompanies, day) {
    if (!day || unrelatedTrialHeadline(title) || (!trialPlan.test(title) && !trialPlan.test(excerpt))) return null;
    const sentences = excerpt.slice(0, 260).split(/(?<=[.!?])\s+|[\r\n]+/u).slice(0, 2);
    const headlineSubject = trialCompound(title, true);
    for (const [text, isTitle] of [...sentences.map((sentence) => [sentence, false]), [title, true]]) {
      if (!trialPlan.test(text) || /과거|지난해|작년|변경\s*승인|시험\s*계획.{0,8}(?:변경|취소|보류)/.test(text)) continue;
      const decision = text.slice(text.search(trialPlan));
      if (/승인\s*(?:예정|기대|전망|신청|대기)|(?:승인|신청|제출)\s*(?:받을|할|계획|예정)/.test(decision)) continue;
      const approved = trialPlanApproval.test(decision);
      const submitted = trialPlanSubmission.test(decision);
      if (approved === submitted) continue;
      const current = headlineCompanies(text, knownCompanies);
      const owners = current.length ? current : companies;
      if (owners.length !== 1 || (companies.length && !companies.includes(owners[0]))) continue;
      const phase = text.match(/([1-4][ab]?)\s*상(?!품|장|승)/i)?.[1] || "";
      const statedSubject = trialCompound(text, isTitle);
      if (statedSubject && headlineSubject && statedSubject !== headlineSubject) continue;
      const subject = statedSubject || headlineSubject;
      const regulator = trialRegulator(text) || (!isTitle ? trialRegulator(title) : "");
      const indication = trialIndication(text) || (!/당뇨|비만/.test(text) && !isTitle ? trialIndication(title) : null);
      if (!phase || !subject || !regulator || !indication) continue;
      const explicitDate = text.match(/(?<!\d)(\d{1,2})일\s*(?:식약처|식품의약품안전처|FDA|PMDA|EMA|NMPA)(?:가|는|로부터|에서)/i)
        ? reportedEventDay(text, day) : "";
      if (explicitDate === null) continue;
      const protocol = text.match(/\bNCT\d{8}\b/i)?.[0]?.toUpperCase() || "";
      return { company: owners[0], subjects: [subject], kind: approved ? "trial-plan-approved" : "trial-plan-submitted",
        date: explicitDate, authority: regulator, scope: [phase.toLowerCase(), ...indication, protocol].join("|"), regulatoryTrial: true };
    }
    return null;
  }

  function trialApprovalClaim(article) {
    const { item, companies, leadCompany, day } = article;
    const title = String(item.title || "");
    const lead = String(item.summary || item.description || "").slice(0, 270);
    if (!day || unrelatedTrialHeadline(title) || /승인(?:을|를)?\s*(?:신청|요청|예정|기대|전망|대기)/.test(title)) return null;
    const phase = title.match(/([1-4][ab]?)\s*상(?:\s*(?:임상|시험|계획|['"“‘]?IND)){0,3}\s*승인/i)?.[1]?.toLowerCase();
    if (!phase || !/임상|\bIND\b|후보\s*물질|치료제/i.test(title + " " + lead)) return null;
    const company = companies.length === 1 ? companies[0] : leadCompany;
    const authority = trialRegulator(title) || trialRegulator(lead);
    if (!company || !authority) return null;
    return { company, authority, phase, indication: trialIndication(title) || trialIndication(lead),
      subjectWords: new Set(((title + " " + lead).toLowerCase().match(/[가-힣a-z0-9-]{2,}/g) || []).map((word) => word.replace(/-/g, ""))) };
  }

  function completeTrialEvidence(articles) {
    const confirmed = new Map();
    for (const article of articles) {
      const proof = article.evidence;
      if (proof?.kind !== "trial-plan-approved") continue;
      const key = [proof.company, proof.authority, proof.scope.split("|")[0]].join(":");
      const bucket = confirmed.get(key) || [];
      bucket.push(article);
      confirmed.set(key, bucket);
    }
    for (const article of articles) {
      if (article.evidence) continue;
      const claim = trialApprovalClaim(article);
      if (!claim) continue;
      const key = [claim.company, claim.authority, claim.phase].join(":");
      const matches = (confirmed.get(key) || []).filter(({ evidence, time }) => {
        const [, indication, subtype] = evidence.scope.split("|");
        if (claim.indication?.[0] && claim.indication[0] !== indication) return false;
        if (claim.indication?.[1] && subtype && claim.indication[1] !== subtype) return false;
        return Math.abs(time - article.time) <= 72 * 3600000 && evidence.subjects.some((subject) =>
          [...claim.subjectWords].some((word) => word === subject ||
            word.startsWith(subject) && /^(?:의|이|가|은|는|을|를)$/.test(word.slice(subject.length))));
      });
      const [first, ...rest] = matches;
      if (first && rest.every((other) => sameEvidence(first, other))) {
        article.evidence = first.evidence;
        article.category = categories[1];
      }
    }
  }

  function sameEvidence(a, b) {
    const left = a.evidence;
    const right = b.evidence;
    if (!left || !right || left.company !== right.company || left.kind !== right.kind || !left.subjects.some((subject) => right.subjects.includes(subject))) return false;
    if (left.date && right.date && left.date !== right.date) return false;
    if (left.authority && right.authority && left.authority !== right.authority) return false;
    const rightScope = right.scope.split("|");
    if (left.scope.split("|").some((value, index) => value && rightScope[index] && value !== rightScope[index])) return false;
    if (left.regulatoryTrial && right.regulatoryTrial) return left.authority === right.authority;
    if (left.publicationDay && right.publicationDay) return a.day === b.day;
    return Boolean(left.date && left.date === right.date || left.authority && left.authority === right.authority && a.day === b.day);
  }

  function urlKey(link) {
    try {
      const url = new URL(link);
      if (!/^https?:$/.test(url.protocol)) return "";
      for (const key of [...url.searchParams.keys()]) {
        if (/^utm_/i.test(key) || /^(?:fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
      }
      if (!broker.test(url.hostname)) url.searchParams.sort();
      if (url.pathname === "/" && !url.search) return "";
      return url.hostname.replace(/^www\./, "") + url.pathname.replace(/\/$/, "") + url.search;
    } catch (_) { return ""; }
  }

  function normalizeProduct(name) {
    const withoutStrength = name.replace(/\s*\d+(?:\.\d+)?\s*(?:%|mg|mcg|μg|ml|iu)$/i, "");
    const base = withoutStrength.replace(/\s*(?:점안액|점안제|주사액|주사제|캡슐|정제|시럽|연고|패치|정)$/, "").trim();
    return base.length >= 2 ? base : name;
  }

  function issueStage(title, event) {
    if (event === "product-launch") {
      if (scheduledLaunch.test(title)) return "scheduled-launch";
      if (completedLaunch.test(title)) return "launched";
    }
    if (event === "policy") {
      if (/입법\s*예고|행정\s*예고|개정\s*안|초안/.test(title)) return "draft";
      if (/시행|시행일/.test(title)) return "effective";
      if (/의결|확정|최종\s*고시/.test(title)) return "decision";
    }
    if (event === "safety") {
      if (/회수|판매\s*중지/.test(title)) return "recall";
      if (/공급\s*(?:중단|부족|차질)|품절/.test(title)) return "shortage";
    }
    if (event === "leadership") {
      if (/사임|사퇴|해임/.test(title)) return "departure";
      if (/내정|후보/.test(title)) return "nomination";
      if (/취임|일성|첫\s*메시지/.test(title)) return "inauguration";
      if (/선임|임명|새\s*대표에|대표.*발탁/.test(title)) return "appointment";
    }
    return "";
  }

  function detailWords(text, companies) {
    let content = text.toLowerCase();
    for (const name of companies) {
      for (const alias of [name, ...(companyAliases[name] || []), ...(name === "동아에스티" ? ["동아st"] : [])]) {
        content = content.replaceAll(alias.toLowerCase(), " ");
      }
    }
    return new Set((content.match(/[a-z0-9가-힣][a-z0-9가-힣-]+/g) || [])
      .map((word) => word.replace(/(?:으로|에서|에게|하는|했다|한다|하며|에는|까지|부터|은|는|이|가|을|를|에|도)$/u, ""))
      .filter((word) => word.length >= 2 && !stop.has(word) && !genericIssueWords.test(word) && !/^\d+$/.test(word)));
  }

  function releasePassages(excerpt) {
    return excerpt.slice(0, 260).replace(/^[^\n.!?]{0,34}기자\s*[|｜=]\s*/, "")
      .split(/…+|\.{2,}|(?<=[.!?])\s+|[\r\n]+/u)
      .slice(0, 4).map((piece) => piece.toLowerCase().replace(/[^가-힣a-z0-9]/g, ""))
      .filter((piece) => piece.length >= 28);
  }

  function sameRelease(a, b) {
    if (a.day !== b.day || a.roundup || b.roundup || a.background || b.background ||
      !a.passages.length || !b.passages.length) return false;
    const inProgress = /(?:도입|이행|변경|신설|공개|출범|선정|시행|이전|전환|통합|중단|복구).{0,6}(?:예고|계획|예정|검토|추진|전망)/;
    const completed = /(?:도입|이행|변경|신설|공개|출범|선정|시행|이전|전환|통합|중단|복구).{0,6}(?:완료|확정|개시|시작|마쳤|했다|됐다)(?!\s*(?:예정|계획))/;
    if ((inProgress.test(a.item.title) && completed.test(b.item.title)) ||
      (inProgress.test(b.item.title) && completed.test(a.item.title))) return false;
    const sharedTitle = overlaps(a.tokens, b.tokens);
    const sharedLead = overlaps(a.leadTokens, b.leadTokens);
    const sharedAnchor = overlaps(a.sourceNames, b.sourceNames).length > 0 || overlaps(a.assetCodes, b.assetCodes).length > 0;
    if (!sharedAnchor && (sharedTitle.length < 2 || sharedTitle.length / Math.min(a.tokens.size, b.tokens.size) < 0.5)) return false;
    if (sharedLead.length < 5 || sharedLead.length / Math.min(a.leadTokens.size, b.leadTokens.size) < 0.55) return false;
    return a.passages.some((left) => b.passages.some((right) => {
      const [short, long] = left.length <= right.length ? [left, right] : [right, left];
      const span = Math.max(28, Math.ceil(short.length * 0.6));
      for (let index = 0; index + span <= short.length; index++) {
        const passage = short.slice(index, index + span);
        if (!long.includes(passage)) continue;
        const matchingAnchors = sharedTitle.filter((term) => passage.includes(term)).length;
        if (matchingAnchors >= 2 || [...a.sourceNames].some((name) => b.sourceNames.has(name) && passage.includes(name))) return true;
      }
      return false;
    }));
  }

  function describe(item, knownCompanies) {
    const title = String(item.title || "");
    const excerpt = String(item.summary || item.description || "");
    const companies = headlineCompanies(title, knownCompanies);
    const leadCompanies = companies.length ? [] : headlineCompanies(excerpt.slice(0, 140), knownCompanies);
    const event = events.find((rule) => rule[2].test(title));
    const titleHint = hints.find((rule) => rule[1].test(title));
    const excerptHint = hints.find((rule) => rule[1].test(excerpt));
    const publishedAt = String(item.published_at || item.pub_date || item.date || "").trim();
    const time = published(publishedAt);
    const day = time === null ? "" : dayKey(time);
    const clock = time !== null && /\d{1,2}:\d{2}/.test(publishedAt)
      ? new Date(time + 9 * 3600000).toISOString().slice(11, 16) : "";
    const operations = operationsEvidence(title, excerpt, companies, knownCompanies, day);
    const trial = trialPlanEvidence(title, excerpt, companies, knownCompanies, day);
    const authorization = authorizationEvidence(title, excerpt, companies, knownCompanies, day);
    const researchPolicy = day && !roundupHeadline.test(title) && !backgroundHeadline.test(title)
      ? describeResearchPolicy(title, excerpt) : null;
    const researchBudget = researchPolicy?.amount ? {
      company: "정부 연구개발", subjects: [String(researchPolicy.amount)], kind: "public-research-budget",
      date: "", authority: researchPolicy.authority, scope: "", publicationDay: true,
    } : null;
    const evidence = operations || trial || authorization || researchBudget || excerptEvidence(title, excerpt, companies, knownCompanies, day, event?.[0]);
    const category = operations ? categories[0] : trial ? categories[1] : authorization || researchPolicy ? categories[2] : (item.source_type === "official" || item.source_type === "industry") && categories.includes(item.category)
      ? item.category : categories[event?.[1] ?? titleHint?.[0] ?? excerptHint?.[0] ?? 6];
    const tokens = detailWords(title, companies);
    const link = urlKey(item.link || item.url);
    const assetCodes = new Set((title.match(/\b[A-Z]{2,}[- ]?\d{2,}[A-Z]?\b/g) || []).map((code) => code.replace(/[- ]/g, "")));
    const productNames = new Set([...(title.matchAll(/['"‘“]([가-힣A-Za-z0-9-]{3,24})['"’”]/g))]
      .map((match) => normalizeProduct(match[1].toLowerCase()))
      .filter((name) => !stop.has(name) && !genericIssueWords.test(name) && !/^\d+$/.test(name) && !companies.some((company) => company.toLowerCase() === name)));
    const phases = new Set([...(title.matchAll(/(?:임상\s*)?([1-4][ab]?)\s*상(?!품|장|승)/gi))].map((match) => match[1].toLowerCase()));
    const quarters = new Set([...(title.matchAll(/([1-4])\s*분기/g))].map((match) => match[1]));
    return {
      item, companies, leadCompany: leadCompanies.length === 1 ? leadCompanies[0] : "",
      category, event: event?.[0] || "", stage: issueStage(title, event?.[0]), evidence,
      key: link, time, day, clock, tokens, assetCodes, productNames, phases, quarters,
      sourceNames: new Set([...productNames, ...quotedProducts(excerpt.slice(0, 240), true).keys()]),
      passages: releasePassages(excerpt), roundup: roundupHeadline.test(title), background: backgroundHeadline.test(title),
      leadTokens: detailWords(excerpt.slice(0, 180), companies),
      markets: event?.[0] === "product-launch" ? launchMarkets(title) : new Set(),
      titleKey: title.toLowerCase().replace(/[^a-z0-9가-힣]/g, ""),
      search: [title, excerpt, item.ai_summary, item.key_points, item.caution, item.media, item.source,
        clock && day + " " + clock, ...companies].filter(Boolean).join(" ").toLowerCase(),
    };
  }

  function overlaps(left, right) { return [...left].filter((value) => right.has(value)); }
  function conflicts(left, right) { return left.size > 0 && right.size > 0 && overlaps(left, right).length === 0; }

  function sameEvent(a, b) {
    if (a.key && a.key === b.key) return true;
    if (a.time === null || b.time === null || Math.abs(a.time - b.time) > 72 * 3600000) return false;
    if (a.evidence && b.evidence) return sameEvidence(a, b);
    if (a.evidence?.publicationDay || b.evidence?.publicationDay) return false;
    if (a.evidence?.regulatoryTrial || b.evidence?.regulatoryTrial) return false;
    if (a.evidence?.kind === "marketing-authorization" || b.evidence?.kind === "marketing-authorization") return false;
    if (a.event && b.event && a.event !== b.event) return false;
    if (a.stage && b.stage && a.stage !== b.stage) return false;
    if (conflicts(a.assetCodes, b.assetCodes) || conflicts(a.phases, b.phases) || conflicts(a.quarters, b.quarters)) return false;
    if (conflicts(a.markets, b.markets)) return false;
    const sharedCompany = a.companies.some((company) => b.companies.includes(company));
    if (a.titleKey === b.titleKey && a.titleKey.length >= 12) return sharedCompany || a.event !== "earnings" && b.event !== "earnings";
    const aCompanies = a.companies.length ? a.companies : [a.leadCompany].filter(Boolean);
    const bCompanies = b.companies.length ? b.companies : [b.leadCompany].filter(Boolean);
    if (!aCompanies.some((company) => bCompanies.includes(company)) || a.roundup || b.roundup || a.background || b.background) return false;
    if ((a.stage === "scheduled-launch" || b.stage === "scheduled-launch") && a.stage !== b.stage) return false;
    if (conflicts(a.sourceNames, b.sourceNames)) return false;
    // Press-release copies can be recognized even before the event has a dedicated rule.
    if (sameRelease(a, b)) return true;
    if (!a.event || a.event !== b.event) return false;
    const sharedProduct = overlaps(a.productNames, b.productNames).length > 0 ||
      [...a.tokens].some((word) => b.productNames.has(normalizeProduct(word))) ||
      [...b.tokens].some((word) => a.productNames.has(normalizeProduct(word)));
    if (a.event === "product-launch" && sharedProduct) return true;
    if (conflicts(a.productNames, b.productNames) && !sharedProduct) return false;
    if (a.event === "leadership" && (!a.stage || a.stage !== b.stage)) return false;
    const sharedTitle = overlaps(a.tokens, b.tokens);
    const sharedLead = overlaps(a.leadTokens, b.leadTokens);
    const leadSimilarity = sharedLead.length / Math.max(a.leadTokens.size, b.leadTokens.size, 1);
    const titleSimilarity = sharedTitle.length / Math.max(a.tokens.size, b.tokens.size, 1);
    const sharedIdentity = sharedProduct || overlaps(a.assetCodes, b.assetCodes).length > 0;
    return (sharedIdentity || sharedTitle.length >= 2) && sharedLead.length >= 4 && leadSimilarity >= 0.5 &&
      (sharedIdentity || titleSimilarity >= 0.45);
  }


  function summaryAction(text) {
    const planning = /(?:예정|계획|검토|추진|전망|앞두)/;
    const actions = [
      ["trial-approval", /(?:임상(?:시험)?|[1-4][ab]?\s*상|\bIND\b).{0,26}(?:승인|허가)/i],
      ["trial-result", /(?:임상|[1-4][ab]?\s*상).{0,24}(?:결과|성과|중간분석|톱라인)/i],
      ["trial-start", /(?:임상|[1-4][ab]?\s*상).{0,22}(?:개시|착수|진입|첫\s*투약|환자\s*등록)/i],
      ["authorization", /품목\s*허가|시판\s*(?:허가|승인)|(?:식약처|FDA).{0,15}허가/i],
      ["recall", /(?:자진|자율|제품\s*)?회수(?:를|조치를)?\s*(?:결정|명령|실시|시작|했|에)/],
      ["launch", /출시|발매|선보(?:였|인|이|일)|시판\s*개시|판매(?:를)?\s*(?:개시|시작|한다고)/],
      ["conference", /(?:심포지엄|학술\s*(?:행사|대회)|컨퍼런스|포럼|세미나|워크숍|간담회).{0,54}(?:개최|열었|열렸|성료|진행됐|마쳤)/i],
      ["award", /수상|(?:최우수상|우수상|대상)(?:을|를)?\s*(?:받았|차지)/],
      ["contract", /계약.{0,10}(?:체결|맺었|성사|타결)|협약.{0,10}(?:체결|맺었)|업무\s*협약을?\s*맺/],
      ["adoption", /(?:플랫폼|시스템|기술|장비).{0,26}(?:도입|적용|채택)|(?:도입|공급)(?:을|이)?\s*(?:완료|개시|시작)/],
    ];
    for (const [kind, pattern] of actions) {
      const match = pattern.exec(text);
      if (!match) continue;
      const tail = text.slice(match.index + match[0].length, match.index + match[0].length + 12);
      if (/^(?:을|를)?\s*(?:신청|제출|접수)/.test(tail)) return kind + ":filed";
      if (planning.test(match[0] + tail)) return kind + ":planned";
      if (kind === "conference" && /(?:게시|사진|참석|연설|강연)(?:을|를)?\s*(?:공개|발표|했)/.test(text)) return "";
      return kind;
    }
    return "";
  }

  function summaryFacts(article) {
    const ai = String(article.item.ai_summary || "").trim();
    const title = String(article.item.title || "");
    if (article.time === null || article.roundup || article.background ||
      /(?:^|\s)外(?:\s|$)|^\[[^\]]+\]\s*(?:[가-힣A-Za-z0-9]+[·ㆍ,]\s*){2,}/.test(title)) return null;
    const raw = [title, article.item.summary || article.item.description].filter(Boolean).join(" ");
    const main = ai || raw.slice(0, 280);
    const detail = ai ? String(article.item.key_points || "").slice(0, 280) : "";
    const compact = (text) => text.toLowerCase().replace(/[^a-z0-9가-힣]/g, "");
    const source = compact(raw);
    const summary = compact(main + " " + detail);
    const quotes = [...(raw + " " + main + " " + detail).matchAll(/['"‘“]([^'"‘’“”\r\n]{3,42})['"’”]/g)]
      .map((match) => match[1].split(/[（(]/, 1)[0].trim());
    const names = quotes.flatMap((name) => {
      const product = name.match(/^([가-힣A-Za-z0-9-]{3,})\s+.{1,28}(?:앰플|점안액|캡슐|정제|크림|연고|패치|패키지)$/)?.[1];
      return product ? [compact(name), compact(product)] : [compact(name)];
    });
    const codes = [...raw.matchAll(/\b(?:NCT\d{8}|[A-Z]{2,8}[- ]?\d{3,7}[A-Z]?)\b/g)].map((match) => compact(match[0]));
    const editions = [...raw.matchAll(/(?:제\s*)?(\d{1,3})\s*회\s*((?:[가-힣A-Za-z0-9-]+\s+){0,3}(?:심포지엄|포럼|세미나|학술대회))/g)]
      .flatMap((match) => [compact(match[1] + "회" + match[2]), compact(match[2])]);
    const generic = /^(?:인공지능|이번행사|지난해|회사업무|가운데|관련내용|신제품|고객|도입|혈당|치료제|치료전략|신약개발|혁신|사업화|대표이사)$/;
    const anchors = new Set([...names, ...codes, ...editions].filter((term) => term.length >= 3 &&
      !generic.test(term) && !article.companies.some((name) => compact(name) === term) &&
      source.includes(term) && summary.includes(term)));
    const company = article.companies.length === 1 ? article.companies[0] : article.leadCompany;
    const words = new Set([...detailWords(main + " " + detail, article.companies)].filter((word) =>
      word.length >= 2 && source.includes(compact(word))));
    const action = summaryAction(main) || summaryAction(detail);
    const titleAction = summaryAction(title);
    const authority = /^(?:trial-approval|authorization)/.test(action) ? trialRegulator(title) || trialRegulator(main) : "";
    const countries = /^(?:launch|contract|trial-approval|authorization)/.test(action) ? launchMarkets(title + " " + main) : new Set();
    const numbers = new Map();
    for (const match of raw.matchAll(/(\d[\d,]*(?:\.\d+)?)\s*(억(?:\s*원)?|상|회|mg|ml)(?![가-힣a-z])/gi)) {
      const unit = match[2].toLowerCase().replace(/억\s*원/, "억");
      if (!numbers.has(unit)) numbers.set(unit, new Set());
      numbers.get(unit).add(match[1].replace(/,/g, ""));
    }
    const strengths = new Set([...quotedProducts(raw, true).values()].filter(Boolean));
    return { article, company, anchors, words, action, titleAction, authority, countries, numbers, strengths,
      hasSummary: Boolean(ai), sentence: compact(main) };
  }

  function sameSummaryEvent(a, b) {
    const left = a.article;
    const right = b.article;
    if (left.day !== right.day || (a.company && b.company && a.company !== b.company)) return false;
    if (left.evidence && right.evidence && !sameEvidence(left, right)) return false;
    if ((left.stage && right.stage && left.stage !== right.stage) ||
      conflicts(left.assetCodes, right.assetCodes) || conflicts(left.phases, right.phases) ||
      conflicts(left.quarters, right.quarters) || conflicts(left.markets, right.markets)) return false;
    if ((a.authority && b.authority && a.authority !== b.authority) || conflicts(a.countries, b.countries) ||
      conflicts(a.strengths, b.strengths)) return false;
    if ([...a.numbers].some(([unit, numbers]) => b.numbers.has(unit) && conflicts(numbers, b.numbers.get(unit)))) return false;
    if ((a.titleAction.includes(":") && b.action && a.titleAction !== b.action) ||
      (b.titleAction.includes(":") && a.action && b.titleAction !== a.action)) return false;
    const sameCompany = Boolean(a.company && a.company === b.company);
    const named = overlaps(a.anchors, b.anchors);
    const shared = overlaps(a.words, b.words);
    if (a.action && b.action && a.action !== b.action) return false;
    if (!a.hasSummary || !b.hasSummary) {
      return sameCompany && Boolean(a.action) && a.action === b.action &&
        named.some((term) => term.length >= 4 &&
          [...a.anchors, ...b.anchors].some((anchor) => anchor.length >= 6 && anchor.startsWith(term))) && shared.length >= 3;
    }
    if (a.action && a.action === b.action && named.length &&
      (sameCompany && shared.length >= 2 || named.some((term) => term.length >= 6) && shared.length >= 4)) return true;
    return sameCompany && named.length > 0 && a.sentence.length >= 28 &&
      a.sentence === b.sentence && shared.length >= 4;
  }

  function mergeSummarizedIssues(groups) {
    const merged = [];
    const candidates = new Map();
    const summarized = [];
    const unsummarized = [];
    for (const articles of groups) {
      const facts = summaryFacts(selectArticles(articles).head);
      (facts?.hasSummary ? summarized : unsummarized).push({ articles, facts });
    }
    for (const { articles, facts } of [...summarized, ...unsummarized]) {
      const keys = facts ? [facts.company, ...facts.anchors].filter(Boolean).map((term) => facts.article.day + ":" + term) : [];
      const possible = new Set(keys.flatMap((key) => candidates.get(key) || []));
      let issue = facts && [...possible].find((candidate) => candidate.facts.every((member) => sameSummaryEvent(member, facts)));
      if (!issue) {
        issue = { articles: [], facts: [] };
        merged.push(issue);
      }
      issue.articles.push(...articles);
      if (facts) issue.facts.push(facts);
      if (!issue.facts[0]?.hasSummary) continue;
      for (const key of keys) {
        const entries = candidates.get(key) || [];
        if (!entries.includes(issue)) entries.push(issue);
        candidates.set(key, entries);
      }
    }
    return merged.map((issue) => issue.articles);
  }

  function build(items, knownCompanies, useStoredIssues = true) {
    const described = items.map((item) => describe(item, knownCompanies));
    if (!useStoredIssues) completeTrialEvidence(described);
    const existingLinks = new Set(described.filter((article) => article.item.source_type !== "industry" && article.key).map((article) => article.key));
    const articles = described.filter((article) => article.item.source_type !== "industry" || !existingLinks.has(article.key))
      .sort((a, b) => (b.time ?? 0) - (a.time ?? 0));
    const groups = [];
    const stored = new Map();
    const candidates = new Map();
    const byLink = new Map();
    for (const article of articles) {
      const issue = useStoredIssues && article.item.issue_id;
      if (issue) {
        if (!stored.has(issue)) stored.set(issue, []);
        stored.get(issue).push(article);
        continue;
      }
      const keys = [article.event || article.titleKey];
      if (article.evidence) {
        const { company, kind, subjects } = article.evidence;
        keys.push(...subjects.map((subject) => `${company}:${kind}:${subject}`));
      }
      const dayCompanies = new Set([...article.companies, article.leadCompany, article.evidence?.company].filter(Boolean));
      const terms = new Set([
        ...[...article.tokens].filter((word) => word.length >= 3).slice(0, 8),
        ...[...article.leadTokens].filter((word) => word.length >= 3).slice(0, 5),
        ...article.sourceNames,
      ]);
      if (article.day) for (const company of dayCompanies) {
        keys.push(...[...terms].map((word) => `${article.day}:${company}:${word}`));
      }
      const window = 72 * 3600000;
      const sets = keys.map((key) => (candidates.get(key) || []).filter((members) =>
        article.time !== null && members[0].time !== null && members[0].time - article.time <= window));
      const active = new Set(sets.flat());
      const group = (article.key && byLink.get(article.key)) || [...active].find((members) => members.every((member) => sameEvent(member, article)));
      const members = group || [article];
      if (group) group.push(article);
      else groups.push(members);
      if (article.key) byLink.set(article.key, members);
      keys.forEach((key, index) => {
        if (!sets[index].includes(members)) sets[index].push(members);
        candidates.set(key, sets[index]);
      });
    }
    const issues = [...groups, ...stored.values()];
    return { articles, groups: items.some((item) => item.ai_summary) ? mergeSummarizedIssues(issues) : issues };
  }

  function selectArticles(members, preferredRelated = []) {
    const ranked = [...members].sort((a, b) => sourcePriority(b.item) - sourcePriority(a.item) || Number(Boolean(b.item.summary)) - Number(Boolean(a.item.summary)) ||
      (b.time ?? 0) - (a.time ?? 0) || String(a.item.id || a.key).localeCompare(String(b.item.id || b.key)));
    const representatives = ranked.filter((article) => article.item.issue_id && article.item.is_representative);
    const head = representatives.find((article) => article.item.ai_summary) || representatives[0] ||
      ranked.find((article) => article.item.ai_summary) || ranked[0];
    const outlets = new Set([outletKey(head.item)]);
    const links = new Set([head.key || head.titleKey]);
    const related = [];
    for (const article of [...preferredRelated, ...ranked]) {
      if (related.length === 5) break;
      const outlet = outletKey(article.item);
      const link = article.key || article.titleKey;
      if (article === head || outlets.has(outlet) || links.has(link)) continue;
      outlets.add(outlet);
      links.add(link);
      related.push(article);
    }
    return { head, related };
  }

  function searchClock(query) {
    const match = query.match(/^(?:(오전|오후)\s*)?(\d{1,2})(?:\s*:\s*|\s*시\s*)(\d{1,2})\s*분?$/);
    if (!match) return "";
    const [, period, hours, minutes] = match;
    const hour = period ? Number(hours) % 12 + (period === "오후" ? 12 : 0) : Number(hours);
    return String(hour).padStart(2, "0") + ":" + minutes.padStart(2, "0");
  }

  function matches(article, filters) {
    return (!filters.company || article.companies.includes(filters.company) || article.evidence?.company === filters.company) &&
      (!filters.category || article.category === filters.category) &&
      (!filters.start || article.day && article.day >= filters.start) &&
      (!filters.end || article.day && article.day <= filters.end) &&
      (filters.clock ? article.clock === filters.clock : !filters.query || article.search.includes(filters.query));
  }

  function browse(data, filters) {
    const { start, end, query } = filters;
    const articleFilters = { start, end, query, clock: searchClock(query || "") };
    return data.groups.flatMap((members) => {
      const { head, related } = selectArticles(members);
      if (!matches(head, { company: filters.company, category: filters.category })) return [];
      const headMatches = matches(head, articleFilters);
      const matchingRelated = members.filter((article) => article !== head && matches(article, articleFilters));
      if (!headMatches && !matchingRelated.length) return [];
      const openRelated = !headMatches && Boolean(query || start && start === end);
      const orderedRelated = openRelated ? selectArticles(members, matchingRelated).related : related;
      return [{ article: head, related: orderedRelated, companies: head.companies, time: head.time, openRelated }];
    }).sort((a, b) => (b.time ?? 0) - (a.time ?? 0));
  }

  return { categories, dayKey, build, browse, selectArticles, outletKey, urlKey };
}
