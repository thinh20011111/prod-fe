import { Box, Link, Typography } from '@mui/material';import React from 'react';
export const DealSpaceStudy = [
  {
    id: 'deal_study',
    title: 'Điều khoản EMSO',
    title_term: 'Thoả thuận sử dụng dịch vụ không gian học tập',
    title_content: 'THỎA THUẬN SỬ DỤNG DỊCH VỤ KHÔNG GIAN HỌC TẬP',
    list_content: [
      {
        id: '1',
        title: 'Giới thiệu',
        main_content: (
          <div style={{ textIndent: '20px' }}>
            <span>
              Công cụ không gian học tập được EMSO thiết kế phát triển với sứ
              mệnh sẽ trở thành công cụ giúp cho người học có thể tìm kiếm các
              khóa học hữu ích, phù hợp với bản thân và các thầy cô có thể giảng
              dạy và truyền tải kiến thức một cách thuận tiện, dễ dàng. Công cụ
              này hoạt động dựa trên nguyên tắc
            </span>
            <b> CÔNG KHAI, MINH BẠCH, CHẤT LƯỢNG. </b>
            <span>
              Chúng tôi tin rằng đây sẽ trở thành công cụ hữu ích cho người
              dùng.
            </span>
            <p>
              Người dùng đồng ý và chấp thuận các điều khoản khi tham gia công
              cụ Không Gian Học Tập của EMSO.
            </p>
          </div>
        )
      },
      {
        id: '2',
        title: 'Định nghĩa',
        sub_content: [
          {
            id: '2.1',
            title: 'Người dùng:',
            main_contain:
              'Người dùng là người sử dụng để mua hoặc tham gia các khóa học, có thể thay thế bằng Học viên.'
          },
          {
            id: '2.2',
            title: 'Người bán khóa học:',
            main_content:
              'Là cá nhân, tổ chức, doanh nghiệp đăng tải các khóa học dưới các hình thức miễn phí hoặc có thu phí. Hoạt động dưới hình thức hợp tác với chúng tôi trong việc đăng tải các khóa học. Còn có thể gọi là đối tác.'
          },
          {
            id: '2.3',
            title: 'Thành viên:',
            main_content:
              'Bao gồm cả người dùng và đối tác, khi tham gia Không Gian Học Tập'
          },
          {
            id: '2.4',
            title: 'Doanh thu:',
            main_content:
              'Là số tiền mà người bán khóa học thu được khi bán các khóa học có phí.'
          },
          {
            id: '2.5',
            title: 'Lợi nhuận:',
            main_content:
              'Là số tiền mà các bên được hưởng từ doanh thu từ việc bán sản phẩm sau khi đã hoàn tất các nghĩa vụ và khấu trừ theo hợp đồng.'
          }
        ]
      },
      {
        id: '3',
        title: 'Phạm vi điều chỉnh',
        sub_content: [
          {
            id: '3.1',
            title:
              'Thỏa thuận này được áp dụng cho tất cả thành viên sử dụng công cụ Không gian học tập trên nền tảng mạng xã hội EMSO.'
          },
          {
            id: '3.2',
            title:
              'Thành viên cần tuân thủ các chính sách khác của EMSO có liên quan, và pháp luật Việt Nam có liên quan.'
          },
          {
            id: '3.3',
            title:
              'Thành viên đăng ký sử dụng dịch vụ được xem là người sở hữu tài khoản gốc và chịu trách nhiệm với toàn bộ quy chế này.'
          }
        ]
      },
      {
        id: '4',
        title: 'Quyền và nghĩa vụ',
        sub_content: [
          {
            id: '4.1',
            title: 'Quyền và nghĩa vụ của Người bán khóa học',
            main_content:
              'Người bán khóa học khi tham gia sử dụng Không Gian Học Tập có các quyền và nghĩa vụ sau được ghi nhận tại Điều 4, Điều 5 Thỏa Thuận Dịch Vụ Chung và được cụ thể hóa tại Điều 2.1 và 2.2 Chính sách về Quyền Riêng Tư Và Bảo Mật.',
            sub_content_child: [
              {
                title: 'Ngoài ra còn các quyền và nghĩa vụ sau:',
                list_item_content: [
                  {
                    title:
                      'Có thể đăng tải các bài học trên Không Gian Học Tập Của EMSO dưới các hình thức miễn phí hoặc có thu phí.'
                  },
                  {
                    title:
                      'Có quyền hưởng lợi nhuận khi bán khóa học trên công cụ Không Gian Học Tập của EMSO.'
                  },
                  {
                    title:
                      'Có quyền kiểm tra doanh thu bán khóa học trong quá trình triển khai mở bán khóa học đảm bảo tính minh bạch của công cụ.'
                  },
                  {
                    title:
                      'Có quyền yêu cầu EMSO trợ giúp khi gặp các sự cố khi sử dụng công cụ Không Gian Học Tập.'
                  },
                  {
                    title:
                      'Có quyền đăng tải các file nội dung bài giảng bổ sung, bài tập trong phần thảo luận.'
                  }
                ]
              },
              {
                title:
                  'Nghĩa vụ của Người bán khóa học trong quá trình sử dụng Không Gian Học Tập:',
                list_item_content: [
                  {
                    title:
                      'Có nghĩa vụ tuân thủ các quy định của EMSO khi tham gia nền tảng và chính sách của EMSO trong công cụ Không Gian Học Tập.'
                  },
                  {
                    title:
                      'Có nghĩa vụ giải thích cho Học viên các thắc mắc, các câu hỏi liên quan đến chương trình giảng dạy và đào tạo.'
                  },
                  {
                    title:
                      'Có nghĩa vụ cung cấp đầy đủ các thông tin về khóa học khi đăng tải và mở bán khóa học.'
                  },
                  {
                    title:
                      'Có nghĩa vụ bảo đảm chất lượng với các bài giảng mà mình đăng tải trên công cụ.'
                  },
                  {
                    title:
                      'Tuân thủ quy định của pháp luật về thanh toán, quảng cáo, khuyến mại, bảo vệ quyền sở hữu trí tuệ, bảo vệ quyền lợi khách hàng và các quy định của pháp luật có liên quan khác khi cung cấp khóa học trên công cụ Không Gian Học Tập.'
                  },
                  {
                    title:
                      'Thực hiện đầy đủ nghĩa vụ thuế theo quy định của pháp luật.'
                  },
                  {
                    title:
                      'Thực hiện đầy đủ nghiêm túc các quy định và quy chế dạy học trực tuyến theo quy định pháp luật của Việt Nam.'
                  },
                  {
                    title:
                      'Trong trường hợp có khiếu nại của Học viên, Người bán có trách nhiệm phối hợp cùng EMSO để xử lý và giải quyết.'
                  },
                  {
                    title:
                      'Người bán khóa học không được phép thu thêm bất kỳ chi phí nào khác ngoài phí mua khóa học đã đăng ký khi mở bán khóa học.'
                  },
                  {
                    title:
                      'EMSO nghiêm cấm các hành vi thu thêm tiền khi mở các khóa học miễn phí tại công cụ Không Gian Học Tập của Chúng tôi.'
                  }
                ]
              }
            ]
          },
          {
            id: '4.2',
            title: 'Quyền và nghĩa vụ của Người học',
            main_content:
              'Người học khi tham gia sử dụng Không Gian Học Tập có các quyền và nghĩa vụ sau được ghi nhận tại Điều 4; Điều 5 Thỏa Thuận Dịch Vụ Chung và được cụ thể hóa tại Điều 2.1; 2.2 Chính sách về Quyền Riêng Tư Và Bảo Mật. Ngoài ra còn các quyền và nghĩa vụ sau:',
            sub_content_child: [
              {
                title:
                  'Người học có quyền được học tập trên công cụ Không Gian Học Tập của chúng tôi trong bất cứ khoảng thời gian nào.'
              },
              {
                title:
                  'Người dùng có quyền tham gia các khóa học miễn phí/có phí tùy vào nhu cầu và điều kiện của người học. Lưu ý: Chúng tôi không khuyến khích hay bắt buộc người học phải mua khóa học của bất kỳ cá nhân, tổ chức nào.'
              },
              {
                title:
                  'Người dùng có quyền yêu cầu người bán cung cấp khóa học cung cấp đầy đủ các thông tin về khóa học.'
              },
              {
                title:
                  'Người dùng có quyền lựa chọn hình thức thanh toán khi tham gia mua các khóa học có trên công cụ Không Gian Học Tập.'
              },
              {
                title:
                  'Người dùng có quyền đánh giá về chất lượng của khóa học.'
              },
              {
                title:
                  'Người dùng có nghĩa vụ thanh toán cho Người bán khóa học, học phí đối với các khóa học có tính phí.'
              },
              {
                title:
                  'Người học có quyền khiếu nại với chúng tôi về các hành vi vi phạm của người bán khóa học.'
              }
            ]
          },
          {
            id: '4.3',
            title: 'Quyền và nghĩa vụ của EMSO',
            sub_content_child: [
              {
                title:
                  'EMSO có nghĩa vụ trách nhiệm phê duyệt các khóa học do Người bán khóa học đăng tải trong Không Gian Học Tập.'
              },
              {
                title:
                  'Có nghĩa vụ giải quyết các báo cáo, khiếu nại cho người bán và mua khóa học.'
              },
              {
                title:
                  'Có nghĩa vụ thanh toán cho người bán khóa học lợi nhuận từ việc mở bán khóa học theo chính sách thanh toán của Không gian Học tập.'
              },
              {
                title:
                  'Hỗ trợ học viên, Người bán khóa học trong việc sử dụng các công cụ Không Gian Học Tập, xử lý các sự cố phát sinh từ nền tảng.'
              },
              {
                title:
                  'EMSO có quyền sửa đổi chấm dứt dịch vụ khi có bất kỳ vi phạm của người dùng khi vi phạm các Thỏa thuận, Chính Sách, Quy Chế mà Chúng tôi ban hành mà không cần báo trước.'
              },
              {
                title:
                  'Trong trường hợp có tranh chấp giữa các thành viên EMSO, EMSO có quyền yêu cầu cung cấp các chứng cứ để chứng minh của các bên.'
              }
            ]
          }
        ]
      },
      {
        id: '5',
        title: 'Xử lý vi phạm',
        main_content: (
          <div style={{ textIndent: '20px' }}>
            <p>
              Trường hợp Người dùng vi phạm bất kỳ quy định nào trong Thỏa Thuận
              này; Các Chính Sách, Quy Chế của EMSO. Chúng tôi có quyền áp dụng
              các biện pháp, chế tài phù hợp với tính chất, mức độ vi phạm của
              người dùng bao gồm lập tức đình chỉ hoặc vô hiệu hóa tài khoản của
              Người dùng hoặc yêu cầu xác thực danh tính và/hoặc xóa bỏ toàn bộ
              các nội dung thông tin, nội dung vi phạm.Người dùng sẽ phải chịu
              trách nhiệm trước cơ quan có thẩm quyền, EMSO và bên thứ ba về mọi
              thiệt hại gây ra bởi hoặc xuất phát từ hành vi vi phạm của Người
              dùng.
            </p>
          </div>
        )
      },
      {
        id: '6',
        title: 'Thanh toán',
        sub_content: [
          {
            id: '6.1',
            title:
              'Trong trường hợp Người dùng mua các khóa học có phí cần tuân thủ Chính Sách Thanh Toán của Chúng tôi tại Không Gian Học tập. Được hướng dẫn tại Quy Chế Hoạt Động Không Gian Học Tập.Đối với Người bán khóa học, Chúng tôi trả doanh thu theo Chính Sách Thanh Toán của chúng tôi tại Không Gian Học Tập và Hướng dẫn tại Quy Chế Hoạt Động của công cụ này. (Đính kèm theo thỏa thuận này)'
          },
          {
            id: '6.2',
            title:
              'Chính sách thanh toán của Chúng tôi sẽ được thay đổi theo từng thời điểm để phù hợp với các điều kiện thực tiễn.'
          }
        ]
      },
      {
        id: '7',
        title: 'Bảo mật và sở hữu trí tuệ',
        sub_content: [
          {
            id: '7.1',
            title:
              'Bảo mật và sở hữu trí tuệ đối với công cụ Không Gian Học tập được quy định tại Điều 8,9; Khoản 10.2 Điều 10 Thỏa Thuận Dịch Vụ Chung của EMSO.'
          },
          {
            id: '7.2',
            title:
              'Chúng tôi tích hợp hệ thống chống Download Video bài học giúp đảm bảo về tính bảo mật và quyền sở hữu đối với người đăng tải.'
          },
          {
            id: '7.3',
            title:
              'EMSO miễn trừ bất cứ trách nhiệm nào liên quan đến việc vi phạm quyền sở hữu trí tuệ của cá nhân, tổ chức trong trường hợp Thành viên của Không Gian Học Tập vi phạm các quyền về sở hữu trí Tuệ.'
          },
          {
            id: '7.4',
            title:
              'Trong trường hợp có vi phạm về các quyền sở hữu trí tuệ, bảo mật Người dùng có thể khiếu nại với Chúng tôi theo Chính sách về Khiếu Nại Không Gian Học Tập. Chúng tôi sẽ tiếp nhận và xử lý.'
          }
        ]
      },
      {
        id: '8',
        title: 'Giới hạn trách nhiệm',
        sub_content: [
          {
            id: '8.1',
            title:
              'Trong mọi trường hợp, Người dùng đảm bảo rằng Người dùng sẽ miễn trừ EMSO khỏi mọi trách nhiệm liên quan đến bất kỳ tổn thất, thiệt hại, chi phí nào theo bất kỳ nguyên nhân gây ra bởi việc Người dùng sử dụng, hoặc không có khả năng sử dụng Dịch vụ.'
          },
          {
            id: '8.2',
            title:
              'Thành viên hiểu rõ và đồng ý rằng EMSO sẽ không chịu trách nhiệm cho bất kỳ thiệt hại nào liên quan đến doanh thu, lợi nhuận, uy tín, quyền sử dụng, dữ liệu và các thiệt hại vô hình khác khi cung cấp dịch vụ.'
          },
          {
            id: '8.3',
            title:
              'Trong phạm vi tối đa được pháp luật cho phép, EMSO sẽ không chịu trách nhiệm về bất kỳ thiệt hại trực tiếp, gián tiếp bao gồm nhưng không giới hạn ở các thiệt hại về mất mát doanh thu, lợi nhuận, uy tín, sử dụng, dữ liệu và tổn thần do hậu quả từ:',
            sub_content_child: [
              {
                title:
                  'Việc sử dụng hoặc không thể sử dụng công cụ Không Gian Học Tập'
              },
              {
                title:
                  'Bất kỳ các hành vi vi phạm nào được thực thực hiện đối với Nền tảng và công cụ của Chúng tôi'
              },
              {
                title: 'Truy cập trái phép'
              },
              {
                title:
                  'Xóa, thao tác lỗi, hoặc không lưu trữ dữ liệu có trên Nền tảng'
              },
              {
                title: 'Các tuyên bố từ bên bất kỳ bên thứ ba nào đối với EMSO.'
              }
            ]
          }
        ]
      },
      {
        id: '9',
        title: 'Điều khoản áp dụng',
        sub_content: [
          {
            id: '9.1',
            title:
              'Thỏa thuận sử dụng công cụ Không gian học tập có hiệu lực kể từ khi Người dùng bắt đầu sử dụng dịch vụ của chúng tôi. Chúng tôi có quyền thay đổi các điều khoản mà không cần báo trước, chúng tôi sẽ thông báo cho Thành Viên. Nếu Thành Viên tiếp tục sử dụng thì có nghĩa là Thành viên đã đồng ý và chấp thuận với các điều khoản mới mà Chúng tôi ban hành.'
          },
          {
            id: '9.2',
            title:
              'Trong trường hợp phát sinh tranh chấp, Thỏa Thuận Dịch Vụ Không Gian Học Tập, Thỏa Thuận Dịch Vụ Chung, quy chế, chính sách có liên quan sẽ là cơ sở để giải quyết tranh chấp, trên cơ sở thương lượng và đôi bên cùng có lợi.'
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
