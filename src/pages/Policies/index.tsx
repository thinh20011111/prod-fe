import React, { useEffect, useState, useRef } from 'react';
import './styles.css';

const Policies: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('intro');
  const [tocOpen, setTocOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const sections = [
    { id: 'intro', title: 'Giới thiệu' },
    { id: 'scope', title: '1. Phạm vi điều chỉnh của chính sách' },
    { id: 'rights', title: '2. Quyền và nghĩa vụ của người sử dụng' },
    { id: 'info-collected', title: '3. Các thông tin mà EMSO thu thập' },
    { id: 'google-data', title: '4. Dữ liệu người dùng Google' },
    { id: 'usage', title: '5. Cách EMSO sử dụng dữ liệu' },
    { id: 'sharing', title: '6. Chia sẻ dữ liệu' },
    { id: 'storage', title: '7. Lưu trữ thông tin' },
    { id: 'security', title: '8. Bảo mật dữ liệu' },
    { id: 'retention', title: '9. Lưu giữ & xóa dữ liệu' },
    { id: 'sharing-info', title: '10. Đối với thông tin mà chúng tôi chia sẻ' },
    { id: 'children', title: '11. Đối với trẻ em dưới 14 tuổi' },
    { id: 'protection', title: '12. Bảo mật thông tin của người dùng' },
    { id: 'privacy', title: '13. Quyền riêng tư của người dùng' },
    { id: 'contact', title: '14. Cách thức liên hệ với chúng tôi' },
    { id: 'conclusion', title: 'Lời kết' }
  ];

  useEffect(() => {
    const headingElements = Array.from(
      document.querySelectorAll('section[data-id]')
    ) as HTMLElement[];

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            if (id) setActiveId(id);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -60% 0px', threshold: 0 }
    );

    headingElements.forEach(el => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  function handleToggleTOC() {
    setTocOpen(prev => !prev);
  }

  return (
    <div className="policies-root font-sans text-gray-900 bg-gray-50 min-h-screen">
      <header className="policies-header bg-white shadow-sm py-4 sticky top-0 z-10">
        <div className="policies-container max-w-5xl mx-auto px-6 flex items-center">
          <a
            href="/"
            className="policies-logo font-bold text-blue-600 text-2xl hover:text-blue-700 transition-colors"
          >
            Emso
            <span className="text-gray-500"> Policies</span>
          </a>
        </div>
      </header>

      <main className="policies-container max-w-6xl mx-auto px-6 py-12">
        <div className="policies-grid">
          <aside
            id="policies-toc"
            className={`policies-toc ${tocOpen ? 'open' : ''}`}
            aria-label="Table of contents"
          >
            <div className="toc-inner">
              <div className="toc-header">
                <strong>Mục lục</strong>
                <button
                  className="toc-close"
                  onClick={handleToggleTOC}
                  aria-label="Đóng mục lục"
                >
                  ×
                </button>
              </div>
              <nav>
                <ul>
                  {sections.map(s => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className={activeId === s.id ? 'active' : ''}
                        onClick={() => setTocOpen(false)}
                      >
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="policies-content">
            <button
              className="toc-toggle"
              onClick={handleToggleTOC}
              aria-expanded={tocOpen}
              aria-controls="policies-toc"
            >
              Mục lục
            </button>

            <h1 className="title text-4xl font-bold text-center text-gray-800 mb-10">
              CHÍNH SÁCH CỦA EMSO VỀ QUYỀN RIÊNG TƯ VÀ TIÊU CHUẨN BẢO MẬT
            </h1>

            <section
              data-id="intro"
              id="intro"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Giới thiệu
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi muốn Người dùng nắm được các thông tin về việc các
                thông tin mà chúng tôi thu thập của người dùng, cũng như cách mà
                chúng tôi sử dụng và chia sẻ các thông tin đó. Điều này được nêu
                tại Thỏa Thuận Dịch Vụ Chung. Chúng tôi cụ thể nó ra bằng Chính
                Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật của Mạng xã hội
                EMSO.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật này giải
                thích cho người sử dụng về cách mà chúng tôi thu thập, sử dụng,
                chia sẻ, lưu giữ và chuyển thông tin. Chúng tôi cung cấp cho bạn
                các quyền mà bạn có trong từng mục của Chính Sách. Điều này giúp
                cho Người dùng đọc và hiểu rõ hơn bằng cách diễn đạt đơn giản
                hơn khiến các điều khoản trở nên dễ hiểu. Chúng tôi cam kết bảo
                vệ và tôn trọng quyền riêng tư của Người dùng.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Người dùng cần phải biết cách kiểm soát quyền riêng tư và bảo
                mật các thông tin của mình để tối ưu việc sử dụng và tăng cường
                các trải nghiệm của Người dùng trên ứng dụng của Nền tảng.
              </p>
            </section>

            <section
              data-id="scope"
              id="scope"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                1. Phạm vi điều chỉnh của chính sách
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chính sách này áp dụng cho các tính năng sau trên nền tảng EMSO:
              </p>
              <ul className="list-disc ml-6 text-gray-600 leading-relaxed">
                <li>1.1. Trò chuyện</li>
                <li>1.2. Nhóm</li>
                <li>1.3. Sự kiện</li>
                <li>1.4. Gọi vốn</li>
                <li>1.5. Tuyển dụng</li>
                <li>1.6. Trang</li>
                <li>1.7. Không gian học tập</li>
                <li>1.8. Không gian thương mại</li>
                <li>1.9. Đơn đặt hàng và thanh toán</li>
                <li>1.10. Hiến máu</li>
                <li>1.11. Không gian âm nhạc</li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                Ngoài ra, chính sách này cũng áp dụng cho người dùng sử dụng
                hoặc đăng nhập vào nền tảng EMSO thông qua tài khoản Google, bao
                gồm các trường hợp ứng dụng truy cập dữ liệu người dùng Google
                (Google User Data).
              </p>
            </section>

            <section
              data-id="rights"
              id="rights"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                2. Quyền và nghĩa vụ của người sử dụng nền tảng của EMSO
              </h2>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                2.1. Quyền của người sử dụng
              </h3>
              <ul className="list-disc ml-6 text-gray-600 leading-relaxed">
                <li>
                  <strong>Quyền được biết:</strong> Người dùng có quyền được
                  biết về cách chúng tôi thu thập, sử dụng và chia sẻ các thông
                  tin mà chúng tôi thu thập từ người dùng theo phương thức chủ
                  động hay các thông tin mà người dùng chia sẻ trong quá trình
                  sử dụng dịch vụ của chúng tôi.
                </li>
                <li>
                  <strong>Quyền đồng ý:</strong> Người dùng có quyền đồng ý về
                  các điều khoản trong Thỏa Thuận Dịch Vụ Chung mà chúng tôi ban
                  hành. Người dùng có quyền theo luật định về việc đồng ý khi
                  tham gia vào nền tảng đồng nghĩa với việc chấp thuận với các
                  văn bản mà EMSO ban hành khi sử dụng trong quá trình sử dụng
                  nền tảng.
                </li>
                <li>
                  <strong>Quyền truy cập:</strong> Người dùng có quyền truy cập
                  vào nền tảng của EMSO trong quá trình sử dụng dịch vụ. Quyền
                  truy cập vào các tính năng mà EMSO cung cấp cũng như các cài
                  đặt của sản phẩm để cập nhật, chỉnh sửa, thay đổi các thông
                  tin của mình và các cài đặt khác.
                </li>
                <li>
                  <strong>Quyền rút lại sự đồng ý:</strong> Cùng với quyền đồng
                  ý thì người dùng cũng có quyền rút lại sự đồng ý. Trong quá
                  trình sử dụng dịch vụ tại bất kỳ thời điểm nào người dùng cũng
                  có thể rút lại sự đồng ý đối với Thỏa Thuận Dịch Vụ Chung của
                  Chúng tôi. Trừ những trường hợp khác do pháp luật quy định.
                </li>
                <li>
                  <strong>Quyền xóa dữ liệu:</strong> Người dùng có quyền tự xóa
                  các dữ liệu của mình khi sử dụng nền tảng hoặc yêu cầu chúng
                  tôi xóa dữ liệu thuộc về người dùng, trừ các trường hợp khác
                  do pháp luật quy định. Trong trường hợp người dùng yêu cầu
                  chúng tôi xóa dữ liệu thì người dùng cần thực hiện đúng quy
                  trình do EMSO ban hành.
                </li>
                <li>
                  <strong>Quyền hạn chế xử lý dữ liệu:</strong> Người dùng có
                  quyền yêu cầu Chúng tôi hạn chế xử lý dữ liệu đối với các dữ
                  liệu thuộc sở hữu của Người dùng. Trình tự và thủ tục theo
                  luật định.
                </li>
                <li>
                  <strong>Quyền cung cấp dữ liệu:</strong> Người dùng có quyền
                  cung cấp cho chúng tôi các dữ liệu cá nhân của mình nhằm mục
                  đích cho việc sử dụng dịch vụ.
                </li>
                <li>
                  <strong>Quyền phản đối xử lý dữ liệu:</strong> Người dùng có
                  quyền phản đối việc chúng tôi xử lý dữ liệu khi chúng tôi nhằm
                  ngăn chặn hoặc hạn chế tiết lộ dữ liệu cá nhân hoặc sử dụng
                  cho mục đích quảng cáo, tiếp thị. Trình tự thủ tục theo quy
                  định của EMSO và luật định.
                </li>
                <li>
                  <strong>Quyền khiếu nại, tố cáo:</strong> Người dùng có quyền
                  khiếu nại, tố cáo khi chúng tôi sử dụng các dữ liệu cá nhân
                  bất hợp pháp.
                </li>
                <li>
                  <strong>Quyền yêu cầu bồi thường thiệt hại:</strong> Người
                  dùng có quyền yêu cầu bồi thường thiệt hại khi xảy ra vi phạm.
                  Điều này căn cứ vào thỏa thuận sử dụng dịch vụ và pháp luật
                  hiện hành quy định.
                </li>
                <li>
                  <strong>Quyền tự bảo vệ:</strong> Người dùng có quyền tự bảo
                  vệ dữ liệu cá nhân của mình.
                </li>
              </ul>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                2.2. Nghĩa vụ của người dùng
              </h3>
              <ul className="list-disc ml-6 text-gray-600 leading-relaxed">
                <li>
                  Tự bảo vệ dữ liệu cá nhân của mình hoặc yêu cầu EMSO bảo vệ dữ
                  liệu cá nhân khi xảy ra dữ liệu bị rò rỉ hoặc mất an toàn.
                  Người dùng có thể tự bảo vệ dữ liệu cá nhân bằng cách kích
                  hoạt các tính năng bảo mật trên nền tảng như xác thực 2 lớp
                  khi đăng nhập, giúp bảo vệ tài khoản bởi các đăng nhập trái
                  phép.
                </li>
                <li>
                  Tôn trọng, bảo vệ dữ liệu của người dùng khác: Người dùng khi
                  hoạt động trên nền tảng Mạng xã hội EMSO có nghĩa vụ tôn
                  trọng, bảo vệ dữ liệu của người dùng khác như bảo vệ dữ liệu
                  của chính bản thân mình.
                </li>
                <li>
                  Tham gia tuyên truyền, phổ biến kỹ năng bảo vệ dữ liệu cá
                  nhân: Người dùng có nghĩa vụ tuyên truyền, phổ biến kỹ năng
                  bảo vệ dữ liệu cá nhân cho người dùng khác.
                </li>
                <li>
                  Các nghĩa vụ khác do luật định: Người dùng có nghĩa vụ khác
                  khi pháp luật có quy định. Có nghĩa vụ phối hợp với các cơ
                  quan chức năng khi có yêu cầu.
                </li>
              </ul>
            </section>

            <section
              data-id="info-collected"
              id="info-collected"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                3. Các thông tin mà EMSO thu thập và mục đích của việc thu thập
              </h2>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                3.1. Thông tin Người dùng cung cấp
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Đối với Người dùng phổ thông: Thông tin dữ liệu cá nhân do Người
                dùng cung cấp theo quy định khi khởi tạo tài khoản khi sử dụng
                Nền tảng Mạng xã hội EMSO là những thông tin bao gồm: Họ và tên,
                ngày tháng năm sinh, số điện thoại, giới tính, thư điện tử
                (Email). Người dùng cần xác minh bằng Email hoặc số điện thoại
                khi khởi tạo tài khoản.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Lưu ý: Để sử dụng các tính năng nâng cao như Gọi Vốn; Tuyển
                Dụng; Không Gian Thương Mại, Không Gian Học Tập nhằm mục tiêu
                Kinh doanh, kiếm tiền trên Mạng xã hội EMSO Người dùng cần xác
                minh danh tính để mở khóa các chức năng này bằng cách cung cấp
                cho chúng tôi các thông tin như: số CMND/CCCD/Passport; nơi
                sinh; nghề nghiệp; địa chỉ.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Đối với Người dùng là đại diện của Pháp Nhân; Tổ Chức; Doanh
                Nghiệp, cần cung cấp các thông tin như tên của Pháp Nhân, Tổ
                Chức, Doanh Nghiệp; mã số thuế; địa chỉ trụ sở đăng ký; địa chỉ
                liên hệ; Người đại diện theo pháp luật; chức vụ, địa chỉ thư
                điện tử quản trị, số điện thoại của người quản trị tài khoản.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Ngoài ra còn có các thông tin Người dùng khởi tạo công khai hoặc
                chủ động cung cấp cho chúng tôi trong quá trình sử dụng dịch vụ
                bao gồm các hoạt động như: dòng trạng thái; ảnh đại diện; ảnh
                bìa; tên liên hệ tùy chỉnh; thông tin khảo sát người dùng điền
                thông qua nền tảng.
              </p>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                3.2. Mục đích của việc thu thập
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Người dùng cung cấp thông tin giúp chúng tôi có thông tin để
                khởi tạo tài khoản, xác minh danh tính đối với Người dùng nhằm
                mục đích để đảm bảo quyền lợi cho Người dùng. Trong trường hợp
                Người dùng quên mật khẩu hay mất tài khoản, dựa trên các thông
                tin được xác thực chúng tôi có thể cấp lại cho người dùng mật
                khẩu và lấy lại tài khoản để đảm bảo quyền và lợi ích cho Người
                dùng...
              </p>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                3.3. Thông tin mà chúng tôi chủ động thu thập
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi chủ động thu thập các thông tin bao gồm: Thông tin ứng
                dụng; Thiết bị và Mạng Internet; thông tin liên quan đến hệ điều
                hành thiết bị như là phiên bản, ngôn ngữ mặc định, chất lượng
                tín hiệu từ thiết bị, mức năng lượng và các dữ liệu tương tự...
              </p>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                3.4. Mục đích của việc thu thập
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi chủ động thu thập thông tin từ Người dùng bao gồm
                nhưng không giới hạn là: Danh bạ điện thoại; thông tin vị trí;
                địa chỉ IP… Đây là những thông tin được thu thập dưới sự chấp
                thuận của Người dùng về việc cấp quyền cho Nền tảng truy cập...
              </p>
            </section>

            <section
              data-id="google-data"
              id="google-data"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                4. Dữ liệu người dùng Google mà EMSO truy cập
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EMSO có thể truy cập các loại dữ liệu người dùng Google khi
                người dùng đăng nhập hoặc sử dụng các dịch vụ tích hợp Google,
                bao gồm: Thông tin hồ sơ cơ bản (tên, email, ảnh đại diện, ID
                tài khoản Google); Token xác thực truy cập do Google cấp; Các dữ
                liệu khác mà người dùng tự nguyện cấp quyền (ví dụ: tệp, ảnh,
                thông tin vị trí)...
              </p>
            </section>

            <section
              data-id="usage"
              id="usage"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                5. Cách EMSO sử dụng dữ liệu người dùng Google
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EMSO sử dụng dữ liệu người dùng Google cho các mục đích sau:
                Đăng nhập và xác thực tài khoản an toàn; Cá nhân hóa trải nghiệm
                của người dùng (hiển thị tên, ảnh đại diện Google...); Hỗ trợ
                người dùng trong các tình huống khôi phục tài khoản hoặc liên hệ
                xác minh; Phân tích hành vi sử dụng nhằm cải thiện chất lượng
                dịch vụ và phát triển tính năng mới...
              </p>
            </section>

            <section
              data-id="sharing"
              id="sharing"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                6. Chia sẻ dữ liệu người dùng Google
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EMSO chỉ chia sẻ dữ liệu người dùng Google trong các trường hợp
                sau: Với nhà cung cấp dịch vụ kỹ thuật, thanh toán hoặc xác thực
                (như Google, MoMo, VNPAY, VTC PAY) để đảm bảo vận hành dịch vụ;
                Khi có yêu cầu hợp pháp từ cơ quan nhà nước có thẩm quyền; Với
                đối tác phân tích dữ liệu nhằm nâng cao chất lượng và trải
                nghiệm người dùng, dữ liệu chia sẻ trong trường hợp này sẽ được
                ẩn danh...
              </p>
            </section>

            <section
              data-id="storage"
              id="storage"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                7. Lưu trữ thông tin của người dùng
              </h2>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                7.1. Địa điểm và thời gian lưu trữ
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi lưu trữ thông tin về tài khoản của Người dùng tại các
                máy chủ đặt tại Việt Nam trong khoảng thời gian cần thiết để
                cung cấp dịch vụ theo Thỏa Thuận Dịch Vụ Chung của EMSO.
              </p>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                7.2. Thời gian lưu trữ
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi lưu trữ trong vòng hai năm đối với các thông tin tài
                khoản, đăng nhập, địa chỉ IP và nhật ký xử lý thông tin.
              </p>
              <h3 className="text-xl font-medium text-gray-700 mt-6 mb-3">
                7.3. Đáp ứng pháp luật
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi đảm bảo hệ thống máy chủ đặt tại Việt Nam, có thể đáp
                ứng việc thanh tra, kiểm tra và cung cấp thông tin theo yêu cầu
                của cơ quan có thẩm quyền.
              </p>
            </section>

            <section
              data-id="security"
              id="security"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                8. Bảo mật dữ liệu người dùng Google
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EMSO áp dụng các biện pháp bảo mật nghiêm ngặt như mã hóa dữ
                liệu, xác thực hai lớp (2FA), tường lửa và kiểm soát truy cập
                nội bộ. Mọi quyền truy cập dữ liệu đều được giới hạn với nhân sự
                có thẩm quyền và ghi lại trong nhật ký bảo mật...
              </p>
            </section>

            <section
              data-id="retention"
              id="retention"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                9. Lưu giữ & xóa dữ liệu
              </h2>
              <p className="text-gray-600 leading-relaxed">
                EMSO chỉ lưu giữ dữ liệu người dùng Google trong thời gian cần
                thiết để cung cấp dịch vụ hoặc theo yêu cầu pháp luật. Người
                dùng có thể yêu cầu xóa dữ liệu của mình bằng cách: Gửi email
                đến{' '}
                <a
                  href="mailto:phapche@emso.vn"
                  className="text-blue-600 hover:underline"
                >
                  phapche@emso.vn
                </a>
                , hoặc thực hiện thao tác “Xóa tài khoản” trong phần cài đặt của
                ứng dụng...
              </p>
            </section>

            <section
              data-id="sharing-info"
              id="sharing-info"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                10. Đối với thông tin mà chúng tôi chia sẻ
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi chia sẻ thông tin và nội dung cho nhà cung cấp dịch vụ
                hỗ trợ hoạt động kinh doanh của chúng tôi, chẳng hạn nhà cung
                cấp dịch vụ thanh toán như MOMO, VTC PAY, VNPAY - những nhà cung
                cấp dịch vụ thanh toán này phải đáp ứng điều kiện có chứng chỉ
                bảo mật thanh toán PCI DSS...
              </p>
            </section>

            <section
              data-id="children"
              id="children"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                11. Đối với trẻ em dưới 14 tuổi
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi chỉ cung cấp dịch vụ cho người đã đủ 14 tuổi trở lên.
                Trong trường hợp Người dùng chưa đủ 14 tuổi và chưa có chứng
                minh nhân dân/thẻ căn cước công dân/hộ chiếu, thì Người giám hộ
                hợp pháp quyết định việc đăng ký thông tin cá nhân của người
                giám hộ...
              </p>
            </section>

            <section
              data-id="protection"
              id="protection"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                12. Bảo mật thông tin của người dùng
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi không ngừng nỗ lực bảo vệ Người dùng trước mọi nguy cơ
                mất an toàn thông tin. Chúng tôi luôn cố gắng xây dựng nền tảng
                về mặt kỹ thuật, liên tục duy trì các tính năng bảo mật mạnh mẽ
                và chuyên sâu nhằm bảo vệ Thông tin tài khoản của Người dùng
                được lưu trữ và xử lý một cách an toàn...
              </p>
            </section>

            <section
              data-id="privacy"
              id="privacy"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                13. Quyền riêng tư của người dùng
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi cung cấp một số công cụ mà Người dùng có thể lựa chọn
                và sử dụng thông qua giao diện Người dùng để kiểm soát thông tin
                tài khoản, ví dụ tính năng quyền riêng tư cho phép kiểm soát
                Người dùng khác xem và bình luận nội dung của Người Dùng...
              </p>
            </section>

            <section
              data-id="contact"
              id="contact"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                14. Cách thức liên hệ với chúng tôi
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Trong trường hợp Người dùng có thắc mắc hoặc báo cáo vi phạm,
                vui lòng liên hệ:
              </p>
              <ul className="list-disc ml-6 text-gray-600 leading-relaxed">
                <li>
                  <strong>Tiêu đề:</strong> [Báo Cáo Vi Phạm; Thắc mắc]
                </li>
                <li>
                  <strong>Thông tin bên khiếu nại:</strong> Họ và Tên, Email, số
                  điện thoại liên hệ
                </li>
                <li>
                  <strong>Thông tin vi phạm:</strong> Văn bản, ảnh chụp, Link,
                  video,…
                </li>
                <li>
                  <strong>Người nhận:</strong> CÔNG TY CỔ PHẦN EMSO VIỆT NAM
                </li>
                <li>
                  <strong>Địa chỉ:</strong> Block 34-35 tầng 2A, Tòa 2A, Thăng
                  Long Garden 250 Minh Khai, Hai Bà Trưng, Hà Nội
                </li>
                <li>
                  <strong>Email:</strong>{' '}
                  <a
                    href="mailto:phapche@emso.vn"
                    className="text-blue-600 hover:underline"
                  >
                    phapche@emso.vn
                  </a>
                </li>
              </ul>
              <p className="text-gray-600 leading-relaxed">
                EMSO có nghĩa vụ phản hồi lại các thắc mắc và xử lý các báo cáo
                vi phạm mà chúng tôi nhận được trong một khoảng thời gian hợp
                lý.
              </p>
            </section>

            <section
              data-id="conclusion"
              id="conclusion"
              className="policy-section bg-white rounded-xl p-8 mb-6 shadow-md hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                Lời kết
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Thông qua Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật,
                chúng tôi muốn Người dùng hiểu rõ cách thức chúng tôi thu thập
                thông tin và bảo vệ Người dùng và cách thức Người dùng có thể tự
                bảo vệ mình khi hoạt động trên nền tảng của EMSO.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Chúng tôi xin chân thành cảm ơn Người dùng đã tin tưởng và sử
                dụng Nền tảng của chúng tôi!
              </p>
            </section>
          </div>
          {/* end .policies-content */}
        </div>
        {/* end .policies-grid */}
      </main>

      <footer className="policies-footer bg-gray-800 text-white py-8 text-center">
        <div className="policies-container max-w-5xl mx-auto px-6">
          <p className="text-sm">© {new Date().getFullYear()} EMSO</p>
        </div>
      </footer>
    </div>
  );
};

export default Policies;
