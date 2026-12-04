// Eğitim kataloğu (Profect_Egitim_Katalogu_v4.pptx) içeriği. Saf veri: `@/` import'u yok.

export type StageKey = "temel" | "uzmanlik" | "yoneticilik" | "ust-yonetim";

export type Stage = {
  key: StageKey;
  step: number;
  name: string;
  audience: string;
  color: string;
  /** Adım rengi üzerine yazılan metin rengi (kontrast için). */
  ink: string;
};

export const STAGES: readonly Stage[] = [
  { key: "temel", step: 1, name: "Temel", audience: "Tüm çalışanlar", color: "#1d7a66", ink: "#ffffff" },
  { key: "uzmanlik", step: 2, name: "Uzmanlık", audience: "Uzmanlar ve süreç sahipleri", color: "#3a5fdc", ink: "#ffffff" },
  { key: "yoneticilik", step: 3, name: "Yöneticilik", audience: "Yeni ve deneyimli yöneticiler", color: "#4a2a9e", ink: "#ffffff" },
  { key: "ust-yonetim", step: 4, name: "Üst Yönetim", audience: "Direktörler ve üst yöneticiler", color: "#b4541a", ink: "#ffffff" },
];

export const stageOf = (key: StageKey): Stage => STAGES.find((s) => s.key === key)!;

export type ProgramSection = { title: string; size: string; topics: readonly string[] };

export type Program = {
  slug: string;
  stage: StageKey;
  title: string;
  /** Başlığın devamı (alt başlık). */
  subtitle?: string;
  audience: string;
  stats: readonly string[];
  summary: string;
  sections: readonly ProgramSection[];
  note?: string;
};

export const PROGRAMS: readonly Program[] = [
  {
    slug: "ai-ile-dusunmek-ve-calismak",
    stage: "temel",
    title: "AI ile Düşünmek ve Çalışmak",
    audience: "Tüm çalışanlar",
    stats: ["6 bölüm", "37 modül", "Sertifikalı"],
    summary: "AI nasıl çalışır, hangi durumlarda yanılır ve günlük işimizde nasıl doğru ve güvenli kullanılır.",
    sections: [
      { title: "İnsan Zihni ve Yapay Zekâ", size: "5 modül", topics: ["Otomasyon yanlılığı", "Tahmin ve muhakeme ayrımı", "AI çağında eleştirel düşünme"] },
      { title: "AI Nasıl Çalışır", size: "5 modül", topics: ["Büyük dil modelleri", "Bağlam penceresi", "Doğru iş için doğru model"] },
      { title: "AI İçin Sınırlar ve Güvenilirlik", size: "4 modül", topics: ["Halüsinasyon ve önyargı", "Güven kalibrasyonu", "Deepfake ve sosyal mühendislik"] },
      { title: "AI ile Çalışmak", size: "13 modül", topics: ["Görev tanımı ve bağlam tasarımı", "Araştırma, analiz, yazma ve sunum", "Kişisel AI asistanı ve iş akışı"] },
      { title: "AI’a Ne Verebilirim?", size: "7 modül", topics: ["Veri sınıfları ve trafik ışığı", "KVKK, telif ve gölge AI", "EU AI Act ve ISO 42001 farkındalığı"] },
      { title: "Değişen İş ve Ben", size: "3 modül", topics: ["Sohbet robotundan ajana", "Görev düzeyinde dönüşüm", "90 günlük kişisel AI planı"] },
    ],
    note: "Diğer tüm programlar için önerilen başlangıç noktası.",
  },
  {
    slug: "stratejik-tedarik-zinciri",
    stage: "uzmanlik",
    title: "Stratejik Tedarik Zinciri",
    audience: "Satın alma ve tedarik zinciri profesyonelleri",
    stats: ["5 kurs", "42 ders", "Program sertifikası"],
    summary: "Satın almanın temellerinden yapay zekâ destekli tedarik yönetimine uzanan uzmanlık programı.",
    sections: [
      { title: "Stratejik Satın Almanın Temelleri", size: "10 ders", topics: ["İhtiyaç tanımı ve tedarikçi araştırması", "Toplam sahip olma maliyeti", "Sözleşme, risk ve etik", "ROSMA ile performans ölçümü"] },
      { title: "Stratejik Tedarikçi Yönetimi ve SRM", size: "13 ders", topics: ["Tedarikçi portföyü ve segmentasyon", "RFP ve RFQ süreci", "KPI ve tedarikçi karnesi", "Risk haritası ve ESG"] },
      { title: "Satın Alma Müzakeresi ve Oyun Teorisi", size: "4 ders", topics: ["Nash dengesi ve ihale tasarımı", "BATNA ve ilkeli müzakere", "Müzakerede davranışsal faktörler"] },
      { title: "Dijital ve Yapay Zekâ Destekli Satın Alma", size: "9 ders", topics: ["Dijital satın alma araçları", "Otomasyon ve değişim yönetimi", "Ajan tabanlı AI vaka çalışmaları"] },
      { title: "Lojistik ve Dış Ticaret Yönetimi", size: "6 ders", topics: ["Taşıma modları ve seçim kriterleri", "Incoterms, depo ve stok yönetimi", "Gümrük, YYS (AEO) ve yeşil lojistik"] },
    ],
    note: "Kurslar program olarak ya da tek tek alınabilir. Her kurs final sınavı ve sertifikayla tamamlanır.",
  },
  {
    slug: "ai-ajan-mimarisi",
    stage: "uzmanlik",
    title: "AI Ajan Mimarisi",
    subtitle: "Tasarım, Kontrol ve Güvenlik",
    audience: "Süreç sahipleri, AI şampiyonları, dijital dönüşüm, IT",
    stats: ["7 bölüm", "33 modül", "Sertifikalı"],
    summary: "Kod yazmadan bir AI ajanını doğru tanımlamak, sınırlamak ve denetlemek.",
    sections: [
      { title: "Ajan Temelleri", size: "5 modül", topics: ["Otomasyon, asistan ve ajan", "Otonomi seviyeleri", "Tasarım desenleri"] },
      { title: "Doğru Hedef ve Görev Tanımı", size: "6 modül", topics: ["Süreç önceliklendirme", "Süreci yeniden tasarlamak", "Araç erişimi ve MCP"] },
      { title: "Çoklu Ajan Sistemleri", size: "4 modül", topics: ["Orkestrasyon ve devir teslim", "MCP ve A2A", "Uçtan uca teklif süreci"] },
      { title: "İnsan Gözetimi ve Kontrol", size: "4 modül", topics: ["Onay matrisi", "İstisna ve yükseltme", "Denetim izi"] },
      { title: "Ajan Güvenliği", size: "7 modül", topics: ["Prompt injection", "En az yetki ilkesi", "Beş seviyeli güvenlik çerçevesi"] },
      { title: "Ölçme, Ölçekleme ve İşletme", size: "5 modül", topics: ["Performans ölçümü", "Pilottan üretime", "Maliyet ve model seçimi"] },
      { title: "Bitirme Projesi", size: "2 modül", topics: ["Ajan tasarım şablonu", "Kendi süreciniz için ajan tasarımı"] },
    ],
    note: "Ön koşul: AI ile Çalışmak ve Dönüşmek. Katılımcı programı kendi süreci için hazırladığı bir ajan tasarım dokümanıyla bitirir.",
  },
  {
    slug: "veri-bilgi-ve-ai-yonetisimi",
    stage: "uzmanlik",
    title: "Veri, Bilgi ve AI Yönetişimi",
    audience: "IT ve veri, uyum, hukuk, risk, kalite, bilgi güvenliği",
    stats: ["6 bölüm", "29 modül", "Sertifikalı"],
    summary: "Kurum olarak AI için veri altyapısını, kuralları ve yönetim sistemini kurmak.",
    sections: [
      { title: "AI için Veri", size: "5 modül", topics: ["AI’a hazır veri", "Ambar, göl, lakehouse, data mesh", "Veri kalitesi"] },
      { title: "Kurumsal Bilgi ve Hafıza", size: "5 modül", topics: ["Örtük ve açık bilgi", "RAG ve kalitesi", "Knowledge graph"] },
      { title: "Model ve Altyapı Kararları", size: "4 modül", topics: ["Veri nerede kalıyor?", "SLM karar çerçevesi", "Komut, RAG ya da ince ayar"] },
      { title: "Veri Yönetişimi ve Gizlilik", size: "5 modül", topics: ["Roller ve veri sınıflandırma", "KVKK ve yapay zekâ", "Veri soy ağacı"] },
      { title: "AI Yönetişimi ve Uyum", size: "7 modül", topics: ["AI envanteri ve risk sınıfları", "EU AI Act ve Türkiye çerçevesi", "ISO/IEC 42001 kurulumu"] },
      { title: "Sorumlu AI Operasyonu", size: "3 modül", topics: ["AI kullanım politikası", "Etki ve önyargı denetimi", "Olay yönetimi"] },
    ],
    note: "Ön koşul: AI ile Çalışmak ve Dönüşmek",
  },
  {
    slug: "sozlesmede-risk-yonetimi",
    stage: "uzmanlik",
    title: "Sözleşmelerde Risk Yönetimi",
    subtitle: "İmzadan Önce Kazanmak",
    audience: "Sözleşme yöneticileri, proje yönetimi, teklif, satın alma, hukuk, finans",
    stats: ["8 bölüm", "40 modül", "Sertifikalı"],
    summary: "İmzadan önce sözleşmeyi okumak, riskleri görmek ve müzakere etmek. Türk hukuku, sorumluluk esasları ve AI ile analiz.",
    sections: [
      { title: "Sözleşmenin Temelleri", size: "5 modül", topics: ["Sözleşme serbestisi ve sınırları", "Temel ilkeler ve doküman önceliği", "Türk hukuku ve diğer hukuklar"] },
      { title: "Müzakere ve Okuma", size: "5 modül", topics: ["Müzakerede yapılan hatalar", "Riskli ifadeler", "Tanımlar ve madde yapısı"] },
      { title: "Yükümlülükler ve İşin Yapılışı", size: "7 modül", topics: ["Alınmaması gereken yükümlülükler", "Fiyat, ödeme ve fiyat farkı", "Süre ve değişiklik yönetimi"] },
      { title: "Kusur ve Sorumluluk", size: "5 modül", topics: ["İhmal ve kasıt halinde sorumluluk", "Sorumluluk sınırı ve tazminat", "Dolaylı zarar ve kâr kaybı"] },
      { title: "Kötü Gün Maddeleri", size: "5 modül", topics: ["Mücbir sebep", "Fesih ve sonuçları", "Cezai şartlar"] },
      { title: "Şartname ve Teminat", size: "4 modül", topics: ["Şartnamedeki kritik ifadeler", "Teminat mektubu metni", "İade ve tazmin koşulları"] },
      { title: "AI ile Sözleşme Analizi", size: "6 modül", topics: ["Güvenilir sözleşme analizi", "Risk puanlama ve doğrulama", "Karşılaştırma ve alternatif madde"] },
      { title: "Vaka Analizleri", size: "3 modül", topics: ["Riskli madde okuması", "Cezai şart vakası", "Kendi sözleşmeniz"] },
    ],
    note: "Katılımcı programı kendi sözleşmesi için hazırladığı bir risk raporuyla bitirir. İmza sonrası uyuşmazlıklar için Claim Yönetimi programı tamamlayıcıdır.",
  },
  {
    slug: "claim-yonetimi",
    stage: "uzmanlik",
    title: "Claim Yönetimi",
    subtitle: "ve AI ile Vaka Analizi",
    audience: "Proje ve sözleşme yöneticileri, teklif, satın alma, hukuk, finans",
    stats: ["7 bölüm", "23 modül", "Sertifikalı"],
    summary: "Claim’i önlemekten hazırlamaya ve çözmeye kadar tüm süreç. AI ile doküman analizi ve gerçek vakalar.",
    sections: [
      { title: "Claim’in Temelleri", size: "3 modül", topics: ["Claim, değişiklik ve uyuşmazlık", "Sözleşme türleri ve FIDIC", "Claim’e yol açan durumlar"] },
      { title: "Önleme ve Hazırlık", size: "3 modül", topics: ["Sözleşmede riski azaltmak", "Bildirim süreleri ve hak kaybı", "Kayıt disiplini"] },
      { title: "Claim Hazırlamak", size: "4 modül", topics: ["Dayanak ve nedensellik", "Gecikme analizi yöntemleri", "Maliyet ve zarar hesabı"] },
      { title: "Karşı Taraftan Bakmak", size: "2 modül", topics: ["İşveren gözüyle değerlendirme", "Karşı claim ve mahsup"] },
      { title: "Çözüm Yolları", size: "3 modül", topics: ["Müzakere ve uzlaşma", "Uyuşmazlık kurulu ve arabuluculuk", "Tahkim ve bilirkişi"] },
      { title: "AI ile Claim Yönetimi", size: "4 modül", topics: ["Sözleşme ve yazışma taraması", "Dokümandan olay kronolojisi", "AI’ın sınırları ve gizlilik"] },
      { title: "Vaka Analizleri", size: "4 modül", topics: ["Altyapı projesinde gecikme", "Fiyat artışı talebi", "Mücbir sebep vakası"] },
    ],
    note: "Katılımcı programı kendi vakası üzerinde hazırladığı bir claim değerlendirmesiyle bitirir.",
  },
  {
    slug: "liderlik",
    stage: "yoneticilik",
    title: "Liderlik",
    subtitle: "Yöneticiliğe Geçiş ve Etkili Liderlik",
    audience: "Yeni yöneticiler, yönetici adayları, eğitim almadan yönetenler",
    stats: ["7 bölüm", "40 modül", "Sertifikalı"],
    summary: "Uzmandan yöneticiye geçişten AI ile çalışan ekibi yönetmeye kadar ekip liderliğinin tamamı.",
    sections: [
      { title: "Yöneticiliğe Geçiş", size: "5 modül", topics: ["Uzmandan yöneticiye", "İlk 90 gün", "Paydaş yönetimi"] },
      { title: "Kendini Yönetmek", size: "4 modül", topics: ["Öz farkındalık", "Duygusal zekâ", "Dayanıklılık"] },
      { title: "İletişim ve Geri Bildirim", size: "6 modül", topics: ["Birebir görüşmeler", "Davranış odaklı geri bildirim", "Zor konuşmalar"] },
      { title: "Ekibi Kurmak ve Geliştirmek", size: "12 modül", topics: ["Psikolojik güvenlik", "Durumsal liderlik ve koçluk", "Delegasyon ve motivasyon"] },
      { title: "İşi Yönetmek", size: "6 modül", topics: ["OKR ve KPI", "Kök neden analizi", "Finansal okuryazarlık"] },
      { title: "Ekibi Değişime Hazırlamak", size: "2 modül", topics: ["Değişimin insani tarafı", "Belirsizlikte liderlik"] },
      { title: "AI ile Çalışan Ekip", size: "5 modül", topics: ["İnsan ve AI görev dağılımı", "AI’ı ekipte yaygınlaştırmak", "Yönetici olarak AI kullanmak"] },
    ],
    note: "Girişteki Liderlik Check-up öz değerlendirmesi, deneyimli yöneticileri ihtiyaç duydukları modüllere yönlendirir.",
  },
  {
    slug: "strateji",
    stage: "ust-yonetim",
    title: "Strateji",
    subtitle: "Stratejik Yönetim ve AI Çağında Rekabet",
    audience: "Üst düzey yöneticiler, direktörler, strateji ve iş geliştirme",
    stats: ["7 bölüm", "40 modül", "Sertifikalı"],
    summary: "Klasik strateji çerçevelerini yapay zekânın değiştirdiği rekabet ortamıyla birleştiren üst yönetim programı.",
    sections: [
      { title: "Stratejik Düşünme", size: "5 modül", topics: ["İyi ve kötü strateji", "Sistem düşüncesi", "Vizyon ve paydaşlar"] },
      { title: "Rekabet Ortamını Anlamak", size: "6 modül", topics: ["Beş rekabet gücü", "VRIO ve kalıcı avantaj", "Yıkıcı inovasyon"] },
      { title: "Stratejik Seçimler", size: "6 modül", topics: ["Nerede oynayacağız?", "İş modeli ve platformlar", "Kaynak tahsisi"] },
      { title: "Belirsizlik ve Öngörü", size: "7 modül", topics: ["Senaryo planlama", "Premortem", "AI ile stres testi"] },
      { title: "Stratejiyi Uygulamak", size: "5 modül", topics: ["Strateji haritası", "Organizasyon tasarımı", "Kültür ve dönüşüm"] },
      { title: "AI Çağında Strateji", size: "9 modül", topics: ["AI ve değer zinciri", "Yap, al ya da ortaklık kur", "Yönetim kurulunda AI"] },
      { title: "Stratejik Yol Haritası", size: "2 modül", topics: ["Stratejik AI yol haritası", "Kişisel gelişim planı"] },
    ],
    note: "AI ile Çalışmak ve Dönüşmek önerilir. Katılımcı programı kendi birimi için bir sayfalık strateji ve AI yol haritasıyla bitirir.",
  },
  {
    slug: "dijital-donusum-ve-ai-kurumsal-olcek",
    stage: "ust-yonetim",
    title: "Dijital Dönüşümü ve AI’ı Kurumsal Ölçekte Yönetmek",
    audience: "Dönüşüm liderleri, direktörler, CIO ve CTO, iş birimi yöneticileri",
    stats: ["7 bölüm", "24 modül", "Sertifikalı"],
    summary: "En güncel danışmanlık modellerinin önerdiği altı yetkinlik üzerine kurulu, dönüşümü pilottan ölçeğe taşıyan program.",
    sections: [
      { title: "İş Odaklı Yol Haritası", size: "4 modül", topics: ["Dönüşümler neden tıkanır", "Yönetim ekibini hizalamak", "Değere göre alan seçimi"] },
      { title: "Yetenek", size: "3 modül", topics: ["İçeride olması gereken yetenek", "İşe alım ve elde tutma", "Teknik kariyer yolları"] },
      { title: "İşletim Modeli", size: "4 modül", topics: ["Çevik ekipler", "Ürün ve platform yapısı", "Ölçekte yönetim ritmi"] },
      { title: "Teknoloji", size: "4 modül", topics: ["Dağıtık teknoloji ve bulut", "DevOps ve MLOps", "Üretken AI ve teknoloji yığını"] },
      { title: "Veri", size: "3 modül", topics: ["Veri ürünleri", "Veri mimarisi ve yönetişim", "Veriyi herkes için erişilebilir kılmak"] },
      { title: "Benimseme ve Ölçekleme", size: "4 modül", topics: ["Kullanıcı benimsemesi", "Yeniden kullanılabilir çözümler", "Değer takibi ve dönüşüm ofisi"] },
      { title: "Vaka Analizleri", size: "2 modül", topics: ["Kitaptaki ve Türkiye’den vakalar", "Kendi dönüşüm yol haritanız"] },
    ],
    note: "Strateji programıyla birlikte alınabilir. Katılımcı programı kendi birimi için bir dönüşüm yol haritasıyla bitirir.",
  },
];

/** Yönetici Gelişim Serisi ("AI Çağında…"): program kartı yerine kendi yapısıyla gösterilir. */
export const SERIES = {
  slug: "ai-caginda-serisi",
  stage: "yoneticilik" as StageKey,
  title: "AI Çağında…",
  subtitle: "Yönetici Gelişim Serisi",
  audience: "Yöneticiler ve yönetici adayları",
  stats: ["Her eğitim sertifikalı"],
  summary: "Her alan eğitimi aynı üç parçadan oluşur. Böylece klasik bilgi, AI uygulaması ve gerçek vakalar bir arada öğrenilir.",
  parts: [
    { title: "Temel çerçeve", text: "Alanın klasik modelleri ve yöntemleri" },
    { title: "AI ile", text: "Araçlar, komut şablonları, ajanlar ve riskler" },
    { title: "Vaka analizleri", text: "Türkiye ve dünyadan örnekler, kendi vakanız" },
  ],
  domains: [
    { name: "Satış", text: "Değer önerisi, fırsat yönetimi, AI ile müşteri analizi" },
    { name: "İletişim", text: "Dinleme, ikna, sunum ve zor mesajlar" },
    { name: "Sözleşme Yönetimi", text: "Hazırlık, takip, AI ile madde ve risk taraması" },
    { name: "Proje Yönetimi", text: "Kapsam, zaman, maliyet ve paydaşlar" },
    { name: "Risk Yönetimi", text: "Riskleri tanımlamak, önceliklendirmek, izlemek" },
    { name: "Hedeflerle Yönetim", text: "Ekip hedefleri, OKR ve sonuç takibi" },
    { name: "Takım Çalışması", text: "Güven, iş birliği ve ortak sorumluluk" },
    { name: "Mentorluk", text: "Deneyimi aktarmak, yetenek yetiştirmek" },
    { name: "İnsan Kaynakları", text: "İşe alım, performans ve İK analitiği" },
    { name: "Pazarlama", text: "Müşteri içgörüsü, içerik ve kampanya" },
  ],
} as const;

/** Her adımın altında listelenen programlar (slayt 4: Profect ile Kariyer Yolculuğu). */
export const JOURNEY: Record<StageKey, readonly { label: string; href: string }[]> = {
  temel: [{ label: "AI ile Düşünmek ve Çalışmak", href: "#ai-ile-dusunmek-ve-calismak" }],
  uzmanlik: [
    { label: "Stratejik Tedarik Zinciri", href: "#stratejik-tedarik-zinciri" },
    { label: "AI Ajan Mimarisi", href: "#ai-ajan-mimarisi" },
    { label: "Veri, Bilgi ve AI Yönetişimi", href: "#veri-bilgi-ve-ai-yonetisimi" },
    { label: "Sözleşme ve Claim Yönetimi", href: "#sozlesmede-risk-yonetimi" },
  ],
  yoneticilik: [
    { label: "Liderlik: Yöneticiliğe Geçiş", href: "#liderlik" },
    { label: "AI Çağında… serisi: Satış, İletişim, Proje, Risk ve daha fazlası", href: "#ai-caginda-serisi" },
  ],
  "ust-yonetim": [
    { label: "Strateji: AI Çağında Rekabet", href: "#strateji" },
    { label: "Dijital Dönüşümü Kurumsal Ölçekte Yönetmek", href: "#dijital-donusum-ve-ai-kurumsal-olcek" },
  ],
};

export type UpcomingItem = { stage: StageKey; title: string; text: string };

export const UPCOMING: readonly UpcomingItem[] = [
  { stage: "temel", title: "Veri Okuryazarlığı ve Veriyle Karar Alma", text: "Veriyi okumayı, doğru KPI’ları seçmeyi ve kararları veriyle desteklemeyi öğrenin." },
  { stage: "uzmanlik", title: "Yöneticiler için Analitik ve Makine Öğrenmesi", text: "Tahmine dayalı ve yönlendirici analitiğin ne işe yaradığını ve ekiplerden ne istenmesi gerektiğini anlayın." },
  { stage: "yoneticilik", title: "Çevik ve Ürün Odaklı Çalışma Modeli", text: "Küçük ve sorumluluğu net ekiplerle ürün odaklı çalışmayı ve hızı artıran yönetim ritmini kurun." },
  { stage: "yoneticilik", title: "Benimseme ve Değişim Liderliği", text: "Yapay zekâ çözümlerinin gerçekten kullanılmasını sağlayan değişim ve kültür çalışmasını yönetin." },
  { stage: "yoneticilik", title: "Yöneticiler için Teknoloji ve AI Kasları", text: "Teknik uzman olmadan teknoloji kararlarını doğru sorularla yönetmeyi öğrenin." },
  { stage: "yoneticilik", title: "AI Çağında Yetenek Modeli ve Akademi", text: "Yeni rolleri, becerileri ve kurum içi öğrenme akademisini yapay zekâ çağına göre tasarlayın." },
  { stage: "ust-yonetim", title: "AI Pilot’tan Değere", text: "Dağınık pilotlardan, iş alanı bazlı ve ölçülebilir değer üreten programlara geçin." },
  { stage: "ust-yonetim", title: "AI-Native Organizasyon Liderliği", text: "İnsan ve AI ajanlarının birlikte çalıştığı organizasyonu ve yeni iş modellerini tasarlayın." },
  { stage: "ust-yonetim", title: "Yönetim Kurulu ve Üst Yönetim için AI", text: "Yatırım, risk ve güven başlıklarında üst yönetimi ortak bir dilde hizalayan kısa program." },
  { stage: "ust-yonetim", title: "Dönüşüm Hikâyeleri", text: "Dünyadan ve Türkiye’den dönüşüm vakalarını, neyin işe yaradığını tartışarak inceleyin." },
];

export const EXPERIENCE = [
  { icon: "home", title: "Tamamı online", text: "Kendi hızında, coğrafyadan bağımsız erişim. Seyahat ve konaklama gerekmez." },
  { icon: "chat", title: "Eğitmenlerle ücretsiz sohbet", text: "Katılımcılar sorularını ek ücret ödemeden doğrudan eğitmenlere sorar." },
  { icon: "badge", title: "Doğrulanabilir sertifika", text: "Numara veya QR kodla doğrulanır, LinkedIn’de paylaşılabilir." },
  { icon: "exam", title: "Modül ve final sınavları", text: "Her modülün sonunda sınav yapılır. Öğrenme ölçülebilir hale gelir." },
  { icon: "roles", title: "Role özel AI içerikleri", text: "Yapay zekâ uygulamaları her departmana ve role göre uyarlanır." },
  { icon: "lang", title: "Çok dilli eğitimler", text: "İçerikler birçok dile çevrilebilir, yurt dışı ekipler de katılabilir." },
  { icon: "panel", title: "Kurumsal yönetim paneli", text: "Toplu kullanıcı yükleme, ilerleme ve sınav sonuçlarının takibi." },
  { icon: "fresh", title: "Güncel içerik", text: "Yeni araçlar ve düzenlemeler geldikçe içerikler güncellenir." },
] as const;

export const MARKET = {
  lead: "Yapay zekâ işimizin her alanına girerken çalışanların ve yöneticilerin yetkinliği aynı hızda gelişmiyor.",
  problemsTitle: "Kurumların karşılaştığı sorunlar",
  problems: [
    "Kurumsal eğitimlerin çoğu online platformlarda yeterli derinlikte sunulmuyor. En güncel yaklaşımlar yer almıyor.",
    "Mevcut eğitimlerde yapay zekâ entegrasyonu ve vaka içerikleri yeterli sayıda bulunmamakta.",
    "Yüz yüze eğitimlerin fiyatları doğal olarak online eğitimlere kıyasla yüksek, bütçeler yeterli sayıda eğitim alınmasına olanak sağlamıyor.",
    "Özellikle İstanbul dışındaki şirket çalışanları için eğitimlere katılım sağlayabilmek seyahat bütçesi ve zaman ayırabilmek açısından kısıtlı.",
    "Yukarıda belirtilmiş olan nedenlerden dolayı çalışanların çoğu görevlerinde çok sınırlı eğitim alma fırsatı yakalayabiliyorlar.",
  ],
  needsTitle: "Önümüzdeki dönemin gerektirdikleri",
  needs: [
    "T.C. Sanayi ve Teknoloji Bakanlığı’nın 2026–2030 Yapay Zekâ Eylem Planı: 2 yılda 5 milyon kişiye eğitim, 10 bin ileri düzey uzman ve 100 bin uygulama profesyoneli hedefleniyor.",
    "Beceri açığı, dönüşümün en büyük engeli. İşverenlerin %63’ü böyle görüyor (WEF, 2025).",
    "EU AI Act, AB ile çalışan şirketlerden AI okuryazarlığını destekleyecek önlemler bekliyor.",
    "Ajan çağı yeni yetkinlikler istiyor. Ajanları tasarlayacak ve denetleyecek çalışanlar gerekiyor.",
    "Yöneticiler ve veri hazırlığı belirleyici. AI’ın değer üretmesi, değişimi yöneten liderlere ve güvenilir veriye bağlı.",
    "AI araçları her masada. Fark yaratan, onları doğru ve güvenli kullanma becerisi.",
  ],
} as const;

/** Slayt 3: Biz Kimiz? Fotoğraf `FOUNDERS`'tan (`n` ile eşleşir). */
export const TEAM = [
  {
    n: "01",
    name: "Tuğrul Günal",
    role: "Kurucu Ortak",
    points: [
      "University of Mainz, İşletme Fakültesi",
      "Siemens’te 36 yılı aşkın kariyer",
      "Siemens Sağlık Sektörü Ticari Direktörlüğü, Türkiye İK Direktörlüğü, Strateji (Viyana), IT ve Tedarik Zinciri Direktörlüğü",
      "PERYÖN eski Yönetim Kurulu Başkanı",
      "TEDAR Kurucu Yönetim Kurulu Başkanı, SEDEFED Başkan Yardımcısı",
      "MEF Üniversitesi Dış Danışma Kurulu üyesi",
    ],
  },
  {
    n: "02",
    name: "Kaan Tunçbilek",
    role: "Kurucu Ortak",
    points: [
      "İTÜ Endüstri Mühendisliği, INSEAD İleri Düzey Yönetim Programı",
      "Siemens’te 24 yıl, Garanti Bankası’nda 4 yıl",
      "Hızlı tren ve metro projelerinde proje yöneticiliği, Siemens Türkiye Sözleşme ve Risk yöneticiliği",
      "Son 8 yıl Siemens Dijital Dönüşüm Projeleri yöneticisi ve aynı anda New Horizons global yetenek programı yöneticisi",
      "TÜRKONFED Dijital Dönüşüm kurulu üyesi",
    ],
  },
] as const;

export const CORPORATE = {
  title: "Kurumunuz İçin Eğitim Yolu",
  lead: "Ekiplerinizin bulunduğu adımı birlikte belirleyip doğru programlarla yola çıkıyoruz.",
  steps: [
    { title: "İhtiyaç görüşmesi", text: "Hedef kitleyi, rolleri ve öncelikleri birlikte netleştiriyoruz." },
    { title: "Rol bazlı eğitim paketi", text: "Her rol için kariyer yolculuğuna uygun programları bir araya getiriyoruz." },
    { title: "Kurumsal erişim ve takip", text: "Toplu kayıt, ilerleme ve sınav sonuçları yönetim panelinden izlenir." },
  ],
  contacts: [
    { name: "Kaan Tunçbilek", email: "Kaan.tuncbilek@profect.com.tr", phone: "0 533 620 4132", tel: "+905336204132" },
    { name: "Tuğrul Günal", email: "tugrul.gunal@profect.com.tr", phone: "0 532 552 00 92", tel: "+905325520092" },
  ],
} as const;
