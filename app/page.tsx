
const grades = [
  {
    icon: "📘",
    name: "TOÁN 10",
    desc: "Kiến thức nền tảng và bài tập theo chương.",
    href: "/toan-10",
  },
  {
    icon: "📗",
    name: "TOÁN 11",
    desc: "Lý thuyết, chuyên đề và bài tập nâng cao.",
    href: "#tailieu",
  },
  {
    icon: "📕",
    name: "TOÁN 12",
    desc: "Ôn tập kiến thức và luyện thi tốt nghiệp THPT.",
    href: "#tailieu",
  },
];


const features = [
  {
    icon: "📝",
    name: "Kho đề thi",
    desc: "Đề kiểm tra, giữa kỳ, cuối kỳ và đáp án.",
  },
  {
    icon: "📚",
    name: "Thư viện tài liệu",
    desc: "Bài giảng, phiếu học tập và chuyên đề.",
  },
  {
    icon: "🎯",
    name: "Luyện tập trực tuyến",
    desc: "Trắc nghiệm, đúng sai và trả lời ngắn.",
  },
  {
    icon: "🧮",
    name: "Công cụ Toán học",
    desc: "Các tiện ích hỗ trợ học tập và giảng dạy.",
  },
];


export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="text-3xl font-black text-blue-800">
            ∑ MathHub
            <span className="block text-xs font-normal text-slate-500">
              THƯ VIỆN TOÁN HỌC TRỰC TUYẾN
            </span>
          </a>
          <nav className="flex flex-wrap gap-5 text-sm font-semibold">
  <a href="#" className="text-blue-700">Trang chủ</a>
  <a href="#kienthuc">Kiến thức</a>
  <a href="#tailieu">Tài liệu</a>
  <a href="#luyentap">Luyện tập</a>
</nav>
        </div>
      </header>

      <section className="bg-gradient-to-r from-blue-950 to-blue-700 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-blue-500/30 px-4 py-2 text-sm">
              NỀN TẢNG HỌC TOÁN THPT
            </span>
            <h1 className="mt-7 text-4xl font-black leading-tight md:text-6xl">
              Khám phá tri thức.
              <span className="block text-yellow-300">Chinh phục Toán học.</span>
            </h1>
            <p className="mt-6 leading-8 text-blue-100">
              Hệ thống kiến thức, tài liệu, đề thi và công cụ luyện tập
              dành cho học sinh và giáo viên Toán THPT.
            </p>
            <a href="#kienthuc" className="mt-8 inline-block rounded-xl bg-yellow-400 px-7 py-3 font-bold text-blue-950 hover:bg-yellow-300">
              Khám phá ngay →
            </a>
          </div>
          <div className="hidden rounded-3xl border border-white/20 bg-white/10 p-10 text-center md:block">
            <div className="text-9xl">📐</div>
            <p className="mt-5 text-2xl font-bold">HỌC TOÁN MỖI NGÀY</p>
            <p className="mt-3 text-blue-100">Học tập chủ động – Tiến bộ bền vững</p>
          </div>
        </div>
      </section>


      <section id="kienthuc" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="font-bold tracking-widest text-blue-700">CHƯƠNG TRÌNH THPT</p>
          <h2 className="mt-3 text-3xl font-black">Kiến thức Toán học</h2>
          <p className="mt-3 text-slate-500">Lựa chọn khối lớp để khám phá nội dung học tập.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {grades.map((grade) => (
            <article key={grade.name} className="rounded-2xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="text-5xl">{grade.icon}</div>
              <h3 className="mt-5 text-2xl font-black text-blue-800">{grade.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">{grade.desc}</p>
             <a href={grade.href} className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800">
                Xem nội dung →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="tailieu" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <p className="font-bold tracking-widest text-blue-700">TÀI NGUYÊN HỌC TẬP</p>
            <h2 className="mt-3 text-3xl font-black">Khám phá MathHub</h2>
          </div>
                    
<div id="tailieu" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
  {features.map((feature) => (
    <article
      key={feature.name}
      className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl transition group-hover:scale-110">
        {feature.icon}
      </div>

      <h3 className="mt-5 text-lg font-extrabold text-blue-800">
        {feature.name}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {feature.desc}
      </p>

      <div className="mt-5 text-sm font-bold text-blue-700">
        Khám phá ngay →
      </div>
    </article>
  ))}
</div>
        </div>
      </section>

      <section id="luyentap" className="bg-blue-50 px-6 py-16 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="text-5xl">🎯</div>
          <h2 className="mt-5 text-3xl font-black">
            Luyện tập để tiến bộ mỗi ngày
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Cùng MathHub rèn luyện tư duy, củng cố kiến thức
            và chuẩn bị tốt cho các kỳ kiểm tra.
          </p>
        </div>
      </section>
       </main>
  );
}
