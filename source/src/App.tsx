import granite from './assets/granite.jpg';

const SERVICES = [
  'جراحة الأذن والأنف والحنجرة',
  'جراحات الرأس والرقبة',
  'تجميل الأنف',
  'أمراض عدم الاتزان',
  'علاج الجيوب الأنفية',
  'علاج الشخير',
];

const ESSAYS = [
  {
    n: '٠١',
    tag: 'SINUS',
    title: 'علاج الجيوب الأنفية',
    body: 'التهاب الجيوب يحدث كثيراً عند الأطفال ويصعب تشخيصه، وقد يتطور إلى شكل حاد أو مزمن.',
  },
  {
    n: '٠٢',
    tag: 'SNORING',
    title: 'علاج حالات الشخير',
    body: 'نحو ٤٠٪ من البالغين فوق الخمسين يشخرون بانتظام. التشخيص أولاً ثم خطة العلاج.',
  },
  {
    n: '٠٣',
    tag: 'RHINOPLASTY',
    title: 'عمليات تجميل الأنف',
    body: 'إصلاح عيوب شكل ووظيفة الأنف، ومنها تشوهات الحوادث والبروز والانحراف. يستقر شكل الأنف بعد ٦ أشهر إلى سنة.',
  },
];

function Plate() {
  return (
    <svg className="g-plate" viewBox="0 0 620 420" preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="رسم تخطيطي للجيوب الأنفية الأربعة: الجبهية والغربالية والوتدية والفكية">
      <g fill="none" stroke="#14181C" strokeLinecap="round" strokeLinejoin="round">
        <path className="g-w03" strokeDasharray="6 6" d="M190 28 V392" />
        <g className="g-wash">
          <path d="M186 54 C166 46 146 56 146 76 C146 96 164 106 178 100 C188 96 190 84 190 74 Z" />
          <path d="M194 54 C214 46 234 56 234 76 C234 96 216 106 202 100 C192 96 190 84 190 74 Z" />
          <rect x="166" y="126" width="20" height="26" rx="7" />
          <rect x="194" y="126" width="20" height="26" rx="7" />
          <rect x="166" y="160" width="20" height="26" rx="7" />
          <rect x="194" y="160" width="20" height="26" rx="7" />
          <path d="M170 250 C148 236 110 244 106 274 C102 306 128 336 158 334 C182 332 190 306 186 282 Z" />
          <path d="M210 250 C232 236 270 244 274 274 C278 306 252 336 222 334 C198 332 190 306 194 282 Z" />
        </g>
        <path className="g-w03" strokeDasharray="5 5" d="M168 200 h44 v30 h-44 z" />
        <path className="g-w1" d="M190 196 V232" />
        <g className="g-w03">
          <path d="M190 76 H470" />
          <path d="M216 158 H470" />
          <path d="M214 214 H470" />
          <path d="M252 300 H470" />
        </g>
        <g className="g-dot">
          <circle cx="470" cy="76" r="3" /><circle cx="470" cy="158" r="3" />
          <circle cx="470" cy="214" r="3" /><circle cx="470" cy="300" r="3" />
        </g>
      </g>
      <g className="g-lbl" direction="rtl">
        <text x="606" y="40" textAnchor="start" className="g-lbl-sm">منظر أمامي تخطيطي</text>
        <text x="606" y="83" textAnchor="start">الجيوب الجبهية</text>
        <text x="606" y="165" textAnchor="start">الجيوب الغربالية</text>
        <text x="606" y="221" textAnchor="start">الجيب الوتدي</text>
        <text x="606" y="307" textAnchor="start">الجيوب الفكية</text>
      </g>
    </svg>
  );
}

export function App() {
  return (
    <div className="g">
      <a className="g-skip" href="#services">تخطَّ إلى الخدمات</a>

      <header className="g-top">
        <span className="g-top-name">د. عمرو جودة شفيق</span>
        <span className="g-top-sub">أستاذ بطب عين شمس</span>
      </header>

      <section className="g-hero">
        <div className="g-hero-main">
          <p className="g-kicker">أنف · أذن · حنجرة · جراحات الرأس والرقبة</p>
          <h1 className="g-name">د. عمرو<br /><span>جودة شفيق</span></h1>
        </div>
        <div className="g-hero-side">
          <ul className="g-creds">
            <li><b>٣</b><span>تخصصات دقيقة</span></li>
            <li><b>عين شمس</b><span>أستاذ بالكلية</span></li>
            <li><b>٣</b><span>خدمات رئيسية</span></li>
          </ul>
          <a className="g-cta" href="https://wa.me/201222416594">احجز على واتساب</a>
        </div>
      </section>

      <nav className="g-index" id="services" aria-label="الخدمات">
        <ol>
          {SERVICES.map((s, i) => (
            <li key={s}>
              <span className="g-index-n">{['٠١','٠٢','٠٣','٠٤','٠٥','٠٦'][i]}</span>
              <span className="g-index-t">{s}</span>
            </li>
          ))}
        </ol>
      </nav>

      <figure className="g-band">
        <img src={granite} alt="" width={1600} height={1600} loading="lazy" decoding="async" />
        <Plate />
      </figure>
      <p className="g-cap">رسم تخطيطي مبسّط للجيوب الأنفية · الخلفية حجر جرانيت من ويكيميديا كومنز (CC0)</p>

      <section className="g-essays">
        {ESSAYS.map((e) => (
          <article className="g-essay" key={e.tag}>
            <div className="g-essay-side">
              <span className="g-essay-n">{e.n}</span>
              <span className="g-essay-tag">{e.tag}</span>
            </div>
            <div className="g-essay-body">
              <h2>{e.title}</h2>
              <p>{e.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="g-sheet">
        <h2 className="g-sheet-h">المواعيد والعنوان</h2>
        <dl>
          <div><dt>المواعيد</dt><dd>غير منشورة على الموقع القديم. اتصل للحجز.</dd></div>
          <div><dt>العنوان</dt><dd>غير منشور على الموقع القديم.</dd></div>
          <div><dt>الهاتف</dt><dd><a href="tel:01222416594" dir="ltr">0122 241 6594</a></dd></div>
          <div><dt>الحجز</dt><dd><a href="https://wa.me/201222416594">احجز على واتساب</a></dd></div>
        </dl>
      </section>

      <footer className="g-foot">
        <p>تصميم عرض غير رسمي. البيانات والصور من الموقع القديم للعيادة.</p>
      </footer>
    </div>
  );
}
