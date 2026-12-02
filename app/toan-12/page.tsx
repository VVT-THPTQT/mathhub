"use client";

import React, { useState } from "react";
import Link from "next/link";

interface LessonItem {
  title: string;
  summary: string;
  driveUrl?: string;
}

interface ChapterItem {
  name: string;
  lessons: LessonItem[];
}

const chaptersHK1: ChapterItem[] = [
  {
    name: "Chương I. Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    lessons: [
      {
        title: "Bài 1. Tính đơn điệu và cực trị của hàm số",
        summary:
          "Mối liên hệ giữa dấu đạo hàm y' và tính đồng biến, nghịch biến; khái niệm cực đại, cực tiểu và điều kiện đủ để hàm số đạt cực trị.",
        driveUrl: "",
      },
      {
        title: "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
        summary:
          "Định nghĩa GTLN, GTNN của hàm số trên tập xác định hoặc trên đoạn [a; b]; phương pháp tìm trên đoạn bằng bảng biến thiên hoặc so sánh giá trị tại điểm tới hạn và hai đầu mút.",
        driveUrl: "",
      },
      {
        title: "Bài 3. Đường tiệm cận của đồ thị hàm số",
        summary:
          "Đường tiệm cận đứng (khi lim y = ±∞ khi x → x_0+ hoặc x_0-) và đường tiệm cận ngang (khi lim y = y_0 khi x → ±∞).",
        driveUrl: "",
      },
      {
        title: "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
        summary:
          "Quy trình khảo sát và vẽ đồ thị các hàm đa thức bậc ba, hàm phân thức hữu tỉ bậc nhất trên bậc nhất và bậc hai trên bậc nhất; tính đối xứng của đồ thị.",
        driveUrl: "",
      },
      {
        title: "Bài 5. Ứng dụng đạo hàm để giải quyết một số vấn đề liên quan đến thực tiễn",
        summary:
          "Dùng đạo hàm giải các bài toán tối ưu hóa chi phí, lợi nhuận, thể tích, diện tích hoặc tốc độ biến thiên trong thực tế.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương II. Vectơ và hệ trục tọa độ trong không gian",
    lessons: [
      {
        title: "Bài 6. Vectơ trong không gian",
        summary:
          "Khái niệm vectơ trong không gian, các phép cộng, trừ, nhân vectơ với một số; quy tắc hình hộp và tích vô hướng của hai vectơ trong không gian.",
        driveUrl: "",
      },
      {
        title: "Bài 7. Hệ trục tọa độ trong không gian",
        summary:
          "Hệ tọa độ Oxyz, tọa độ điểm và tọa độ vectơ; công thức trung điểm, trọng tâm và khoảng cách giữa hai điểm.",
        driveUrl: "",
      },
      {
        title: "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
        summary:
          "Biểu thức tọa độ của tổng, hiệu, tích với một số, tích vô hướng, độ dài vectơ và cosin góc giữa hai vectơ trong Oxyz.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương III. Các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm",
    lessons: [
      {
        title: "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
        summary:
          "Khoảng biến thiên R và khoảng tứ phân vị Δ_Q = Q_3 - Q_1 của mẫu số liệu ghép nhóm; ý nghĩa đo mức độ phân tán.",
        driveUrl: "",
      },
      {
        title: "Bài 10. Phương sai và độ lệch chuẩn",
        summary:
          "Công thức tính phương sai s² và độ lệch chuẩn s của mẫu số liệu ghép nhóm; ý nghĩa đánh giá sự phân tán quanh số trung bình.",
        driveUrl: "",
      },
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương IV. Nguyên hàm và tích phân",
    lessons: [
      {
        title: "Bài 11. Nguyên hàm",
        summary:
          "Khái niệm nguyên hàm, họ nguyên hàm ∫ f(x)dx = F(x) + C; bảng nguyên hàm của các hàm số sơ cấp và tính chất cơ bản.",
        driveUrl: "",
      },
      {
        title: "Bài 12. Tích phân",
        summary:
          "Định nghĩa tích phân ∫_a^b f(x)dx theo công thức Newton–Leibniz; các tính chất của tích phân.",
        driveUrl: "",
      },
      {
        title: "Bài 13. Ứng dụng hình học của tích phân",
        summary:
          "Công thức tính diện tích hình phẳng giới hạn bởi đồ thị hàm số và tính thể tích vật thể, khối tròn xoay.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương V. Phương pháp tọa độ trong không gian",
    lessons: [
      {
        title: "Bài 14. Phương trình mặt phẳng",
        summary:
          "Vectơ pháp tuyến, phương trình tổng quát của mặt phẳng Ax + By + Cz + D = 0; điều kiện song song, vuông góc và khoảng cách từ điểm đến mặt phẳng.",
        driveUrl: "",
      },
      {
        title: "Bài 15. Phương trình đường thẳng trong không gian",
        summary:
          "Vectơ chỉ phương, phương trình tham số và phương trình chính tắc của đường thẳng; vị trí tương đối giữa đường thẳng, mặt phẳng và hai đường thẳng.",
        driveUrl: "",
      },
      {
        title: "Bài 16. Công thức tính góc trong không gian",
        summary:
          "Công thức tính góc giữa hai đường thẳng, giữa đường thẳng và mặt phẳng, và giữa hai mặt phẳng bằng phương pháp tọa độ.",
        driveUrl: "",
      },
      {
        title: "Bài 17. Phương trình mặt cầu",
        summary:
          "Phương trình mặt cầu tâm I(a; b; c) bán kính R: (x - a)² + (y - b)² + (z - c)² = R² và dạng khai triển.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương VI. Xác suất có điều kiện",
    lessons: [
      {
        title: "Bài 18. Xác suất có điều kiện",
        summary:
          "Khái niệm xác suất có điều kiện P(A|B) = P(A ∩ B) / P(B) (với P(B) > 0) và sơ đồ hình cây hỗ trợ tính xác suất.",
        driveUrl: "",
      },
      {
        title: "Bài 19. Công thức xác suất toàn phần và công thức Bayes",
        summary:
          "Công thức xác suất toàn phần và công thức Bayes để cập nhật xác suất khi có thêm thông tin mới.",
        driveUrl: "",
      },
    ],
  },
];

const chaptersChuyenDe: ChapterItem[] = [
  {
    name: "Chuyên đề 1. Biến ngẫu nhiên rời rạc. Các số đặc trưng của biến ngẫu nhiên rời rạc",
    lessons: [
      {
        title: "Bài 1. Biến ngẫu nhiên rời rạc",
        summary:
          "Khái niệm biến ngẫu nhiên rời rạc, bảng phân bố xác suất và kỳ vọng, phương sai, độ lệch chuẩn.",
        driveUrl: "",
      },
      {
        title: "Bài 2. Phân bố Bernoulli và phân bố nhị thức",
        summary:
          "Phép thử Bernoulli, phân bố nhị thức B(n, p) và công thức tính xác suất, kỳ vọng, phương sai.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chuyên đề 2. Ứng dụng toán học để giải quyết một số bài toán tối ưu",
    lessons: [
      {
        title: "Bài 3. Vận dụng hệ bất phương trình bậc nhất để giải quyết một số bài toán quy hoạch tuyến tính",
        summary:
          "Xác định miền nghiệm đa giác lồi và tìm giá trị lớn nhất, nhỏ nhất của hàm mục tiêu tuyến tính tại các đỉnh.",
        driveUrl: "",
      },
      {
        title: "Bài 4. Vận dụng đạo hàm để giải quyết một số bài toán tối ưu",
        summary:
          "Mô hình hóa bài toán thực tế thành hàm số một biến và sử dụng đạo hàm tìm cực trị, GTLN, GTNN.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chuyên đề 3. Ứng dụng toán học trong một số vấn đề liên quan đến tài chính",
    lessons: [
      {
        title: "Bài 5. Tiền tệ. Lãi suất",
        summary:
          "Lãi đơn, lãi kép, chu kì tính lãi và giá trị tương lai / giá trị hiện tại của một khoản tiền.",
        driveUrl: "",
      },
      {
        title: "Bài 6. Tín dụng. Vay nợ",
        summary:
          "Các hình thức vay vốn, trả góp định kì và cách tính dư nợ, lãi suất hiệu dụng.",
        driveUrl: "",
      },
      {
        title: "Bài 7. Đầu tư tài chính. Lập kế hoạch tài chính cá nhân",
        summary:
          "So sánh phương án đầu tư, đánh giá rủi ro – lợi nhuận và lập kế hoạch chi tiêu, tiết kiệm cá nhân.",
        driveUrl: "",
      },
    ],
  },
];

export default function Toan12Page() {
  const [activeTab, setActiveTab] = useState<"HK1" | "HK2" | "CD">("HK1");
  const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

  const chapters =
    activeTab === "HK1"
      ? chaptersHK1
      : activeTab === "HK2"
      ? chaptersHK2
      : chaptersChuyenDe;

  const handleSelectLesson = (lessonKey: string) => {
    setSelectedLesson((prev) => (prev === lessonKey ? null : lessonKey));
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-800 hover:bg-gray-100"
        >
          ← Quay lại trang chủ
        </Link>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            Toán 12 – Kết nối tri thức với cuộc sống
          </h1>
          <p className="text-sm text-gray-600">
            Chọn từng bài để xem tóm tắt kiến thức trọng tâm và tài liệu tham khảo
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab("HK1");
              setSelectedLesson(null);
            }}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "HK1"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ I
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("HK2");
              setSelectedLesson(null);
            }}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "HK2"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Học kỳ II
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab("CD");
              setSelectedLesson(null);
            }}
            className={`rounded px-4 py-2 text-sm font-medium ${
              activeTab === "CD"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            Chuyên đề
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {chapters.map((chapter) => (
          <section
            key={chapter.name}
            className="rounded-lg border p-4 shadow-sm"
          >
            <h2 className="mb-3 text-lg font-semibold">{chapter.name}</h2>
            <div className="space-y-2">
              {chapter.lessons.map((lesson) => {
                const lessonKey = `${chapter.name}-${lesson.title}`;
                const isOpen = selectedLesson === lessonKey;

                return (
                  <div
                    key={lesson.title}
                    className="rounded border border-gray-200 bg-gray-50"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectLesson(lessonKey)}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium hover:bg-gray-100"
                    >
                      <span>{lesson.title}</span>
                      <span className="text-xs text-blue-600">
                        {isOpen ? "Ẩn tóm tắt" : "Xem tóm tắt"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="space-y-2 border-t border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700">
                        <p>{lesson.summary}</p>
                        {lesson.driveUrl ? (
                          <div>
                            <a
                              href={lesson.driveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-medium text-blue-600 underline hover:text-blue-800"
                            >
                              Mở tài liệu tham khảo (Drive) →
                            </a>
                          </div>
                        ) : (
                          <p className="text-xs italic text-gray-500">
                            Chưa gắn đường dẫn tài liệu tham khảo cho bài này.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}