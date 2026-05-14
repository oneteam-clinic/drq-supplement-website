export interface Review {
  productSlug: string;
  name: string;
  age?: number;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  useDuration?: string;
}

export const reviews: Review[] = [
  // Hair Vitamin
  {
    productSlug: "hair-vitamin",
    name: "Pim L.",
    age: 28,
    rating: 5,
    date: "2024-05-12",
    title: "ใช้ครบ 3 เดือนแล้วเริ่มเห็นจริง",
    body:
      "ทานต่อเนื่อง 3 เดือนตามที่ทีมแนะนำ — ผมร่วงตอนสระลดลงชัดเจน เส้นใหม่ที่ขึ้นรู้สึกแข็งกว่าเดิม ทานง่าย ขนาดยาเล็ก ไม่อึดอัด",
    verified: true,
    useDuration: "3 เดือน",
  },
  {
    productSlug: "hair-vitamin",
    name: "Toey K.",
    age: 35,
    rating: 5,
    date: "2024-04-20",
    title: "Dose ของ zinc กับ vitamin D3 ใช้ได้จริง",
    body:
      "พึงพอใจที่บอก dose ที่ฉลากชัด — เป็นคนซื้ออาหารเสริมจากต่างประเทศมาตลอดเพราะแบรนด์ไทยส่วนใหญ่ใส่ระดับฉลาก. ตัวนี้ dose ของ zinc bisglycinate กับ vitamin D3 อยู่ในระดับที่งานวิจัยใช้จริง",
    verified: true,
    useDuration: "5 เดือน",
  },
  {
    productSlug: "hair-vitamin",
    name: "Aim S.",
    age: 31,
    rating: 4,
    date: "2024-04-02",
    title: "ดี แต่อยากให้แพ็กเกจดี ๆ กว่านี้",
    body:
      "ทานแล้วรู้สึกผมดูดีขึ้น ในส่วนของผลถือว่าโอเค กลิ่นของ pumpkin seed extract แรงนิดหน่อยตอนแกะแคปซูล แต่ทานง่าย",
    verified: true,
    useDuration: "2 เดือน",
  },
  {
    productSlug: "hair-vitamin",
    name: "Nat T.",
    age: 42,
    rating: 5,
    date: "2024-03-28",
    title: "เป็นแบรนด์ไทยที่ list หลักฐานชัดที่สุด",
    body:
      "เป็นเภสัชกรที่อ่านฉลากของแบรนด์เยอะ — Dr.Q Hair Vitamin ระบุชนิด form ของแต่ละสาร (Albion zinc, Apple procyanidin %) ซึ่งไม่เคยเห็นในตลาดไทย ราคาเหมาะสมเทียบกับ formulation",
    verified: true,
    useDuration: "4 เดือน",
  },
  {
    productSlug: "hair-vitamin",
    name: "Mim P.",
    age: 26,
    rating: 4,
    date: "2024-03-10",
    title: "ผลค่อย ๆ มา ต้องอดทน",
    body:
      "ช่วงเดือนแรกยังไม่เห็นอะไรชัด เริ่มสังเกตได้เดือนที่ 2 ว่าผมร่วงน้อยลง ตอนนี้เริ่มเดือน 4 เห็นว่าเส้นใหม่ขึ้นเยอะกว่าก่อนใช้",
    verified: true,
    useDuration: "4 เดือน",
  },

  // Probiotic
  {
    productSlug: "probiotic",
    name: "Gun A.",
    age: 33,
    rating: 5,
    date: "2024-05-30",
    title: "DRcaps ทำให้รู้สึกแตกต่างจริง",
    body:
      "ใช้ probiotic มาหลายตัว ตัวนี้สังเกตว่า bowel movement ดีขึ้นใน ~2 สัปดาห์ ซึ่งเร็วกว่าตัวที่ใช้ก่อนหน้า น่าจะเพราะ DRcaps จริง ๆ",
    verified: true,
    useDuration: "2 เดือน",
  },
  {
    productSlug: "probiotic",
    name: "Bell V.",
    age: 29,
    rating: 5,
    date: "2024-05-15",
    title: "ทาน 1 มื้อต่อวัน ไม่ลำบาก",
    body:
      "ปกติเป็นคนท้องอืด ใช้ probiotic ตัวนี้ก่อนอาหารเช้า รู้สึกระบบดีขึ้นใน 3 สัปดาห์ ไม่ต้องแช่เย็นด้วยทำให้ใช้สะดวก",
    verified: true,
    useDuration: "6 สัปดาห์",
  },
  {
    productSlug: "probiotic",
    name: "Pat R.",
    age: 38,
    rating: 4,
    date: "2024-04-25",
    title: "ดีสำหรับการดูแลระบบ",
    body:
      "ราคาค่อนข้างสูงเทียบกับ probiotic ในตลาด แต่เข้าใจว่า DRcaps + multi-strain blend ใช้คนละ tier กับ generic capsule ทั่วไป ผลค่อนข้าง consistent",
    verified: true,
    useDuration: "3 เดือน",
  },
  {
    productSlug: "probiotic",
    name: "Joy M.",
    age: 45,
    rating: 5,
    date: "2024-04-08",
    title: "หลังกินยาฆ่าเชื้อมา ช่วยกู้ระบบได้",
    body:
      "หลังจากกินยาฆ่าเชื้อ 7 วัน ระบบขับถ่ายเปลี่ยน — ทาน Dr.Q Probiotic ต่อ 4 สัปดาห์รู้สึกระบบกลับมา balance พอใจมาก",
    verified: true,
    useDuration: "4 สัปดาห์",
  },

  // Advanced Hair Serum
  {
    productSlug: "advanced-hair-serum",
    name: "Mark D.",
    age: 36,
    rating: 5,
    date: "2024-05-18",
    title: "Triple complex ทำงานได้จริง",
    body:
      "ใช้คู่กับ Hair Vitamin มา 3 เดือน — ที่ scalp รู้สึกหนาขึ้น เห็นเส้นใหม่ขึ้นบริเวณกลางหัวที่บางลง ใช้วันละครั้งก่อนนอน ซึมไว ไม่เหนียว",
    verified: true,
    useDuration: "3 เดือน",
  },
  {
    productSlug: "advanced-hair-serum",
    name: "Sky T.",
    age: 32,
    rating: 4,
    date: "2024-04-30",
    title: "กลิ่นไม่ฉุนเหมือนตัวอื่น",
    body:
      "เคยใช้ minoxidil 5% — มีกลิ่น แอลกอฮอล์ ทำให้หนังศีรษะแห้ง Dr.Q Serum ใช้แล้วไม่แห้ง ไม่มีกลิ่น ไม่เลอะหมอน ใช้ได้ทุกวันสบาย",
    verified: true,
    useDuration: "10 สัปดาห์",
  },
  {
    productSlug: "advanced-hair-serum",
    name: "Ploy N.",
    age: 27,
    rating: 5,
    date: "2024-04-12",
    title: "Procapil 3% Redensyl 3% Baicapil 1% — concentration จริง",
    body:
      "เคยอ่านงานของ Induchem มาก่อน — Redensyl ใช้ 3% ในการศึกษา ตัวอื่นในตลาดบางตัวใส่แค่ 0.5-1% เพื่อโชว์ชื่อ Dr.Q ใช้ที่ % ที่งานวิจัยอ้างอิงระบุ",
    verified: true,
    useDuration: "8 สัปดาห์",
  },
  {
    productSlug: "advanced-hair-serum",
    name: "Boy H.",
    age: 41,
    rating: 4,
    date: "2024-03-22",
    title: "ใช้คู่ Hair Vitamin ดี",
    body:
      "ใช้คู่กันทั้งสองตัว — แนะนำให้ใช้คู่กันถ้างบเอื้อม เพราะดูแลทั้งภายในและที่ scalp",
    verified: true,
    useDuration: "3 เดือน",
  },

  // Daily Glow
  {
    productSlug: "daily-glow",
    name: "Kate W.",
    age: 34,
    rating: 5,
    date: "2024-06-15",
    title: "Cofactor ครบ ผลต่างจาก collagen เดี่ยว",
    body:
      "ใช้ collagen ตัวอื่นมาเยอะ ตัวนี้รู้สึกแตกต่างเพราะมี vitamin C + zinc + astaxanthin คู่กัน หลัง 2 เดือนผิวดูชุ่มชื่นขึ้นจริง",
    verified: true,
    useDuration: "2 เดือน",
  },
  {
    productSlug: "daily-glow",
    name: "View S.",
    age: 38,
    rating: 5,
    date: "2024-05-28",
    title: "ทานคู่กาแฟเช้าไม่ลำบาก",
    body:
      "เป็นแบบ sachet ละลายน้ำได้ — ใช้แทนน้ำเช้าก่อนกาแฟ รสไม่หวานจัด ไม่มีกลิ่นปลาเลย",
    verified: true,
    useDuration: "6 สัปดาห์",
  },
  {
    productSlug: "daily-glow",
    name: "Ann C.",
    age: 30,
    rating: 4,
    date: "2024-05-10",
    title: "ผลของ astaxanthin สังเกตได้",
    body:
      "ผิวดู brighten ขึ้น ส่วนหนึ่งน่าจะเพราะ astaxanthin (5mg) — ปกติใช้ topical vitamin C อยู่แล้ว ตัวนี้เสริมจากภายในได้ดี",
    verified: true,
    useDuration: "2 เดือน",
  },

  // Sleep Reset
  {
    productSlug: "sleep-reset",
    name: "Dr.Tee P.",
    age: 39,
    rating: 5,
    date: "2024-06-08",
    title: "Magnesium bisglycinate form ที่ถูกต้อง",
    body:
      "เป็นแพทย์ที่ใช้ supplement ส่วนตัว — ขอบคุณที่ใช้ bisglycinate form ไม่ใช่ oxide หรือ citrate. หลับเร็วขึ้น sleep depth ดีขึ้นใน week 1",
    verified: true,
    useDuration: "3 สัปดาห์",
  },
  {
    productSlug: "sleep-reset",
    name: "Aon J.",
    age: 33,
    rating: 5,
    date: "2024-05-22",
    title: "Apigenin + L-theanine ที่ effective dose",
    body:
      "ใช้แล้วรู้สึกหลับลึกกว่าเดิม Apple Watch แสดงว่า deep sleep เพิ่มจาก ~50 นาที เป็น ~80 นาที ในเดือนแรก",
    verified: true,
    useDuration: "5 สัปดาห์",
  },
  {
    productSlug: "sleep-reset",
    name: "Pao L.",
    age: 28,
    rating: 4,
    date: "2024-05-04",
    title: "ดี แต่ต้องนอนเป็นเวลา",
    body:
      "ผลค่อนข้างดี — ถ้าทาน 30 นาทีก่อนนอน + ปิดจอ จะหลับเร็วใน 15 นาที ถ้ายังเล่นมือถือก่อนนอนผลก็จะลดลง",
    verified: true,
    useDuration: "3 สัปดาห์",
  },

  // Immune Daily
  {
    productSlug: "immune-daily",
    name: "Bua K.",
    age: 31,
    rating: 5,
    date: "2024-06-20",
    title: "Vitamin D3 ที่ 2000 IU ไม่ใช่ระดับ multivitamin",
    body:
      "เป็นคน vit D ต่ำมาตลอด — ใช้ตัวนี้ 2 เดือนตรวจเลือดอีกครั้งระดับขึ้นจาก 24 ng/mL เป็น 38 ng/mL พอใจมาก",
    verified: true,
    useDuration: "2 เดือน",
  },
  {
    productSlug: "immune-daily",
    name: "Ten R.",
    age: 36,
    rating: 4,
    date: "2024-05-25",
    title: "Quercetin + zinc ทำงานคู่กัน",
    body:
      "ปกติเป็นภูมิแพ้ต้องทาน antihistamine บ่อย ทาน Dr.Q Immune Daily ที่มี quercetin แล้วรู้สึกอาการ baseline ดีขึ้น ทาน antihistamine น้อยลง",
    verified: true,
    useDuration: "5 สัปดาห์",
  },
  {
    productSlug: "immune-daily",
    name: "Joy K.",
    age: 27,
    rating: 5,
    date: "2024-05-02",
    title: "เลี่ยงป่วยช่วงเปลี่ยนฤดู",
    body:
      "ทุกปีจะเป็นหวัดช่วงเปลี่ยนฤดู ปีนี้ทาน Immune Daily ตั้งแต่ก่อน + เน้นนอน — ผ่านได้โดยไม่ป่วย",
    verified: true,
    useDuration: "3 เดือน",
  },
];

export function getReviewsForProduct(slug: string) {
  return reviews.filter((r) => r.productSlug === slug);
}

export function getReviewStats(slug: string) {
  const list = getReviewsForProduct(slug);
  if (list.length === 0)
    return { count: 0, avg: 0, distribution: [0, 0, 0, 0, 0] };
  const sum = list.reduce((s, r) => s + r.rating, 0);
  const avg = sum / list.length;
  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const c = list.filter((r) => r.rating === star).length;
    return Math.round((c / list.length) * 100);
  });
  return { count: list.length, avg: Math.round(avg * 10) / 10, distribution };
}
