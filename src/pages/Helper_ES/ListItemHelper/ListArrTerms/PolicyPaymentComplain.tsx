import { Box, Link, Typography } from '@mui/material';import React from 'react';
export const PolicyPaymentComplain = [
  {
    id: 'policy_payment_complain',
    title: 'Điều khoản EMSO',
    title_term: 'Chính sách thanh toán và khiếu nại',
    title_content: 'CHÍNH SÁCH THANH TOÁN VÀ KHIẾU NẠI',
    list_content: [
      {
        id: 'I',
        title: 'Chính sách thanh toán',
        main_content: (
          <div style={{ textIndent: '20px' }}>
            <p>
              Với mong muốn thực hiện sứ mệnh của công cụ Không Gian Học Tập.
              Chính sách cho phép đăng tải các khóa học miễn phí hoặc có phí từ
              Người dùng. Đối với các các khóa học có thu phí chúng tôi sẽ thực
              hiện thu phí từ đối với khóa học tùy vào các thời điểm phù hợp với
              tình hình thực tiễn.
            </p>
            <p>
              Trong thời điểm công cụ đi vào hoạt động Chúng tôi thực hiện chính
              sách miễn thu phí với …. khóa học có thu phí đầu tiên của Công cụ
              này.
            </p>
          </div>
        ),
        sub_content: [
          {
            id: '1',
            title: 'Thanh Toán',
            sub_content_child: [
              {
                title: 'Học viên:',
                main_content_child:
                  'Học viên có quyền mua các khóa học từ người bán khóa học trên công cụ Không Gian Học Tập của Chúng tôi. Học viên chỉ phải trả phí cho việc mua khóa học và không phải chịu bất cứ một khoản phí nào khác.',
                list_item_content: [
                  {
                    title:
                      'Trong trường hợp người bán bắt buộc thu phí thêm thì đó chính là hành vi vi phạm chính sách của chúng tôi, người dùng có thể báo cáo khiếu nại với EMSO. Chúng tôi sẽ đưa ra các phương án xử lý phù hợp.'
                  },
                  {
                    title:
                      'Học viên mua khóa học và thanh toán thông qua các ví điện tử được tích hợp trên công cụ thanh toán của EMSO.'
                  }
                ]
              },
              {
                title:
                  'Chúng tôi chỉ sử dụng các cổng thanh toán điện tử để thực hiện các giao dịch với Người dùng'
              },
              {
                title: 'Đối với Người bán khóa học:',
                main_content_child:
                  'Người bán khóa học có thể đăng tải khóa học lên trên công cụ Không Gian Học Tập của Chúng tôi dưới hai hình thức miễn phí và có phí. Chúng tôi chỉ thu phí với các khóa học có phí của người bán khóa học.',
                list_item_content: [
                  {
                    title:
                      'Đối tác của EMSO được hưởng lợi nhuận theo thỏa thuận riêng giữa hai bên.'
                  },
                  {
                    title:
                      'EMSO cần hoàn tất hợp đồng hợp tác điện tử (làm duy nhất một lần) với Người bán khóa học trước khi nhận lợi nhuận đầu tiên khi hợp tác.'
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title: 'Đảm bảo an toàn giao dịch',
            sub_content_child: [
              {
                title:
                  'EMSO cam kết đảm bảo thực hiện nghiêm túc các biện pháp bảo mật cần thiết cho mọi hoạt động thanh toán thực hiện trên nền tảng này.'
              },
              {
                title:
                  'Chính sách giao dịch thanh toán bằng thẻ quốc tế và thẻ nội địa (internet banking) đảm bảo tuân thủ các tiêu chuẩn bảo mật của các Đối Tác Cổng Thanh Toán gồm:',
                list_item_content: [
                  {
                    title:
                      'Thông tin tài chính của Khách hàng sẽ được bảo vệ trong suốt quá trình giao dịch bằng giao thức SSL(Secure Sockets Layer).'
                  },
                  {
                    title:
                      'Chứng nhận tiêu chuẩn bảo mật dữ liệu thông tin thanh toán (PCI DSS) do Trustwave cung cấp.'
                  },
                  {
                    title:
                      'Mật khẩu sử dụng một lần (OTP) được gửi qua SMS để đảm bảo việc truy cập tài khoản được xác thực.'
                  },
                  {
                    title: 'Tiêu chuẩn mã hóa MD5.'
                  },
                  {
                    title:
                      'Các nguyên tắc và quy định bảo mật thông tin trong ngành tài chính ngân hàng theo quy định của Ngân hàng nhà nước Việt Nam.'
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title: 'Các Bước Thanh Toán đối với Người mua khóa học.',
            sub_content_child: [
              {
                title:
                  'Bước 1: Người dùng sử dụng nền tảng Mạng xã hội EMSO truy cập vào công cụ Không Gian Học Tập.'
              },
              {
                title:
                  'Bước 2: Người dùng lựa chọn các khóa theo nhu cầu và khả năng đối với các khóa học miễn phí/Thu phí.'
              },
              {
                title:
                  'Bước 3: Người dùng truy cập vào khóa học có muốn mua. Chọn “ Mua Khóa Học”'
              },
              {
                title:
                  'Bước 4: Người dùng thực hiện các yêu cầu về bảo mật của cổng thanh toán để hoàn tất thanh toán.'
              },
              {
                title: 'Bước 5: Người dùng truy cập vào khóa học để học.'
              }
            ]
          }
        ]
      },
      {
        id: 'II',
        title: 'Chính sách khiếu nại',
        main_content:
          'Người dùng có quyền gửi khiếu nại về việc chất lượng bài giảng không đúng với mô tả, nội dung khóa học chứa những thông tin vi phạm được đề ra trong Thỏa Thuận Dịch Vụ Chung, Chính Sách Về Quyền Riêng Tư Bảo Mật, Chính Sách Cộng Đồng, vi phạm quyền sở hữu trí tuệ, thông tin thanh toán bị tiết lộ gây thiệt hại cho mình đến ESMO. Chúng tôi sẽ tiếp nhận các thông tin và đưa ra phương án giải quyết cho Người dùng.',
        sub_content: [
          {
            id: '1',
            title: 'Cơ chế giải quyết tranh chấp, khiếu nại',
            main_contain:
              'Chúng tôi luôn xây dựng một môi trường đảm bảo sự công bằng cho Người dùng và không mong muốn xảy ra các tranh chấp giữa các bên mà Chúng tôi cung cấp dịch vụ sử dụng Nền tảng. Tuy nhiên, khi xảy ra Các tranh chấp, khiếu nại xảy ra sẽ được giải quyết theo các cơ chế sau:',
            sub_content_child: [
              {
                title: (
                  <>
                    <b>Tự thỏa thuận:</b>
                    <p>
                      Trong trường hợp phát sinh tranh chấp giữa các bên Chúng
                      tôi khuyến khích các bên giải quyết các các tranh chấp đó
                      bằng phương pháp thương lượng, đàm phán. Các bên tự thỏa
                      thuận và giải quyết các tranh chấp theo hướng các bên đều
                      có lợi . Trong trường hợp thỏa thuận không đạt được, các
                      bên sẽ giải quyết tranh chấp tại Tòa án có thẩm quyền. Tuy
                      nhiên, trong mọi trường hợp, việc thỏa thuận để giải quyết
                      tranh chấp luôn được ưu tiên.
                    </p>
                  </>
                )
              },
              {
                title: (
                  <>
                    <b>Giải quyết bằng Tòa án:</b>
                    <p>
                      Trong trường hợp các bên không đạt được thỏa thuận với
                      nhau, các bên có thể giải quyết tranh chấp tại cơ quan Tòa
                      án có thẩm quyền. Trình tự, thời gian, thủ tục để giải
                      quyết tại Tòa án sẽ tuân theo quy định của pháp luật Việt
                      Nam về tố tụng.
                    </p>
                  </>
                )
              }
            ]
          },
          {
            id: '2',
            title: 'Các hình thức khiếu nại từ Người dùng',
            sub_content_child: [
              {
                title: 'Đối với hình thức Khiếu Nại qua Email:',
                list_item_content: [
                  {
                    title:
                      'Bước 1: Người dùng gửi Mail cho chúng tôi với những nội dung sau đây:',
                    item_content_child: [
                      {
                        title: 'Tiêu đề: [Khiếu nại]'
                      },
                      {
                        title:
                          'Thông tin bên khiếu nại ( Họ và Tên, Email, số điện thoại liên hệ…)'
                      },
                      {
                        title:
                          'Thông tin vi phạm (Văn bản, ảnh chụp, Link, video,…)'
                      },
                      {
                        title: 'Thông tin khác nếu có.'
                      }
                    ]
                  },
                  {
                    title: 'Bước 2: Tiếp nhận thông tin khiếu nại'
                  },
                  {
                    title:
                      'Bước 3: Chúng tôi sẽ tiến hành xem xét, kiểm tra và phân tích nội dung khiếu nại'
                  },
                  {
                    title:
                      'Bước 4: Sau khi phân tích nội dung khiếu nại, Chúng tôi đưa ra kết luận về khiếu nại, Chúng tôi sẽ đưa ra các hình thức xử lý khiếu nại trong phạm vi thẩm quyền của mình nhằm bảo vệ quyền và lợi ích hợp pháp của các Người dùng và các bên có quyền lợi, nghĩa vụ liên quan.'
                  },
                  {
                    title:
                      'Bước 5: Sau khi Chúng tôi đưa giải quyết và đưa ra hình thức xử lý phù hợp chúng tôi sẽ trả lời Người dùng qua email trong thời gian sớm nhất. Chậm nhất là 14 ngày làm việc không tính Thứ 7 và Chủ nhật.'
                  }
                ]
              },
              {
                title: 'Gửi thư khiếu nại qua đường bưu điện:',
                main_content_child:
                  'Người dùng còn có thể gửi thư qua đường bưu điện về trụ sở làm việc của EMSO để khiếu nại các nội dung, bài viết vi phạm:',
                list_item_content: [
                  {
                    title:
                      'Bước 1: Người dùng sau khi cho rằng các bài viết, khóa học, nội dung vi phạm các quyền và lợi ích hợp pháp của mình hoặc của Người dùng khác thì có thể gửi khiếu nại cho chúng tôi thông qua đường bưu điện. Địa chỉ nhận thư như sau:',
                    item_content_child: [
                      {
                        title: 'Người nhận: CÔNG TY CỔ PHẦN EMSO VIỆT NAM'
                      },
                      {
                        title:
                          'Địa chỉ: Block 34-35 tầng 2A, Tòa 2A, Thăng Long Garden 250 Minh Khai, Hai Bà Trưng, Hà Nội.'
                      },
                      {
                        title: 'Email: phapche@emso.vn'
                      },
                      {
                        title: (
                          <>
                            <span>
                              Thư được gửi cần chứa các nội dung sau đây:
                            </span>
                            <p>
                              Người dùng cần gửi kèm theo các bằng chứng để
                              chứng minh về việc nội dung, bài viết chứa nội
                              dung đã vi phạm quyền và lợi ích của mình và quyền
                              và lợi ích của người dùng khác.
                            </p>
                          </>
                        )
                      }
                    ]
                  },
                  {
                    title:
                      'Các Bước 2, Bước 3, Bước 4 sẽ được Chúng tôi thực hiện như phương thức Gửi khiếu nại qua email.'
                  },
                  {
                    title:
                      'Bước 5: Chúng tôi sẽ phản hồi và trả kết quả cho Người dùng qua đường bưu điện hoặc cách thức liên lạc khác mà Người dùng cung cấp.'
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title: 'Khiếu nại các vi phạm về sở hữu trí tuệ',
            sub_content_child: [
              {
                title:
                  'Bước 1: Chủ sở hữu quyền sở hữu trí tuệ hoặc đại diện theo uỷ quyền của Chủ sở hữu quyền sở hữu trí tuệ cho rằng quyền của bản thân hoặc của thân chủ có khả năng bị xâm phạm, gửi khiếu nại tới ESMO theo hai phương thức được đề cập đến ở Mục 2. Người gửi đơn khiếu nại phải gửi kèm theo các bằng chứng để chứng minh về vi phạm của Người dùng khác để Chúng tôi xem xét và xử lý.'
              },
              {
                title:
                  'Bước 2: Chúng tôi sẽ tiếp nhận các khiếu nại và tiến hành xử lý các nội dung vi phạm bản quyền, quyền sở hữu trí tuệ.'
              },
              {
                title: 'Bước 3: Các phương án xử lý đề xuất:',
                list_item_content: [
                  {
                    title:
                      'Trường hợp 1: Khoá học đăng tải trên Nền tảng không xâm phạm quyền sở hữu trí tuệ: Chúng tôi sẽ liên hệ và gửi thông báo bằng văn bản tới người khiếu nại và cung cấp chứng từ liên quan để chứng minh khoá học mà Nhà cung cấp đăng tải không xâm phạm quyền sở hữu trí tuệ.'
                  },
                  {
                    title:
                      'Trường hợp 2: Khoá học đăng tải trên Nền tảng xâm phạm quyền sở hữu trí tuệ: Tùy vào tính chất và mức độ xâm phạm quyền sở hữu trí tuệ, Chúng tôi sẽ đề xuất biện pháp xử lý phù hợp. Cụ thể như sau:',
                    item_content_child: [
                      {
                        title:
                          'Đối với Học viên: Chúng tôi đề xuất phương án hoàn tiền đối với các khóa học vẫn trong thời gian 15 ngày và gỡ các khóa học khỏi Nền tảng công khai và chuyển sang chế độ riêng tư chỉ Người dùng đã mua khóa học được cấp quyền truy cập đối với các khóa học đã hết thời hạn 15 ngày.'
                      },
                      {
                        title:
                          'Đối với người khiếu nại: Được Chúng tôi thông báo bằng văn bản về việc xử lý và hợp tác làm việc, cung cấp tài liệu cần thiết trong trường hợp có dấu hiệu hình sự.'
                      },
                      {
                        title: (
                          <>
                            <b>
                              Đối với Người bán khóa học liên quan đến sản phẩm
                              xâm phạm quyền sở hữu:
                            </b>
                            <p>
                              (1) Mức độ 1: Vi phạm một phần quyền sở hữu trí
                              tuệ của khoá học bị khiếu nại: Chúng tôi sẽ thực
                              hiện gỡ bỏ sản phẩm được coi là xâm phạm quyền sở
                              hữu trí tuệ và hạn chế Người dùng đăng tải sản
                              phẩm mới trong 10 ngày.
                            </p>
                            <p>
                              (2) Mức độ 2: Vi phạm toàn bộ quyền sở hữu trí tuệ
                              của khoá học bị khiếu nại: Chúng tôi sẽ thực hiện
                              việc gỡ bỏ sản phẩm được coi là xâm phạm quyền sở
                              hữu trí tuệ và hạn chế Người dùng đăng tải sản
                              phẩm mới trong 30 ngày.
                            </p>
                          </>
                        )
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title: 'Chính sách hoàn tiền',
            main_content:
              'Chúng tôi mang đến cho Học viên những khóa học chất lượng và dịch vụ hỗ trợ tốt nhất thông qua các khóa học trên Nền tảng. Chúng tôi hỗ trợ hoàn tiền trong trường hợp Học viên không hài lòng về khóa học, khóa học phát sinh các lỗi kỹ thuật làm ảnh hưởng đến Học viên. Chính sách hoàn tiền dưới đây chỉ áp dụng đối với các khóa học đã thanh toán toàn bộ tiền học phí, và có hiệu lực từ ngày.',
            sub_content_child: [
              {
                title: 'Điều kiện được hoàn tiền',
                list_item_content: [
                  {
                    title:
                      'Lý do hoàn tiền được phải được Chúng tôi chấp thuận:',
                    item_content_child: [
                      {
                        title:
                          'Các lỗi kỹ thuật liên quan đến khóa học phát sinh do lỗi kỹ thuật của Nền tảng mà Nền tảng không thể xử lý được.'
                      },
                      {
                        title:
                          'Các lỗi kỹ thuật liên quan đến khóa học phát sinh do lỗi kiểm duyệt của Nền tảng mà Nền tảng không thể xử lý được'
                      }
                    ]
                  },
                  {
                    title: 'Thời hạn hoàn tiền:',
                    item_content_child: [
                      {
                        title:
                          'Trong thời hạn 15 ngày kể từ khi Người dùng hoàn tất việc thanh toán cho khóa học, nếu khóa học phát sinh lỗi kỹ thuật và ảnh hưởng đến trải nghiệm của Người dùng hoặc Người dùng khiếu nại về các vi phạm của khóa học, Chúng tôi sẽ tiến hành xem xét, xử lý các khiếu nại và hoàn tiền cho Người dùng.'
                      }
                    ]
                  },
                  {
                    title: 'Lưu ý:',
                    item_content_child: [
                      {
                        title:
                          'Tất cả các khiếu nại, lí do hoàn tiền đều phải có xem xét và chứng minh bằng hình ảnh. Nếu lí do hoàn tiền được đưa ra là do lỗi kỹ thuật của Chúng tôi thì Người dùng phải chứng minh những lỗi đó là do phía Chúng tôi.'
                      },
                      {
                        title:
                          'Sau khi khách hàng gửi khiếu nại tới Chúng tôi và yêu cầu hoàn tiền, Chúng tôi sẽ tiến hành xem xét khiếu nại và gửi câu trả lời đến Người dùng bằng các phương thức liên lạc để giải quyết khiếu nại.'
                      },
                      {
                        title:
                          'Sau khi tiến hành giải quyết các vấn đề khiếu nại Chúng tôi mới quyết định hoàn tiền.'
                      }
                    ]
                  }
                ]
              },
              {
                title: 'Chúng tôi không hoàn tiền đối với các trường hợp sau:',
                list_item_content: [
                  {
                    title: 'Các vấn đề phát sinh từ phía học viên:',
                    item_content_child: [
                      {
                        title: 'Người dùng mua khóa học do nhầm lẫn'
                      },
                      {
                        title:
                          'Người dùng không sắp xếp được thời gian học hoặc không muốn học nữa.'
                      },
                      {
                        title:
                          'Lỗi kỹ thuật từ phía Học viên: trong quá trình học, nếu học viên gặp các lỗi kỹ thuật khách quan (thiết bị hư hỏng, đường truyền mạng không đáp ứng, app/trình duyệt cũ không học được,...)'
                      },
                      {
                        title:
                          'Do chưa đọc kỹ thông tin về khóa học: Học viên vui lòng tra cứu thông tin về khóa học trước khi tiến hành mua.'
                      },
                      {
                        title:
                          'Học viên đưa ra các lý do chung chung (Ví dụ: Không thích học nữa, không phù hợp, không làm được theo khóa học,...)'
                      },
                      {
                        title:
                          'Thanh toán cho bên thứ 3: Nếu Học viên thanh toán khóa học cho bất cứ đối tác/cá nhân khác không phải đối tác của Chúng tôi mà không chứng minh được đã thanh toán. Lúc đó, Chúng tôi không thể hoàn tiền cho quý khách. Trong trường hợp này, vui lòng liên hệ với bên mà Học viên đã thanh toán để yêu cầu hoàn tiền.'
                      }
                    ]
                  },
                  {
                    title: 'Lưu ý:',
                    item_content_child: [
                      {
                        title:
                          'Các bằng chứng, hình ảnh mà Người dùng đưa ra không phù hợp, không đủ sức thuyết phục, không chứng minh được lỗi phát sinh do sự cố kĩ thuật của Nền tảng. Thì sẽ không được hoàn tiền.'
                      },
                      {
                        title:
                          'Các yêu cầu hoàn tiền sẽ không được thực hiện nếu đã quá thời hạn 15 ngày sau khi thanh toán.'
                      }
                    ]
                  }
                ]
              },
              {
                title: 'Phương thức và thời gian hoàn tiền:',
                main_content_child: (
                  <>
                    <p>
                      Nhằm tạo sự thuận lợi cho khách hàng, Chúng tôi thực hiện
                      hình thức hoàn tiền duy nhất là Chuyển Khoản Ngân Hàng. Do
                      đó, khi yêu cầu hoàn tiền quý khách phải cung cấp số tài
                      khoản ngân hàng nhận tiền cho Chúng tôi để thực hiện yêu
                      cầu này.
                    </p>
                    <p>
                      Người dùng cung cấp các thông tin liên hệ theo mẫu được
                      Chúng tôi cung cấp. Sau khi xem xét các điều kiện hoàn
                      tiền, Chúng tôi sẽ thông báo lại cho Người dùng thời gian
                      hoàn tiền cụ thể. Vì hình thức hoàn tiền là Chuyển Khoản
                      Ngân Hàng nên thời gian hoàn tiền trong vòng 30 ngày kể từ
                      lúc yêu cầu hoàn tiền được phê duyệt.
                    </p>
                  </>
                )
              },
              {
                title: 'Số tiền được hoàn',
                main_content_child:
                  'Chúng tôi thực hiện hoàn tiền theo quy chế đã ban hành.',
                list_item_content: [
                  {
                    title:
                      'Người dùng sẽ được hoàn 100% số tiền đã toán cho khóa học sau khi Chúng tôi đã xem xét các khiếu nại và quyết định hoàn tiền.'
                  },
                  {
                    title:
                      'Người dùng sẽ chịu phí 50.000 VNĐ là chi phí xử lý hoàn tiền (từ phía Nền tảng) và chi phí chuyển khoản (từ phía các ngân hàng). Vì thế khi phát sinh chi phí do yêu cầu hoàn tiền, Chúng tôi và Học viên sẽ cùng chia sẻ phần phí này. Do phải chịu chi phí khi yêu cầu hoàn tiền nên bạn vui lòng cân nhắc kỹ thông tin và xác nhận nếu đồng ý hoàn học phí.'
                  },
                  {
                    title: (
                      <>
                        <p>
                          Do đó, số tiền Người dùng được hoàn trả sẽ tính như
                          sau:
                        </p>
                        <p>
                          Số tiền Người dùng nhận được = số tiền được tính theo
                          quy chế - 50.000 VNĐ (Phí xử lí hoàn tiền).
                        </p>
                      </>
                    )
                  }
                ]
              },
              {
                title: 'Xác thực thông tin khi hoàn tiền',
                list_item_content: [
                  {
                    title:
                      'Để đảm bảo tính bảo mật cho khách hàng khi hoàn tiền, Chúng tôi sẽ tiến hành xác thực thông tin của quý khách hàng.'
                  },
                  {
                    title:
                      'Khách hàng phải dùng Email đã đăng ký với EMSO để gửi thông tin yêu cầu hoàn tiền. Tên khóa học yêu cầu hoàn tiền, Email đăng ký trên hệ thống phải trùng khớp nhau.'
                  },
                  {
                    title:
                      'Chúng tôi tôn trọng và nghiêm túc thực hiện các quy định của pháp luật về bảo vệ quyền lợi của Học viên (người tiêu dùng). Vì vậy, đề nghị các Nhà cung cấp, Người bán khóa học, dịch vụ trên sàn cung cấp đầy đủ, chính xác, trung thực và chi tiết các thông tin liên quan đến khóa học, dịch vụ. Mọi hành vi  lừa đảo, gian lận trong kinh doanh đều bị nghiêm cấm và phải chịu hoàn toàn trách nhiệm trước pháp luật.'
                  },
                  {
                    title:
                      'Các bên bao gồm Người bán khóa học, Học viên sẽ phải có vai trò trách nhiệm trong việc tích cực giải quyết vấn đề. Chúng tôi yêu cầu các cá nhân khi đăng ký tài khoản thành viên, phải cung cấp đầy đủ thông tin cá nhân có liên quan và chịu trách nhiệm về tính pháp lý của những thông tin trên. Chúng tôi không chịu trách nhiệm cũng như không giải quyết mọi khiếu nại có liên quan đến quyền lợi của Thành viên đó nếu xét thấy tất cả thông tin cá nhân của thành viên đó cung cấp khi đăng ký ban đầu là không chính xác.'
                  }
                ]
              }
            ],
            closing_content: (
              <i style={{ display: 'flex', justifyContent: 'center' }}>
                Chúng tôi xin chân thành cảm ơn Người dùng đã tin tưởng và sử
                dụng Nền tảng của chúng tôi!
              </i>
            )
          }
        ]
      }
    ],
    footerContent: {
      detailFooterText:
        'Website Mạng xã hội EMSO và công cụ Không Gian Thương Mại cung cấp dịch vụ thương Mại điện tử EMSO',
      nameCompany: 'Tên công ty: Công ty Cổ phần EMSO Việt Nam',
      addressCompany:
        'Địa chỉ: Block 34-35 tầng 2A, Tòa 2A, Thăng Long Garden 250 Minh Khai, Hai Bà Trưng, Hà Nội.',
      contactCompany: (
        <>
          <p>Điện thoại: </p>
          <p>Fax: Không</p>
          <p>Email:</p>
          <p>Hotline:</p>
        </>
      )
    },
    text_thanks:
      'EMSO chân thành cảm ơn người dùng đã tin tưởng và sử dụng dịch vụ của chúng tôi.'
  }
];
