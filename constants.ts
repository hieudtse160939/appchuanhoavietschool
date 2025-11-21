import { ExamPart } from './types';

export const EXAM_DATA: ExamPart[] = [
  {
    title: "Phần 1: BÀI 1 - CÂU HỎI TRẮC NGHIỆM (SINH HỌC)",
    description: "MÔN: KHOA HỌC TỰ NHIÊN",
    questions: [
      {
        id: 1,
        text: "Loại nucleic acid có chức năng vận chuyển amino acid trong quá trình dịch mã là",
        options: [
          { label: "A", content: "DNA.", isCorrect: false },
          { label: "B", content: "mRNA.", isCorrect: false },
          { label: "C", content: "tRNA.", isCorrect: true },
          { label: "D", content: "rRNA.", isCorrect: false },
        ]
      },
      {
        id: 2,
        text: "Quá trình phiên mã xảy ra ở đâu trong tế bào?",
        options: [
          { label: "A", content: "ribosome.", isCorrect: false },
          { label: "B", content: "tế bào chất.", isCorrect: false },
          { label: "C", content: "nhân tế bào.", isCorrect: true },
          { label: "D", content: "ti thể.", isCorrect: false },
        ]
      },
      {
        id: 3,
        text: "Bộ ba đối mã (anticodon) của tRNA vận chuyển amino acid methionin là",
        options: [
          { label: "A", content: "5'AUG3'.", isCorrect: false },
          { label: "B", content: "3'AUA5'.", isCorrect: false },
          { label: "C", content: "5'CAU3'.", isCorrect: true },
          { label: "D", content: "3'AUG5'.", isCorrect: false },
        ]
      },
      {
        id: 4,
        text: "Loại nucleic acid có chức năng vận chuyển amino acid trong quá trình dịch mã là",
        options: [
          { label: "A", content: "DNA.", isCorrect: false },
          { label: "B", content: "mRNA.", isCorrect: false },
          { label: "C", content: "tRNA.", isCorrect: true },
          { label: "D", content: "rRNA.", isCorrect: false },
        ]
      },
      {
        id: 5,
        text: "Loại amino acid tham gia vào thành phần cấu tạo nên ribosome là",
        options: [
          { label: "A", content: "rRNA.", isCorrect: true },
          { label: "B", content: "mRNA.", isCorrect: false },
          { label: "C", content: "tRNA.", isCorrect: false },
          { label: "D", content: "DNA.", isCorrect: false },
        ]
      },
      {
        id: 6,
        text: "Làm khuôn mẫu cho quá trình phiên mã là nhiệm vụ của mạch nào trong gen?",
        options: [
          { label: "A", content: "mạch mã hoá.", isCorrect: false },
          { label: "B", content: "mRNA.", isCorrect: false },
          { label: "C", content: "mạch mã gốc.", isCorrect: true },
          { label: "D", content: "tRNA.", isCorrect: false },
        ]
      },
      {
        id: 7,
        text: "Phiên mã là quá trình tổng hợp nên phân tử",
        options: [
          { label: "A", content: "DNA và RNA", isCorrect: false },
          { label: "B", content: "prôtêin", isCorrect: false },
          { label: "C", content: "RNA", isCorrect: true },
          { label: "D", content: "DNA", isCorrect: false },
        ]
      },
      {
        id: 8,
        text: "Quá trình phiên mã xảy ra ở đâu trong tế bào?",
        options: [
          { label: "A", content: "ribosome.", isCorrect: false },
          { label: "B", content: "tế bào chất.", isCorrect: false },
          { label: "C", content: "nhân tế bào.", isCorrect: true },
          { label: "D", content: "ti thể.", isCorrect: false },
        ]
      },
      {
        id: 9,
        text: "Thành phần nào sau đây không tham gia trực tiếp trong quá trình dịch mã?",
        options: [
          { label: "A", content: "DNA", isCorrect: true },
          { label: "B", content: "mRNA", isCorrect: false },
          { label: "C", content: "tRNA", isCorrect: false },
          { label: "D", content: "Ribosome", isCorrect: false },
        ]
      },
      {
        id: 10,
        text: "Đặc điểm nào dưới đây thuộc về cấu trúc của mRNA?",
        options: [
          { label: "A", content: "mRNA có cấu trúc mạch kép, dạng vòng, gồm 4 loại đơn phân A, T, G, C.", isCorrect: false },
          { label: "B", content: "mRNA có cấu trúc mạch kép, gồm 4 loại đơn phân A, T, G, C.", isCorrect: false },
          { label: "C", content: "mRNA có cấu trúc mạch đơn, gồm 4 loại đơn phân A, U, G, C.", isCorrect: false },
          { label: "D", content: "mRNA có cấu trúc mạch đơn, dạng thẳng, gồm 4 loại đơn phân A, U, G, C.", isCorrect: true },
        ]
      },
      {
        id: 11,
        text: "Bộ ba đối mã đặc hiệu trên phân tử tRNA được gọi là",
        options: [
          { label: "A", content: "codon.", isCorrect: false },
          { label: "B", content: "amino acid.", isCorrect: false },
          { label: "C", content: "anticodon.", isCorrect: true },
          { label: "D", content: "triplet.", isCorrect: false },
        ]
      },
      {
        id: 12,
        text: "RNA được tổng hợp từ mạch nào của gen?",
        options: [
          { label: "A", content: "Từ mạch có chiều 5' → 3'.", isCorrect: false },
          { label: "B", content: "Từ cả hai mạch đơn.", isCorrect: false },
          { label: "C", content: "Khi thì từ mạch 1, khi thì từ mạch 2.", isCorrect: false },
          { label: "D", content: "Từ mạch mang mã gốc.", isCorrect: true },
        ]
      },
      {
        id: 13,
        text: "Quá trình tổng hợp chuỗi polypeptide diễn ra ở bộ phận nào trong tế bào nhân thực?",
        options: [
          { label: "A", content: "Nhân.", isCorrect: false },
          { label: "B", content: "Tế bào chất.", isCorrect: true },
          { label: "C", content: "Màng tế bào.", isCorrect: false },
          { label: "D", content: "Thể Gongi", isCorrect: false },
        ]
      },
      {
        id: 14,
        text: "Trong quá trình phiên mã, RNA-polimeraza sẽ tương tác với vùng nào để làm gen tháo xoắn?",
        options: [
          { label: "A", content: "Vùng khởi động.", isCorrect: true },
          { label: "B", content: "Vùng mã hoá.", isCorrect: false },
          { label: "C", content: "Vùng kết thúc.", isCorrect: false },
          { label: "D", content: "Vùng vận hành.", isCorrect: false },
        ]
      },
      {
        id: 15,
        text: "Trong quá trình phiên mã, chuỗi poliribonucleotide (mRNA) được tổng hợp theo chiều nào?",
        options: [
          { label: "A", content: "3' → 3'.", isCorrect: false },
          { label: "B", content: "3' → 5'.", isCorrect: false },
          { label: "C", content: "5' → 3'.", isCorrect: true },
          { label: "D", content: "5' → 5'.", isCorrect: false },
        ]
      },
      {
        id: 16,
        text: "Dịch mã là quá trình tổng hợp nên phân tử",
        options: [
          { label: "A", content: "mRNA", isCorrect: false },
          { label: "B", content: "DNA", isCorrect: false },
          { label: "C", content: "protein", isCorrect: true },
          { label: "D", content: "mRNA và protein", isCorrect: false },
        ]
      },
      {
        id: 17,
        text: "Enzim chính tham gia vào quá trình phiên mã là",
        options: [
          { label: "A", content: "DNA-polimerase.", isCorrect: false },
          { label: "B", content: "restrictase.", isCorrect: false },
          { label: "C", content: "DNA-ligase.", isCorrect: false },
          { label: "D", content: "RNA-polimerase.", isCorrect: true },
        ]
      },
      {
        id: 18,
        text: "Trên mạch tổng hợp RNA của gen, enzim RNA polimerase đã di chuyển theo chiều:",
        options: [
          { label: "A", content: "Từ 3' đến 5'.", isCorrect: true },
          { label: "B", content: "Từ giữa gen tiến ra 2 phía.", isCorrect: false },
          { label: "C", content: "Chiều ngẫu nhiên.", isCorrect: false },
          { label: "D", content: "Từ 5' đến 3'.", isCorrect: false },
        ]
      },
      {
        id: 19,
        text: "Giai đoạn hoạt hoá amino acid của quá trình dịch mã diễn ra ở:",
        options: [
          { label: "A", content: "nhân con", isCorrect: false },
          { label: "B", content: "tế bào chất", isCorrect: true },
          { label: "C", content: "nhân", isCorrect: false },
          { label: "D", content: "màng nhân", isCorrect: false },
        ]
      },
      {
        id: 20,
        text: "Giai đoạn hoạt hoá amino acid của quá trình dịch mã nhờ năng lượng từ sự phân giải",
        options: [
          { label: "A", content: "lipit", isCorrect: false },
          { label: "B", content: "ADP", isCorrect: false },
          { label: "C", content: "ATP", isCorrect: true },
          { label: "D", content: "glucôzơ", isCorrect: false },
        ]
      }
    ]
  }
];