import { Box, Link, Tooltip, Typography } from '@mui/material';
import React from 'react';

export const ReportComplain = [
  {
    id: 'report_complain',
    title: 'Điều khoản EMSO',
    title_term: 'Điều khoản và chính sách',
    title_child_term: 'Báo cáo khiếu nại',
    title_content: 'BÁO CÁO KHIẾU NẠI',
    main_content: (
      <Box sx={{ my: 2 }}>
        <Typography>
          Trong trường hợp Người dùng nhận thấy và cho rằng các bài viết, nội
          dung người dùng trên nền tảng Mạng xã hội EMSO xuất hiện các nội dung
          vi phạm các quy định theo Thỏa Thuận Dịch Vụ Chung, Chính Sách Về
          Quyền Riêng Tư Bảo Mật, Chính Sách Cộng Đồng và các chính sách khác có
          liên quan…Người dùng có thể báo cáo cho chúng tôi qua 03 (ba) phương
          thức:{' '}
          <b>
            Báo cáo trực tiếp tại bài đăng; Báo cáo qua thư điện tử, báo cáo qua
            đường bưu điện.
          </b>
        </Typography>
        <Typography sx={{ mt: 1 }}>
          Báo cáo, Khiếu Nại: Trong quá trình sử dụng Người dùng có thể báo cáo
          các nội dung vi phạm tại bài viết, mục có chứa nội dung vi phạm hoặc
          báo báo thông qua hòm thư điện tử và đường bưu điện.
        </Typography>
      </Box>
    ),
    list_content: [
      {
        id: '1',
        title: 'Báo cáo, khiếu nại trực tiếp',
        sub_content: [
          {
            title: (
              <>
                <b>Bước 1: </b>
                <span>
                  Tại bài viết có chứa nội dung vi phạm người dùng thực hiện
                  quyền báo cáo bằng cách bấm vào mục ba chấm ở trên đầu phía
                  bên phải của bài viết.
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 2: </b>
                <span>
                  Sau khi thực hiện bước 1 sẽ có 1 cửa sổ hiện lên người dùng có
                  thể báo cáo bài viết bằng cách bấm vào các hình thức vi phạm
                  mà nội dung chứa. Trong trường hợp không tìm thấy hình thức vi
                  phạm mà bạn muốn báo cáo bạn có thể lựa chọn “ Vi Phạm Khác”
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 3: </b>
                <span>
                  Sau khi chọn đúng hình thức mà bài viết, nội dung đang vi phạm
                  người dùng bấm gửi.
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 4: </b>
                <span>
                  Chúng tôi sẽ tiếp nhận và xử lý các báo cáo vi phạm thông qua
                  hai hình thức, xét duyệt của AI để xử lý, trong trường hợp AI
                  không thể nhận diện được vi phạm của người dùng thì đội ngũ
                  kiểm duyệt của chúng tôi sẽ xem xét và đưa ra hình thức xử lý
                  phù hợp.
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 5: </b>
                <span>
                  Chúng tôi có nghĩa vụ trả lời các báo cáo của người dùng liên
                  quan đến vi phạm mà người dùng. Chậm nhất trong 03 ngày làm
                  việc không tính thứ 7 và chủ nhật chúng tôi sẽ gửi kết quả về
                  xử lý vi phạm cho người dùng. Việc xử lý vi phạm sẽ căn cứ vào
                  Thỏa Thuận Dịch Vụ Chung và các chính sách khác của nền tảng.
                </span>
              </>
            )
          },
          {
            title: '=> Báo cáo qua Email hoặc gửi thư qua đường bưu điện'
          }
        ]
      },
      {
        id: '2',
        title: 'Đối với hình thức Báo Cáo, Khiếu Nại Qua Email:',
        sub_content: [
          {
            title: (
              <>
                <b>Bước 1: </b>
                <span>
                  Người dùng gửi Mail cho chúng tôi với những nội dung sau đây:
                </span>
              </>
            ),
            sub_content_child: [
              {
                title: 'Tiêu đề: [Báo Cáo Vi Phạm]'
              },
              {
                title:
                  'Thông tin bên khiếu nại ( Họ và Tên, Email, số điện thoại liên hệ…)'
              },
              {
                title: 'Thông tin vi phạm ( Văn bản, ảnh chụp, Link, video,…)'
              },
              {
                title: 'Thông tin khác nếu có.'
              }
            ]
          },
          {
            title: (
              <>
                <b>Bước 2: </b>
                <span>
                  Sau khi xem xét và kiểm tra nội dung nếu nội dung vi phạm Thỏa
                  Thuận Dịch Vụ Chung và các chính sách khác của chúng tôi.
                  Chúng tôi sẽ đưa ra hình thức xử lý nhằm ngăn chặn bài viết,
                  nội dung vi phạm nhằm bảo vệ quyền và lợi ích hợp pháp của
                  người dùng và các bên có quyền lợi và nghĩa vụ liên quan.
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 3: </b>
                <span>
                  Sau khi Chúng tôi đưa giải quyết và đưa ra hình thức xử lý phù
                  hợp chúng tôi sẽ trả lời Người dùng qua Mail trong thời gian
                  sớm nhất. Chậm nhất là 05 ngày làm việc không tính thứ 7 và
                  chủ nhật.
                </span>
              </>
            )
          }
        ]
      },
      {
        id: '3',
        title: 'Gửi thư báo cáo khiếu nại qua đường bưu điện:',
        main_content:
          'Người dùng còn có thể gửi thư qua đường bưu điện về trụ sở làm việc của EMSO để báo cáo, khiếu nại các nội dung, bài viết vi phạm:',
        sub_content: [
          {
            title: (
              <>
                <b>Bước 1: </b>
                <span>
                  Người dùng sau khi cho rằng các bài viết, nội dung vi phạm các
                  quyền và lợi ích hợp pháp của mình hoặc của người dùng khác
                  thì có thể gửi báo cáo, khiếu nại cho chúng tôi thông qua
                  đường bưu điện. Thư được gửi cần chứa các nội dung sau đây:
                </span>
              </>
            ),
            sub_content_child: [
              {
                title: 'Người nhận: CÔNG TY CỔ PHẦN EMSO VIỆT NAM'
              },
              {
                title:
                  'Địa chỉ: Block 34-35 tầng 2A, Tòa 2A, Thăng Long Garden 250 Minh Khai, Hai Bà Trưng, Hà Nội.'
              },
              {
                title: 'Email:phapche@emso.vn'
              },
              {
                title:
                  'Người dùng cần gửi kèm theo các bằng chứng để chứng minh về việc nội dung, bài viết chứa nội dung đã vi phạm quyền và lợi ích của mình và quyền và lợi ích của người dùng khác. '
              }
            ]
          },
          {
            title: (
              <>
                <b>Bước 2: </b>
                <span>
                  Kể từ khi chúng tôi tiếp nhận thư báo cáo, khiếu nại chúng tôi
                  thực hiện tiếp nhận, xem xét, xử lý. Trong thời gian chậm nhất
                  là 14 ngày làm việc kể từ khi Chúng tôi tiếp nhận và xử lý
                  không tính thứ 7 và chủ nhật
                </span>
              </>
            )
          },
          {
            title: (
              <>
                <b>Bước 3: </b>
                <span>
                  Chúng tôi sẽ phản hồi và trả kết quả cho người dùng qua đường
                  bưu điện hoặc cách thức liên lạc khác.
                </span>
                <p style={{ textIndent: '10px' }}>
                  <i>
                    Với mong muốn xây dựng nền tảng Mạng xã hội an toàn cho
                    người sử dụng chúng tôi đã kết hợp sử dụng các công cụ trợ
                    giúp nhưng có thể trong một vài trường hợp khác nó không
                    hiệu quả. Người dùng có thể góp phần xây dựng nó bằng cách
                    báo cáo khiếu nại những nội dung, bài viết vi phạm. Chúng
                    tôi tin rằng với sự đóng góp của người dùng thông qua báo
                    cáo, khiếu nại chúng tôi có thể kịp thời ngăn chặn, xử lý
                    các nội dung, bài viết độc hại xuất hiện. Để tạo nên một môi
                    trường lành mạnh và an toàn cho người dùng.
                  </i>
                </p>
                <p style={{ textIndent: '10px' }}>
                  <i>
                    Chúng tôi xin chân thành cảm ơn Người dùng đã tin tưởng và
                    sử dụng Nền tảng của chúng tôi!
                  </i>
                </p>
              </>
            )
          }
        ]
      }
    ]
  }
];
