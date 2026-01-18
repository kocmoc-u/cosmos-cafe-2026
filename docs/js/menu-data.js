// docs/js/menu-data.js
// 増やす/減らす/文言変更はこのファイルだけでOK

window.COSMOS_MENU = [
  {
    brewerId: "pl_black_moka",
    brewerLabel: "ワルシャワで買った黒いマキネッタ",
    items: [
      { itemId: "americano", label: "AMERICANO", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "cappuccino", label: "CAPPUCCINO", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "ru_street_moka",
    brewerLabel: "モスクワの路上で買ったマキネッタ",
    items: [
      { itemId: "americano", label: "AMERICANO", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "cappuccino", label: "CAPPUCCINO", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "fr_flea_moka",
    brewerLabel: "パリの蚤の市で調達したマキネッタ",
    items: [
      { itemId: "americano", label: "AMERICANO", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "cappuccino", label: "CAPPUCCINO", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "it_alessi_moka",
    brewerLabel: "ALESSI社製マキネッタ",
    items: [
      { itemId: "americano", label: "AMERICANO", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "cappuccino", label: "CAPPUCCINO", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "tr_cezve",
    brewerLabel: "トルコの骨董イブリック",
    items: [
      { itemId: "turkish", label: "TURKISH COFFEE", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "turkish_milk", label: "WITH MILK", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "vn_phin",
    brewerLabel: "サイゴンの茶屋で買い付けたドリッパー",
    items: [
      { itemId: "vietnamese", label: "VIETNAMESE COFFEE", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "condensed", label: "WITH CONDENSED MILK", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "jp_copper_drip",
    brewerLabel: "銅製鈴張りで仕上げたドリッパー",
    items: [
      { itemId: "drip", label: "DRIP COFFEE", options: ["hotOrIced", "sugar", "milk"] },
      { itemId: "drip_milk", label: "WITH MILK", options: ["hotOrIced", "sugar", "milk"] },
    ],
  },
  {
    brewerId: "nl_copper_pot_ice",
    brewerLabel: "オランダ由来の銅ポット",
    items: [
      { itemId: "ice", label: "ICE COFFEE", options: ["sugar", "milk"] },
      { itemId: "ice_milk", label: "WITH MILK", options: ["sugar", "milk"] },
    ],
  },
];

window.findBrewer = (brewerId) => window.COSMOS_MENU.find((b) => b.brewerId === brewerId);
window.findItem = (brewer, itemId) => (brewer?.items || []).find((i) => i.itemId === itemId);
