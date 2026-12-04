/**
 * 佐世保市議会 議事録ベースアーカイブ（一般質問・委員会・市長記者会見）シードデータ
 *
 * 佐世保市議会・佐世保市の公式公開資料をもとに作成しています。
 * 出典:
 * - させぼ市議会だより第442号（令和8年11月1日発行） https://www.city.sasebo.lg.jp/documents/13094/gikaidayori442.pdf
 * - 佐世保市議会 会議録検索システム http://ssp.kaigiroku.net/tenant/sasebo/pg/index.html
 * - 佐世保市長定例記者会見 https://www.city.sasebo.lg.jp/soumu/kouhou/mayor-movie.html
 */

import type { Database } from "@mirai-gikai/supabase";

type GeneralQuestionInsert =
  Database["public"]["Tables"]["general_questions"]["Insert"];
type CommitteeMeetingInsert =
  Database["public"]["Tables"]["committee_meetings"]["Insert"];
type CommitteeMeetingTopicInsert =
  Database["public"]["Tables"]["committee_meeting_topics"]["Insert"];
type PressConferenceInsert =
  Database["public"]["Tables"]["press_conferences"]["Insert"];
type PressConferenceItemInsert =
  Database["public"]["Tables"]["press_conference_items"]["Insert"];
type PressConferenceTurnInsert =
  Database["public"]["Tables"]["press_conference_turns"]["Insert"];

type SpeakerType = "chairperson" | "member" | "executive" | "unknown";

type Speech = {
  voiceNo: number;
  speakerLabel: string | null;
  speakerType: SpeakerType;
  text: string;
};

const DAYORI_442_URL =
  "https://www.city.sasebo.lg.jp/documents/13094/gikaidayori442.pdf";
const KAIGIROKU_URL =
  "http://ssp.kaigiroku.net/tenant/sasebo/pg/index.html";
const MAYOR_MOVIE_URL =
  "https://www.city.sasebo.lg.jp/soumu/kouhou/mayor-movie.html";

// ============================================================
// 一般質問（令和8年9月定例会・させぼ市議会だより第442号より）
// ============================================================

export function createGeneralQuestions(
  sessionIds: string[]
): GeneralQuestionInsert[] {
  const [current] = sessionIds;
  if (!current) {
    throw new Error("council sessions が1件以上必要です");
  }

  return [
    {
      council_session_id: current,
      question_type: "general",
      questioner_name: "諸國 まや",
      questioner_party: "若者議員を増やす会",
      questioner_number: 1,
      session_day: 1,
      question_order: 1,
      summary:
        "物価・宿泊費高騰の中で保護者の負担が大きい小中学校の修学旅行について、費用軽減や「子ども主役の修学旅行」への転換を質した。",
      topics: [
        {
          title: "小中学校の修学旅行、費用負担と子どもの声の反映は？",
          question_summary:
            "費用決定の透明性や定番コース見直しによる保護者負担の軽減と、子どもたちが計画に関わる修学旅行への転換について質した。",
          answer_summary:
            "市教育委員会は、平均費用は小学生約2万円・中学生約5万5,500円と説明。就学援助や積立、近隣校とのバス乗り合わせ等で負担軽減を図りつつ、班別自主研修など「子どもが主語となる学校づくり」を推進すると答弁した。",
          answerer_role: "教育委員会",
          answerer_name: null,
        },
      ],
      raw_text:
        "小中学校の修学旅行について（させぼ市議会だより第442号 P6 要旨掲載）。詳細は公式会議録・録画中継をご確認ください。",
      answer_raw_text:
        "小学生は佐賀・福岡が7割で約2万円、中学生は関西方面が多く約5万5,500円（最高6万900円）。費用点検や就学援助・バス乗り合わせ等を実施し、子どもが主語となる学校づくりを推進。",
      source_url: DAYORI_442_URL,
      publish_status: "published",
    },
    {
      council_session_id: current,
      question_type: "general",
      questioner_name: "山下 こうだい",
      questioner_party: "自民党市民会議",
      questioner_number: 2,
      session_day: 1,
      question_order: 2,
      summary:
        "佐世保商工会議所から要望書が出されたIR（統合型リゾート）再誘致について、市のスタンスと可否判断の時期を質した。",
      topics: [
        {
          title: "IR再誘致、市のスタンスと判断時期は？",
          question_summary:
            "前回の不認定で得た知見を生かし、今回の国の公募に向けた再誘致の可否をいつ判断するのか質した。",
          answer_summary:
            "市は、地元経済界の要望を真摯に受け止めつつ、「可能性の可否判断」と「今回の国の公募に応じるか」の2視点で検討しており、公募への応募については少なくとも年度内に結論を得る必要があると答弁した。",
          answerer_role: "市長",
          answerer_name: "宮島 大典",
        },
      ],
      raw_text:
        "IR誘致計画について（させぼ市議会だより第442号 P6 要旨掲載）。その他の質問：部活動での不適切指導について。",
      answer_raw_text:
        "今回の国の公募に応じるかは時間的制約からも少なくとも年度内に結論を得る必要があり、事業者や有識者から広く意見収集のうえ適切に判断する。",
      source_url: DAYORI_442_URL,
      publish_status: "published",
    },
    {
      council_session_id: current,
      question_type: "general",
      questioner_name: "永田 秀人",
      questioner_party: "市民クラブ",
      questioner_number: 3,
      session_day: 2,
      question_order: 1,
      summary:
        "公益活動を行う市民団体が活動場所を確保できるよう、市の遊休施設や更新備品の再利用・相談窓口について質した。",
      topics: [
        {
          title: "市の遊休施設や不要備品、市民団体で活用できる？",
          question_summary:
            "市民団体が市の遊休施設を利用したい場合の相談窓口と、庁内で不要になった備品を再利用するための情報発信を求めた。",
          answer_summary:
            "市は、遊休施設の相談は「させぼ市民活動交流プラザ」で受け所管部局へつなぐと回答。備品は売却・処分が基本だが、公益上必要な場合は個別相談に応じて所管部局へつなぐと答弁した。",
          answerer_role: "市当局",
          answerer_name: null,
        },
      ],
      raw_text:
        "市民団体の活動への市の支援について（させぼ市議会だより第442号 P6 要旨掲載）。",
      answer_raw_text:
        "させぼ市民活動交流プラザで相談を受け所管部局へつなぐ。備品等の再利用は例外対応のため対外発信はできないが、個別相談には適切に対応する。",
      source_url: DAYORI_442_URL,
      publish_status: "published",
    },
    {
      council_session_id: current,
      question_type: "general",
      questioner_name: "小田 徳顕",
      questioner_party: "日本共産党",
      questioner_number: 4,
      session_day: 2,
      question_order: 2,
      summary:
        "生成AIの急速な普及に伴う家庭環境による学びの格差への懸念と、学校教育での生成AI活用方針について質した。",
      topics: [
        {
          title: "生成AI時代の教育、家庭環境による格差対策は？",
          question_summary:
            "経済状況や通信環境の違いで学習の質に差が出ないか懸念を示し、利用ルールの共有と育成方針を質した。",
          answer_summary:
            "市は、Wi-Fi環境に関わらず使えるLTEモデル端末を今年度中に最新型へ更新し通信容量を20GBへ拡充するほか、保護者向けパンフレットで家庭支援を強化。AIの特性と限界を理解した主体的な活用を指導すると答弁した。",
          answerer_role: "教育委員会",
          answerer_name: null,
        },
      ],
      raw_text:
        "AI時代の教育の在り方について（させぼ市議会だより第442号 P7 要旨掲載）。",
      answer_raw_text:
        "LTEモデル端末の全数更新と通信容量20GB拡充、情報モラル啓発パンフレット配布で格差解消に努め、国のガイドラインに基づき深い学びへつなげる。",
      source_url: DAYORI_442_URL,
      publish_status: "published",
    },
    {
      council_session_id: current,
      question_type: "general",
      questioner_name: "田山 藤丸",
      questioner_party: "自民党市民会議",
      questioner_number: 5,
      session_day: 3,
      question_order: 1,
      summary:
        "相浦地区の総合グラウンド再整備や前面農用地を一体的に捉えた官民共創のまちづくりと、推進体制について質した。",
      topics: [
        {
          title: "相浦地区の総合グラウンドと周辺、一体的なまちづくりは？",
          question_summary:
            "相浦地区の多様な地域資源を生かし、総合グラウンド再整備や商業開発を一体的な成長戦略としてどう推進するか質した。",
          answer_summary:
            "市は、サウンディング調査で民間投資の可能性を確認しており、総合グラウンドと前面農用地の一体的なまちづくりも視野に企画部中心の庁内横断体制を強化し、年度内に方向性を固めると答弁した。",
          answerer_role: "市当局",
          answerer_name: null,
        },
      ],
      raw_text:
        "本市における戦略的なまちづくりについて（させぼ市議会だより第442号 P7 要旨掲載）。",
      answer_raw_text:
        "企画部中心の推進体制を強化し今年度内に方向性を固め、官民共創で佐世保市や広域都市圏の成長戦略となるよう検討を進める。",
      source_url: DAYORI_442_URL,
      publish_status: "published",
    },
  ];
}

// ============================================================
// 委員会議事録（令和8年9月定例会 常任委員会審査より）
// ============================================================

function buildSpeeches(
  chair: string,
  pairs: {
    member: string;
    question: string;
    executive: string;
    answer: string;
  }[]
): Speech[] {
  const speeches: Speech[] = [
    {
      voiceNo: 1,
      speakerLabel: `${chair}委員長`,
      speakerType: "chairperson",
      text: "ただいまから委員会を開会いたします。付託された議案について審査を行います。",
    },
  ];
  for (const pair of pairs) {
    speeches.push({
      voiceNo: speeches.length + 1,
      speakerLabel: pair.member,
      speakerType: "member",
      text: pair.question,
    });
    speeches.push({
      voiceNo: speeches.length + 1,
      speakerLabel: pair.executive,
      speakerType: "executive",
      text: pair.answer,
    });
  }
  speeches.push({
    voiceNo: speeches.length + 1,
    speakerLabel: `${chair}委員長`,
    speakerType: "chairperson",
    text: "以上で審査を終了し、採決の結果、全会一致で原案可決と決定いたしました。",
  });
  return speeches;
}

const somuSpeeches = buildSpeeches("角田隆一郎", [
  {
    member: "総務委員会 委員",
    question:
      "高規格救急自動車2台・消防ポンプ自動車2台の更新に伴い、従前の車両は中古車として売却しないのですか。",
    executive: "佐世保市（消防局）",
    answer:
      "従前の車両は解体処分を前提に金属スクラップとして売却しています。総務省消防庁の通知により、緊急自動車を模した車両によるテロ行為等への悪用を防ぐため解体を行うこととされています。",
  },
]);

const toshiSpeeches = buildSpeeches("松尾俊哉", [
  {
    member: "都市整備委員会 委員",
    question:
      "若者定住推進事業（3,190万円）の次世代ビジネスコンテストについて、開催まで準備期間が短い中、参加者の確保や集客は可能ですか。",
    executive: "佐世保市（地域未来共創部）",
    answer:
      "近隣自治体で開催される大規模マッチングイベントと連動する日程で実施するとともに、SNS広告や有識者を通じた事前スカウト等を計画的に進めます。",
  },
  {
    member: "都市整備委員会 委員",
    question:
      "所管課は職員3名という小規模な体制ですが、全国からの起業家・投資家のスカウトや大規模広報、イベント運営に対応できますか。",
    executive: "佐世保市（地域未来共創部）",
    answer:
      "他部局との協力体制を構築するとともに、学校・地域のネットワークや委託先の専門ノウハウを結集し、全庁横断の推進体制で取り組みます。",
  },
]);

const bunkyoSpeeches = buildSpeeches("佐藤文子", [
  {
    member: "文教厚生委員会 委員",
    question:
      "物価高騰対応の生活支援給付金（対象児1人1万円・5,060万円）で、0歳児から2歳児を養育する家庭を対象とした理由は何ですか。",
    executive: "佐世保市（子ども支援課）",
    answer:
      "この時期に必要な紙おむつや粉ミルクなども高騰しており、特化した家計への影響を考慮して0歳児から2歳児を対象としています。",
  },
  {
    member: "文教厚生委員会 委員",
    question:
      "支給対象基準が10月1日となっていますが、9月30日までに3歳になる子や10月2日に出生した子は対象になりますか。",
    executive: "佐世保市（子ども支援課）",
    answer:
      "令和8年10月2日以降に出生した子は対象となりませんが、令和5年4月2日以降に出生し9月30日までに3歳となる2歳児は対象となります。",
  },
]);

const keizaiSpeeches = buildSpeeches("鶴大地", [
  {
    member: "経済産業委員会 委員",
    question:
      "6〜7月の豪雨による農業用施設災害復旧事業費（1億9,106万円）について、補正予算と繰越明許費を同額で同時に計上した理由は何ですか。",
    executive: "佐世保市（農林水産部）",
    answer:
      "今回の豪雨災害では国による災害査定が通常より約1か月半遅い11月中旬〜12月中旬となる見込みで、標準工期を確保できず翌年度への繰越しが避けられないため、補正予算と同時に繰越明許費を同額計上しています。",
  },
]);

export const committeeMeetings: CommitteeMeetingInsert[] = [
  {
    committee_name: "文教厚生委員会",
    committee_slug: "bunkyo-kousei",
    meeting_date: "2026-09-16",
    title: "令和8年9月16日 文教厚生委員会（9月定例会）",
    source_id: "sasebo-bunkyo-20260916",
    source_url: KAIGIROKU_URL,
    summary:
      "0歳児から2歳児の子育て家庭に対する生活支援給付金事業費（1人1万円・5,060万円）の対象理由や基準日の扱いについて質疑が行われ、全会一致で可決された。",
    speeches: bunkyoSpeeches,
    raw_text: bunkyoSpeeches.map((s) => `○${s.speakerLabel}　${s.text}`).join("\n"),
    publish_status: "published",
  },
  {
    committee_name: "都市整備委員会",
    committee_slug: "toshi-seibi",
    meeting_date: "2026-09-15",
    title: "令和8年9月15日 都市整備委員会（9月定例会）",
    source_id: "sasebo-toshi-20260915",
    source_url: KAIGIROKU_URL,
    summary:
      "若者定住推進事業費（3,190万円）の実施体制や費用対効果について質疑が行われ、成果指標の整理や全庁横断体制を求める3項目の附帯決議を付して全会一致で可決された。",
    speeches: toshiSpeeches,
    raw_text: toshiSpeeches.map((s) => `○${s.speakerLabel}　${s.text}`).join("\n"),
    publish_status: "published",
  },
  {
    committee_name: "経済産業委員会",
    committee_slug: "keizai-sangyo",
    meeting_date: "2026-09-17",
    title: "令和8年9月17日 経済産業委員会（9月定例会）",
    source_id: "sasebo-keizai-20260917",
    source_url: KAIGIROKU_URL,
    summary:
      "6〜7月の梅雨前線豪雨で被災した農地25か所・農業用施設9か所の災害復旧事業費（1億9,106万円）と繰越明許費の同時計上について質疑が行われ、全会一致で可決された。",
    speeches: keizaiSpeeches,
    raw_text: keizaiSpeeches.map((s) => `○${s.speakerLabel}　${s.text}`).join("\n"),
    publish_status: "published",
  },
  {
    committee_name: "総務委員会",
    committee_slug: "somu",
    meeting_date: "2026-09-15",
    title: "令和8年9月15日 総務委員会（9月定例会）",
    source_id: "sasebo-somu-20260915",
    source_url: KAIGIROKU_URL,
    summary:
      "高規格救急自動車2台および消防ポンプ自動車2台の取得議案について、更新後の旧車両の処分方法（テロ悪用防止のための解体処分）が質疑され、全会一致で可決された。",
    speeches: somuSpeeches,
    raw_text: somuSpeeches.map((s) => `○${s.speakerLabel}　${s.text}`).join("\n"),
    publish_status: "published",
  },
];

export function withCommitteeIds(
  meetings: CommitteeMeetingInsert[],
  committees: { id: string; name: string }[]
): CommitteeMeetingInsert[] {
  const idByName = new Map(committees.map((c) => [c.name, c.id]));
  return meetings.map((m) => ({
    ...m,
    committee_id: idByName.get(m.committee_name) ?? null,
  }));
}

export function createCommitteeMeetingTopics(
  meetingIds: string[]
): CommitteeMeetingTopicInsert[] {
  const [bunkyoId, toshiId, keizaiId, somuId] = meetingIds;
  if (!bunkyoId || !toshiId || !keizaiId || !somuId) {
    throw new Error("committee meetings が4件必要です");
  }

  return [
    {
      meeting_id: bunkyoId,
      topic_order: 1,
      title: "0〜2歳児子育て家庭への生活支援給付金（1人1万円）",
      summary:
        "紙おむつや粉ミルクの高騰を踏まえ0〜2歳児1人1万円（5,060万円）を支給。令和5年4月2日以降出生で9月30日までに3歳となる2歳児も対象。",
      discussion_summary:
        "委員は0〜2歳児に対象を絞った理由と10月1日基準日前後の扱いを質し、市は物価高の影響と対象範囲を説明した。",
      speakers: [{ label: "文教厚生委員会 委員" }],
      start_voice_no: 2,
      end_voice_no: 5,
    },
    {
      meeting_id: toshiId,
      topic_order: 1,
      title: "若者定住推進事業（3,190万円）の実施体制と附帯決議",
      summary:
        "次世代ビジネスコンテスト等（3,190万円）を全庁横断体制で推進。成果指標の整理や費用対効果の精査を求める3項目の附帯決議を付して可決。",
      discussion_summary:
        "委員は準備期間の短さと職員3名体制での対応可能性を質し、市は近隣イベント連動や委託先ノウハウ活用による全庁横断体制を説明した。",
      speakers: [{ label: "都市整備委員会 委員" }],
      start_voice_no: 2,
      end_voice_no: 5,
    },
    {
      meeting_id: keizaiId,
      topic_order: 1,
      title: "豪雨災害の農業用施設復旧（1億9,106万円）と繰越明許費",
      summary:
        "6〜7月の豪雨で被災した農地25か所・農業用施設9か所の復旧費1億9,106万円と、国の災害査定遅れを見込んだ同額の繰越明許費を計上。",
      discussion_summary:
        "委員は補正予算と同時に繰越明許費を同額計上した理由を質し、市は国の災害査定が11月中旬〜12月中旬へずれ込む見込みのため翌年度繰越しを手当てしたと説明した。",
      speakers: [{ label: "経済産業委員会 委員" }],
      start_voice_no: 2,
      end_voice_no: 3,
    },
    {
      meeting_id: somuId,
      topic_order: 1,
      title: "高規格救急車・消防ポンプ車の更新取得と旧車両の処分",
      summary:
        "高規格救急車2台・消防ポンプ車2台を更新取得。旧車両はテロ悪用防止のため解体処分を前提に金属スクラップとして売却。",
      discussion_summary:
        "委員は更新される旧車両を中古車として売却しない理由を質し、市は総務省消防庁の通知に基づくテロ悪用防止措置であることを説明した。",
      speakers: [{ label: "総務委員会 委員" }],
      start_voice_no: 2,
      end_voice_no: 3,
    },
  ];
}

// ============================================================
// 市長定例記者会見（宮島大典市長・佐世保市公式発表より）
// ============================================================

export const pressConferences: PressConferenceInsert[] = [
  {
    slug: "2026-11-26",
    title: "佐世保市長定例記者会見（令和8年11月26日）",
    held_at: "2026-11-26",
    youtube_url: "https://www.youtube.com/@sasebocitykoho/streams",
    status: "published",
  },
  {
    slug: "2026-10-29",
    title: "佐世保市長定例記者会見（令和8年10月29日）",
    held_at: "2026-10-29",
    youtube_url: "https://www.youtube.com/@sasebocitykoho/streams",
    status: "published",
  },
  {
    slug: "2026-09-30",
    title: "佐世保市長定例記者会見（令和8年9月30日）",
    held_at: "2026-09-30",
    youtube_url: "https://www.youtube.com/@sasebocitykoho/streams",
    status: "published",
  },
];

type ItemSeed = Omit<PressConferenceItemInsert, "press_conference_id"> & {
  turns: Omit<PressConferenceTurnInsert, "press_conference_item_id">[];
};

export function createPressConferenceItems(
  conferenceIds: string[]
): { pressConferenceId: string; items: ItemSeed[] }[] {
  const [nov, oct, sep] = conferenceIds;
  if (!nov || !oct || !sep) {
    throw new Error("press conferences が3件必要です");
  }

  return [
    {
      pressConferenceId: nov,
      items: [
        {
          item_type: "announcement",
          order_index: 1,
          title: "令和8年12月定例市議会の提出議案について",
          summary:
            "総務課・財政課より、令和8年12月定例市議会に提出する補正予算や条例案の概要を発表。",
          detail: null,
          material_url: MAYOR_MOVIE_URL,
          turns: [
            {
              speaker: "executive",
              speaker_name: "宮島大典市長",
              content:
                "令和8年12月定例市議会に提出する議案および補正予算の概要について発表します。詳細は市公式サイトの会見配布資料・スライド資料およびYouTube動画をご覧ください。",
              order_index: 1,
            },
          ],
        },
        {
          item_type: "announcement",
          order_index: 2,
          title: "SASEBO若者活躍アワード2026・令和9年成人式典の開催",
          summary:
            "地域で活躍する若者を表彰する「SASEBO若者活躍アワード2026」や、令和9年成人式典、佐世保競輪「九十九島賞争奪戦」（GⅢ）の開催を発表。",
          detail: null,
          material_url: MAYOR_MOVIE_URL,
          turns: [
            {
              speaker: "executive",
              speaker_name: "宮島大典市長",
              content:
                "若者の挑戦を応援する「SASEBO若者活躍アワード2026」や令和9年成人式典、開設76周年記念佐世保競輪の開催についてお知らせします。",
              order_index: 1,
            },
          ],
        },
      ],
    },
    {
      pressConferenceId: oct,
      items: [
        {
          item_type: "announcement",
          order_index: 1,
          title: "させぼ立神近代化歴史公園オープン・子育てポータル刷新",
          summary:
            "させぼ立神近代化歴史公園のオープン、子育てポータルサイトのリニューアルと子ども未来部Instagram開設、佐世保港を舞台とした短編映画制作を発表。",
          detail: null,
          material_url: MAYOR_MOVIE_URL,
          turns: [
            {
              speaker: "executive",
              speaker_name: "宮島大典市長",
              content:
                "させぼ立神近代化歴史公園のオープンや、子育て世帯に情報を届けるポータルサイト刷新・公式Instagram開設などについて発表します。",
              order_index: 1,
            },
          ],
        },
        {
          item_type: "announcement",
          order_index: 2,
          title: "貯水状況と佐世保渇水対策本部の解散・黒島ライドシェア表彰",
          summary:
            "本市の貯水状況の回復に伴う佐世保渇水対策本部の解散、黒島地区公共ライドシェア「しおさい号」の表彰記念キャンペーンなどを発表。",
          detail: null,
          material_url: MAYOR_MOVIE_URL,
          turns: [
            {
              speaker: "executive",
              speaker_name: "宮島大典市長",
              content:
                "市民の皆様に節水のご協力をいただいた貯水状況が回復し、佐世保渇水対策本部を解散します。また黒島地区の公共ライドシェア「しおさい号」の表彰記念キャンペーンを実施します。",
              order_index: 1,
            },
          ],
        },
      ],
    },
    {
      pressConferenceId: sep,
      items: [
        {
          item_type: "announcement",
          order_index: 1,
          title: "令和7年度佐世保市決算の概要・0〜2歳児生活支援給付金",
          summary:
            "令和7年度決算の概要、0〜2歳児子育て家庭への生活支援給付金支給、敬老パス制度の検証に向けた市民意見募集、市役所窓口の受付時間変更試行と「書かない窓口」導入を発表。",
          detail: null,
          material_url: MAYOR_MOVIE_URL,
          turns: [
            {
              speaker: "executive",
              speaker_name: "宮島大典市長",
              content:
                "令和7年度佐世保市決算の概要と、9月定例会で可決された0〜2歳児子育て家庭への給付金支給、市役所での「書かない窓口」導入やLINE公式アカウントリニューアルについて発表します。",
              order_index: 1,
            },
          ],
        },
      ],
    },
  ];
}
