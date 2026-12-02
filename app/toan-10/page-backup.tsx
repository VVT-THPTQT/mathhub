
const chaptersHK1 = [
  {
    name: "Chương I. Mệnh đề và tập hợp",
    lessons: ["Mệnh đề toán học", "Tập hợp", "Các phép toán trên tập hợp"],
  },
  {
    name: "Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
    lessons: [
      "Bất phương trình bậc nhất hai ẩn",
      "Hệ bất phương trình bậc nhất hai ẩn",
    ],
  },
  {
    name: "Chương III. Hệ thức lượng trong tam giác",
    lessons: [
      "Giá trị lượng giác của góc từ 0° đến 180°",
      "Định lí côsin và định lí sin",
      "Giải tam giác và ứng dụng thực tế",
    ],
  },
  {
    name: "Chương IV. Vectơ",
    lessons: [
      "Vectơ",
      "Tổng và hiệu của hai vectơ",
      "Tích của một số với một vectơ",
      "Tích vô hướng của hai vectơ",
    ],
  },
  {
    name: "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm",
    lessons: [
      "Số gần đúng và sai số",
      "Các số đặc trưng đo xu thế trung tâm",
      "Các số đặc trưng đo độ phân tán",
    ],
  },
];

const chaptersHK2 = [
  {
    name: "Chương VI. Hàm số, đồ thị và ứng dụng",
    lessons: [
      "Hàm số và đồ thị",
      "Hàm số bậc hai",
      "Dấu của tam thức bậc hai",
      "Phương trình quy về phương trình bậc hai",
    ],
  },
  {
    name: "Chương VII. Phương pháp tọa độ trong mặt phẳng",
    lessons: [
      "Tọa độ của vectơ",
      "Đường thẳng trong mặt phẳng tọa độ",
      "Đường tròn trong mặt phẳng tọa độ",
      "Ba đường conic",
    ],
  },
  {
    name: "Chương VIII. Đại số tổ hợp",
    lessons: [
      "Quy tắc cộng và quy tắc nhân",
      "Hoán vị, chỉnh hợp và tổ hợp",
      "Nhị thức Newton",
    ],
  },
  {
    name: "Chương IX. Tính xác suất theo định nghĩa cổ điển",
    lessons: [
      "Không gian mẫu và biến cố",
      "Xác suất của biến cố",
    ],
  },
];

function Semester({
  title,
  chapters,
}: {
  title: string;
  chapters: { name: string; lessons: string[] }[];
}) {
  return (
    <section className="mt-10">
      <h2 className="mb-5 text-2xl font-black text-blue-800">{title}</h2>

      <div className="space-y-4">
        {chapters.map((chapter, index) => (
          <article
            key={chapter.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-slate-800">
              {chapter.name}
            </h3>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {chapter.lessons.map((lesson, lessonIndex) => (
                <div
                  key={lesson}
                  className="flex items-center gap-3 rounded-xl bg-blue-50 p-3 text-sm text-slate-700"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-700 text-xs font-bold text-white">
                    {lessonIndex + 1}
                  </span>
                  {lesson}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Toan10Page() {
  return (
    <main className="min-h-screen bg-slate-50">
      <header className="bg-gradient-to-r from-blue-900 to-blue-600 px-6 py-16 text-center text-white">
        <a href="/" className="text-sm font-semibold text-blue-100 hover:text-white">
          ← Trở về trang chủ MathHub
        </a>

        <div className="mt-7 text-6xl">📘</div>

        <h1 className="mt-5 text-4xl font-black">
          TOÁN HỌC LỚP 10
        </h1>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-blue-100">
          Hệ thống kiến thức, bài tập và tài liệu học tập
          theo sách Kết nối tri thức với cuộc sống.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-black text-blue-800">
            📚 Chương trình Toán 10
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Khám phá nội dung học tập theo từng học kỳ và từng chương.
          </p>
        </div>

        <Semester title="HỌC KỲ I" chapters={chaptersHK1} />
        <Semester title="HỌC KỲ II" chapters={chaptersHK2} />

        <div className="mt-12 rounded-2xl bg-blue-900 p-8 text-center text-white">
          <h2 className="text-2xl font-black">
            Học tập chủ động – Tiến bộ mỗi ngày
          </h2>
          <p className="mt-3 text-blue-100">
            MathHub đồng hành cùng bạn chinh phục môn Toán.
          </p>
          <a
            href="/"
            className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-bold text-blue-800 hover:bg-blue-50"
          >
            Về trang chủ
          </a>
        </div>
      </div>
    </main>
  );
}
