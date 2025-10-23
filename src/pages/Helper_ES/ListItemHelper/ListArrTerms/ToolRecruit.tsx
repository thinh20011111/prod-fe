import { Box, Link, Typography } from '@mui/material';import React from 'react';
export const ToolRecruit = [
  {
    id: 'tools_recruit',
    title: 'Điều khoản EMSO',
    title_term: 'Quy chế hoạt động của công cụ tuyển dụng',
    title_content: 'QUY CHẾ HOẠT ĐỘNG CỦA CÔNG CỤ TUYỂN DỤNG',
    list_content: [
      {
        id: 'I',
        title: 'Quy định chung',
        sub_content: [
          {
            id: '1',
            title: 'Giới thiệu',
            main_content: (
              <>
                <p>
                  Với mong muốn xây dựng một không gian kết nối giữa Nhà tuyển
                  dụng và Ứng viên, tạo cơ hội và điều kiện để hai bên dễ dàng
                  trao đổi và đạt được mục đích, Mục Tuyển dụng của Nền tảng
                  hoàn toàn miễn phí để Người dùng trải nghiệm những tính năng
                  giúp ích cho công việc của mình. Người dùng cần hiểu về quyền
                  và nghĩa vụ của mình khi tham gia vào công cụ tuyển dụng của
                  Chúng tôi. Điều này sẽ giúp cải thiện chất lượng của nội dung,
                  bài viết qua đó bảo vệ tốt hơn lợi ích của người dùng.
                </p>
                <div>
                  <span>
                    Công cụ Tuyển dụng được EMSO thiết kế phát triển với sứ mệnh
                    sẽ trở thành công cụ giúp cho Ứng viên có thể tìm được công
                    việc phù hợp, Nhà tuyển dụng có thể tìm được những nhân viên
                    tương lai một cách thuận tiện, nhanh chóng dễ dàng hơn. Công
                    cụ Tuyển dụng của Nền tảng Mạng xã hội EMSO hoạt động theo
                    nguyên tắc
                  </span>
                  <b> CÔNG KHAI, MINH BẠCH VÀ CHẤT LƯỢNG. </b>
                  <span>
                    Chúng tôi tin rằng đây sẽ trở thành công cụ hữu ích cho
                    người dùng.
                  </span>
                </div>
                <p>
                  Người dùng đồng ý và chấp thuận các điều khoản khi tham gia
                  công cụ Tuyển dụng của EMSO.
                </p>
              </>
            )
          },
          {
            id: '2',
            title: 'Phạm vi điều chỉnh',
            sub_content_child: [
              {
                id: '2.1',
                title:
                  'Thỏa thuận này được áp dụng cho tất cả thành viên sử dụng công cụ Tuyển dụng tại EMSO.'
              },
              {
                id: '2.2',
                title:
                  'Thành viên cần tuân thủ các chính sách khác của EMSO có liên quan, và pháp luật Việt Nam có liên quan'
              },
              {
                id: '2.3',
                title:
                  'Thành viên đăng ký sử dụng dịch vụ được xem là người sở hữu tài khoản gốc và chịu trách nhiệm với toàn bộ quy chế này.'
              }
            ]
          }
        ]
      },
      {
        id: 'II',
        title: 'Quyền và nghĩa vụ của các bên',
        sub_content: [
          {
            id: '1',
            title:
              'Quyền và nghĩa vụ chung của Người dùng đối với Chinh sách bảo mật khi sử dụng công cụ Tuyển dụng.',
            sub_content_child: [
              {
                id: '1.1',
                title: 'Quyền của Người dùng:',
                main_content_child:
                  'Quyền của Người dùng được quy định tại Điều 4 của Thỏa Thuận Dịch Vụ Chung và được cụ thể hóa tại khoản 2.1 Điều 2 của Chính sách về Quyền riêng tư và Tiêu chuẩn bảo mật. Ngoài ra, người dùng còn có 1 số quyền sau đây:',
                list_item_content: [
                  {
                    title:
                      'Người dùng có quyền chấp thuận hoặc từ chối cung cấp các thông tin riêng tư, cá nhân không phải các thông tin được nêu ở khoản 1.1 Điều 1 của Quy định này cho nhà tuyển dụng khi nhà tuyển dụng yêu cầu.'
                  },
                  {
                    title:
                      'Người dùng có quyền yêu cầu nhà tuyển dụng không được sử dụng thông tin cá nhân của mình vào mục đích khác ngoài mục đích Tuyển dụng.'
                  }
                ]
              },
              {
                id: '1.2',
                title: 'Nghĩa vụ của Người dùng:',
                main_content_child:
                  'Nghĩa vụ của Người dùng được quy định tại Điều 5 của Thỏa Thuận Dịch Vụ Chung và được cụ thể hóa tại Khoản 2.2  Điều 2 của Chính sách về Quyền riêng tư và Tiêu chuẩn bảo mật. Ngoài ra, Người dùng còn có 1 số nghĩa vụ sau đây:',
                list_item_content: [
                  {
                    title:
                      'Người dùng tự chịu trách nhiệm về việc rò rỉ thông tin do việc cung cấp các thông tin không nằm trong các Thông tin được nêu ở khoản 1.1 Điều 1 cho người Tuyển dụng.'
                  },
                  {
                    title:
                      'Người dùng tự chịu trách nhiệm về các quyết định ứng tuyển của mình khi tham gia các chương trình tuyển dụng của nhà tuyển dụng trong công cụ tuyển dụng của EMSO.'
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title: 'Quyền của Người dùng khi sử dụng công cụ Tuyển dụng',
            sub_content_child: [
              {
                id: '2.1',
                title: 'Trường hợp Người dùng là Ứng viên:',
                main_content_child:
                  'Chúng tôi ghi nhận các quyền và nghĩa vụ của Người dùng là Ứng viên căn cứ theo khoản 2.1 Điều 2 Chính Sách Của EMSO Về Quyền Riêng Tư Và Bảo Mật. Ngoài ra chúng tôi còn ghi nhận các quyền sau của Ứng viên:',
                list_item_content: [
                  {
                    title:
                      'Người dùng sẽ được sử dụng các dịch vụ như tạo và đăng tải hồ sơ để ứng tuyển các vị trí việc làm mà Người dùng cảm thấy phù hợp và nhận những thư trả lời của Nhà tuyển dụng hoặc gợi ý việc làm phù hợp theo hồ sơ của Người dùng vào địa chỉ email đăng ký với Nền tảng.'
                  },
                  {
                    title:
                      'Người dùng được chỉnh sửa, xóa các thông tin trong hồ sơ, thông tin cá nhân trên Nền tảng khi có nhu cầu bằng cách truy cập vào công cụ tuyển dụng và chỉnh sửa các nội dung. Ngoài ra Người dùng có thể truy cập vào mục cài đặt để chỉnh sửa các thông tin cá nhân của mình. Thao tác này hoàn toàn không yêu cầu trả phí.'
                  },
                  {
                    title:
                      'Người dùng được hướng dẫn sử dụng các công cụ, tính năng phục vụ cho việc xây dựng các thông tin ứng tuyển hoặc tìm kiếm việc làm trên Nền tảng. Nếu Người dùng gặp bất kỳ trở ngại nào trong quá trình sử dụng công cụ này có thể gửi mail yêu cầu hỗ trợ hoặc dùng các công cụ hỗ trợ khác có trên Nền tảng để giải quyết.'
                  },
                  {
                    title:
                      'Người dùng được ứng tuyển vào các công việc được đăng tải trên Nền tảng mà Người dùng cho là phù hợp với bản thân.'
                  },
                  {
                    title:
                      'Người dùng hoàn toàn được miễn phí khi thực hiện thao tác ứng tuyển trên Nền tảng.'
                  },
                  {
                    title:
                      'Người dùng được quyền chỉnh sửa, rút lại hồ sơ ứng tuyển khi có nhu cầu. '
                  },
                  {
                    title:
                      'Người dùng được thực hiện thao tác xem hồ sơ của Nhà tuyển dụng, vị trí công việc, mức lương, chế độ công việc trên Nền tảng hoàn toàn không mất phí.'
                  },
                  {
                    title:
                      'Người dùng truy cập vào công cụ để chỉnh sửa, xóa các thông tin có thể cập nhật, thay đổi các thông tin liên quan bao gồm nhưng không giới hạn sau: địa chỉ, ngành, mức lương mong muốn, kinh nghiệm,…  trên Nền tảng khi có nhu cầu bằng cách truy cập vào công cụ tuyển dụng và chỉnh sửa các nội dung. Thao tác chỉnh sửa hoàn toàn không yêu cầu trả phí.'
                  },
                  {
                    title:
                      'Người dùng truy cập vào thông tin tuyển dụng để rút lại hồ sơ ứng tuyển khi có nhu cầu.'
                  },
                  {
                    title:
                      'Người dùng có thể xóa đơn xin việc, CV trên dữ liệu trực tuyến của Nền tảng, loại bỏ hoặc đóng mục Tuyển dụng bất cứ lúc nào bằng cách truy cập vào công cụ tuyển dụng và xóa các nội dung. Khi đó chúng tôi sẽ loại bỏ tất cả những bản sao đơn xin việc và hồ sơ của Người dùng để tránh trường hợp giả mạo, ảnh hưởng đến lợi ích của Người dùng.'
                  },
                  {
                    title:
                      'Trong trường hợp Người dùng từng lựa chọn nhận thư, tin quảng cáo tuyển dụng, quảng cáo thương mại từ Nền tảng hoặc bên thứ ba nhưng muốn thay đổi suy nghĩ có thể cập nhật lựa chọn bất kì lúc nào có nhu cầu.'
                  },
                  {
                    title:
                      'Người dùng có quyền đóng góp các ý kiến phản hồi, báo cáo vi phạm của Người dùng khác, của Nhà tuyển dụng đến Chúng tôi qua email hoặc trực tiếp bằng thư nhằm xây dựng Nền tảng tốt hơn.'
                  }
                ]
              },
              {
                id: '2.2',
                title: 'Trường hợp Người dùng là Nhà tuyển dụng:',
                main_content_child:
                  'Chúng tôi ghi nhận các quyền và nghĩa vụ của Người dùng là Nhà tuyển dụng, căn cứ theo khoản 2.1 Điều 2 Chính Sách Của EMSO Về Quyền Riêng Tư Và Bảo Mật. Khi sử dụng công cụ Tuyển dụng của Nền tảng, Người dùng là Nhà Tuyển dụng sẽ có các quyền bao gồm:',
                list_item_content: [
                  {
                    title:
                      'Người dùng có quyền đăng tải các nội dung liên quan đến thông tin tuyển dụng, chế độ công việc, yêu cầu công việc,... để tìm kiếm các ứng viên phù hợp.'
                  },
                  {
                    title:
                      'Người dùng có quyền đăng tải thông tin tuyển dụng theo đúng quy định về tuyển dụng của EMSO, quản lý hồ sơ của Ứng viên và sử dụng các thông tin đó phục vụ mục đích tuyển dụng. '
                  },
                  {
                    title:
                      'Người dùng có quyền chỉnh sửa, thu hồi các thông tin tuyển dụng đã đăng tải trên Nền tảng khi có nhu cầu.'
                  },
                  {
                    title:
                      'Người dùng sẽ được hướng dẫn sử dụng được các công cụ, các tính năng phục vụ cho việc xây dựng các thông tin đăng tuyển, và sử dụng các dịch vụ tiện ích trên Nền tảng.'
                  },
                  {
                    title:
                      'Người dùng được thực hiện thao tác xem hồ sơ, thông tin các nhân được công khai của các Ứng viên trên Nền tảng mà không phải trả phí. Qua đó lựa chọn các Ứng viên Người dùng có quyền đóng góp ý kiến cho Nền tảng trong quá trình hoạt động. Các kiến nghị được gửi trực tiếp bằng thư hoặc email đến Chúng tôi.'
                  },
                  {
                    title:
                      'Người dùng có thể cập nhật, chỉnh sửa các thông tin liên quan đến yêu cầu, mức lương, địa chỉ,… bất kỳ lúc nào có nhu cầu bằng cách truy cập vào công cụ tuyển dụng và chỉnh sửa các nội dung về tin tuyển dụng. Thao tác chỉnh sửa hoàn toàn không yêu cầu trả phí.'
                  },
                  {
                    title:
                      'Người dùng có thể thu hồi các thông tin tuyển dụng đã đăng tải trên Nền tảng khi đã tìm được đủ các Ứng viên phù hợp bằng cách truy cập vào công cụ tuyển dụng và xóa các tin tuyển dụng đã đăng tải. Thao tác thu hồi thông tin không yêu cầu trả phí.'
                  },
                  {
                    title:
                      'Trong trường hợp Người dùng từng lựa chọn nhận thư, thông tin của hồ sơ Ứng viên, quảng cáo thương mại từ Nền tảng hoặc bên thứ ba nhưng muốn thay đổi suy nghĩ có thể cập nhật lựa chọn bất kỳ lúc nào có nhu cầu.'
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title: 'Nghĩa vụ của Người dùng',
            sub_content_child: [
              {
                id: '3.1',
                title: 'Nghĩa vụ chung',
                main_content_child: (
                  <>
                    <p>
                      Chúng tôi ghi nhận nghĩa vụ chung của người dùng căn cứ
                      vào khoản 2.2 Điều 2 Chính Sách Của EMSO Về Quyền Riêng Tư
                      Và Bảo Mật.
                    </p>
                    <p>
                      Người dùng cần tuân thủ các Thỏa Thuận và Các Chính Sách
                      có liên quan của EMSO. Nghiêm cấm không được thực hiện các
                      hành vi, vi phạm tại Điều 3 Tiêu Chuẩn Cộng Đồng Mạng Xã
                      Hội EMSO.
                    </p>
                  </>
                )
              },
              {
                id: '3.2',
                title: 'Nghĩa vụ riêng đối với Người dùng',
                list_item_content: [
                  {
                    title:
                      'Trường hợp Người dùng là Nhà tuyển dụng cần tuân thủ các quy định sau:',
                    item_content_child: [
                      {
                        title:
                          'Người dùng chịu trách nhiệm về nội dung, hình ảnh của thông tin Doanh nghiệp và các thông tin khác cũng như toàn bộ quá trình giao dịch với các đối tác/ ứng viên trên Nền tảng của Chúng tôi. '
                      },
                      {
                        title:
                          'Người dùng không được sử dụng dữ liệu hợp đồng mẫu, thư trúng tuyển, quảng cáo tuyển dụng của Nền tảng cho bất cứ mục đích nào khác bao gồm mà không hạn chế sử dụng thông tin trong kho dữ liệu này để bán hoặc giới thiệu bất cứ sản phẩm hoặc dịch vụ nào; gửi thư hoặc thư điện tử, thực hiện những cuộc gọi hoặc gửi fax gạ gẫm liên quan đến việc xúc tiến và/hoặc quảng cáo sản phẩm hoặc dịch vụ đến những Người dùng khác của Nền tảng.'
                      },
                      {
                        title:
                          'Người dùng không được sử dụng các thông tin cá nhân của Ứng viên cho các mục đích khác như quảng cáo, gạ gẫm, có những hành vi không phù hợp đạo đức, vi phạm pháp luật'
                      },
                      {
                        title:
                          'Người dùng không được yêu cầu Ứng viên thanh toán bất kỳ khoản phí nào cho việc ứng tuyển. Việc nhà tuyển dụng thu tiền của người tham gia ứng tuyển là hành vi bị cấm theo quy định của pháp luật Việt Nam Hiện hành.'
                      }
                    ]
                  },
                  {
                    title:
                      'Trường hợp Người dùng là Ứng viên cần tuân thủ các quy định sau:',
                    item_content_child: [
                      {
                        title:
                          'Người dùng tự chịu trách nhiệm về tính chính xác về các nội dung, thông tin liên quan đến bản thân như kinh nghiệm làm việc, thông tin cá nhân,... khi nộp hồ sơ đến Nhà tuyển dụng. Nếu có trường hợp thông tin của Ứng viên không chính xác như trong hồ sơ, chúng tôi miễn trừ hoàn toàn mọi trách nhiệm.'
                      },
                      {
                        title:
                          'Người dùng chỉ thực hiện thao tác nộp hồ sơ cho một công việc nhất định nào đó một lần.'
                      },
                      {
                        title:
                          'Người dùng đảm bảo không sử dụng các thông tin của Nhà tuyển dụng để thực hiện các hành vi trái với đạo đức, vi phạm pháp luật.'
                      },
                      {
                        title:
                          'Người dùng có trách nhiệm báo cáo các vi phạm của Nhà tuyển dụng trong các trường hợp như lừa đảo, gạ gẫm, dụ dỗ, có hành vi trái pháp luật đến Chúng tôi. Mọi báo cáo sẽ được ghi nhận và xử lý trong vòng 14 ngày làm việc.'
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title: 'Quyền thu thập thông tin của EMSO',
            sub_content_child: [
              {
                id: '4.1',
                title: 'Thông tin chúng tôi thu thập',
                main_content_child:
                  'Các thông tin được Chúng tôi thu thập từ Người dùng được được nêu rõ tại khoản 8.1 Điều 8 Thỏa thuận Sử dụng Dịch vụ chung. Ngoài ra, khi Người dùng sử dụng công cụ Tuyển dụng thì Chúng tôi sẽ thu thập thêm các thông tin được liệt kê sau đây:',
                list_item_content: [
                  {
                    title: 'Người dùng là Ứng viên:',
                    item_content_child: [
                      {
                        title:
                          'Trong trường hợp Người dùng là ứng viên thì cung cấp các thông tin bao gồm nhưng không giới hạn sau: Họ và tên, giới tính, ngày tháng năm sinh, địa chỉ email, địa chỉ liên hệ, số điện thoại nhà, số điện thoại di động, danh hiệu, tên, giới tính, ngày sinh, địa chỉ email, địa chỉ nhà, số điện thoại nhà, điện thoại di động, số fax, ngành học, bằng cấp, kinh nghiệm làm việc,...'
                      },
                      {
                        title:
                          'Người dùng có thể đăng tải CV của bản thân lên công cụ để phục vụ cho mục đích ứng tuyển của mình. Người dùng phải chịu trách nhiệm cho việc đăng tải CV trong trường hợp thông tin trong CV là sai sự thật hoặc gây ảnh hưởng đến quyền và lợi ích hợp pháp của các cá nhân khác.'
                      }
                    ]
                  },
                  {
                    title: 'Người dùng là Nhà tuyển dụng',
                    item_content_child: [
                      {
                        title: (
                          <>
                            <p>Nhà tuyển dụng là pháp nhân:</p>
                            <p>
                              Đối với nhà tuyển dụng là pháp nhân trong trường
                              hợp chúng tôi cần xác minh thông tin về Nhà Tuyển
                              dụng thì cần cung cấp các thông tin khi Chúng tôi
                              cần xác thực, bao gồm nhưng không giới hạn sau:
                              Tên doanh nghiệp, tổ chức, thông tin về người đại
                              diện theo pháp luật của pháp nhân, tổ chức, doanh
                              nghiệp, các thông tin như tên của pháp nhân, tổ
                              chức, doanh nghiệp; mã số thuế, địa chỉ trụ sở
                              đăng ký; địa chỉ liên hệ, địa chỉ thư điện tử quản
                              trị, số điện thoại của người quản trị tài khoản,
                              giấy phép đăng kí kinh doanh
                            </p>
                          </>
                        )
                      },
                      {
                        title: (
                          <>
                            <p>Nhà tuyển dụng không phải là pháp nhân:</p>
                            <p>
                              Trong trường hợp Nhà tuyển dụng không phải là pháp
                              nhân, tổ chức, doanh nghiệp thì có thể cần xác
                              minh danh tính bằng số CMND/CCCD/Passport trước
                              khi đăng tải thông tin tuyển dụng bằng công cụ
                              tuyển dụng của EMSO
                            </p>
                          </>
                        )
                      }
                    ]
                  }
                ]
              },
              {
                id: '4.2',
                title: 'Mục đích của việc thu thập thông tin',
                main_content_child:
                  'Mục đích Chúng tôi thu thập thông tin của Người dùng được nêu rõ tại khoản 8.3 Điều 8 Thỏa thuận Sử dụng Dịch vụ chung. Ngoài ra, việc thu thập thông tin của Người dùng còn nhằm đáp ứng những điều sau:',
                list_item_content: [
                  {
                    title:
                      'Chúng tôi sẽ sử dụng những thông tin đó để quản lý tài khoản; xác minh định danh Người dùng khi sử dụng công cụ Tuyển dụng của EMSO.'
                  },
                  {
                    title:
                      'Chúng tôi sẽ sử dụng thông tin bạn cung cấp để kiểm tra việc tải về tài liệu từ Nền tảng; cải tiến giao diện và/hoặc nội dung của các trang trên trang web và tùy chỉnh chúng cho người sử dụng; nhận ra những người truy cập trang web; gửi bạn những thông tin tuyển dụng hữu ích hoặc do Người dùng yêu cầu từ Nền tảng. Tuy nhiên, Người dùng có thể từ chối bất kỳ lúc nào.'
                  },
                  {
                    title:
                      'Chúng tôi cũng có thể dùng thông tin liên lạc của Người dùng để gửi email hoặc các thông báo khác về những cập nhật tại Nền tảng. Nội dung và tần suất của những thông báo này sẽ thay đổi tuỳ thuộc vào thông tin mà Chúng tôi có về Người dùng. Ngoài ra, vào lúc đăng ký, Người dùng có quyền lựa chọn nhận những thông tin, thông báo và các chương trình tuyển dụng bao gồm nhưng không hạn chế các bản tin miễn phí từ Nền tảng liên quan đến những chủ đề mà Người dùng có thể đặc biệt quan tâm.'
                  }
                ]
              },
              {
                id: '4.3',
                title: 'Phạm vi sử dụng thông tin',
                main_content_child:
                  'Bằng việc cung cấp thông tin của mình, Người dùng đồng ý để Chúng tôi có thể sử dụng thông tin của bạn, dù đó là thông tin cá nhân, nhân khẩu học, tập hợp hay kỹ thuật, đều nhằm mục đích điều hành và cải tiến Nền tảng, tăng cường tiện ích cho người sử dụng hoặc giới thiệu và phân phối các sản phẩm và dịch vụ của chúng tôi. Chúng tôi sử dụng thông tin mà Người dùng cung cấp nhằm tạo ra một Nền tảng kết nối giữa Ứng viên và Nhà tuyển dụng, giúp hai bên thuận lợi đạt được mục đích của mình hơn khi sử dụng công cụ Tuyển dụng.',
                list_item_content: [
                  {
                    title: 'Đối với Người dùng là Ứng viên:',
                    item_content_child: [
                      {
                        title:
                          'Bằng việc cung cấp thông tin của mình, Người dùng đồng ý để Chúng tôi có thể sử dụng thông tin cá nhân, kinh nghiệm làm việc, thông tin liên hệ để đưa ra những gợi ý công việc phù hợp với yêu cầu của Người dùng.'
                      },
                      {
                        title:
                          'Việc Người dùng cung cấp các thông tin giúp Nhà tuyển dụng đưa ra đánh giá, nhận xét về sự phù hợp của Ứng viên đối với công việc, qua đó tìm ra Ứng viên thích hợp.'
                      }
                    ]
                  },
                  {
                    title: 'Đối với Người dùng là Nhà tuyển dụng:',
                    item_content_child: [
                      {
                        title:
                          'Bằng việc cung cấp các thông tin, Người dùng đồng ý để Chúng tôi sử dụng những thông tin tuyển dụng để đưa ra những gợi ý Ứng viên phù hợp với yêu cầu công việc.'
                      },
                      {
                        title:
                          'Những thông tin về Nhà tuyển dụng được công khai giúp Ứng viên đưa ra đánh giá về công việc, nhận xét sự phù hợp của bản thân đối với công việc, qua đó tìm được công việc đúng với mong muốn.'
                      }
                    ]
                  },
                  {
                    title:
                      'Phương tiện và công cụ để người dùng tiếp cận và chỉnh sửa, bảo mật dữ liệu cá nhân của mình.',
                    item_content_child: [
                      {
                        title:
                          'Chúng tôi sẽ cung cấp cho Người dùng các phương tiện đảm bảo thông tin cá nhân là chính xác và cập nhật. Người dùng có thể hiệu chỉnh hoặc xoá hồ sơ của bạn bất cứ lúc nào khi sử dụng công cụ bằng cách truy cập vào Mục Tuyển dụng và chỉnh sửa hoặc xóa các nội dung.'
                      },
                      {
                        title:
                          'Ngoài người quản trị Nền tảng hoặc cá nhân được uỷ quyền khác của Nền tảng ra, Người dùng là người duy nhất được truy nhập đến thông tin cá nhân của mình. Đăng ký sử dụng của Người dùng được bảo vệ bằng mật khẩu để ngăn chặn sự truy nhập trái phép.'
                      },
                      {
                        title:
                          'Chúng tôi khuyến nghị Người dùng không để lộ mật khẩu của bạn cho bất kỳ ai hoặc đặt mật khẩu bảo mật nhiều lớp để đảm bảo an toàn thông tin.'
                      },
                      {
                        title:
                          'Không có dữ liệu nào được truyền trên Internet có thể đảm bảo tính an toàn tuyệt đối. Do vậy, mặc dù Chúng tôi cố gắng hết sức bảo vệ thông tin cá nhân của Người dùng, Nền tảng có thể không thể bảo đảm hoặc cam kết về tính an toàn của thông tin bất kỳ mà Người dùng chuyển tới Chúng tôi hoặc từ dịch vụ trực tuyến của chúng tôi, và Người dùng phải tự chịu rủi ro. Ngay khi chúng tôi nhận được thông tin bạn gửi tới, chúng tôi sẽ cố gắng hết sức để bảo đảm an toàn trên hệ thống của chúng tôi.'
                      },
                      {
                        title:
                          'Người dùng có quyền yêu cầu Chúng tôi chỉnh sửa những dữ liệu không chính xác một cách miễn phí. Người dùng cũng có quyền yêu cầu Nền tảng dừng sử dụng thông tin cá nhân của bạn cho mục đích khác.'
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'III',
        title: 'Quy trình sử dụng công cụ tuyển dụng',
        sub_content: [
          {
            id: '1',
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
                  'Khi người dùng đăng ký sử dụng công cụ tuyển dụng cần cung cấp các thông tin khi Chúng tôi cần xác thực, bao gồm nhưng không giới hạn sau: Tên doanh nghiệp, tổ chức, thông tin về người  đại diện theo pháp luật của pháp nhân, tổ chức, doanh nghiệp, các thông tin như tên của pháp nhân, tổ chức, doanh nghiệp; mã số thuế, địa chỉ trụ sở đăng ký; địa chỉ liên hệ, địa chỉ thư điện tử quản trị, số điện thoại của người quản trị tài khoản, giấy phép đăng kí kinh doanh.  Nhà tuyển dụng không phải là pháp nhân, tổ chức, doanh nghiệp thì có thể cần xác minh danh tính bằng số CMND/CCCD/Passport trước khi đăng tải thông tin tuyển dụng bằng công cụ tuyển dụng của EMSO'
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
                      của Nền tảng.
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
        id: 'IV',
        title: 'Điều khoản thi hành',
        sub_content: [
          {
            id: '1',
            title:
              'Quy Chế này có hiệu lực sau 05 (năm) ngày kể từ ngày được đăng tải lên Website. EMSO có quyền điều chỉnh, thay đổi Quy chế này cho phù hợp với thực tiễn hoạt động và có trách nhiệm thông báo lên công cụ Tuyển dụng cho Người dùng biết và thực hiện theo quy định của pháp luật. Việc Người dùng tiếp tục sử dụng dịch vụ sau khi Quy chế sửa đổi được công bố và thực thi đồng nghĩa Người dùng đồng ý và chấp nhận Quy Chế sửa đổi.'
          },
          {
            id: '2',
            title:
              'Quy chế này kèm theo phụ lục để điều chỉnh các quan hệ phát sinh khi sử dụng công cụ Tuyển dụng.'
          },
          {
            id: '3',
            title:
              'Người dùng khi sử dụng công cụ Tuyển dụng trên nền tảng Mạng xã hội EMSO để thực hiện tìm kiếm việc làm và tìm kiếm ứng viên đồng nghĩa việc các bên có liên quan chấp thuận cam kết tuân thủ theo Quy chế này và các quy định, quy chế, chính sách khác có liên quan hoặc được dẫn chiếu trong Quy chế này, như được sửa đổi bổ sung tại từng thời điểm phù hợp với quy định của pháp luật.'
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
