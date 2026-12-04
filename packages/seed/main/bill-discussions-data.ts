/**
 * 佐世保市議会 議案の議論・質疑シードデータ
 *
 * 出典: させぼ市議会だより第442号（令和8年11月1日発行）P4-5「委員会の審査から」
 * https://www.city.sasebo.lg.jp/documents/13094/gikaidayori442.pdf
 */
import type { Database } from "@mirai-gikai/supabase";

type BillDiscussionInsert =
  Database["public"]["Tables"]["bill_discussions"]["Insert"];
type BillMemberStanceInsert =
  Database["public"]["Tables"]["bill_member_stances"]["Insert"];

export const SAMPLE_BILL_DISCUSSION_SUMMARY =
  "令和8年度一般会計補正予算（第4号）の委員会審査では、0〜2歳児子育て家庭への生活支援給付金（1人1万円）の対象基準日や、若者定住推進事業（次世代ビジネスコンテスト等・3,190万円）の実施体制・費用対効果、豪雨災害による農業用施設復旧の繰越明許費などが議論されました。都市整備委員会からは効果検証と全庁横断体制を求める附帯決議が付され、全会一致で可決されました。";

export function createSampleBillDiscussions(
  billId: string,
  memberIds: string[]
): BillDiscussionInsert[] {
  return [
    {
      bill_id: billId,
      session_label: "文教厚生委員会（令和8年9月定例会）",
      meeting_date: "2026-09-16",
      speaker_name: "文教厚生委員会 委員",
      speaker_role: "member",
      faction_name: null,
      member_id: memberIds[5] ?? null,
      content:
        "今回は0歳児から2歳児を養育している家庭を生活支援給付金（対象児1人につき1万円）の対象とした理由は何ですか。また、支給対象基準日（10月1日）の前後で出生・3歳となる子どもの扱いはどうなりますか。",
      sort_order: 1,
    },
    {
      bill_id: billId,
      session_label: "文教厚生委員会（令和8年9月定例会）",
      meeting_date: "2026-09-16",
      speaker_name: "佐世保市（子ども支援課）",
      speaker_role: "executive",
      faction_name: null,
      member_id: null,
      content:
        "この時期に必要な紙おむつや粉ミルクなどの高騰による影響を考慮し、0歳児から2歳児を対象としています。令和8年10月2日以降に出生した子は対象外ですが、令和5年4月2日以降に出生し9月30日までに3歳となる2歳児は対象となります。",
      sort_order: 2,
    },
    {
      bill_id: billId,
      session_label: "都市整備委員会（令和8年9月定例会）",
      meeting_date: "2026-09-15",
      speaker_name: "都市整備委員会 委員",
      speaker_role: "member",
      faction_name: null,
      member_id: memberIds[6] ?? null,
      content:
        "若者定住推進事業（3,190万円）の次世代ビジネスコンテストについて、開催まで準備期間が短い中、職員3名の体制で全国からの起業家・投資家のスカウトや広報・運営は可能ですか。",
      sort_order: 3,
    },
    {
      bill_id: billId,
      session_label: "都市整備委員会（令和8年9月定例会）",
      meeting_date: "2026-09-15",
      speaker_name: "佐世保市（地域未来共創部）",
      speaker_role: "executive",
      faction_name: null,
      member_id: null,
      content:
        "近隣自治体での大規模マッチングイベントと連動する日程で開催するとともに、SNS広告や有識者を通じた事前スカウトを実施します。他部局や学校・地域ネットワーク、委託先のノウハウを結集し、全庁横断体制で取り組みます。",
      sort_order: 4,
    },
  ];
}

export function createSampleBillMemberStances(
  billId: string,
  memberIds: string[]
): BillMemberStanceInsert[] {
  const stances: BillMemberStanceInsert[] = [];
  if (memberIds[0]) {
    stances.push({
      bill_id: billId,
      member_id: memberIds[0],
      stance: "for",
      comment: "全会一致で原案可決（令和8年9月25日）。",
    });
  }
  if (memberIds[5]) {
    stances.push({
      bill_id: billId,
      member_id: memberIds[5],
      stance: "for",
      comment: "全会一致で原案可決（令和8年9月25日）。",
    });
  }
  if (memberIds[8]) {
    stances.push({
      bill_id: billId,
      member_id: memberIds[8],
      stance: "for",
      comment: "全会一致で原案可決（令和8年9月25日）。",
    });
  }
  return stances;
}
