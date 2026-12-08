/* Thông tin kỳ thi thật cho từng trình độ (hiện ở Luyện → Thi thử).
   Sửa lệ phí, lịch thi ở đây; nhớ đổi CAP_NHAT. Lệ phí thay đổi theo trung tâm và từng năm: luôn ghi "tham khảo".
   Mỗi trình độ: { note?, exams: [{ name, ic, rows: [[mục, nội dung]…], links: [[chữ, url]…] }] } */
window.EXAM_INFO_DATE = '12/2026';
(function () {
  const CAM_CENTRE = ['Tìm trung tâm thi Cambridge tại Việt Nam', 'https://www.cambridgeenglish.org/vn/find-a-centre/find-an-exam-centre/'];
  const camKid = (name, lv, age, parts, fee) => ({
    name, ic: '🛡️',
    rows: [
      ['Dành cho', 'Trẻ em, chủ yếu học sinh tiểu học, làm quen với bài thi tiếng Anh quốc tế. Bài thi nhiều tranh, câu hỏi ngắn, không gây áp lực.'],
      ['Độ tuổi', age],
      ['Trình độ', lv],
      ['Cấu trúc', parts],
      ['Kết quả', 'Không có đỗ hay trượt: mọi thí sinh đều nhận chứng chỉ. Mỗi kỹ năng (Nghe, Đọc & Viết, Nói) được 1–5 khiên, tối đa 15 khiên. Thường tổng từ 10 khiên trở lên là có thể bắt đầu học lên cấp tiếp theo.'],
      ['Đơn vị tổ chức', 'Cambridge University Press & Assessment (Anh). Tại Việt Nam thi qua British Council và các trung tâm khảo thí được Cambridge ủy quyền ở nhiều tỉnh, thành.'],
      ['Lịch thi', 'Nhiều đợt trong năm, mỗi trung tâm công bố lịch riêng (thường vài tháng một đợt, dày hơn vào dịp hè). Có thể thi trên giấy hoặc trên máy tính tùy trung tâm.'],
      ['Đăng ký', 'Phụ huynh đăng ký trực tiếp với trung tâm thi gần nhà (không cần học tại trung tâm đó), nộp bản sao giấy khai sinh và ảnh của con. Nên đăng ký sớm vì hạn chót thường trước ngày thi vài tuần.'],
      ['Lệ phí', fee + ' (tham khảo, khác nhau giữa các trung tâm và khu vực; hỏi trung tâm trước khi nộp).'],
      ['Chứng chỉ', 'Chứng chỉ Cambridge ghi số khiên từng kỹ năng, không có thời hạn. Nhận sau khoảng vài tuần kể từ ngày thi.']
    ],
    links: [CAM_CENTRE]
  });
  const camAdult = (name, url, who, lv, parts, score, fee) => ({
    name, ic: '🎓',
    rows: [
      ['Dành cho', who],
      ['Độ tuổi', 'Không giới hạn. Có bản "for Schools" cho học sinh (nội dung hợp lứa tuổi, cùng độ khó, cùng giá trị chứng chỉ).'],
      ['Trình độ', lv],
      ['Cấu trúc', parts],
      ['Điểm đạt', score],
      ['Đơn vị tổ chức', 'Cambridge University Press & Assessment (Anh). Tại Việt Nam thi qua British Council và các trung tâm khảo thí được Cambridge ủy quyền.'],
      ['Lịch thi', 'Nhiều đợt trong năm, thi trên giấy hoặc trên máy tính; mỗi trung tâm công bố lịch riêng.'],
      ['Đăng ký', 'Thí sinh tự do đăng ký trực tiếp hoặc trực tuyến với trung tâm thi (mang CCCD/hộ chiếu). Hạn chót thường trước ngày thi vài tuần.'],
      ['Lệ phí', fee + ' (tham khảo, khác nhau giữa các trung tâm).'],
      ['Chứng chỉ', 'Chứng chỉ Cambridge ghi điểm theo thang Cambridge English Scale và trình độ CEFR, không có thời hạn (nhưng nơi tiếp nhận có thể yêu cầu chứng chỉ gần đây). Được Bộ GD&ĐT công nhận để quy đổi.']
    ],
    links: [[name + ' (trang chính thức)', url], CAM_CENTRE]
  });
  // C1 Advanced, C2 Proficiency không có bản for Schools
  const noSchools = (e) => { e.rows[1][1] = 'Không giới hạn. Không có bản "for Schools": học sinh thi cùng đề với người lớn.'; return e; };
  const vstep = (lv, score) => ({
    name: 'VSTEP (Khung năng lực ngoại ngữ 6 bậc Việt Nam)', ic: '🏫',
    rows: [
      ['Dành cho', 'Sinh viên cần chuẩn đầu ra ngoại ngữ, học viên cao học, nghiên cứu sinh, công chức, viên chức, giáo viên. Đây là chứng chỉ trong nước phổ biến nhất.'],
      ['Độ tuổi', 'Không giới hạn.'],
      ['Trình độ', lv],
      ['Cấu trúc', 'Bài thi VSTEP bậc 3–5 gồm 4 kỹ năng: Nghe (khoảng 40 phút), Đọc (60 phút), Viết (60 phút), Nói (khoảng 12 phút). Thi trên máy tính hoặc trên giấy tùy trường.'],
      ['Điểm đạt', score],
      ['Đơn vị tổ chức', 'Các trường đại học, học viện được Bộ GD&ĐT cho phép tổ chức thi (vd ĐH Ngoại ngữ – ĐHQG Hà Nội, ĐH Hà Nội, ĐH Sư phạm TP.HCM, ĐH Kinh tế Quốc dân, ĐH Thái Nguyên…). Danh sách thay đổi theo thông báo của Bộ.'],
      ['Lịch thi', 'Mỗi trường công bố lịch riêng, thường hằng tháng hoặc vài tuần một đợt.'],
      ['Đăng ký', 'Thí sinh tự do đăng ký trên trang web hoặc tại phòng khảo thí của trường tổ chức thi (CCCD, ảnh, phiếu đăng ký).'],
      ['Lệ phí', 'Khoảng 1.200.000–1.800.000đ; thí sinh tự do thường 1.800.000đ, sinh viên của trường thường rẻ hơn (tham khảo).'],
      ['Chứng chỉ', 'Chứng chỉ do trường tổ chức thi cấp, ghi bậc đạt được. Thời hạn sử dụng do nơi tiếp nhận quy định (nhiều nơi chỉ nhận chứng chỉ trong vòng 2 năm).']
    ],
    links: [['Thông báo của Bộ GD&ĐT', 'https://moet.gov.vn']]
  });

  window.EXAM_INFO = {
    st: { exams: [camKid('Cambridge Pre A1 Starters', 'Pre A1 (dưới A1): biết từ và câu rất đơn giản về gia đình, đồ vật, con vật, màu sắc, số đếm.',
      'Khoảng 6–8 tuổi (Cambridge thiết kế bộ Starters, Movers, Flyers cho trẻ 7–12 tuổi).',
      'Khoảng 45 phút: Nghe ~20 phút (5 phần), Đọc & Viết ~20 phút (5 phần), Nói 3–5 phút (một giám khảo, nói về tranh).',
      'Khoảng 0,9–1,5 triệu đồng')] },
    mv: { exams: [camKid('Cambridge A1 Movers', 'A1: hiểu và dùng câu đơn giản về trường lớp, thời tiết, sức khỏe, đường đi; đọc hiểu đoạn văn ngắn.',
      'Khoảng 8–11 tuổi.',
      'Khoảng 62 phút: Nghe ~25 phút (5 phần), Đọc & Viết 30 phút (6 phần), Nói 5–7 phút.',
      'Khoảng 1,0–1,6 triệu đồng')] },
    fl: { exams: [camKid('Cambridge A2 Flyers', 'A2 (tương đương A2 Key): giao tiếp được trong tình huống quen thuộc, đọc truyện ngắn, viết vài câu.',
      'Khoảng 9–12 tuổi.',
      'Khoảng 75 phút: Nghe ~25 phút (5 phần), Đọc & Viết 40 phút (7 phần), Nói 7–9 phút.',
      'Khoảng 1,0–1,65 triệu đồng')] },
    a1: {
      note: 'Ở Việt Nam chưa có kỳ thi phổ biến dành riêng cho người lớn trình độ A1. Cách thường dùng: học tiếp lên A2 rồi thi A2 Key. Nếu thi A2 Key mà được 100–119 điểm, chứng chỉ vẫn ghi nhận trình độ A1. Trẻ em có bài thi Movers (A1).',
      exams: [camAdult('Cambridge A2 Key (KET)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/key/',
        'Người mới học muốn có chứng chỉ quốc tế đầu tiên; học sinh cấp 2.',
        'A2. Điểm 100–119 được chứng nhận trình độ A1.',
        'Khoảng 1 giờ 40 phút: Đọc & Viết 60 phút, Nghe ~30 phút, Nói 8–10 phút (thi theo cặp).',
        'Thang Cambridge English Scale: 120–139 đạt A2 (140–150 ghi nhận B1; 100–119 ghi nhận A1).',
        'Khoảng 1,3–2,0 triệu đồng')]
    },
    a2: { exams: [camAdult('Cambridge A2 Key (KET)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/key/',
      'Người học muốn chứng minh tiếng Anh giao tiếp cơ bản; học sinh cấp 2 (bản for Schools).',
      'A2: giao tiếp được trong tình huống hằng ngày quen thuộc, đọc tin nhắn, thông báo ngắn, viết email ngắn.',
      'Khoảng 1 giờ 40 phút: Đọc & Viết 60 phút, Nghe ~30 phút, Nói 8–10 phút (thi theo cặp).',
      'Thang Cambridge English Scale: 120–139 đạt A2 (140–150 ghi nhận B1; 100–119 ghi nhận A1).',
      'Khoảng 1,3–2,0 triệu đồng')] },
    b1: { exams: [
      camAdult('Cambridge B1 Preliminary (PET)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/preliminary/',
        'Học sinh cấp 2–3, sinh viên, người đi làm cần chứng chỉ quốc tế trình độ trung cấp.',
        'B1: hiểu ý chính về công việc, học tập, du lịch; viết email, câu chuyện ngắn; trình bày ý kiến đơn giản.',
        'Khoảng 2 giờ 20 phút: Đọc 45 phút, Viết 45 phút, Nghe ~30 phút, Nói 12–14 phút (thi theo cặp).',
        'Thang Cambridge English Scale: 140–159 đạt B1 (160–170 ghi nhận B2; 120–139 ghi nhận A2).',
        'Khoảng 1,3–1,8 triệu đồng'),
      vstep('Bậc 3 (tương đương B1). Đây là mức chuẩn đầu ra phổ biến của sinh viên đại học không chuyên ngữ.', 'Thang 10 điểm: 4,0–5,5 đạt bậc 3 (B1); 6,0–8,0 đạt bậc 4 (B2); 8,5–10 đạt bậc 5 (C1). Dưới 4,0 không cấp chứng chỉ.')
    ] },
    b2: { exams: [
      camAdult('Cambridge B2 First (FCE)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/first/',
        'Học sinh, sinh viên, người đi làm cần tiếng Anh để học tập, làm việc trong môi trường quốc tế.',
        'B2: hiểu bài báo, bài giảng, tranh luận; viết bài luận, báo cáo; giao tiếp lưu loát với người bản xứ.',
        'Khoảng 3 giờ 30 phút: Đọc & Sử dụng ngôn ngữ 75 phút, Viết 80 phút, Nghe ~40 phút, Nói ~14 phút (thi theo cặp).',
        'Thang Cambridge English Scale: 160–179 đạt B2 (180–190 ghi nhận C1; 140–159 ghi nhận B1).',
        'Khoảng 1,8–2,6 triệu đồng'),
      vstep('Bậc 4 (tương đương B2). Thường là chuẩn đầu ra của học viên thạc sĩ và yêu cầu của một số vị trí tuyển dụng.', 'Thang 10 điểm: 6,0–8,0 đạt bậc 4 (B2); 8,5–10 đạt bậc 5 (C1); 4,0–5,5 chỉ đạt bậc 3 (B1).')
    ] },
    c1: { note: 'C1 tương đương IELTS khoảng 7,0–8,0. Nhiều trường đại học quốc tế và chương trình giảng dạy bằng tiếng Anh chấp nhận C1 Advanced thay cho IELTS.', exams: [
      noSchools(camAdult('Cambridge C1 Advanced (CAE)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/advanced/',
        'Sinh viên, người đi làm cần tiếng Anh học thuật hoặc chuyên môn: du học, làm việc ở môi trường quốc tế, định cư.',
        'C1: đọc hiểu văn bản dài, phức tạp; nhận ra hàm ý; viết bài luận, báo cáo, đề xuất có lập luận chặt; nói trôi chảy, linh hoạt.',
        'Khoảng 3 giờ 55 phút: Đọc & Sử dụng ngôn ngữ 90 phút, Viết 90 phút, Nghe ~40 phút, Nói ~15 phút (thi theo cặp).',
        'Thang Cambridge English Scale: 180–199 đạt C1 (200–210 ghi nhận C2; 160–179 ghi nhận B2).',
        'Khoảng 4,5–5,5 triệu đồng')),
      vstep('Bậc 5 (tương đương C1). Thường là yêu cầu với giảng viên tiếng Anh, giáo viên dạy tiếng Anh THPT và một số vị trí chuyên môn cao.', 'Thang 10 điểm: 8,5–10 đạt bậc 5 (C1); 6,0–8,0 chỉ đạt bậc 4 (B2).')
    ] },
    c2: { note: 'C2 là mức cao nhất của khung CEFR (bậc 6 khung năng lực ngoại ngữ Việt Nam), tương đương IELTS khoảng 8,5–9,0. Kỳ thi VSTEP phổ biến chỉ đo tới bậc 5, nên ở Việt Nam chứng chỉ C2 thường là C2 Proficiency của Cambridge.', exams: [
      noSchools(camAdult('Cambridge C2 Proficiency (CPE)', 'https://www.cambridgeenglish.org/vn/exams-and-tests/proficiency/',
        'Người cần chứng minh trình độ gần như người bản xứ: giảng dạy tiếng Anh, biên phiên dịch, nghiên cứu, học sau đại học ở nước ngoài.',
        'C2: hiểu gần như mọi thứ đọc và nghe; tóm tắt, đánh giá nhiều nguồn; diễn đạt tự nhiên, chính xác cả sắc thái tinh tế.',
        'Khoảng 4 giờ: Đọc & Sử dụng ngôn ngữ 90 phút, Viết 90 phút, Nghe ~40 phút, Nói ~16 phút (thi theo cặp).',
        'Thang Cambridge English Scale: 200–230 đạt C2 (Grade A 220–230, Grade B 213–219, Grade C 200–212); 180–199 ghi nhận C1.',
        'Khoảng 5–6 triệu đồng'))
    ] },
    toeic: { exams: [{
      name: 'TOEIC Listening & Reading', ic: '💼',
      rows: [
        ['Dành cho', 'Sinh viên cần chuẩn đầu ra (nhiều trường yêu cầu 450–600), người đi làm, ứng viên xin việc ở doanh nghiệp nước ngoài, ngân hàng, hàng không, khách sạn.'],
        ['Độ tuổi', 'Không giới hạn.'],
        ['Trình độ', 'Đo từ sơ cấp đến cao cấp, nội dung là tiếng Anh nơi công sở và đời sống hằng ngày. Mốc tham khảo (ETS): khoảng 550 ≈ B1, 785 ≈ B2, 945 ≈ C1; 990 là điểm tối đa.'],
        ['Cấu trúc', '200 câu trắc nghiệm, 120 phút. Nghe 100 câu (45 phút, Part 1–4): tả tranh, hỏi–đáp, hội thoại, bài nói. Đọc 100 câu (75 phút, Part 5–7): điền câu, điền đoạn văn, đọc hiểu.'],
        ['Điểm', 'Thang 10–990 (Nghe 5–495, Đọc 5–495). Không có đỗ/trượt: nơi tiếp nhận tự đặt mức điểm yêu cầu (thường 450, 500, 600 hoặc 650+).'],
        ['Đơn vị tổ chức', 'Bài thi của ETS (Mỹ). Tại Việt Nam do IIG Việt Nam (đại diện ETS) tổ chức tại Hà Nội, TP.HCM, Đà Nẵng và nhiều tỉnh, thành.'],
        ['Lịch thi', 'Gần như hằng tuần tại các thành phố lớn, có thể thi trên giấy hoặc trên máy tính. Xem lịch và chọn ngày trên trang đăng ký của IIG.'],
        ['Đăng ký', 'Thí sinh tự do đăng ký trực tuyến trên trang IIG Việt Nam hoặc tại văn phòng IIG (CCCD/hộ chiếu, ảnh). Ngày thi phải mang đúng giấy tờ đã đăng ký.'],
        ['Lệ phí', 'Khoảng 1.630.000đ cho thí sinh tự do, 1.470.000đ cho học sinh, sinh viên (tham khảo cuối 2026). Thi thêm Nói & Viết tính phí riêng.'],
        ['Chứng chỉ', 'Phiếu điểm (chứng chỉ) TOEIC của ETS, có giá trị 2 năm kể từ ngày thi. Kết quả thường có sau khoảng 1–2 tuần.']
      ],
      links: [['IIG Việt Nam: lịch thi, đăng ký', 'https://iigvietnam.com'], ['TOEIC (trang chính thức của ETS)', 'https://www.ets.org/toeic.html']]
    }] }
  };
})();
