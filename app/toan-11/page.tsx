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
    name: "Chương I. Hàm số lượng giác và phương trình lượng giác",
    lessons: [
      {
        title: "Bài 1. Giá trị lượng giác của góc lượng giác",
        summary:
          "Khái niệm góc lượng giác, số đo góc lượng giác (độ và rađian), đường tròn lượng giác và các giá trị lượng giác sin α, cos α, tan α, cot α.",
        driveUrl: "",
      },
      {
        title: "Bài 2. Công thức lượng giác",
        summary:
          "Công thức cộng, công thức nhân đôi, công thức biến đổi tích thành tổng và biến đổi tổng thành tích.",
        driveUrl: "",
      },
      {
        title: "Bài 3. Hàm số lượng giác",
        summary:
          "Tập xác định, tính tuần hoàn, tính chẵn lẻ, tập giá trị và đồ thị của các hàm số y = sin x, y = cos x, y = tan x, y = cot x.",
        driveUrl: "",
      },
      {
        title: "Bài 4. Phương trình lượng giác cơ bản",
        summary:
          "Công thức nghiệm của các phương trình sin x = a, cos x = a, tan x = a, cot x = a (theo độ và rađian).",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương II. Dãy số. Cấp số cộng và cấp số nhân",
    lessons: [
      {
        title: "Bài 5. Dãy số",
        summary:
          "Định nghĩa dãy số, cách cho dãy số (liệt kê, công thức tổng quát, truy hồi); dãy số tăng, giảm và bị chặn.",
        driveUrl: "",
      },
      {
        title: "Bài 6. Cấp số cộng",
        summary:
          "Định nghĩa cấp số cộng, công sai d; công thức số hạng tổng quát u_n = u_1 + (n - 1)d và tổng n số hạng đầu S_n.",
        driveUrl: "",
      },
      {
        title: "Bài 7. Cấp số nhân",
        summary:
          "Định nghĩa cấp số nhân, công bội q; công thức số hạng tổng quát u_n = u_1 · q^(n - 1) và tổng n số hạng đầu S_n.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương III. Các số đặc trưng đo xu thế trung tâm của mẫu số liệu ghép nhóm",
    lessons: [
      {
        title: "Bài 8. Mẫu số liệu ghép nhóm",
        summary:
          "Cách ghép nhóm mẫu số liệu định lượng theo các nửa khoảng [a; b), tần số, tần số tích lũy và ý nghĩa của việc ghép nhóm.",
        driveUrl: "",
      },
      {
        title: "Bài 9. Các số đặc trưng đo xu thế trung tâm",
        summary:
          "Số trung bình cộng, trung vị và tứ phân vị (Q_1, Q_2, Q_3), mốt của mẫu số liệu ghép nhóm.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương IV. Quan hệ song song trong không gian",
    lessons: [
      {
        title: "Bài 10. Đường thẳng và mặt phẳng trong không gian",
        summary:
          "Điểm, đường thẳng, mặt phẳng; các tính chất thừa nhận, cách xác định mặt phẳng và hình biểu diễn của hình không gian.",
        driveUrl: "",
      },
      {
        title: "Bài 11. Hai đường thẳng song song",
        summary:
          "Vị trí tương đối của hai đường thẳng trong không gian (cắt nhau, song song, chéo nhau, trùng nhau) và tính chất đường thẳng song song.",
        driveUrl: "",
      },
      {
        title: "Bài 12. Đường thẳng và mặt phẳng song song",
        summary:
          "Điều kiện và tính chất để đường thẳng song song với mặt phẳng; ứng dụng tìm giao tuyến và thiết diện.",
        driveUrl: "",
      },
      {
        title: "Bài 13. Hai mặt phẳng song song",
        summary:
          "Điều kiện hai mặt phẳng song song, định lí Thalès trong không gian và tính chất của lăng trụ, hình hộp.",
        driveUrl: "",
      },
      {
        title: "Bài 14. Phép chiếu song song",
        summary:
          "Khái niệm phép chiếu song song, tính chất bảo toàn tính thẳng hàng, chia đoạn thẳng theo tỉ số và hình chiếu của các hình.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương V. Giới hạn. Hàm số liên tục",
    lessons: [
      {
        title: "Bài 15. Giới hạn của dãy số",
        summary:
          "Giới hạn hữu hạn và giới hạn vô cực của dãy số; các quy tắc tính giới hạn và tổng của cấp số nhân lùi vô hạn.",
        driveUrl: "",
      },
      {
        title: "Bài 16. Giới hạn của hàm số",
        summary:
          "Giới hạn của hàm số tại một điểm, giới hạn một phía và giới hạn tại vô cực; tính giới hạn bằng khử dạng vô định.",
        driveUrl: "",
      },
      {
        title: "Bài 17. Hàm số liên tục",
        summary:
          "Hàm số liên tục tại một điểm, trên một khoảng/đoạn; tính liên tục của tổng, hiệu, tích, thương và định lí giá trị trung gian.",
        driveUrl: "",
      },
    ],
  },
];

const chaptersHK2: ChapterItem[] = [
  {
    name: "Chương VI. Hàm số mũ và hàm số lôgarit",
    lessons: [
      {
        title: "Bài 18. Luỹ thừa với số mũ thực",
        summary:
          "Luỹ thừa với số mũ nguyên, hữu tỉ, thực và các tính chất cơ bản của luỹ thừa với số mũ thực.",
        driveUrl: "",
      },
      {
        title: "Bài 19. Lôgarit",
        summary:
          "Khái niệm log_a b, điều kiện xác định, các quy tắc tính lôgarit và công thức đổi cơ số.",
        driveUrl: "",
      },
      {
        title: "Bài 20. Hàm số mũ và hàm số lôgarit",
        summary:
          "Tập xác định, sự biến thiên (phụ thuộc cơ số a > 1 hay 0 < a < 1) và đồ thị hàm số mũ, hàm số lôgarit.",
        driveUrl: "",
      },
      {
        title: "Bài 21. Phương trình, bất phương trình mũ và lôgarit",
        summary:
          "Phương pháp đưa về cùng cơ số, lôgarit hóa/mũ hóa và đặt ẩn phụ giải phương trình, bất phương trình mũ và lôgarit.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương VII. Quan hệ vuông góc trong không gian",
    lessons: [
      {
        title: "Bài 22. Hai đường thẳng vuông góc",
        summary:
          "Góc giữa hai đường thẳng trong không gian (từ 0° đến 90°) và điều kiện hai đường thẳng vuông góc.",
        driveUrl: "",
      },
      {
        title: "Bài 23. Đường thẳng vuông góc với mặt phẳng",
        summary:
          "Dấu hiệu nhận biết đường thẳng vuông góc với mặt phẳng, tính chất và định lí ba đường vuông góc.",
        driveUrl: "",
      },
      {
        title: "Bài 24. Phép chiếu vuông góc. Góc giữa đường thẳng và mặt phẳng",
        summary:
          "Phép chiếu vuông góc, định lí về diện tích hình chiếu và cách xác định, tính góc giữa đường thẳng và mặt phẳng.",
        driveUrl: "",
      },
      {
        title: "Bài 25. Hai mặt phẳng vuông góc",
        summary:
          "Góc nhị diện, góc phẳng nhị diện; điều kiện hai mặt phẳng vuông góc và tính chất của hình lăng trụ đứng, hình chóp đều.",
        driveUrl: "",
      },
      {
        title: "Bài 26. Khoảng cách",
        summary:
          "Khoảng cách từ một điểm đến đường thẳng, đến mặt phẳng; khoảng cách giữa hai đường thẳng song song, đường thẳng và mặt phẳng song song, hai mặt phẳng song song và hai đường thẳng chéo nhau.",
        driveUrl: "",
      },
      {
        title: "Bài 27. Thể tích",
        summary:
          "Công thức tính thể tích khối chóp V = (1/3)S·h và khối lăng trụ, khối hộp V = S·h.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương VIII. Các quy tắc tính xác suất",
    lessons: [
      {
        title: "Bài 28. Biến cố hợp, biến cố giao, biến cố độc lập",
        summary:
          "Khái niệm biến cố hợp (A ∪ B), biến cố giao (A ∩ B), biến cố xung khắc và hai biến cố độc lập.",
        driveUrl: "",
      },
      {
        title: "Bài 29. Công thức cộng xác suất",
        summary:
          "Công thức cộng xác suất cho hai biến cố bất kì P(A ∪ B) = P(A) + P(B) - P(A ∩ B) và trường hợp xung khắc.",
        driveUrl: "",
      },
      {
        title: "Bài 30. Công thức nhân xác suất cho hai biến cố độc lập",
        summary:
          "Nếu A và B độc lập thì P(A ∩ B) = P(A) · P(B); vận dụng giải bài toán xác suất thực tế.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chương IX. Đạo hàm",
    lessons: [
      {
        title: "Bài 31. Định nghĩa và ý nghĩa của đạo hàm",
        summary:
          "Đạo hàm tại một điểm, ý nghĩa hình học (hệ số góc tiếp tuyến, phương trình tiếp tuyến) và ý nghĩa vật lí (vận tốc tức thời).",
        driveUrl: "",
      },
      {
        title: "Bài 32. Các quy tắc tính đạo hàm",
        summary:
          "Đạo hàm của các hàm số thường gặp, quy tắc tính đạo hàm của tổng, hiệu, tích, thương và đạo hàm của hàm hợp.",
        driveUrl: "",
      },
      {
        title: "Bài 33. Đạo hàm cấp hai",
        summary:
          "Định nghĩa đạo hàm cấp hai y'' = (y')' và ý nghĩa cơ học (gia tốc tức thời).",
        driveUrl: "",
      },
    ],
  },
];

const chaptersChuyenDe: ChapterItem[] = [
  {
    name: "Chuyên đề 1. Phép biến hình trong mặt phẳng",
    lessons: [
      {
        title: "Bài 1. Phép biến hình và phép dời hình",
        summary:
          "Khái niệm phép biến hình trong mặt phẳng, phép dời hình bảo toàn khoảng cách giữa hai điểm bất kì.",
        driveUrl: "",
      },
      {
        title: "Bài 2. Phép tịnh tiến",
        summary:
          "Định nghĩa phép tịnh tiến theo vectơ \overrightarrow{v}, tính chất và biểu thức tọa độ.",
        driveUrl: "",
      },
      {
        title: "Bài 3. Phép đối xứng trục",
        summary:
          "Định nghĩa phép đối xứng trục qua đường thẳng d, trục đối xứng của hình và tính chất.",
        driveUrl: "https://drive.google.com/file/d/1wmvYnxUxhog-bcXEKcCNb_wALVh2TAvY/view?usp=drive_link",
      },
      {
        title: "Bài 4. Phép quay - Phép đối xứng tâm",
        summary:
          "Định nghĩa phép quay tâm O góc quay φ và các tính chất bảo toàn khoảng cách, góc.Định nghĩa phép đối xứng tâm qua điểm I, tâm đối xứng của hình và tính chất.",
        driveUrl: "https://drive.google.com/file/d/1VEhcer2soSVjHFtv5wIwDJ4FEmvIuV0S/view?usp=drive_link",
      },
      {
        title: "Bài 5. Phép dời hình",
        summary:
          "Định nghĩa phép dời hình",
        driveUrl: "https://drive.google.com/file/d/1veKD9wiey0RNKDrwpAV3hmO9nKCc0KFu/view?usp=drive_link",
      },
      {
        title: "Bài 6. Phép vị tự",
        summary:
          "Định nghĩa phép vị tự tâm O tỉ số k (k ≠ 0) và tính chất biến đoạn thẳng thành đoạn thẳng có độ dài |k| lần.",
        driveUrl: "https://drive.google.com/file/d/1pJAYtCdiUTyJFxpG4KZmgx4ssytwWtQZ/view?usp=drive_link",
      },
      {
        title: "Bài 7. Phép đồng dạng",
        summary:
          "Khái niệm phép đồng dạng tỉ số k và hai hình đồng dạng trong mặt phẳng.",
        driveUrl: "https://drive.google.com/file/d/1SBfWYUfB7bGVY3Bo04247NlzW3aJ9Deg/view?usp=drive_link",
      },
    ],
  },
  {
    name: "Chuyên đề 2. Làm quen với một vài khái niệm của lí thuyết đồ thị",
    lessons: [
      {
        title: "Bài 8. Một số khái niệm cơ bản",
        summary:
          "Đỉnh, cạnh, bậc của đỉnh, đồ thị liên thông, đường đi và chu trình.",
        driveUrl: "",
      },
      {
        title: "Bài 9. Đường đi Euler và đường đi Hamilton",
        summary:
          "Đường đi/chu trình Euler (đi qua mỗi cạnh đúng một lần) và đường đi/chu trình Hamilton (đi qua mỗi đỉnh đúng một lần).",
        driveUrl: "",
      },
      {
        title: "Bài 10. Bài toán tìm đường đi tối ưu trong một vài trường hợp đơn giản",
        summary:
          "Mô hình hóa bài toán đường đi ngắn nhất hoặc chi phí nhỏ nhất bằng đồ thị có trọng số.",
        driveUrl: "",
      },
    ],
  },
  {
    name: "Chuyên đề 3. Một số yếu tố vẽ kĩ thuật",
    lessons: [
      {
        title: "Bài 11. Hình chiếu vuông góc và hình chiếu trục đo",
        summary:
          "Cách biểu diễn vật thể qua các hình chiếu vuông góc (đứng, bằng, cạnh) và hình chiếu trục đo.",
        driveUrl: "",
      },
      {
        title: "Bài 12. Bản vẽ kĩ thuật",
        summary:
          "Đọc và hiểu các quy ước cơ bản trên bản vẽ kĩ thuật của vật thể đơn giản.",
        driveUrl: "",
      },
    ],
  },
];

export default function Toan11Page() {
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
            Toán 11 – Kết nối tri thức với cuộc sống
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
