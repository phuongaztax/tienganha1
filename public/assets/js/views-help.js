/* Màn hình: Hướng dẫn (#huong-dan), Điều khoản sử dụng (#dieu-khoan), Chính sách bảo vệ dữ liệu cá nhân (#bao-mat).
   Mở từ chân trang, Cài đặt và hộp đăng ký. Không nằm trong menu chính.
   Đổi nội dung Điều khoản/Chính sách thì tăng TERMS_VER ở đây VÀ trong server/app.js: người đã đăng ký sẽ được hỏi đồng ý lại. */
(function (A) {
  'use strict';
  const MAIL = A.CONTACT_MAIL;
  const TERMS_VER = '2026-12-09', TERMS_DATE = '09/12/2026';
  const mail = (subj, label) => `<a href="mailto:${MAIL}?subject=${encodeURIComponent(subj)}">${label || MAIL}</a>`;
  const PAGES = [['huong-dan', '📖', 'Hướng dẫn'], ['dieu-khoan', '📜', 'Điều khoản sử dụng'], ['bao-mat', '🔒', 'Bảo vệ dữ liệu cá nhân']];
  const sec = (h, body) => `<section class="card doc-sec"><h3>${h}</h3>${body}</section>`;
  const ul = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const frame = (id, title, sub, body) => `<div class="view doc">
    <div class="sec-h"><div><div class="eyebrow">Thông tin</div><h2>${title}</h2></div></div>
    <div class="chips">${PAGES.map(([k, ic, n]) => `<button class="chip" data-go="${k}" aria-pressed="${k === id}"><span aria-hidden="true">${ic}</span> ${n}</button>`).join('')}</div>
    ${sub ? `<p class="note">${sub}</p>` : ''}${body}</div>`;

  /* ---------- Hướng dẫn ---------- */
  A.R['huong-dan'] = (main) => {
    main.innerHTML = frame('huong-dan', 'Hướng dẫn sử dụng', '', `
      <div class="banner good"><span aria-hidden="true">🎁</span><span><b>Chương trình học tiếng Anh hoàn toàn miễn phí.</b> Không thu phí học, không cần thẻ ngân hàng. Bạn có thể học thử ngay không cần tài khoản.</span></div>
      <div class="banner"><span aria-hidden="true">🤖</span><span><b>Nội dung được tạo với sự hỗ trợ của trí tuệ nhân tạo (AI)</b> (từ vựng, câu ví dụ, phiên âm, hội thoại, truyện, đề thi thử, tranh minh họa, giọng đọc) nên <b>có thể còn sai sót</b>. Khi thấy lỗi, bạn vui lòng báo qua email ${mail('Báo lỗi nội dung - Học Tiếng Anh Easy')} để Ban quản trị kiểm tra và chỉnh sửa. Cảm ơn bạn!</span></div>
      ${sec('1. Bắt đầu học', ul([
        'Bấm vào <b>trình độ</b> cạnh logo để chọn: người lớn A1 → C2, trẻ em (Starters, Movers, Flyers) hoặc luyện thi TOEIC. Đổi trình độ không làm mất điểm và từ đã thuộc.',
        'Mở <b>Học → Hôm nay</b>: mỗi ngày làm theo nhiệm vụ của lộ trình (học từ mới, ôn từ cũ, nghe, đọc truyện, giao tiếp).',
        '<b>Học → Lộ trình</b> chia thành các chặng; xong một bài mới mở bài tiếp theo.',
        'Số từ mới mỗi bài vừa sức từng trình độ: Bé Mầm 4 từ, Starters tối đa 6, Movers 8, Flyers 10; người lớn A1 10, A2 12, B1–B2 15, C1–C2 và TOEIC 20; chuyên ngành 10. Chủ đề dài được chia đều thành nhiều phần.',
        '<b>Đây là mức tối thiểu, không phải giới hạn.</b> Tùy khả năng: nếu đã biết nhiều từ hoặc còn thời gian, bạn cứ học tiếp bài sau trong cùng ngày, học càng nhiều càng tốt. Chỉ nên giữ đều đặn mỗi ngày và làm hết phần Ôn tập để không quên từ cũ.',
        '<b>Học → Ôn tập</b> nhắc lại những từ sắp quên (lặp lại ngắt quãng). Số trên biểu tượng là số từ cần ôn hôm nay.',
        'Đặt mục tiêu mỗi ngày (30, 50 hoặc 100 XP) trong <b>Cài đặt</b> (nút cuối cùng ở góc trên bên phải).'
      ]))}
      ${sec('2. Các mục trong menu', ul([
        '<b>Học</b>: Hôm nay, Lộ trình, Từ vựng (theo chủ đề), Ôn tập. <b>Khóa học</b> (nút 🎓) có thêm các chương trình dùng chung: Ngữ pháp (bài học + 6 câu luyện tập), Chữ cái & phiên âm (26 chữ cái, 44 âm IPA, quy tắc đọc đuôi -s/-ed, đánh vần tên/email), Động từ bất quy tắc, Phonics Easy. <b>Mới bắt đầu học</b> thì nên xem mục Chữ cái & phiên âm trước để đọc được phiên âm của từ.',
        '<b>Luyện</b>: Nghe hiểu, Chính tả, Phát âm, Truyện ngắn (bấm vào từ để xem nghĩa, có thể tải PDF), Giao tiếp, Thi thử (đề làm quen và thông tin kỳ thi thật).',
        '<b>Chơi</b>: Trò chơi ôn từ.', '<b>🎁 Đổi điểm</b> (nút cạnh ô điểm trên đầu trang): đổi điểm lấy quà (lật thẻ xếp hình, vườn cây, thời trang Bé Mầm, hình nền học từ vựng, tô màu).',
        '<b>Bảng vàng</b>: Xếp hạng (cần tài khoản) và Thành tích (cấp độ, huy hiệu).'
      ]))}
      ${sec('3. Giọng đọc và luyện nói', ul([
        'Giọng đọc do trình duyệt hoặc hệ điều hành của bạn cung cấp. Vào <b>Cài đặt → Giọng đọc AI</b> để chọn giọng; giọng có chữ <i>Natural</i>, <i>Online</i> hoặc <i>Google</i> thường tự nhiên nhất.',
        'Phần luyện nói dùng tính năng nhận dạng giọng nói của trình duyệt (tốt nhất trên Chrome hoặc Edge). Trình duyệt sẽ hỏi quyền dùng micro; website không ghi âm và không lưu giọng nói của bạn.',
        'Giọng đọc và chấm phát âm của máy chỉ để tham khảo, có thể chưa chính xác như giáo viên.'
      ]))}
      ${sec('4. Tài khoản', ul([
        '<b>Không bắt buộc.</b> Khi học thử, tiến độ chỉ lưu trong trình duyệt trên máy này (xóa dữ liệu trình duyệt là mất).',
        '<b>Đăng ký</b> bằng email + mật khẩu (tối thiểu 8 ký tự) và tên hiển thị để lưu tiến độ trên máy chủ, học tiếp trên máy khác và lên bảng xếp hạng. Khi đăng ký, bạn cần đọc và đồng ý <a href="#dieu-khoan">Điều khoản sử dụng</a> và <a href="#bao-mat">Chính sách bảo vệ dữ liệu cá nhân</a>.',
        'Người dưới 16 tuổi cần có cha mẹ hoặc người giám hộ đồng ý trước khi đăng ký (xem mục Trẻ em trong Chính sách bảo vệ dữ liệu cá nhân).',
        '<b>Tên hiển thị</b> hiện công khai trên bảng xếp hạng; email không hiện cho người khác. Đổi tên, đổi mật khẩu, đăng xuất hoặc <b>xóa tài khoản</b> trong <b>Cài đặt → Tài khoản</b>.',
        `<b>Quên mật khẩu:</b> bấm <b>Đăng nhập → Quên mật khẩu?</b>, nhập email đã đăng ký. Bạn sẽ nhận thư có link đặt mật khẩu mới (dùng một lần, trong 30 phút; nhớ xem cả mục Thư rác/Quảng cáo). Đặt xong, các thiết bị khác tự đăng xuất. Không nhận được thư thì gửi email tới ${mail('Quên mật khẩu - Học Tiếng Anh Easy')} để được hỗ trợ.`
      ]))}
      ${sec('5. Điểm XP và đổi quà', ul([
        'Mỗi câu đúng, bài học, bài đọc xong đều được cộng XP; học liên tục mỗi ngày để giữ chuỗi 🔥.',
        'Bảng xếp hạng tuần chia giải Đồng, Bạc, Vàng, Kim cương; điểm tuần tính lại từ thứ Hai (giờ Việt Nam).',
        'Điểm đổi quà là điểm ảo để vui học, <b>không có giá trị quy đổi thành tiền</b>; tiêu điểm không làm giảm XP và thứ hạng.'
      ]))}
      ${sec('6. Báo lỗi, góp ý', `<p>Gửi email tới ${mail('Góp ý - Học Tiếng Anh Easy')}. Để sửa nhanh, bạn ghi rõ: trình độ (vd A2), mục (vd Từ vựng → chủ đề Gia đình), từ hoặc câu bị sai, nội dung đúng theo bạn và nếu được thì kèm ảnh chụp màn hình.</p>`)}
    `);
  };

  /* ---------- Điều khoản sử dụng ---------- */
  A.R['dieu-khoan'] = (main) => {
    main.innerHTML = frame('dieu-khoan', 'Điều khoản sử dụng', `Phiên bản ${TERMS_DATE}. Áp dụng cho mọi người truy cập và sử dụng website "Học Tiếng Anh Easy".`, `
      ${sec('Điều 1. Giới thiệu và chấp nhận điều khoản', `<p>Website "Học Tiếng Anh Easy" (sau đây gọi là "Website") là chương trình học tiếng Anh trực tuyến do Ban quản trị Website (sau đây gọi là "Ban quản trị") vận hành, liên hệ qua email ${mail('Liên hệ Ban quản trị')}. Khi truy cập, sử dụng Website hoặc đăng ký tài khoản, bạn xác nhận đã đọc, hiểu và đồng ý với Điều khoản này và <a href="#bao-mat">Chính sách bảo vệ dữ liệu cá nhân</a>. Nếu không đồng ý, bạn vui lòng ngừng sử dụng Website.</p>`)}
      ${sec('Điều 2. Dịch vụ miễn phí', ul([
        'Website cung cấp miễn phí các bài học, bài luyện tập, trò chơi, đề thi thử và tài liệu học tiếng Anh. Ban quản trị không thu phí học và không yêu cầu thông tin thanh toán.',
        'Ban quản trị có thể bổ sung, thay đổi, tạm ngừng một phần hoặc toàn bộ nội dung, tính năng để bảo trì, nâng cấp. Nếu sau này có dịch vụ thu phí, Ban quản trị sẽ thông báo rõ ràng trước và chỉ áp dụng khi bạn đồng ý; các nội dung đang miễn phí không tự động chuyển thành thu phí đối với bạn.'
      ]))}
      ${sec('Điều 3. Nội dung được tạo với sự hỗ trợ của AI', ul([
        'Nhiều nội dung trên Website (từ vựng, phiên âm, nghĩa, câu ví dụ, hội thoại, truyện, câu hỏi, đề thi thử, tranh minh họa, giọng đọc) được tạo với sự hỗ trợ của công cụ trí tuệ nhân tạo và được Ban quản trị biên soạn, kiểm tra. Tuy vậy, nội dung <b>có thể còn sai sót</b> về chính tả, nghĩa, phiên âm, ngữ pháp hoặc hình ảnh.',
        `Nội dung chỉ nhằm mục đích tham khảo, hỗ trợ tự học; không thay thế giáo viên, giáo trình chính thức hay tư vấn chuyên môn. Thông tin về kỳ thi (lịch thi, lệ phí, cấu trúc đề) chỉ để tham khảo, bạn cần kiểm tra lại với đơn vị tổ chức thi. Điểm ước tính của đề thi thử không phải là điểm thi chính thức và không bảo đảm kết quả thi thật.`,
        `Khi phát hiện sai sót, bạn vui lòng báo qua email ${mail('Báo lỗi nội dung - Học Tiếng Anh Easy')}. Ban quản trị sẽ xem xét và chỉnh sửa trong thời gian sớm nhất có thể.`
      ]))}
      ${sec('Điều 4. Tài khoản người dùng', ul([
        'Bạn có thể học mà không cần tài khoản. Để lưu tiến độ trên máy chủ và tham gia bảng xếp hạng, bạn đăng ký tài khoản bằng email, mật khẩu và tên hiển thị; bạn cam kết thông tin đăng ký là của chính mình và chính xác.',
        'Người dưới 16 tuổi chỉ đăng ký khi đã có sự đồng ý của cha mẹ hoặc người giám hộ; trẻ từ đủ 7 tuổi đến dưới 16 tuổi cũng cần tự mình đồng ý. Cha mẹ, người giám hộ có trách nhiệm hướng dẫn, giám sát trẻ khi sử dụng Website.',
        'Mỗi người chỉ nên dùng một tài khoản. Bạn tự bảo mật mật khẩu và chịu trách nhiệm về hoạt động dưới tài khoản của mình; nếu nghi ngờ tài khoản bị dùng trái phép, hãy đổi mật khẩu ngay và báo cho Ban quản trị.',
        'Tên hiển thị được công khai trên bảng xếp hạng. Không đặt tên hiển thị mạo danh người khác, tổ chức khác; có nội dung xúc phạm, khiêu dâm, bạo lực, phân biệt đối xử, trái thuần phong mỹ tục, quảng cáo hoặc vi phạm pháp luật. Ban quản trị có quyền đổi hoặc ẩn tên vi phạm.',
        'Bạn có thể tự xóa tài khoản bất cứ lúc nào trong Cài đặt → Tài khoản; toàn bộ dữ liệu của tài khoản sẽ bị xóa và không khôi phục được.'
      ]))}
      ${sec('Điều 5. Hành vi bị cấm', `<p>Khi sử dụng Website, bạn không được thực hiện các hành vi bị cấm theo Luật An ninh mạng, Nghị định số 147/2024/NĐ-CP về quản lý, cung cấp, sử dụng dịch vụ Internet và thông tin trên mạng và các quy định pháp luật khác có liên quan, bao gồm:</p>${ul([
        'Lợi dụng Website để chống lại Nhà nước Cộng hòa xã hội chủ nghĩa Việt Nam; gây phương hại an ninh quốc gia, trật tự an toàn xã hội; phá hoại khối đại đoàn kết dân tộc; tuyên truyền chiến tranh, khủng bố; gây hận thù, mâu thuẫn giữa các dân tộc, tôn giáo.',
        'Đưa thông tin sai sự thật, xúc phạm danh dự, nhân phẩm, uy tín của người khác; thông tin dâm ô, đồi trụy, tội ác; thông tin trái thuần phong mỹ tục.',
        'Tấn công, xâm nhập trái phép, làm gián đoạn hoặc gây quá tải hệ thống; phát tán mã độc; dò quét, khai thác lỗ hổng bảo mật; truy cập trái phép tài khoản hay dữ liệu của người khác.',
        'Tạo tài khoản hàng loạt, dùng công cụ tự động, can thiệp dữ liệu để gian lận điểm, thứ hạng; thu thập dữ liệu của Website hoặc của người dùng khác bằng công cụ tự động khi chưa được phép.',
        'Sao chép, phân phối nội dung của Website vì mục đích thương mại trái với Điều 6.'
      ])}<p>Ban quản trị có quyền xóa nội dung vi phạm, tạm khóa hoặc khóa vĩnh viễn tài khoản vi phạm và phối hợp với cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định của pháp luật.</p>`)}
      ${sec('Điều 6. Quyền sở hữu trí tuệ', ul([
        'Bài học, câu ví dụ, truyện, tranh vẽ, đề thi thử, giao diện và mã nguồn của Website thuộc quyền của Ban quản trị hoặc được sử dụng hợp pháp theo giấy phép của bên thứ ba (vd: hình 3D Fluent Emoji của Microsoft theo giấy phép MIT; phông chữ Google Fonts theo giấy phép mở).',
        'Bạn được xem, in (nút Tải PDF), tải hình nền và sử dụng nội dung cho <b>mục đích học tập cá nhân, giảng dạy phi thương mại</b>, ghi rõ nguồn khi chia sẻ lại. Không được sao chép, bán, đăng lại một phần đáng kể nội dung vì mục đích thương mại khi chưa có sự đồng ý bằng văn bản của Ban quản trị.',
        'Tên các kỳ thi, chứng chỉ (Cambridge, TOEIC, Oxford…) thuộc quyền của chủ sở hữu tương ứng và chỉ được nhắc tới để mô tả trình độ; Website không liên kết và không được các tổ chức này bảo trợ.'
      ]))}
      ${sec('Điều 7. Giới hạn trách nhiệm', ul([
        'Website được cung cấp miễn phí theo hiện trạng ("như hiện có"). Ban quản trị nỗ lực duy trì Website hoạt động ổn định, an toàn nhưng không bảo đảm Website luôn không bị gián đoạn, không có lỗi.',
        'Trong phạm vi pháp luật cho phép, Ban quản trị không chịu trách nhiệm đối với thiệt hại gián tiếp phát sinh từ việc dùng nội dung tham khảo có sai sót, việc mất tiến độ học lưu trên trình duyệt của bạn, hoặc sự cố do thiết bị, đường truyền, trình duyệt của bạn gây ra.',
        'Điều này không loại trừ các quyền của bạn mà pháp luật Việt Nam (bao gồm pháp luật về bảo vệ quyền lợi người tiêu dùng và bảo vệ dữ liệu cá nhân) không cho phép loại trừ.'
      ]))}
      ${sec('Điều 8. Thay đổi điều khoản', `<p>Ban quản trị có thể cập nhật Điều khoản này và Chính sách bảo vệ dữ liệu cá nhân cho phù hợp với quy định pháp luật và hoạt động của Website. Phiên bản mới được đăng trên trang này, ghi rõ ngày áp dụng. Với thay đổi quan trọng, người dùng có tài khoản sẽ được thông báo khi đăng nhập và cần đồng ý lại để tiếp tục sử dụng tài khoản; nếu không đồng ý, bạn có quyền xóa tài khoản.</p>`)}
      ${sec('Điều 9. Luật áp dụng và giải quyết tranh chấp', `<p>Điều khoản này được điều chỉnh bởi pháp luật nước Cộng hòa xã hội chủ nghĩa Việt Nam, bao gồm Bộ luật Dân sự, Luật Giao dịch điện tử, Luật An ninh mạng, Luật Bảo vệ quyền lợi người tiêu dùng, Luật Sở hữu trí tuệ, Luật Bảo vệ dữ liệu cá nhân và các văn bản hướng dẫn. Tranh chấp (nếu có) trước hết được giải quyết bằng thương lượng, hòa giải; nếu không thành, một trong các bên có quyền yêu cầu Tòa án có thẩm quyền tại Việt Nam giải quyết.</p>`)}
      ${sec('Điều 10. Liên hệ', `<p>Mọi câu hỏi, khiếu nại, báo lỗi, yêu cầu liên quan đến Điều khoản này: ${mail('Liên hệ về Điều khoản sử dụng')}.</p>`)}
    `);
  };

  /* ---------- Chính sách bảo vệ dữ liệu cá nhân ---------- */
  A.R['bao-mat'] = (main) => {
    main.innerHTML = frame('bao-mat', 'Chính sách bảo vệ dữ liệu cá nhân', `Phiên bản ${TERMS_DATE}. Xây dựng theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định số 356/2025/NĐ-CP. Chính sách này là một phần của <a href="#dieu-khoan">Điều khoản sử dụng</a>.`, `
      ${sec('1. Bên kiểm soát và xử lý dữ liệu', `<p>Ban quản trị Website "Học Tiếng Anh Easy" là bên kiểm soát và xử lý dữ liệu cá nhân của người dùng. Liên hệ về dữ liệu cá nhân: ${mail('Yêu cầu về dữ liệu cá nhân')}.</p>`)}
      ${sec('2. Dữ liệu chúng tôi thu thập', ul([
        '<b>Khi học thử (không đăng nhập):</b> tiến độ học và cài đặt chỉ lưu trong bộ nhớ trình duyệt (localStorage) trên máy của bạn, không gửi về máy chủ.',
        '<b>Khi đăng ký tài khoản:</b> địa chỉ email, tên hiển thị, mật khẩu. Mật khẩu chỉ được lưu dưới dạng mã băm một chiều (scrypt), không ai, kể cả Ban quản trị, đọc được mật khẩu gốc. Chúng tôi lưu kèm thời điểm và phiên bản điều khoản bạn đã đồng ý để làm bằng chứng về sự đồng ý.',
        '<b>Trong quá trình học (khi đăng nhập):</b> tiến độ học (từ đã học, bài đã xong, điểm XP, chuỗi ngày học, điểm tuần, giải đấu, kết quả thi thử, cài đặt như mục tiêu ngày, giọng đọc).',
        '<b>Khi lấy lại mật khẩu:</b> mã đặt lại mật khẩu gửi tới email của bạn; máy chủ chỉ lưu mã băm, mã dùng một lần và hết hạn sau 30 phút.',
        '<b>Dữ liệu kỹ thuật:</b> cookie phiên đăng nhập (chỉ lưu mã băm trên máy chủ, hết hạn sau 30 ngày); địa chỉ IP được dùng tạm thời trong bộ nhớ máy chủ để chống dò mật khẩu và tạo tài khoản hàng loạt; nhật ký kỹ thuật của máy chủ có thể ghi địa chỉ IP, thời điểm truy cập để bảo đảm an ninh hệ thống.',
        '<b>Thống kê lượt truy cập ẩn danh:</b> mỗi lần mở trang, trình duyệt báo cho máy chủ đây có phải lần đầu trong ngày hoặc lần đầu từ trước tới nay hay không (dựa trên một mục ngày truy cập lưu trong bộ nhớ trình duyệt). Máy chủ chỉ cộng số lượt theo ngày, không lưu IP, không gắn với tài khoản hay thiết bị cụ thể.',
        'Chúng tôi <b>không</b> thu thập số điện thoại, số định danh cá nhân, địa chỉ, vị trí, hình ảnh, giọng nói hay dữ liệu cá nhân nhạy cảm. Website không dùng cookie quảng cáo hay công cụ theo dõi hành vi.'
      ]))}
      ${sec('3. Mục đích xử lý', ul([
        'Tạo, quản lý tài khoản và xác thực đăng nhập; gửi email lấy lại mật khẩu khi bạn yêu cầu (Website không gửi email quảng cáo).',
        'Lưu và đồng bộ tiến độ học giữa các thiết bị; tính điểm, huy hiệu, chuỗi ngày học.',
        'Hiển thị bảng xếp hạng (tên hiển thị, điểm, giải đấu).',
        'Bảo đảm an ninh, an toàn hệ thống; phòng chống gian lận, truy cập trái phép.',
        'Trả lời yêu cầu hỗ trợ, báo lỗi, khiếu nại do bạn gửi tới.',
        'Chúng tôi <b>không bán, không cho thuê</b> dữ liệu cá nhân và không dùng dữ liệu của bạn cho quảng cáo, tiếp thị.'
      ]))}
      ${sec('4. Dữ liệu được công khai', `<p>Chỉ <b>tên hiển thị</b> cùng điểm XP, điểm tuần và giải đấu của bạn hiện trên bảng xếp hạng cho người dùng khác. Email và các dữ liệu còn lại không công khai. Bạn có thể đổi tên hiển thị bất cứ lúc nào (không nên dùng họ tên đầy đủ nếu không muốn người khác nhận ra).</p>`)}
      ${sec('5. Chia sẻ dữ liệu và dịch vụ bên ngoài', ul([
        'Ban quản trị không chuyển dữ liệu cá nhân của bạn cho bên thứ ba, trừ khi có yêu cầu của cơ quan nhà nước có thẩm quyền theo quy định của pháp luật.',
        'Email lấy lại mật khẩu được gửi qua dịch vụ thư điện tử (SMTP) mà Ban quản trị sử dụng (vd Gmail của Google); nhà cung cấp dịch vụ này xử lý địa chỉ email người nhận và nội dung thư để chuyển thư tới bạn.',
        'Trình duyệt của bạn tải phông chữ từ Google Fonts nên Google có thể nhận địa chỉ IP và thông tin trình duyệt theo chính sách riêng của Google.',
        'Giọng đọc và nhận dạng giọng nói do trình duyệt/hệ điều hành của bạn cung cấp. Một số trình duyệt (vd Chrome) gửi âm thanh tới máy chủ của nhà cung cấp trình duyệt để nhận dạng; Website không nhận, không ghi âm và không lưu giọng nói của bạn.',
        'Dữ liệu được lưu trên máy chủ do Ban quản trị thuê. Nếu sau này cần chuyển dữ liệu ra nước ngoài, Ban quản trị sẽ thực hiện đúng thủ tục theo quy định của pháp luật về bảo vệ dữ liệu cá nhân.'
      ]))}
      ${sec('6. Biện pháp bảo vệ', ul([
        'Kết nối được mã hóa HTTPS; mật khẩu và mã phiên chỉ lưu dạng băm; cookie đăng nhập đặt chế độ HttpOnly, Secure, SameSite.',
        'Giới hạn số lần thử đăng nhập, đổi mật khẩu, đăng ký; kiểm tra nguồn gửi yêu cầu để chống giả mạo (CSRF).',
        'Chỉ Ban quản trị được truy cập máy chủ và trang quản trị (xem số liệu thống kê, danh sách tài khoản để quản lý, khóa tài khoản vi phạm); dữ liệu được sao lưu hằng ngày để phòng sự cố.',
        'Khi xảy ra sự cố lộ, mất dữ liệu cá nhân, Ban quản trị sẽ khắc phục, thông báo cho cơ quan chuyên trách và người dùng bị ảnh hưởng theo thời hạn và cách thức pháp luật quy định.'
      ]))}
      ${sec('7. Thời gian lưu trữ', `<p>Dữ liệu tài khoản được lưu trong thời gian bạn còn sử dụng tài khoản. Khi bạn xóa tài khoản, dữ liệu bị xóa ngay khỏi cơ sở dữ liệu đang hoạt động; các bản sao lưu cũ tự xóa sau tối đa 14 ngày. Phiên đăng nhập hết hạn sau 30 ngày. Dữ liệu học thử nằm trong trình duyệt của bạn, bạn tự xóa được bằng nút "Xóa toàn bộ tiến độ" trong Cài đặt hoặc xóa dữ liệu trình duyệt.</p>`)}
      ${sec('8. Quyền của bạn (chủ thể dữ liệu)', `<p>Theo pháp luật về bảo vệ dữ liệu cá nhân, bạn có các quyền: được biết về hoạt động xử lý dữ liệu; đồng ý hoặc không đồng ý, rút lại sự đồng ý; xem, chỉnh sửa, yêu cầu cung cấp dữ liệu; yêu cầu xóa, hạn chế xử lý dữ liệu; phản đối xử lý dữ liệu; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường thiệt hại theo quy định của pháp luật.</p>${ul([
        '<b>Tự thực hiện ngay:</b> đổi tên hiển thị, đổi mật khẩu, <b>xóa tài khoản</b> (đồng thời là rút lại sự đồng ý) trong Cài đặt → Tài khoản.',
        `<b>Gửi yêu cầu khác</b> (xem, nhận bản sao, chỉnh sửa, hạn chế xử lý, phản đối, khiếu nại) qua email ${mail('Yêu cầu về dữ liệu cá nhân')} từ địa chỉ email đã đăng ký. Ban quản trị sẽ phản hồi trong thời hạn pháp luật quy định.`,
        'Việc rút lại sự đồng ý không ảnh hưởng tới tính hợp pháp của việc xử lý dữ liệu đã thực hiện trước đó. Nếu bạn rút lại đồng ý cho các mục đích cần thiết (lưu tài khoản, tiến độ), Website không thể tiếp tục cung cấp dịch vụ cho tài khoản đó.'
      ])}`)}
      ${sec('9. Dữ liệu cá nhân của trẻ em', ul([
        'Website có nội dung cho trẻ em (Starters, Movers, Flyers). Trẻ em có thể học mà không cần tài khoản.',
        'Người dưới 16 tuổi chỉ được đăng ký tài khoản khi có sự đồng ý của cha mẹ hoặc người giám hộ; trẻ từ đủ 7 tuổi trở lên cũng cần tự mình đồng ý. Khuyến khích cha mẹ đăng ký bằng email của mình và đặt tên hiển thị không phải họ tên thật của trẻ.',
        `Cha mẹ, người giám hộ có thể yêu cầu xem, chỉnh sửa hoặc xóa dữ liệu của trẻ qua ${mail('Yêu cầu về dữ liệu của trẻ em')}. Nếu phát hiện tài khoản của trẻ được tạo khi chưa có sự đồng ý, Ban quản trị sẽ xóa tài khoản đó.`
      ]))}
      ${sec('10. Cookie và bộ nhớ trình duyệt', `<p>Website chỉ dùng một cookie cần thiết (<code>ta1_sid</code>) để giữ đăng nhập và bộ nhớ trình duyệt (localStorage) để lưu tiến độ, trình độ, cài đặt và ngày truy cập gần nhất (để đếm lượt truy cập ẩn danh). Không dùng cookie quảng cáo, cookie phân tích của bên thứ ba.</p>`)}
      ${sec('11. Cập nhật chính sách', `<p>Chính sách có thể được cập nhật theo quy định pháp luật; phiên bản mới được đăng tại đây. Thay đổi quan trọng sẽ được thông báo khi bạn đăng nhập và cần bạn đồng ý lại.</p>`)}
    `);
  };

  A.TERMS_VER = TERMS_VER;
})(window.TA1APP);
