/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from './types';

// Structured rich questions bank for 10th-grade chemistry structured by topics
export const questionsDB: Record<string, Question[]> = {
  "1": [
    {
      question: "Thành phần cấu tạo cơ bản của nguyên tử gồm những phần nào?",
      options: [
        "A. Hạt nhân và lớp vỏ electron",
        "B. Chỉ có hạt nhân ở giữa",
        "C. Chỉ có vỏ electron xung quanh",
        "D. Các hạt proton và neutron"
      ],
      correctAnswer: 0,
      hint: "Hãy nhớ về cấu trúc cơ bản của một nguyên tử: cần có lõi hạt nhân ở trung tâm gắn kết và các hạt chuyển động xung quanh.",
      explanation: "Nguyên tử được cấu tạo bởi lớp vỏ gồm các electron mang điện tích âm quay xung quanh và hạt nhân mang điện dương ở tâm."
    },
    {
      question: "Hạt nhân nguyên tử được cấu tạo bởi những loại hạt nào?",
      options: [
        "A. Proton và electron",
        "B. Proton và neutron",
        "C. Neutron và electron",
        "D. Proton, neutron và electron"
      ],
      correctAnswer: 1,
      hint: "Lớp vỏ ngoài chứa hạt electron. Vậy hạt nhân đặc khít ở trong sẽ chứa hai loại hạt còn lại.",
      explanation: "Hạt nhân nằm ở trung tâm nguyên tử, gồm các hạt proton (mang điện tích dương) và neutron (không mang điện), ngoại trừ hạt nhân của nguyên tử Hydrogen nhẹ nhất chỉ chứa 1 proton."
    },
    {
      question: "Trong nguyên tử, loại hạt nào mang điện tích âm và chuyển động cực bùng nổ?",
      options: [
        "A. Proton (p)",
        "B. Neutron (n)",
        "C. Electron (e)",
        "D. Cả proton và electron"
      ],
      correctAnswer: 2,
      hint: "Kí hiệu của hạt này là e, thường chuyển động rất nhanh ở không gian rộng lớn lớp vỏ quanh hạt nhân.",
      explanation: "Hạt electron mang điện tích âm (quy ước là -1). Proton mang điện tích dương (+1), còn neutron không mang điện."
    },
    {
      question: "Nguyên tử trung hoà về điện vì lí do nào sau đây?",
      options: [
        "A. Số hạt proton luôn bằng số hạt neutron",
        "B. Số hạt proton luôn bằng số hạt electron",
        "C. Số hạt neutron luôn bằng số hạt electron",
        "D. Khối lượng của hạt proton bằng hạt electron"
      ],
      correctAnswer: 1,
      hint: "Điện tích âm lớp vỏ phải cân bằng hoàn toàn với điện tích dương của hạt nhân.",
      explanation: "Mỗi hạt proton mang điện tích dương +1, mỗi hạt electron mang điện tích âm -1. Để nguyên tử trung hoà về điện thì số lượng hạt mang điện dương (proton) bằng số lượng hạt mang điện âm (electron) hay Z = P = E."
    },
    {
      question: "Khối lượng của nguyên tử tập trung chủ yếu ở phần nào?",
      options: [
        "A. Lớp vỏ nguyên tử",
        "B. Hạt electron",
        "C. Hạt nhân nguyên tử",
        "D. Không gian trống giữa vỏ và hạt nhân"
      ],
      correctAnswer: 2,
      hint: "Phần vỏ chứa các hạt electron có khối lượng vô cùng nhỏ, gần như không đáng kể khi so sánh.",
      explanation: "Do khối lượng của electron (≈ 0,00055 amu) quá bé so với proton (≈ 1 amu) và neutron (≈ 1 amu), khối lượng của toàn bộ nguyên tử tập trung hầu hết ở hạt nhân (chiếm hơn 99,9%)."
    },
    {
      question: "So sánh kích thước của hạt nhân với kích thước của toàn bộ nguyên tử, nhận định nào đúng?",
      options: [
        "A. Kích thước hạt nhân lớn hơn rất nhiều lần vỏ nguyên tử",
        "B. Kích thước hạt nhân bằng kích thước toàn thể nguyên tử",
        "C. Kích thước hạt nhân cực kì nhỏ bé so với nguyên tử",
        "D. Kích thước hạt nhân lớn gấp 10 lần nguyên tử"
      ],
      correctAnswer: 2,
      hint: "Nếu ví nguyên tử rộng lớn như một sân vận động bóng đá rộng mở, thì hạt nhân sẽ có kích thước chỉ nhỏ bằng một quả nho.",
      explanation: "Đường kính nguyên tử lớn hơn đường kính hạt nhân khoảng 10.000 đến 100.000 lần. Nguyên tử có cấu tạo cực kì rỗng."
    },
    {
      question: "Trong các hạt cấu tạo nên nguyên tử, hạt nào có khối lượng nhỏ nhất, không đáng kể so với các hạt còn lại?",
      options: [
        "A. Proton",
        "B. Neutron",
        "C. Electron",
        "D. Hạt nhân"
      ],
      correctAnswer: 2,
      hint: "Hạt này chuyển động tự do ở lớp vỏ nguyên tử với khối lượng chỉ bằng khoảng 1/1840 khối lượng proton.",
      explanation: "Khối lượng của electron là 9,109 × 10⁻³¹ kg (khoảng 0,00055 amu), nhỏ hơn rất nhiều so với khối lượng proton (1,673 × 10⁻²⁷ kg) và neutron (1,675 × 10⁻²⁷ kg)."
    },
    {
      question: "Thí nghiệm bắn phá lá vàng mỏng của Rutherford đã chứng minh điều gì quan trọng?",
      options: [
        "A. Nguyên tử là một quả cầu đặc khít chứa đầy proton",
        "B. Nguyên tử có cấu tạo rỗng, ở tâm có hạt nhân nhỏ, mang điện dương",
        "C. Nguyên tử có dạng hình lập phương tĩnh lặng",
        "D. Vỏ nguyên tử tích điện dương và hạt nhân tích điện âm"
      ],
      correctAnswer: 1,
      hint: "Đa số các hạt alpha bắn phá đều xuyên thẳng trực tiếp qua lá vàng mà không bị lệch hướng.",
      explanation: "Vì hầu như toàn bộ hạt alpha xuyên qua lá vàng mỏng mà không đổi hướng, Rutherford chứng minh nguyên tử có cấu trúc rỗng. Một số cực ít bị lệch hướng mạnh chứng tỏ tâm có hạt nhân nhỏ tích điện dương."
    },
    {
      question: "Hạt neutron (n) trong hạt nhân nguyên tử mang giá trị điện tích bằng bao nhiêu?",
      options: [
        "A. Mang điện tích âm (-1)",
        "B. Mang điện tích dương (+1)",
        "C. Không mang điện (điện tính bằng 0)",
        "D. Điện tích biến đổi liên tục"
      ],
      correctAnswer: 2,
      hint: "Tên gọi 'neutron' xuất phát từ tính chất trung hòa, không mang điện của nó.",
      explanation: "Hạt neutron là hạt trung hòa về điện, nằm trong hạt nhân nguyên tử cùng với proton mang điện dương."
    },
    {
      question: "Đơn vị khối lượng nguyên tử amu (atomic mass unit) được định nghĩa bằng bao nhiêu kilôgam?",
      options: [
        "A. Khi xấp xỉ bằng 1,661 × 10⁻²⁷ kg",
        "B. Khi xấp xỉ bằng 9,109 × 10⁻³¹ kg",
        "C. Khi xấp xỉ bằng 1,673 × 10⁻²⁴ kg",
        "D. Khi xấp xỉ bằng 1,000 × 10⁻³⁰ kg"
      ],
      correctAnswer: 0,
      hint: "Đây là hằng số dùng để quy đổi khối lượng siêu vi mô của nguyên tử sang hệ thức kg.",
      explanation: "1 amu định nghĩa bằng 1/12 khối lượng nguyên tử Carbon-12, có giá trị thực tế tương đương 1,6605 × 10⁻²⁷ kg (khoảng 1,661 × 10⁻²⁷ kg)."
    }
  ],
  "2": [
    {
      question: "Các đồng vị của cùng một nguyên tố hóa học là những nguyên tử có đặc điểm gì?",
      options: [
        "A. Cùng số proton nhưng khác nhau về số neutron",
        "B. Cùng số neutron nhưng khác nhau về số proton",
        "C. Cùng số electron nhưng khác nhau về số hiệu nguyên tử",
        "D. Có cùng khối lượng nguyên tử hoàn toàn giống nhau"
      ],
      correctAnswer: 0,
      hint: "Từ 'đồng vị' nghĩa là nằm cùng một vị trí trong bảng tuần hoàn (có cùng số proton Z, cùng vị trí ô nhưng khác số khối).",
      explanation: "Các đồng vị của một nguyên tố hóa học là các nguyên tử có cùng số proton (Z) nhưng có số neutron (N) khác nhau, dẫn tới số khối A (A = Z + N) của chúng khác nhau."
    },
    {
      question: "Số hiệu nguyên tử (Z) của một nguyên tố biểu thị điều gì?",
      options: [
        "A. Tổng số proton và neutron trong hạt nhân",
        "B. Số lượng phân tử của nguyên chất",
        "C. Số lượng đơn vị điện tích hạt nhân (Z = số proton = số electron)",
        "D. Trọng lượng trung bình của hỗn hợp đồng vị"
      ],
      correctAnswer: 2,
      hint: "Hãy nhớ đến công thức liên hệ Z = P = E trong một nguyên tử trung hòa điện.",
      explanation: "Số hiệu nguyên tử Z được gọi là số đơn vị điện tích hạt nhân, bằng số hạt proton trong hạt nhân và bằng số electron ở lớp vỏ nguyên tử."
    },
    {
      question: "Kí hiệu nguyên tử ²³_₁₁Na cho ta biết được những thông tin nào sau đây?",
      options: [
        "A. Natri có 11 proton và số khối bằng 23",
        "B. Natri có 23 phân tử và 11 nguyên tố",
        "C. Natri có 11 neutron và 23 electron",
        "D. Điện tích hạt nhân của Natri là -11"
      ],
      correctAnswer: 0,
      hint: "Kí hiệu chuẩn hóa là ᴬ_zX, với A ở trên là số khối, Z ở dưới là số hiệu nguyên tử.",
      explanation: "Từ kí hiệu ²³_₁₁Na, ta có số hiệu Z = 11 (Natri có 11 proton và 11 electron), và số khối A = 23. Số neutron N = A - Z = 23 - 11 = 12."
    },
    {
      question: "Nguyên tố Clo (Cl) có hai đồng vị chính bền là ³⁵_Cl và ³⁷_Cl. Nguyên tử khối trung bình của Clo là bao nhiêu?",
      options: [
        "A. 36.00 amu",
        "B. 35.50 amu",
        "C. 35.45 amu",
        "D. 36.50 amu"
      ],
      correctAnswer: 1,
      hint: "Đồng vị Clo-35 chiếm tỷ lệ khoảng 75.77% còn Clo-37 chiếm khoảng 24.23%. Nguyên tử khối trung bình sẽ lệch gần về phía 35 hơn.",
      explanation: "Nguyên tử khối trung bình của Clo thực tế bằng 35.5 amu, là giá trị trung bình có tính đến hàm lượng phần trăm của từng đồng vị bền tồn tại trong tự nhiên."
    },
    {
      question: "Số khối (A) của một nguyên tử được tính theo công thức nào?",
      options: [
        "A. A = Z - N",
        "B. A = P + E",
        "C. A = Z + N",
        "D. A = Z + E"
      ],
      correctAnswer: 2,
      hint: "Số khối biểu thị tổng số hạt nặng nhất nằm ở khu vực hạt nhân.",
      explanation: "Số khối A bằng tổng số hạt proton (Z) và số hạt neutron (N) trong hạt nhân nguyên tử: A = Z + N."
    },
    {
      question: "Đồng vị nào sau đây của Carbon được chọn làm chuẩn để định nghĩa đơn vị khối lượng nguyên tử amu?",
      options: [
        "A. ¹⁴_C",
        "B. ¹²_C",
        "C. ¹³_C",
        "D. ¹¹_C"
      ],
      correctAnswer: 1,
      hint: "Đây là đồng vị Carbon rất phổ biến, chứa 6 proton và 6 neutron trong hạt nhân.",
      explanation: "Theo quy ước quốc tế, đơn vị khối lượng nguyên tử (amu) được lấy bằng 1/12 khối lượng của một nguyên tử đồng vị Carbon-12."
    },
    {
      question: "Nguyên tố Argon có ba đồng vị bền: ³⁶_Ar, ³⁸_Ar, ⁴⁰_Ar. Các đồng vị này khác nhau về chỉ số nào?",
      options: [
        "A. Số điện tích hạt nhân (Z)",
        "B. Số proton (p)",
        "C. Số lượng neutron (n) và số khối (A)",
        "D. Số electron ngoài cùng (e)"
      ],
      correctAnswer: 2,
      hint: "Các hạt đồng vị phải có cùng số hiệu nguyên tử để là cùng một nguyên tố, nên số neutron sẽ khác nhau.",
      explanation: "Vì cùng là Argon nên Z = 18 dứt khoát giống nhau. Để có số khối (36, 38, 40) khác nhau thì số neutron trong hạt nhân của chúng phải khác nhau."
    },
    {
      question: "Đồng vị Deuterium (²_₁H, kí hiệu là D) có cấu tạo hạt nhân gồm những hạt nào?",
      options: [
        "A. 1 proton và 1 neutron",
        "B. 1 proton và 2 neutron",
        "C. 2 proton và 1 neutron",
        "D. Chỉ có 2 proton"
      ],
      correctAnswer: 0,
      hint: "Chỉ số phía dưới Z=1 là số proton. Số khối phía trên là A=2. Số neutron bằng A - Z.",
      explanation: "Deuterium có Z = 1 nên có 1 proton; Số khối A = 2 nên số neutron N = 2 - 1 = 1. Đây là đồng vị nặng của hiđrô dùng chế tạo nước nặng."
    },
    {
      question: "Tổng số hạt trong nguyên tử nguyên tố X là 40. Biết số hạt mang điện nhiều hơn không mang điện là 12. X là nguyên tố nào?",
      options: [
        "A. Boron (Z = 5)",
        "B. Sodium (Z = 11)",
        "C. Aluminium (Z = 13)",
        "D. Phosphorus (Z = 15)"
      ],
      correctAnswer: 2,
      hint: "Lập hệ phương trình: 2Z + N = 40 và 2Z - N = 12. Cộng hai vế để tìm Z.",
      explanation: "Cộng hai phương trình ta được 4Z = 52 => Z = 13. Nguyên tố có số hiệu nguyên tử 13 là Nhôm (Aluminium)."
    },
    {
      question: "Cho kí hiệu nguyên tử ²⁷_₁₃Al. Phát biểu nào sau đây là SAI về nguyên tử này?",
      options: [
        "A. Số hiệu nguyên tử của Al là 13",
        "B. Al có số khối là 27",
        "C. Số hạt neutron của Al là 13",
        "D. Lớp vỏ của Al có 13 electron"
      ],
      correctAnswer: 2,
      hint: "Số neutron được tính bằng cách lấy số khối (ở trên) trừ đi số hiệu nguyên tử (ở dưới).",
      explanation: "Số neutron của nguyên tử Nhôm là N = A - Z = 27 - 13 = 14 hạt. Phát biểu nói hạt neutron bằng 13 là sai."
    }
  ],
  "3": [
    {
      question: "Các phân lớp electron s, p, d, f lần lượt có số electron tối đa (bão hòa) là bao nhiêu?",
      options: [
        "A. 2, 6, 10, 14",
        "B. 2, 4, 6, 8",
        "C. 1, 3, 5, 7",
        "D. 2, 8, 18, 32"
      ],
      correctAnswer: 0,
      hint: "Mỗi phân lớp chứa các orbital có tối đa 2 electron. s có 1 orbital, p có 3 orbital, d có 5 orbital, f có 7 orbital.",
      explanation: "Số electron bão hòa tối đa của các phân lớp s, p, d, f tuân theo quy tắc: s (2e), p (6e), d (10e), và f (14e)."
    },
    {
      question: "Lớp electron thứ n được gọi là lớp M khi n bằng bao nhiêu?",
      options: [
        "A. n = 1",
        "B. n = 2",
        "C. n = 3",
        "D. n = 4"
      ],
      correctAnswer: 2,
      hint: "Các lớp electron viết theo thứ tự từ trong ra ngoài: K, L, M, N, O, P, Q...",
      explanation: "Các lớp electron được kí hiệu bằng chữ in hoa đại diện cho số lớp n: Lớp K (n=1), Lớp L (n=2), Lớp M (n=3), Lớp N (n=4)."
    },
    {
      question: "Nguyên tử Helium (Z=2) có cấu hình electron như thế nào?",
      options: [
        "A. 1s¹",
        "B. 1s²",
        "C. 2s²",
        "D. 1s²2s¹"
      ],
      correctAnswer: 1,
      hint: "Helium chỉ có vỏn vẹn 2 electron, phân bổ hoàn toàn vào lớp đầu tiên.",
      explanation: "Với Z=2, nguyên tử Helium có 2 electron được điền đầy đủ vào phân lớp thấp nhất là 1s, tạo trạng thái 1s² bền vững."
    },
    {
      question: "Cấu hình electron của nguyên tử Nitrogen (Z=7) được viết đúng nhất là:",
      options: [
        "A. 1s² 2s² 2p³",
        "B. 1s² 2s² 2p⁴",
        "C. 1s² 2s³ 2p²",
        "D. 1s² 2s² 3s³"
      ],
      correctAnswer: 0,
      hint: "Điền electron theo thứ tự năng lượng từ thấp đến cao: 1s -> 2s -> 2p. Tổng số mũ phải đúng bằng 7.",
      explanation: "Với Z = 7 electron: điền 2e vào phân lớp 1s, 2e vào phân lớp 2s, 3e còn lại vào phân lớp 2p. Cấu hình đúng là 1s² 2s² 2p³."
    },
    {
      question: "Nguyên tử của một nguyên tố có cấu hình electron lớp ngoài cùng là 3s² 3p⁵. Nguyên tố đó là loại nguyên tố gì?",
      options: [
        "A. Kim loại",
        "B. Phi kim",
        "C. Khí hiếm",
        "D. Kim loại chuyển tiếp"
      ],
      correctAnswer: 1,
      hint: "Tính tổng số electron ở lớp ngoài cùng (lớp thứ 3): 2 + 5 = 7 electron.",
      explanation: "Nguyên tử này có 7 electron lớp ngoài cùng (3s² 3p⁵). Các nguyên tử có 5, 6, 7 electron ở lớp ngoài cùng thường là phi kim (ở đây chính là Clo)."
    },
    {
      question: "Cấu hình electron nào sau đây đại diện cho lớp vỏ hoàn toàn bão hòa của Khí Hiếm?",
      options: [
        "A. ... 3s² 3p⁶",
        "B. ... 1s¹",
        "C. ... 3s² 3p⁵",
        "D. ... 4s² 3d⁵"
      ],
      correctAnswer: 0,
      hint: "Hầu như tất cả các khí hiếm (trừ Helium) đều sở hữu kết cấu bền vững với đúng 8 electron ở lớp vỏ ngoài cùng (s² p⁶).",
      explanation: "Lớp vỏ ngoài cùng bão hòa chứa 8 electron (ns² np⁶), tạo trạng thái cực kì trơ, không phản ứng, bền vững đặc trưng của khí hiếm."
    },
    {
      question: "Hình dạng của orbital nguyên tử s (AO s) và orbital nguyên tử p (AO p) lần lượt là gì?",
      options: [
        "A. Hình cầu và hình bầu dục",
        "B. Hình tròn và hình elip",
        "C. Hình cầu và hình số 8 nổi (hình quả tạ đôi)",
        "D. Tất cả đều là hình cầu"
      ],
      correctAnswer: 2,
      hint: "Hãy xem hình ảnh 3.3 SGK về hình dạng orbital nguyên tử s và p.",
      explanation: "Dựa vào sự phân loại orbital theo hình dạng: orbital s có dạng hình cầu đối xứng, còn orbital p có dạng hình số 8 nổi định hướng theo các trục x, y, z."
    },
    {
      question: "Theo nguyên lí Pauli, mỗi orbital nguyên tử (AO) chứa tối đa bao nhiêu electron và có chiều tự quay thế nào?",
      options: [
        "A. Tối đa 2 electron và chuyển động cùng chiều nhau",
        "B. Tối đa 1 electron duy nhất",
        "C. Tối đa 2 electron có chiều tự quay ngược nhau",
        "D. Tối đa 8 electron quay hỗn loạn"
      ],
      correctAnswer: 2,
      hint: "Nguyên lí Pauli phát biểu rằng trong 1 orbital chỉ chứa tối đa 2 electron và được biểu diễn bằng 2 mũi tên ngược chiều nhau.",
      explanation: "Trong một orbital nguyên tử chỉ chứa tối đa 2 electron và chúng phải có chiều tự quay ngược hướng nhau: một mũi tên đi lên và một mũi tên đi xuống (↑↓)."
    },
    {
      question: "Số lượng orbital nguyên tử (AO) tương ứng trong mỗi phân lớp s, p, d, f lần lượt là:",
      options: [
        "A. 1, 3, 5, 7",
        "B. 1, 2, 3, 4",
        "C. 2, 6, 10, 14",
        "D. 1, 4, 9, 16"
      ],
      correctAnswer: 0,
      hint: "Hãy chia đôi số lượng electron tối đa trong các phân lớp s (2e), p (6e), d (10e), f (14e) vì mỗi orbital chứa 2 electron.",
      explanation: "Số orbital trong phân lớp bằng một nửa số electron tối đa: lớp s có 1 AO, lớp p có 3 AO, lớp d có 5 AO, và lớp f có 7 AO."
    },
    {
      question: "Lớp electron thứ 3 (lớp M, n = 3) có tối đa bao nhiêu orbital và chứa tối đa bao nhiêu electron?",
      options: [
        "A. 9 orbital và 18 electron",
        "B. 16 orbital và 32 electron",
        "C. 4 orbital và 8 electron",
        "D. 3 orbital và 6 electron"
      ],
      correctAnswer: 0,
      hint: "Với lớp thứ n, số orbital bằng n² và số electron tối đa (bão hòa) bằng 2n².",
      explanation: "Với n = 3, lớp M có số orbital bằng 3² = 9 orbital. Số electron tối đa là 2 × 3² = 18 electron."
    }
  ],
  "4": [
    {
      question: "Số proton, neutron và electron của nguyên tử Kali (³⁹_₁₉K) lần lượt là:",
      options: [
        "A. 19, 20, 19",
        "B. 20, 19, 20",
        "C. 19, 19, 19",
        "D. 19, 19, 20"
      ],
      correctAnswer: 0,
      hint: "Phần dưới là Z = số proton = số electron. Hạt neutron được tính bằng cách lấy số khối trừ đi Z.",
      explanation: "Với nguyên tử ³⁹_₁₉K, ta có số proton = số electron = Z = 19. Số neutron N = A - Z = 39 - 19 = 20."
    },
    {
      question: "Nguyên tử của nguyên tố nào sau đây có đúng 3 electron thuộc lớp ngoài cùng ở trạng thái cơ bản?",
      options: [
        "A. ²³_₁₁Na",
        "B. ¹⁴_₇N",
        "C. ²⁷_₁₃Al",
        "D. ¹²_₆C"
      ],
      correctAnswer: 2,
      hint: "Hãy viết cấu hình electron của từng nguyên tố và xem số electron ở phân lớp có chỉ số chính n lớn nhất.",
      explanation: "Aluminium (Z=13) có cấu hình e: 1s² 2s² 2p⁶ 3s² 3p¹. Lớp ngoài cùng (lớp 3) có 2 + 1 = 3 electron."
    },
    {
      question: "Nguyên tử của nguyên tố Potassium (K, Z=19) ở trạng thái cơ bản có bao nhiêu orbital chứa electron?",
      options: [
        "A. Có 8 orbital",
        "B. Có 9 orbital",
        "C. Có 10 orbital",
        "D. Có 11 orbital"
      ],
      correctAnswer: 2,
      hint: "Viết cấu hình e: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Đếm số orbital trong 1s, 2s, 2p (3), 3s, 3p (3) và 4s.",
      explanation: "Cấu hình K là 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Số orbital chứa electron: s (1 AO) + 2s (1 AO) + 2p (3 AO) + 3s (1 AO) + 3p (3 AO) + 4s (1 AO) = 10 orbital."
    },
    {
      question: "Nguyên tử của nguyên tố Sodium (Na, Z=11) có cấu hình electron bão hòa viết đúng ở trạng thái cơ bản là:",
      options: [
        "A. 1s² 2s² 2p⁶ 3s²",
        "B. 1s² 2s² 2p⁵",
        "C. 1s² 2s² 2p⁶ 3s¹",
        "D. 1s² 2s² 2p⁶ 3s² 3p¹"
      ],
      correctAnswer: 2,
      hint: "Natri có 11 electron. Hãy lấp đầy phân lớp 1s, 2s, 2p và đưa e cuối cùng vào 3s.",
      explanation: "Với Z=11, cấu hình electron của Sodium là 1s² 2s² 2p⁶ 3s¹."
    },
    {
      question: "Tổng số hạt proton, neutron và electron trong nguyên tử X là 58. Số hạt mang điện nhiều hơn không mang điện là 18. Nguyên tố X là:",
      options: [
        "A. Chlorine (Cl, Z=17)",
        "B. Calcium (Ca, Z=20)",
        "C. Potassium (K, Z=19)",
        "D. Sulfur (S, Z=16)"
      ],
      correctAnswer: 2,
      hint: "Ta có hệ phương trình: 2Z + N = 58 và 2Z - N = 18. Giải hệ để tìm Z và tra tên nguyên tố.",
      explanation: "Giải hệ: Cộng 2 phương trình được 4Z = 76 => Z = 19. Nguyên tố có Z = 19 là Potassium (K) hay Kali."
    },
    {
      question: "Nguyên tử Chlorine (Cl) có Z = 17. Số lớp electron, số electron lớp ngoài cùng và số electron độc thân của Chlorine lần lượt là:",
      options: [
        "A. 3 lớp electron, 7 electron ngoài cùng, 1 electron độc thân",
        "B. 3 lớp electron, 5 electron ngoài cùng, 2 electron độc thân",
        "C. 4 lớp electron, 7 electron ngoài cùng, 1 electron độc thân",
        "D. 3 lớp electron, 7 electron ngoài cùng, 3 electron độc thân"
      ],
      correctAnswer: 0,
      hint: "Cấu hình e Cl (Z=17) là 1s² 2s² 2p⁶ 3s² 3p⁵. Xét lớp ngoài cùng n=3.",
      explanation: "Chlorine có 3 lớp electron (n=1,2,3). Lớp ngoài cùng (lớp 3) có 2+5 = 7 electron. Phân lớp 3p⁵ chứa 3 orbital: 2 orbital đôi và 1 orbital chứa 1 electron độc thân."
    },
    {
      question: "Nguyên tử nguyên tố X có 4 lớp electron, lớp thứ 3 có 14 electron. Số hiệu nguyên tử của nguyên tố X là:",
      options: [
        "A. 24",
        "B. 25",
        "C. 26",
        "D. 28"
      ],
      correctAnswer: 2,
      hint: "Viết cấu hình e theo thứ tự orbital: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² để lớp thứ 3 (3s + 3p + 3d) có đúng 14e.",
      explanation: "X có 4 lớp e và lớp thứ 3 có 14e => cấu hình lớp 3 là 3s² 3p⁶ 3d⁶. Cấu hình e đầy đủ là 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s² => Tổng electron = 26."
    },
    {
      question: "Nguyên tử khối trung bình của Vanadium (V) là 50,94. Biết Vanadium có 2 đồng vị tự nhiên, đồng vị ⁵⁰_₂₃V chiếm 0,25%. Số khối của đồng vị còn lại là:",
      options: [
        "A. 50",
        "B. 51",
        "C. 52",
        "D. 49"
      ],
      correctAnswer: 1,
      hint: "Hàm lượng % đồng vị thứ hai là 100% - 0,25% = 99,75%. Áp dụng công thức nguyên tử khối trung bình.",
      explanation: "Gọi A_2 là số khối đồng vị còn lại. Ta có: (50 × 0,25 + A_2 × 99,75) / 100 = 50,94 => A_2 = 51."
    },
    {
      question: "Cho cấu hình electron của nguyên tử X: 1s²2s²2p⁶3s²3p⁶4s¹ và Y: 1s²2s²2p⁶3s²3p⁴. Nhận định nào đúng?",
      options: [
        "A. X và Y đều là kim loại",
        "B. X là phi kim, Y là kim loại",
        "C. X là kim loại hoạt động mạnh, Y là phi kim",
        "D. X và Y là những khí hiếm trơ"
      ],
      correctAnswer: 2,
      hint: "X có 1e ngoài cùng nên là kim loại nhóm IA. Y có 6e ngoài cùng nên là phi kim nhóm VIA.",
      explanation: "X có 1 electron lớp ngoài cùng (4s¹) nên là kim loại hoạt động mạnh. Y có 6 electron lớp ngoài cùng (3s² 3p⁴) nên là phi kim."
    },
    {
      question: "Một nguyên tử nguyên tố X có tổng số hạt cơ bản là 49, trong đó số hạt không mang điện bằng 53,125% số hạt mang điện. Số hiệu nguyên tử của nguyên tố X là:",
      options: [
        "A. 15",
        "B. 16",
        "C. 17",
        "D. 18"
      ],
      correctAnswer: 1,
      hint: "Hạt mang điện là P+E=2P. Hạt không mang điện là N. Ta có 2P + N = 49 và N = 0,53125 × 2P.",
      explanation: "Thay N = 1,0625P vào phương trình 2P + N = 49 => 3,0625P = 49 => P = 16. Đây chính là nguyên tố Lưu huỳnh (Sulfur)."
    },
    {
      question: "Mô hình hiện đại mô tả sự chuyển động của electron trong nguyên tử như thế nào?",
      options: [
        "A. Chuyển động theo những quỹ đạo tròn hoặc elip xác định giống như hệ Mặt Trời",
        "B. Chuyển động cực nhanh không theo quỹ đạo xác định, tạo nên đám mây electron",
        "C. Đứng yên tại các vị trí cố định xung quanh hạt nhân nguyên tử",
        "D. Chỉ dao động quanh một trục quy ước nhất định"
      ],
      correctAnswer: 1,
      hint: "Theo cơ học lượng tử hiện đại, electron chuyển động không theo quỹ đạo định sẵn mà phân bố theo xác suất đám mây.",
      explanation: "Mô hình hiện đại khẳng định electron chuyển động cực nhanh trong khu vực xung quanh hạt nhân không theo những quỹ đạo xác định, tạo nên đám mây electron xung quanh tâm."
    },
    {
      question: "Theo quy tắc Hund, các electron được phân bố vào các orbital trong cùng một phân lớp sao cho:",
      options: [
        "A. Số lượng electron độc thân đạt tối đa và các e này có chiều tự quay giống nhau",
        "B. Điền đầy đủ 2 electron vào một orbital trước khi điền sang orbital tiếp theo",
        "C. Tất cả đều có chiều tự quay ngược nhau hoàn toàn",
        "D. Chiếm các orbital có mức năng lượng cao nhất trước"
      ],
      correctAnswer: 0,
      hint: "Quy tắc Hund hướng dẫn cách điền electron đơn lẻ vào các ô trống orbital để tối đa hóa độ song song và tính ổn định.",
      explanation: "Quy tắc Hund phát biểu trong cùng một phân lớp, các electron được phân bố trên các orbital sao cho số electron độc thân là tối đa và các electron này có chiều tự quay giống nhau."
    },
    {
      question: "Các lớp electron có số electron tối đa được gọi là lớp bão hòa. Tổng số electron tối đa ở lớp L và M là:",
      options: [
        "A. 8 và 10",
        "B. 8 và 18",
        "C. 18 và 32",
        "D. 2 và 8"
      ],
      correctAnswer: 1,
      hint: "Lớp L ứng với n=2, lớp M ứng với n=3. Áp dụng công thức 2n² để tính toán.",
      explanation: "Lớp L (n=2) có tối đa 2 × 2² = 8 electron. Lớp M (n=3) có tối đa 2 × 3² = 18 electron."
    },
    {
      question: "Kí hiệu phân lớp electron nào sau đây được viết KHÔNG đúng theo quy tắc?",
      options: [
        "A. 1s",
        "B. 2p",
        "C. 2d",
        "D. 3d"
      ],
      correctAnswer: 2,
      hint: "Lớp thứ n có đúng n phân lớp. Lớp thứ 2 chỉ có phân lớp s và p.",
      explanation: "Lớp n=2 chỉ có 2 phân lớp là 2s và 2p. Kí hiệu phân lớp 2d là viết sai vì phân lớp d bắt đầu xuất hiện từ lớp thứ 3 (3d)."
    },
    {
      question: "Theo nguyên lí vững bền, trong nguyên tử ở trạng thái cơ bản, các electron chiếm các orbital có mức năng lượng lần lượt là:",
      options: [
        "A. Từ cao xuống thấp",
        "B. Từ thấp đến cao",
        "C. Tùy ý không theo trật tự mức năng lượng nào",
        "D. Chỉ điền đầy đủ các phân lớp d và f trước"
      ],
      correctAnswer: 1,
      hint: "Nước luôn chảy về vùng trũng thấp. Electron cũng sẽ chiếm các vùng có năng lượng thấp và bền nhất trước.",
      explanation: "Hệ ở trạng thái cơ bản khi có năng lượng thấp nhất. Do đó, các electron chiếm các orbital có mức mức năng lượng từ thấp đến cao."
    }
  ]
};
