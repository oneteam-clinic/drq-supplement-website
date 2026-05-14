export type BlogCategory = "Research" | "Mechanism Note" | "Product Update" | "Studio Note";

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  date: string;
  readingMinutes: number;
  excerpt: string;
  body: string[];
  relatedProducts?: string[];
  citation?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "apple-procyanidin-b2-anagen",
    title: "ทำไม Dr.Q เลือก Apple Procyanidin B2 ใน Hair Vitamin",
    category: "Mechanism Note",
    date: "2024-04-22",
    readingMinutes: 6,
    excerpt:
      "ทำความเข้าใจกลไก anagen-promoting ของ procyanidin B2 จากแอปเปิล และเหตุผลที่เราใช้ใน effective-dose ไม่ใช่ระดับฉลาก",
    body: [
      "Procyanidin B2 เป็น polyphenol ที่พบในเปลือกแอปเปิล ที่ถูกศึกษาในกลุ่มผู้ที่มี androgenetic alopecia ในงานวิจัยช่วงปี 2000s ผลการศึกษาพบว่ากลุ่มที่ได้รับ procyanidin B2 มีจำนวนเส้นผมในระยะ anagen เพิ่มขึ้น และ anagen ratio ดีขึ้นในระยะ 6 เดือน",
      "Dr.Q เลือกใช้ Apple Extract ที่มาตรฐานเปอร์เซ็นต์ procyanidin B2 ที่ใกล้เคียงกับงานวิจัย — ไม่ใช่ apple powder ทั่วไปที่ใส่เพื่อโชว์ชื่อ ‘แอปเปิล’ บนฉลาก",
      "ในสูตร Hair Vitamin ตัวนี้ทำหน้าที่เป็น mechanism anchor ของ ‘Visible Growth’ pathway ทำงานคู่กับ pumpkin seed extract (DHT control) และ zinc bisglycinate (keratin synthesis co-factor)",
      "Bottom line: ถ้าคุณเห็นแอปเปิลในสูตรอาหารเสริมเส้นผม ตรวจดูว่าเป็น procyanidin B2 ที่มี % รับรองจริงไหม — ไม่ใช่แค่ apple flavor หรือ apple powder",
    ],
    relatedProducts: ["hair-vitamin"],
    citation: "Tenore et al. (2018), Takahashi et al. (1999, 2001)",
  },
  {
    slug: "drcaps-acid-survival",
    title: "Probiotic ที่ ‘ถึงลำไส้’ ไม่ใช่ probiotic ที่ ‘เยอะ’",
    category: "Research",
    date: "2024-03-14",
    readingMinutes: 5,
    excerpt:
      "งานวิจัยล่าสุดเปรียบเทียบการอยู่รอดของสายพันธุ์ probiotic ใน DRcaps™ delayed-release vs gelatin capsule ปกติ",
    body: [
      "ตัวเลข CFU บนฉลาก probiotic เป็นตัวเลขก่อนถูกย่อยในกระเพาะอาหาร ซึ่งมี pH 1.5–3.5 — เพียงพอที่จะทำลายสายพันธุ์ส่วนใหญ่ภายใน 30–60 นาที",
      "ในงานวิจัยที่ใช้ DRcaps™ (delayed-release capsule shell) พบว่าสายพันธุ์ Lactobacillus และ Bifidobacterium มี viability สูงกว่าใน intestinal phase อย่างมีนัยสำคัญ เมื่อเทียบกับ standard gelatin capsule",
      "Dr.Q Probiotic ใช้ DRcaps™ เป็น delivery layer หลัก + low-moisture stability system เพื่อรักษา viability ตั้งแต่ shelf-life จนถึงลำไส้",
      "ดังนั้น ‘CFU บนฉลาก’ ไม่ใช่ตัวชี้วัดประสิทธิภาพจริง — ‘viable CFU ที่ลำไส้’ คือสิ่งที่ควรถาม",
    ],
    relatedProducts: ["probiotic"],
    citation: "DRcaps™ technical white paper, Govender et al. (2014)",
  },
  {
    slug: "triple-complex-rationale",
    title: "Advanced Hair Serum: ทำไมต้อง 3 active complex (Redensyl/Procapil/Baicapil)",
    category: "Product Update",
    date: "2024-02-05",
    readingMinutes: 7,
    excerpt:
      "Triple Complex ไม่ใช่กิมมิก — แต่ละตัวทำงานคนละจุดใน follicle pathway",
    body: [
      "Redensyl 3% ทำงานกระตุ้น stem cell บริเวณ follicle ให้กลับสู่ growth phase — ใช้กับสภาวะที่ follicle ‘หลับ’",
      "Procapil 3% เสริม anchoring ของเส้นผมและช่วย microcirculation — แก้คนละปัญหากับ Redensyl",
      "Baicapil 1% กระตุ้นความหนาแน่นของเส้นผมและยืด anagen phase — เสริมผลของอีกสองตัว",
      "เรากำหนดความเข้มข้นที่ผู้ผลิตต้นทาง (Induchem, Lucas Meyer) ระบุว่าให้ผลในงานวิจัยของตัวเอง — ไม่ใช่ใส่ในระดับ ‘แต่งหน้าฉลาก’",
      "การรวม 3 active complex ในเซรั่มเดียวต้องคำนึงถึง stability ของ formulation ด้วย — Dr.Q ทำงานกับโรงงานที่ specialize ด้าน topical actives เพื่อให้ทั้ง 3 ตัวอยู่ร่วมกันได้โดยไม่ลดประสิทธิภาพของกันและกัน",
    ],
    relatedProducts: ["advanced-hair-serum"],
    citation: "Induchem Redensyl™, Sederma Procapil™, Lucas Meyer Baicapil™ technical sheets",
  },
  {
    slug: "effective-dose-vs-rda",
    title: "Effective dose vs RDA — ความต่างที่แบรนด์ส่วนใหญ่ไม่บอก",
    category: "Mechanism Note",
    date: "2024-01-18",
    readingMinutes: 4,
    excerpt:
      "RDA คือระดับ ‘ป้องกันการขาด’ ไม่ใช่ ‘ระดับที่ใช้กระตุ้นกลไกชีวภาพ’",
    body: [
      "Recommended Daily Allowance (RDA) ถูกออกแบบให้ population ทั่วไป ‘ไม่ขาด’ — ไม่ได้ออกแบบให้ ‘ใช้ในการ modulate pathway เฉพาะ’",
      "เช่น Vitamin D3 RDA ที่ 600–800 IU เพียงพอสำหรับการดูแลกระดูกในประชากรทั่วไป แต่งานวิจัย follicle cycling ใช้ระดับ 2000–4000 IU/day",
      "Zinc RDA 11 mg เพียงพอป้องกันการขาด แต่งานวิจัย hair pathway ใช้ระดับ 15–30 mg/day ในรูป bisglycinate (Albion)",
      "Dr.Q reference ‘ช่วง dose ที่งานวิจัยใช้จริง’ — ไม่ใช่ RDA — เป็น baseline ของ effective-dose floor",
      "นี่คือเหตุผลว่าทำไมสูตรของเราอาจมีจำนวนสารน้อยกว่า แต่ dose ของแต่ละสารมัก ‘เข้มข้นจริงในระดับที่ใช้ในงานวิจัย’",
    ],
    relatedProducts: ["hair-vitamin", "probiotic"],
    citation: "Internal formulation handbook, NIH ODS dietary supplement fact sheets",
  },
  {
    slug: "magnesium-glycinate-vs-oxide",
    title: "Magnesium glycinate vs oxide — รูปแบบที่ต่างกัน 6 เท่า",
    category: "Mechanism Note",
    date: "2024-06-04",
    readingMinutes: 5,
    excerpt:
      "ทำไม Sleep Reset ถึงใช้ magnesium bisglycinate ไม่ใช่ oxide หรือ citrate ทั่วไปในตลาด",
    body: [
      "Magnesium มีหลายรูปแบบที่ขายในตลาด — แต่ละรูปดูดซึมและทำงานต่างกันอย่างมีนัยสำคัญ",
      "Magnesium oxide ที่พบใน supplement ราคาถูก absorption ประมาณ 4–6% เท่านั้น (ส่วนใหญ่ออกร่างกายผ่านระบบขับถ่าย)",
      "Magnesium glycinate (chelate) มี bioavailability สูงกว่า ~24% และ glycine ที่จับอยู่ก็มีผลทำให้สงบเอง — ทำงานคู่กับ pathway ของการนอน",
      "Dr.Q Sleep Reset ใช้ bisglycinate (magnesium 1 + glycine 2) เพื่อ maximize absorption สำหรับ pathway ที่เกี่ยวข้องกับ GABA และ muscle relaxation",
      "Bottom line: ในการเลือก magnesium ดูที่ ‘form’ ก่อน — ไม่ใช่ ‘mg ที่ฉลาก’ เพราะ absorption ต่างกันถึง 4-6 เท่า",
    ],
    relatedProducts: ["sleep-reset"],
    citation: "Walker et al. (2003), Boyle et al. (2017)",
  },
  {
    slug: "vitamin-d3-2000iu-rationale",
    title: "ทำไม Immune Daily ใช้ Vitamin D3 ที่ 2000 IU ไม่ใช่ 600 IU",
    category: "Mechanism Note",
    date: "2024-05-21",
    readingMinutes: 4,
    excerpt:
      "RDA 600 IU ออกแบบเพื่อ ‘ไม่ขาด’ — งานวิจัย immune modulation ใช้ระดับ 2000-4000 IU",
    body: [
      "RDA สำหรับ Vitamin D3 ที่ 600 IU/day ถูกออกแบบเพื่อ ‘ป้องกันการขาด’ ในประชากรทั่วไป — เพียงพอสำหรับ bone health แต่ไม่จำเป็นพอสำหรับ immune modulation",
      "งานวิจัยที่พบ effect ต่อ T-cell function, innate immunity, และ inflammatory regulation ใช้ระดับ serum 25(OH)D ที่ 75-125 nmol/L — ระดับที่ส่วนใหญ่ต้องการ supplementation 1500-4000 IU/day",
      "Dr.Q Immune Daily ใช้ 2000 IU เป็น sweet spot ระหว่าง effectiveness และ long-term safety สำหรับการใช้ทุกวัน",
      "สาระสำคัญ: ระดับ vitamin D3 ที่ ‘ไม่ขาด’ กับระดับที่ ‘เพียงพอที่จะ modulate immune pathway’ ต่างกันมาก — ส่วนใหญ่คนไทยมีระดับต่ำกว่าที่งานวิจัยใช้",
    ],
    relatedProducts: ["immune-daily"],
    citation: "Holick (2017), Pludowski et al. (2018)",
  },
  {
    slug: "collagen-peptide-cofactors",
    title: "Collagen peptide เดี่ยว vs collagen + cofactor — ความต่างจริง",
    category: "Mechanism Note",
    date: "2024-05-08",
    readingMinutes: 6,
    excerpt:
      "งานวิจัยชี้ว่า collagen synthesis ไม่ได้ขึ้นกับ collagen ที่กินเข้าไป — แต่ขึ้นกับ cofactor ที่ครบ",
    body: [
      "Collagen peptide ที่กินเข้าไปไม่ได้ ‘ไป’ ที่ผิวโดยตรง — มันถูกย่อยเป็น amino acid และ short peptide ที่ส่งสัญญาณให้ fibroblast สร้าง collagen ใหม่",
      "ปัญหา: fibroblast ต้องการ cofactor ครบเพื่อทำงาน — โดยเฉพาะ vitamin C (สำหรับ hydroxylation), zinc (cofactor enzyme), และ copper (cross-linking)",
      "Collagen peptide เดี่ยวที่ขายเยอะในตลาดให้ amino acid pool แต่ถ้าระบบขาด cofactor — fibroblast จะไม่สามารถใช้ amino acid pool นั้นได้เต็มที่",
      "Dr.Q Daily Glow รวม collagen peptide + vitamin C ที่ effective dose + zinc bisglycinate + astaxanthin (ลด oxidative stress ที่ผิว) เพื่อให้ pathway ทำงานครบ",
      "Take-away: ดูที่ ‘สูตร’ ของ collagen — ไม่ใช่แค่ ‘mg ของ collagen’",
    ],
    relatedProducts: ["daily-glow"],
    citation: "Proksch et al. (2014), Asserin et al. (2015)",
  },
  {
    slug: "studio-note-precision-over-quantity",
    title: "Studio Note: ทำไมเราเลือก ‘เอาออก’ แทน ‘ใส่เพิ่ม’",
    category: "Studio Note",
    date: "2023-12-01",
    readingMinutes: 3,
    excerpt:
      "หลักคิดที่ทำให้ Dr.Q ออกแบบสูตรต่างจากแบรนด์อื่นในตลาด",
    body: [
      "ตลาดอาหารเสริมไทยมีแนวโน้มแข่งขันที่ ‘จำนวนสาร’ — ใส่ให้เยอะที่สุดเพื่อให้ฉลากดูคุ้ม",
      "ปัญหาคือ — สาร 30 ตัวในระดับ underdose ส่วนใหญ่ไม่เพิ่มประสิทธิภาพ แต่เพิ่มความเสี่ยง (interaction, ภาระต่อตับ/ไต ในการขับ)",
      "Dr.Q ทำตรงข้าม: เริ่มจาก mechanism ที่ต้องการแก้ → list candidate ingredients → ตัดทั้งหมดที่ evidence ต่ำกว่า moderate และ dose ที่ทำไม่ได้",
      "ผลคือสูตรมีน้อยตัว แต่ทุกตัวอยู่ใน effective-dose floor — และทุกตัวอธิบายได้ว่าอยู่เพราะอะไร",
      "เราเชื่อว่า Premium ในตลาดอาหารเสริมหมายถึง ‘ความแม่นยำ’ ไม่ใช่ ‘จำนวน’",
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getBlogPostsForProduct(productSlug: string) {
  return blogPosts.filter((p) => p.relatedProducts?.includes(productSlug));
}

export const blogCategories: BlogCategory[] = [
  "Research",
  "Mechanism Note",
  "Product Update",
  "Studio Note",
];
