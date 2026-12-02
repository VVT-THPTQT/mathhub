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
    name: "Chương I. Mệnh đề và tập hợp",
    lessons: [
      {
        title: "Bài 1. Mệnh đề",
        summary:
          "Khái niệm mệnh đề khẳng định có tính đúng hoặc sai; mệnh đề phủ định, kéo theo, tương đương; mệnh đề chứa biến và kí hiệu với mọi (∀), tồn tại (∃).",
        driveUrl: "https://drive.google.com/file/d/1P6IZMcd3aOSMw3PDuQ1U0FPLrH2D4nJn/view?usp=drive_link",
      },
      {
        title: "Bài 2. Tập hợp và các phép toán trên tập hợp",
        summary:
          "Cách mô tả tập hợp, tập hợp con, hai tập hợp bằng nhau; các phép giao, hợp, hiệu và phần bù; các tập hợp số (N, Z, Q, R) và đoạn, khoảng, nửa khoảng.",
        driveUrl: "https://drive.google.com/file/d/1RFSAfjr3KwzXV410_AsUfLaUO5VK_v0p/view?usp=drive_link",
      },
    ],
  },
  {
    name: "Chương II. Bất phương trình và hệ bất phương trình bậc nhất hai ẩn",
    lessons: [
      {
        title: "Bài 3. Bất phương trình bậc nhất hai ẩn",
        summary:
          "Dạng tổng quát ax + by ≤ c (hoặc <, >, ≥); biểu diễn miền nghiệm bằng nửa mặt phẳng trên hệ trục tọa độ Oxy.",
        driveUrl: "",
      },
      {
        title: "Bài 4. Hệ bất phương trình bậc nhất hai ẩn",
        summary:
          "Giao các miền nghiệm của từng bất phương trình bậc nhất hai ẩn; ứng dụng tìm giá trị lớn nhất, nhỏ nhất của biểu thức tuyến tính trên miền đa giác.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương III. Hệ thức lượng trong tam giác",
    lessons: [
      {
        title: "Bài 5. Giá trị lượng giác của một góc từ 0° đến 180°",
        summary:
          "Định nghĩa sin α, cos α, tan α, cot α trên nửa đường tròn đơn vị; quan hệ giữa các góc bù nhau và bảng giá trị lượng giác đặc biệt.",
        driveUrl: "",
      },
      {
        title: "Bài 6. Hệ thức lượng trong tam giác",
        summary:
          "Định lí côsin, định lí sin; các công thức tính diện tích tam giác và bán kính đường tròn nội tiếp, ngoại tiếp.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương IV. Vectơ",
    lessons: [
      {
        title: "Bài 7. Các khái niệm mở đầu",
        summary:
          "Vectơ, giá, độ dài vectơ; hai vectơ cùng phương, cùng hướng và hai vectơ bằng nhau; vectơ-không.",
        driveUrl: "",
      },
      {
        title: "Bài 8. Tổng và hiệu của hai vectơ",
        summary:
          "Quy tắc ba điểm, quy tắc hình bình hành cho phép cộng; quy tắc hiệu và tính chất trung điểm đoạn thẳng, trọng tâm tam giác.",
        driveUrl: "",
      },
      {
        title: "Bài 9. Tích của một vectơ với một số",
        summary:
          "Định nghĩa k·\overrightarrow{a}, tính chất phân phối và kết hợp; điều kiện hai vectơ cùng phương và biểu diễn vectơ theo hai vectơ không cùng phương.",
        driveUrl: "",
      },
      {
        title: "Bài 10. Vectơ trong mặt phẳng tọa độ",
        summary:
          "Tọa độ điểm và tọa độ vectơ; biểu thức tọa độ của tổng, hiệu, tích với một số, tích vô hướng và độ dài vectơ.",
        driveUrl: "",
      },
      {
        title: "Bài 11. Tích vô hướng của hai vectơ",
        summary:
          "Công thức \overrightarrow{a}·\overrightarrow{b} = |a||b|cos(a,b); điều kiện vuông góc, tính góc giữa hai vectơ và ứng dụng trong hình học, vật lí.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương V. Các số đặc trưng của mẫu số liệu không ghép nhóm",
    lessons: [
      {
        title: "Bài 12. Số gần đúng và sai số",
        summary:
          "Số gần đúng, sai số tuyệt đối, sai số tương đối, độ chính xác của số gần đúng và quy tròn số gần đúng.",
        driveUrl: "",
      },
      {
        title: "Bài 13. Các số đặc trưng đo xu thế trung tâm",
        summary:
          "Số trung bình cộng, trung vị và tứ phân vị (Q1, Q2, Q3); mốt của mẫu số liệu không ghép nhóm.",
        driveUrl: "",
      },
      {
        title: "Bài 14. Các số đặc trưng đo độ phân tán",
        summary:
          "Khoảng biến thiên, khoảng tứ phân vị (ΔQ = Q3 - Q1), phương sai và độ lệch chuẩn; nhận diện giá trị ngoại lệ.",
        driveUrl: "",
      },
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương VI. Hàm số, đồ thị và ứng dụng",
    lessons: [
      {
        title: "Bài 15. Hàm số",
        summary:
          "Khái niệm hàm số, tập xác định, đồ thị hàm số; sự biến thiên (đồng biến, nghịch biến) và tính chẵn, lẻ của hàm số.",
        driveUrl: "",
      },
      {
        title: "Bài 16. Hàm số bậc hai",
        summary:
          "Hàm số y = ax² + bx + c (a ≠ 0), đỉnh parabol, trục đối xứng, khoảng đồng biến – nghịch biến và bảng biến thiên.",
        driveUrl: "",
      },
      {
        title: "Bài 17. Dấu của tam thức bậc hai",
        summary:
          "Định lí về dấu của f(x) = ax² + bx + c dựa vào biệt thức Δ; giải bất phương trình bậc hai một ẩn.",
        driveUrl: "",
      },
      {
        title: "Bài 18. Phương trình quy về phương trình bậc hai",
        summary:
          "Giải phương trình dạng √(ax² + bx + c) = √(dx² + ex + f) và √(ax² + bx + c) = dx + e bằng cách bình phương và thử lại nghiệm.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương VII. Phương pháp tọa độ trong mặt phẳng",
    lessons: [
      {
        title: "Bài 19. Phương trình đường thẳng",
        summary:
          "Vectơ chỉ phương, vectơ pháp tuyến; phương trình tham số và phương trình tổng quát của đường thẳng.",
        driveUrl: "",
      },
      {
        title: "Bài 20. Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",
        summary:
          "Xét cắt nhau, song song, trùng nhau qua hệ phương trình; công thức tính góc giữa hai đường thẳng và khoảng cách từ điểm đến đường thẳng.",
        driveUrl: "",
      },
      {
        title: "Bài 21. Đường tròn trong mặt phẳng tọa độ",
        summary:
          "Phương trình đường tròn (x - a)² + (y - b)² = R²; phương trình tiếp tuyến tại một điểm thuộc đường tròn.",
        driveUrl: "",
      },
      {
        title: "Bài 22. Ba đường conic",
        summary:
          "Phương trình chính tắc của Elip, Hypebol và Parabol; các yếu tố đặc trưng cơ bản và bài toán thực tế.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương VIII. Đại số tổ hợp",
    lessons: [
      {
        title: "Bài 23. Quy tắc đếm",
        summary:
          "Quy tắc cộng và quy tắc nhân; sơ đồ cây và bài toán đếm số cách thực hiện hành động.",
        driveUrl: "",
      },
      {
        title: "Bài 24. Hoán vị, chỉnh hợp và tổ hợp",
        summary:
          "Công thức hoán vị Pn, chỉnh hợp A(n,k), tổ hợp C(n,k); phân biệt khi nào cần xét thứ tự và khi nào không.",
        driveUrl: "",
      },
      {
        title: "Bài 25. Nhị thức Newton",
        summary:
          "Khai triển (a + b)^n với n ≤ 5 dựa vào tam giác Pascal và công thức tổ hợp.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương IX. Tính xác suất theo định nghĩa cổ điển",
    lessons: [
      {
        title: "Bài 26. Biến cố và định nghĩa cổ điển của xác suất",
        summary:
          "Không gian mẫu Ω, biến cố, biến cố đối; công thức P(A) = n(A)/n(Ω) khi các kết quả đồng khả năng.",
        driveUrl: "",
      },
      {
        title: "Bài 27. Thực hành tính xác suất theo định nghĩa cổ điển",
        summary:
          "Vận dụng quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp để tính n(Ω) và n(A) trong các bài toán xác suất thực tế.",
        driveUrl: "",
      },
    ],
  },
];

const chaptersChuyenDe: ChapterItem[] = [
  {
    name: "Chuyên đề 1. Hệ phương trình bậc nhất ba ẩn",
    lessons: [
      {
        title: "Bài 1. Hệ phương trình bậc nhất ba ẩn",
        summary:
          "Khái niệm nghiệm (x; y; z) và phương pháp khử ẩn (Gauss) để giải hệ phương trình bậc nhất ba ẩn.",
        driveUrl: "",
      },
      {
        title: "Bài 2. Ứng dụng của hệ phương trình bậc nhất ba ẩn",
        summary:
          "Mô hình hóa bài toán kinh tế, cân bằng hóa học, chuyển động hoặc hình học bằng hệ ba phương trình bậc nhất.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chuyên đề 2. Phương pháp quy nạp toán học. Nhị thức Newton",
    lessons: [
      {
        title: "Bài 3. Phương pháp quy nạp toán học",
        summary:
          "Hai bước chứng minh mệnh đề đúng với mọi số tự nhiên n ≥ n0: kiểm tra cơ sở và giả thiết quy nạp.",
        driveUrl: "",
      },
      {
        title: "Bài 4. Nhị thức Newton",
        summary:
          "Công thức khai triển tổng quát (a + b)^n = ∑ C(n,k) a^(n-k) b^k và số hạng tổng quát.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chuyên đề 3. Ba đường conic và ứng dụng",
    lessons: [
      {
        title: "Bài 5. Elip",
        summary:
          "Định nghĩa hình học qua tổng khoảng cách đến hai tiêu điểm; tiêu cự, tâm sai và tính chất quang học.",
        driveUrl: "",
      },
      {
        title: "Bài 6. Hypebol",
        summary:
          "Định nghĩa qua hiệu khoảng cách đến hai tiêu điểm; đường tiệm cận và các bài toán định vị, thiết kế.",
        driveUrl: "",
      },
      {
        title: "Bài 7. Parabol",
        summary:
          "Định nghĩa qua tiêu điểm và đường chuẩn; ứng dụng vào gương cầu, ăng-ten, chuyển động ném.",
        driveUrl: "",
      },
      {
        title: "Bài 8. Sự thống nhất giữa ba đường conic",
        summary:
          "Khái niệm tâm sai e và đường chuẩn chung giúp thống nhất Elip (0 < e < 1), Parabol (e = 1), Hypebol (e > 1).",
        driveUrl: "",
      },
    ],
  },
];

export default function Toan10Page() {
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
            Toán 10 – Kết nối tri thức với cuộc sống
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