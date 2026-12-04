/**
 * 佐世保市議会 議員マスター シードデータ
 *
 * 出典: 佐世保市議会「会派別議員名簿」・させぼ市議会だより第442号（令和8年11月1日発行）
 * https://www.city.sasebo.lg.jp/gikai/gikai/ginshokai/kaihalist.html
 */
import type { Database } from "@mirai-gikai/supabase";

type CouncilMemberInsert =
  Database["public"]["Tables"]["council_members"]["Insert"];

const OFFICIAL_LIST_URL =
  "https://www.city.sasebo.lg.jp/gikai/gikai/ginshokai/kaihalist.html";

export function createSampleCouncilMembers(
  factions: Array<{ id: string; name: string }>
): CouncilMemberInsert[] {
  const factionByName = new Map(factions.map((f) => [f.name, f.id]));

  return [
    {
      slug: "hayashi-kenji",
      name: "林 健二",
      name_kana: "はやし けんじ",
      aliases: ["林健二", "林委員"],
      district: null,
      faction_id: factionByName.get("jimin") ?? null,
      committees: ["経済産業委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 1,
    },
    {
      slug: "yamashita-koudai",
      name: "山下 こうだい",
      name_kana: "やました こうだい",
      aliases: ["山下こうだい", "山下委員"],
      district: null,
      faction_id: factionByName.get("jimin") ?? null,
      committees: ["都市整備委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 2,
    },
    {
      slug: "tayama-fujimaru",
      name: "田山 藤丸",
      name_kana: "たやま ふじまる",
      aliases: ["田山藤丸", "田山委員"],
      district: null,
      faction_id: factionByName.get("jimin") ?? null,
      committees: ["都市整備委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 3,
    },
    {
      slug: "yamashita-takayoshi",
      name: "山下 隆良",
      name_kana: "やました たかよし",
      aliases: ["山下隆良"],
      district: null,
      faction_id: factionByName.get("shimin") ?? null,
      committees: ["経済産業委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 4,
    },
    {
      slug: "nagata-hideto",
      name: "永田 秀人",
      name_kana: "ながた ひでと",
      aliases: ["永田秀人", "永田委員"],
      district: null,
      faction_id: factionByName.get("shimin") ?? null,
      committees: ["文教厚生委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 5,
    },
    {
      slug: "sato-fumiko",
      name: "佐藤 文子",
      name_kana: "さとう ふみこ",
      aliases: ["佐藤文子", "佐藤委員"],
      district: null,
      faction_id: factionByName.get("komei") ?? null,
      committees: ["文教厚生委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 6,
    },
    {
      slug: "shibata-hideki",
      name: "柴田 英樹",
      name_kana: "しばた ひでき",
      aliases: ["柴田英樹", "柴田委員"],
      district: null,
      faction_id: factionByName.get("shisei") ?? null,
      committees: ["都市整備委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 7,
    },
    {
      slug: "oda-noriaki",
      name: "小田 徳顕",
      name_kana: "おだ のりあき",
      aliases: ["小田徳顕", "小田委員"],
      district: null,
      faction_id: factionByName.get("kyosan") ?? null,
      committees: ["総務委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 8,
    },
    {
      slug: "morokuni-maya",
      name: "諸國 まや",
      name_kana: "もろくに まや",
      aliases: ["諸國まや", "諸國委員"],
      district: null,
      faction_id: factionByName.get("wakamono") ?? null,
      committees: ["文教厚生委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 9,
    },
    {
      slug: "kubo-yoto",
      name: "久保 葉人",
      name_kana: "くぼ ようと",
      aliases: ["久保葉人", "久保委員"],
      district: null,
      faction_id: factionByName.get("hafukai") ?? null,
      committees: ["文教厚生委員会"],
      term_count: null,
      official_profile_url: OFFICIAL_LIST_URL,
      external_links: {},
      is_active: true,
      sort_order: 10,
    },
  ];
}
