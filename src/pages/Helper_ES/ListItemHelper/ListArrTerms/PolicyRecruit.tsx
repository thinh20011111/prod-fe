import { Box, Link, Typography } from '@mui/material';import React from 'react';
export const PolicyRecruit = [
  {
    id: 'policy_emso_recruit',
    title: 'Điều khoản EMSO',
    title_term: 'Chính sách của EMSO về tuyển dụng',
    title_content: 'CHÍNH SÁCH CỦA EMSO VỀ CÔNG CỤ TUYỂN DỤNG',
    list_content: [
      {
        id: '1',
        title: 'Giới thiệu',
        main_content: (
          <>
            <p style={{ textIndent: '20px' }}>
              Nền tảng Mạng xã hội EMSO cung cấp dịch vụ tuyển dụng cho người
              dùng khi sử dụng Nền tảng Mạng xã hội EMSO một cách hoàn toàn miễn
              phí. Người dùng có thể sử dụng để đăng tải các bài tuyển dụng khi
              sử dụng nền tảng đồng thời phải tuân thủ theo các quy định của
              chúng tôi khi sử dụng tính năng này. Chúng tôi cung cấp miễn phí
              về công cụ tuyển dụng cho người sử dụng lao động và người lao động
              nhằm mục đích giúp người dùng có thể dễ dàng kết nối với nhau hơn.
              Đây là công cụ được tạo ra với mục đích giúp người, người tuyển
              dụng, người lao động Việt Nam có thể tìm được việc làm phù hợp.{' '}
            </p>
            <i style={{ display: 'flex', justifyContent: 'center' }}>
              Lưu ý: Đây là công cụ được tạo ra và hoạt động với mục đích phi
              lợi nhuận.
            </i>
          </>
        )
      },
      {
        id: '2',
        title: 'Công cụ tuyển dụng',
        main_content: (
          <>
            <p style={{ textIndent: '20px' }}>
              Người dùng cần đọc kỹ Thỏa Thuận Sử Dụng Dịch Vụ Chung và Chính
              sách về Tuyển dụng của EMSO khi sử dụng công cụ này trên Nền tảng
              và các dịch vụ khác của nền tảng. Bằng việc truy cập và sử dụng
              dịch vụ có nghĩa là bạn đã chấp thuận với Thỏa Thuận Sử Dụng Dịch
              Vụ Chung và Chính sách của EMSO về Tuyển dụng. Người dùng có quyền
              và nghĩa vụ tuân thủ và thực hiện theo đúng Thỏa Thuận Dịch Vụ
              Chung và Chính sách của này của EMSO về tuyển dụng.
            </p>
          </>
        )
      },
      {
        id: '3',
        title: 'Điều khoản về sử dụng dịch vụ tuyển dụng',
        sub_content: [
          {
            id: '3.1',
            title:
              'Người dùng có quyền tự do đăng tuyển và ứng tuyển khi sử dụng dịch vụ này và đảm bảo về các nội dung mà mình đăng tải khi sử dụng dịch vụ. Người dùng chịu trách nhiệm với các hành vi khi sử dụng công cụ này khi sử dụng với các mục đích không đúng với các quy định của pháp luật và chính sách của Chúng tôi.'
          },
          {
            id: '3.2',
            title:
              'Người dùng khi đăng tuyển hoặc ứng tuyển trên công cụ của Tuyển Dụng của EMSO cần tuân thủ các quy định pháp luật về lao động của Việt Nam.'
          },
          {
            id: '3.3',
            title:
              'Cần nghiêm chỉnh chấp hành các quy định về người lao động thành niên, các điều luật khác có liên quan để đảm bảo quyền lợi đối với người lao động chưa thành niên.'
          },
          {
            id: '3.4',
            title:
              'Chúng tôi mong muốn xây dựng công cụ tuyển dụng tạo ra một môi trường tự do, lành mạnh cho hoạt động tuyển dụng và tìm kiếm việc làm của tất cả người dùng khi sử dụng dịch vụ Mạng xã hội EMSO. Người dùng cần cân nhắc cẩn thận đối với các nội dung mình đăng tải trên nền tảng. Nếu chúng tôi nhận thấy các hành động của bạn vi phạm Thỏa thuận sử dụng dịch vụ chung, Tiêu chuẩn cộng đồng, Chính sách về quyền riêng tư và bảo mật, Chính sách về tuyển dụng, chúng tôi ngay lập tức, có quyền tạm dừng cung cấp dịch vụ mà không cần thông báo cho người dùng.'
          },
          {
            id: '3.5',
            title:
              'Người dùng không được sử dụng công cụ này để thực hiện các hành vi sau đây:',
            sub_content_child: [
              {
                title:
                  'Người dùng cần tuân thủ tiêu chuẩn của chúng tôi tại Tiêu Chuẩn Cộng Đồng và không được thực hiện các hành vi bị cấm được chúng tôi nêu rõ tại mục số 3 Tiêu Chuẩn Về Cộng đồng.'
              }
            ]
          },
          {
            id: '3.6',
            title:
              'Người tuyển dụng yêu cầu người tham gia ứng tuyển đóng tiền:',
            sub_content_child: [
              {
                title:
                  'Chúng tôi không thu bất kỳ các khoản chi phí nào của người tham gia ứng tuyển hay nhà tuyển dụng. Việc nhà tuyển dụng thu tiền của người tham gia ứng tuyển là hành vi bị cấm theo quy định của pháp luật Việt Nam hiện hành.'
              },
              {
                title: (
                  <>
                    <span>
                      Trong bất kỳ một trường hợp đặc thù nào mà người tham gia
                      ứng tuyển được yêu cầu trả bất kỳ một khoản chi phí hàng
                      hóa/dịch vụ nào cho bạn hoặc Công ty bạn hoặc bất kỳ một
                      bên thứ ba nào khác phù hợp với quy định của pháp luật(
                      như chi phí làm thủ tục xuất nhập cảnh để đến làm việc tại
                      một quốc gia khác, chi phí giấy phép lao động, chi phí đào
                      tạo nghề…) để có thể được tuyển dụng và làm việc cho bạn
                      và/hoặc công ty của bạn thì các{' '}
                      <b>
                        thông tin về những chi phí này phải được đăng tải công
                        khai trong nội dung đăng tuyển.
                      </b>
                    </span>
                  </>
                )
              },
              {
                title:
                  'Trong trường hợp bạn được bất kỳ người dùng nào yêu cầu chi trả cho bất kỳ khoản tiền nào liên quan đến việc bạn nộp hồ sơ ứng tuyển hoặc làm việc cho họ, Ứng viên cần phải dùng sự suy xét tốt nhất của mình để tìm hiểu, đánh giá tất các các thông tin cũng như trước quyết định chi trả. Chúng tôi sẽ không chịu trách nhiệm về những thiệt hại, rủi ro hay tổn thất dưới bất kỳ hình thức nào mà người dùng gánh chịu khi đưa ra các quyết định liên quan đến việc tương tác với Người dùng khác hoặc Nhà tuyển dụng nếu có.'
              },
              {
                title:
                  'Trong trường hợp bạn cho rằng hành vi của bất kỳ Người dùng nào khác không phù hợp với các quy định tại điều khoản này và các thỏa thuận dịch vụ, chính sách khác của chúng tôi bạn luôn có thể báo cáo, khiếu nại cho Chúng tôi xem xét.'
              }
            ]
          },
          {
            id: '3.7',
            title:
              'Quyền và nghĩa vụ của Người dùng: Chúng tôi ghi nhận các quyền và nghĩa vụ của người sử dụng dịch vụ theo Thỏa Thuận Dịch Vụ Chung mà chúng tôi ban hành và các chính sách có liên quan.'
          },
          {
            id: '3.8',
            title:
              'Sở hữu trí tuệ: Chúng tôi ghi nhận các quy định về Sở hữu trí tuệ theo Thỏa Thuận Dịch Vụ Chung mà chúng tôi ban hành và các chính sách có liên quan.'
          }
        ]
      },
      {
        id: '4',
        title: 'Quy trình tuyển dụng trên công cụ tuyển dụng của EMSO',
        sub_content: [
          {
            id: '4.1',
            title: 'Quy trình đối với Người dùng là Nhà tuyển dụng',
            sub_content_child: [
              {
                title: 'Bước 1: Đăng ký và đăng nhập',
                main_content_child: (
                  <>
                    <p>
                      Để sử dụng công cụ Tuyển dụng trên Nền tảng của EMSO,
                      Người dùng cần sử dụng tài khoản và mật khẩu đã có trên
                      Nền tảng EMSO.
                    </p>
                    <div>
                      <b>Đối với Người dùng chưa có tài khoản EMSO,</b>Người
                      dùng truy cập{' '}
                      <a
                        href="https://emso.vn/login"
                        target="_blank"
                        rel="noreferrer"
                      >
                        https://emso.vn/login
                      </a>{' '}
                      và nhấp chọn<b>“Đăng ký tài khoản”</b>
                    </div>
                  </>
                ),
                list_item_content: [
                  {
                    title:
                      'Nhập tên, email hoặc số điện thoại di động, mật khẩu, ngày sinh và giới tính của bạn.'
                  },
                  {
                    title: (
                      <>
                        <span>Nhấp vào </span>
                        <b>Đăng ký</b>
                      </>
                    )
                  },
                  {
                    title: (
                      <>
                        <p>
                          Để hoàn tất quá trình tạo tài khoản, bạn cần xác nhận
                          bằng email hoặc bằng số điện thoại di động của mình.
                        </p>
                        <div>
                          <b>Đối với Người dùng đã có tài khoản EMSO,</b>
                          <span>Người dùng truy cập </span>
                          <a
                            href="https://emso.vn/login"
                            target="_blank"
                            rel="noreferrer"
                          >
                            https://emso.vn/login
                          </a>
                          <span> và thực hiện các bước đăng nhập sau:</span>
                        </div>
                        <ul style={{ listStyle: 'none' }}>
                          <li>
                            <span>
                              Nhấp vào Email hoặc số điện thoại và nhập một
                              trong các nội dung sau:
                            </span>
                            <ul style={{ listStyle: 'inside' }}>
                              <li>
                                <b>Email:</b>
                                <span>
                                  Người dùng có thể đăng nhập bằng bất kỳ email
                                  nào được liệt kê trên tài khoản của mình.
                                </span>
                              </li>
                              <li>
                                <b>Số điện thoại:</b>
                                <span>
                                  Nếu đã xác nhận số di động của mình trong tài
                                  khoản, Người dùng có thể nhập số đó vào đây
                                  (không thêm bất kỳ số 0 nào hoặc bất kỳ ký
                                  hiệu nào trước mã quốc gia).
                                </span>
                              </li>
                              <li>
                                <b>Tên người dùng: </b>
                                <span>
                                  Người dùng cũng có thể đăng nhập bằng Tên
                                  người dùng nếu đã thiết lập tên này.
                                </span>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <span>
                              Nhập mật khẩu của Người dùng và nhấp vào{' '}
                            </span>
                            <b>Đăng nhập.</b>
                          </li>
                        </ul>
                      </>
                    )
                  }
                ]
              },
              {
                title: 'Bước 2: Xác minh danh tính',
                main_content_child:
                  'Khi người dùng đăng ký sử dụng công cụ tuyển dụng cần cung cấp các thông tin khi Chúng tôi cần xác thực, bao gồm nhưng không giới hạn sau: Tên doanh nghiệp, tổ chức, thông tin về người  đại diện theo pháp luật của pháp nhân, tổ chức, doanh nghiệp, các thông tin như tên của pháp nhân, tổ chức, doanh nghiệp; mã số thuế, địa chỉ trụ sở đăng ký; địa chỉ liên hệ, địa chỉ thư điện tử quản trị, số điện thoại của người quản trị tài khoản, giấy phép đăng ký kinh doanh.  Nhà tuyển dụng không phải là pháp nhân, tổ chức, doanh nghiệp thì có thể cần xác minh danh tính bằng số CMND/CCCD/Passport trước khi đăng tải thông tin tuyển dụng bằng công cụ tuyển dụng của EMSO'
              },
              {
                title: 'Bước 3: Tiến hành nhập thông tin',
                main_content_child: (
                  <>
                    <p>
                      Người dùng truy cập mục Tuyển dụng của Nền tảng và bắt đầu
                      quá trình tuyển dụng.
                    </p>
                    <p>
                      Người dùng chọn mục “Đăng tin tuyển dụng mới” ớ góc trái
                      màn hình để bắt đầu thực hiện đăng tin tuyển dụng.
                    </p>
                    <p>
                      Màn hình Thông tin tuyển dụng hiện ra, Người dùng bắt đầu
                      nhập thông tin tại các mục.
                    </p>
                    <p>
                      Sau khi hoàn tất nhập thông tin ở từng mục, Người dùng bấm
                      chọn Tiếp. Nếu Người dùng muốn chỉnh sửa hoặc kiểm tra lại
                      các thông tin đã nhập, Người dùng bấm chọn Quay lại và
                      tiến hành chỉnh sửa.
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 4: Đăng tin tuyển dụng',
                main_content_child: (
                  <>
                    <p>
                      Khi đã hoàn thành nhập thông tin và kiểm tra thông tin ở
                      các mục, Người dùng bấm chọn Đăng tin tuyển dụng.
                    </p>
                    <p>
                      Khi Người dùng chọn Đăng tin tuyển dụng, tin tuyển dụng
                      của Người dùng sẽ được hiển thị trên Bảng tin tuyển dụng
                      của Nền tảng
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 5: Tiếp nhận CV và lọc Ứng viên',
                main_content_child: (
                  <>
                    <p>
                      Khi tin tuyển dụng được đăng tải trên Bảng tin, Ứng viên
                      sẽ tiến hành nộp CV vào công việc phù hợp. Nhà tuyển dụng
                      sẽ tiếp nhận các Cv của Ứng viên và tiến hành lọc các CV
                      phù hợp với yêu cầu tuyển dụng.
                    </p>
                    <p>
                      Danh sách các ứng viên được hiển thị riêng với Người dùng
                      ở mục “Hồ sơ ứng tuyển”. Người dùng có thể tiến hành xem
                      CV của ứng viên bằng cách bấm chọn phần “Xem CV”
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 6: Liên hệ Ứng viên',
                main_content_child:
                  'Sau khi xem CV và xác định được các ứng viên phù hợp, Người dùng có thể liên hệ với ứng viên bằng cách bấm chọn “Nhắn tin”.'
              },
              {
                title: 'Bước 7: Hoàn tất tuyển dụng',
                main_content_child:
                  'Khi Người dùng đã tìm được các ứng viên phù hợp, tiến hành phỏng vấn và tuyển dụng đủ nhu cầu, Người dùng có thể hủy tin tuyển dụng bằng cách bấm chọn  “Hủy tuyển dụng” trong mục Tùy chọn ở góc trái màn hình.'
              }
            ]
          },
          {
            id: '4.2',
            title: 'Quy trình đối với Người dùng là Ứng viên',
            sub_content_child: [
              {
                title: 'Bước 1: Đăng ký và đăng nhập',
                main_content_child: (
                  <>
                    <p>
                      Để sử dụng công cụ Tuyển dụng trên Nền tảng của EMSO,
                      Người dùng cần đăng ký tài khoản EMSO (nếu chưa có tài
                      khoản) và đăng nhập vào tài khoản để sử dụng công cụ này.
                    </p>
                    <div>
                      <b>Đối với Người dùng chưa có tài khoản EMSO,</b>Người
                      dùng truy cập{' '}
                      <a
                        href="https://emso.vn/login"
                        target="_blank"
                        rel="noreferrer"
                      >
                        https://emso.vn/login
                      </a>{' '}
                      và nhấp chọn<b>“Đăng ký tài khoản”</b>
                    </div>
                  </>
                ),
                list_item_content: [
                  {
                    title:
                      'Nhập tên, email hoặc số điện thoại di động, mật khẩu, ngày sinh và giới tính của bạn.'
                  },
                  {
                    title: (
                      <>
                        <span>Nhấp vào </span>
                        <b>Đăng ký</b>
                      </>
                    )
                  },
                  {
                    title: (
                      <>
                        <p>
                          Để hoàn tất quá trình tạo tài khoản, bạn cần xác nhận
                          bằng email hoặc bằng số điện thoại di động của mình.
                        </p>
                        <div>
                          <b>Đối với Người dùng đã có tài khoản EMSO,</b>
                          <span>Người dùng truy cập </span>
                          <a
                            href="https://emso.vn/login"
                            target="_blank"
                            rel="noreferrer"
                          >
                            https://emso.vn/login
                          </a>
                          <span> và thực hiện các bước đăng nhập sau:</span>
                        </div>
                        <ul style={{ listStyle: 'none' }}>
                          <li>
                            <span>
                              Nhấp vào Email hoặc số điện thoại và nhập một
                              trong các nội dung sau:
                            </span>
                            <ul style={{ listStyle: 'inside' }}>
                              <li>
                                <b>Email:</b>
                                <span>
                                  Người dùng có thể đăng nhập bằng bất kỳ email
                                  nào được liệt kê trên tài khoản của mình.
                                </span>
                              </li>
                              <li>
                                <b>Số điện thoại:</b>
                                <span>
                                  Nếu đã xác nhận số di động của mình trong tài
                                  khoản, Người dùng có thể nhập số đó vào đây
                                  (không thêm bất kỳ số 0 nào hoặc bất kỳ ký
                                  hiệu nào trước mã quốc gia).
                                </span>
                              </li>
                              <li>
                                <b>Tên người dùng: </b>
                                <span>
                                  Người dùng cũng có thể đăng nhập bằng Tên
                                  người dùng nếu đã thiết lập tên này.
                                </span>
                              </li>
                            </ul>
                          </li>
                          <li>
                            <span>
                              Nhập mật khẩu của Người dùng và nhấp vào{' '}
                            </span>
                            <b>Đăng nhập.</b>
                          </li>
                        </ul>
                      </>
                    )
                  }
                ]
              },
              {
                title: 'Bước 2: Tạo CV',
                main_content_child: (
                  <>
                    <p>
                      Người dùng có thể tiến hành tạo CV trên Nền tảng bằng cách
                      bấm chọn mục “CV đã lưu” và nhấp chọn “Tạo CV”. Tại đây,
                      Người dùng có thể lựa chọn các mẫu CV tùy thích và chỉnh
                      sửa CV theo nhu cầu của mình.
                    </p>
                    <p>
                      Khi đã chọn được mẫu CV theo nhu cầu, Người dùng bắt đầu
                      nhập thông tin tại các mục.
                    </p>
                    <p>
                      Sau khi hoàn tất nhập thông tin ở từng mục, Người dùng bấm
                      chọn Tiếp. Nếu Người dùng muốn chỉnh sửa hoặc kiểm tra lại
                      các thông tin đã nhập, Người dùng bấm chọn Update và tiến
                      hành chỉnh sửa. Khi Người dùng đã hoàn thành nhập các
                      thông tin và chỉnh sửa xong, Người dùng bấm chọn Lưu để
                      lưu CV.
                    </p>
                    <p>
                      Người dùng có thể tự tạo CV của mình bằng các phương thức
                      khác và tải CV đã tạo lên mục “CV đã lưu” bằng cách nhấp
                      chọn “Tải CV” ở góc trái màn hình.
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 3:  Ứng tuyển vào vị trí phù hợp',
                main_content_child: (
                  <>
                    <p>
                      Sau khi đã hoàn tất việc tạo CV, Người dùng có thể lướt
                      xem phần Bảng tin tuyển dụng và tìm kiếm các công việc phù
                      hợp với bản thân.
                    </p>
                    <p>
                      Khi tìm thấy công việc phù hợp với nhu cầu, Người dùng có
                      thể nhấp chọn vào Tin tuyển dụng đó và xem các nội dung
                      của Tin tuyển dụng, thông tin về Nhà tuyển dụng.
                    </p>
                    <p>
                      Khi đã xác định công việc đó phù hợp với mong muốn, Người
                      dùng muốn ứng tuyển vào công việc có thể nhấp chọn “Nộp
                      CV” ở giữa màn hình.
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 4: Liên hệ',
                main_content_child: (
                  <>
                    <p>
                      Sau khi Người dùng nộp CV, Nhà tuyển dụng sẽ tiến hành xem
                      các hồ sơ và lọc ứng viên, lựa chọn ứng viên phù hợp, liên
                      hệ phỏng vấn.
                    </p>
                    <p>
                      Nếu CV của Người dùng đạt các yêu cầu mà Nhà tuyển dụng
                      đưa ra, Nhà tuyển dụng sẽ liên hệ với Người dùng qua
                      phương thức Nhắn tin trên Nền tảng.
                    </p>
                  </>
                )
              },
              {
                title: 'Bước 5: Phỏng vấn',
                main_content_child: (
                  <>
                    <p>
                      Khi Nhà tuyển dụng liên hệ Người dùng để hẹn lịch phỏng
                      vấn, hai bên sẽ thống nhất lịch phù hợp với thời gian của
                      mình và tiến hành phỏng vấn.
                    </p>
                  </>
                )
              }
            ]
          }
        ]
      },
      {
        id: '5',
        title:
          'Từ chối đảm bảo và giới hạn trách nhiệm và bồi thường thiệt hại',
        sub_content: [
          {
            id: '5.1',
            title:
              'Chúng tôi miễn trừ mọi trách nhiệm trong bất cứ trường hợp nào về các thiệt hại, rủi ro mà Người dùng gánh chịu khi đưa ra các quyết định sai lầm, hay có lỗi từ Người dùng khi sử dụng dịch vụ Tuyển dụng trên Nền tảng mạng xã hội EMSO. Các trách nhiệm khác liên quan đến trách nhiệm của Nhà tuyển dụng hay Người ứng tuyển khi xảy ra các tranh chấp có liên quan đến tuyển dụng giữa Nhà tuyển dụng lao động và Người ứng tuyển.'
          },
          {
            id: '5.2',
            title:
              'Mặc dù chúng tôi đã nỗ lực tối đa để đảm bảo và duy trì tính ổn định của Dịch vụ, tuy nhiên những nỗ lực đó có thể sẽ không đáp ứng được mọi kỳ vọng của Người dùng. Trừ khi được nêu/đề cập rõ ràng trong Thỏa thuận này, dù rõ ràng hay ngụ ý, EMSO không đưa ra bất cứ đảm bảo nào bao gồm nhưng không giới hạn về tính ổn định của Dịch vụ, bảo mật an toàn thông tin, tính xác thực của thông tin mà Người dùng tiếp nhận trong quá trình sử dụng dịch vụ tuyển dụng của Chúng tôi.'
          },
          {
            id: '5.3',
            title:
              'Trong mọi trường hợp, Người dùng đảm bảo rằng Người dùng sẽ miễn trừ EMSO khỏi mọi trách nhiệm liên quan đến bất kỳ tổn thất, thiệt hại, chi phí nào theo bất kỳ nguyên nhân gây ra bởi việc Người dùng sử dụng, hoặc không có khả năng sử dụng Dịch vụ.'
          },
          {
            id: '5.4',
            title: (
              <>
                <span>
                  EMSO sẽ áp dụng các biện pháp kỹ thuật, an ninh, bảo mật cần
                  thiết theo quy định của pháp luật và theo các tuyên bố, cam
                  kết chất lượng của EMSO để bảo mật thông tin cá nhân của Người
                  dùng. Mặc dù vậy, các rủi ro liên quan đến việc cung cấp, bảo
                  mật dữ liệu cá nhân, cho dù là cung cấp trực tiếp, hay qua
                  điện thoại hay qua mạng Internet hay qua các phương tiện kỹ
                  thuật luôn tiềm ẩn và{' '}
                </span>
                <b>
                  KHÔNG CÓ HỆ THỐNG KỸ THUẬT HAY BIỆN PHÁP AN NINH, BẢO MẬT NÀO
                  LÀ AN TOÀN TUYỆT ĐỐI
                </b>
                <span>
                  {' '}
                  hay có thể chống lại được tất cả các “hacker”,“tamper”( những
                  người xâm nhập trái phép để lục lọi thông tin); do đó, trong
                  trường hợp thông tin cá nhân của Người dùng bị lộ do bị hack
                  hoặc các nguyên nhân khác nằm ngoài tầm kiểm soát của EMSO thì
                  Người dùng theo đây đồng ý miễn cho EMSO toàn bộ trách nhiệm
                  liên quan.
                </span>
              </>
            )
          },
          {
            id: '5.5',
            title:
              'Trong phạm vi pháp luật hiện hành cho phép, Người dùng đồng ý sẽ bồi thường cho EMSO đối với mọi thủ tục tố tụng liên quan đến bên thứ ba phát sinh hoặc liên quan đến các khiếu nại về việc Người dùng sử dụng Dịch vụ, hoặc vi phạm Thỏa thuận. Điều khoản bồi thường này bao gồm mọi trách nhiệm pháp lý hay chi phí phát sinh từ các khiếu nại, tổn thất, thiệt hại, phán quyết, tiền phạt, chi phí tố tụng và chi phí pháp lý.'
          }
        ]
      },
      {
        id: '6',
        title: 'Tuân thủ và xử lý vi phạm',
        main_content:
          'Người dùng cần tuân thủ các quy định của chúng tôi về Thỏa Thuận Dịch Vụ Chung và các chính sách khác liên quan khi sử dụng dịch vụ của Chúng tôi về tuyển dụng. Trường hợp bạn vi phạm bất kỳ một quy định nào trong các văn bản nêu trên chúng tôi có quyền gỡ bỏ mọi đăng tuyển, nội dung hoặc đường dẫn, khóa/vô hiệu hóa tài khoản của bạn. Mọi sai phạm sẽ được xử lý theo quy định của Chúng tôi hoặc pháp luật liên quan. Chúng tôi có quyền buộc bạn bồi thường thiệt hại hoặc mất mát phát sinh từ vi phạm.'
      },
      {
        id: '7',
        title: 'Báo cáo khiếu nại',
        main_content:
          'Trong trường hợp người dùng cho rằng bất kỳ nội dung nào được phát hành và công khai thông qua nền tảng, vi phạm quyền của người dùng, quyền của bên thứ ba nào hoặc vi phạm Thỏa Thuận Sử Dụng Dịch Vụ Chung và các chính sách khác liên quan, vi phạm pháp luật, có quyền thông báo tới chúng tôi theo các quy định về báo cáo, khiếu nại của Chúng tôi căn cứ theo văn bản Số: 005-BBKN/EMSO.'
      }
    ]
  }
];
