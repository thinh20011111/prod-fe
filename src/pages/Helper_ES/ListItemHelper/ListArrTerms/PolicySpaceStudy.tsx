import { Box, Link, Typography } from '@mui/material';import React from 'react';
export const PolicySpaceStudy = [
  {
    id: 'use_space_study',
    title: 'Điều khoản EMSO',
    title_term: 'Quy chế hoạt động của không gian học tập',
    title_content: 'QUY CHẾ HOẠT ĐỘNG CỦA KHÔNG GIAN HỌC TẬP',
    list_content: [
      {
        id: '1',
        title: 'Nguyên tắc chung',
        main_content: (
          <p style={{ textIndent: '20px' }}>
            Công cụ Không gian học tập của Nền tảng Mạng xã hội EMSO hoạt động
            theo nguyên tắc CÔNG KHAI, MINH BẠCH VÀ CHẤT LƯỢNG.
          </p>
        )
      },
      {
        id: '2',
        title: 'Quy trình sử dụng không gian học tập',
        sub_content: [
          {
            id: '2.1',
            title: 'Đối với Người dùng là Học viên',
            main_contain:
              'Học viên thực hiện việc mua khóa học trên EMSO theo các bước được miêu tả dưới đây:',
            sub_content_child: [
              {
                title:
                  'Bước 1: Học viên vào Nền tảng chọn Công cụ “Không gian học tập”. Sau đó Nền tảng sẽ điều hướng đến trang thông tin các khóa học chi tiết'
              },
              {
                title: (
                  <>
                    <span>
                      Bước 2: Sau khi chọn xem xét đầy đủ thông tin khóa học,
                      học viên sẽ chọn khóa học muốn đăng ký và chọn “Tham gia”
                      đối với khóa học miễn phí hoặc chọn “Mua khóa học” đối với
                      khóa học mất phí.
                    </span>
                    <p>
                      Việc thanh toán được thực hiện thông qua các hình thức
                      hướng dẫn tại Quy định về Chính sách Thanh toán của Chúng
                      tôi.{' '}
                    </p>
                  </>
                )
              }
            ]
          },
          {
            id: '2.2',
            title: 'Đối với Người dùng là Người bán khóa học',
            main_content:
              'Nền tảng Mạng xã hội EMSO thiết lập công cụ Không gian học tập với mục đích cung cấp dịch vụ thương mại điện tử, cho phép Người bán được phép mở; trưng bày; giới thiệu các khóa học trực tuyến. Tuy nhiên, việc mở, trưng bày, giới thiệu các khóa học trực tuyến sẽ được Nền tảng Mạng xã hội EMSO kiểm duyệt về nội dung và hình thức trước khi đăng tải thông tin khóa học lên Không gian học tập. Các bước thực hiện cụ thể như sau:',
            sub_content_child: [
              {
                title:
                  'Bước 1: Người bán vào Nền tảng chọn Công cụ ‘Không gian học tập”'
              },
              {
                title:
                  'Bước 2: Người bán chọn “Tạo khóa học mới”, EMSO sẽ điều hướng đến trang Chi tiết khóa học. Tại đây, Người bán điền các thông tin theo yêu cầu của Nền tảng bao gồm các thông tin bắt buộc và không bắt buộc để hoàn thành nội dung của khóa học.'
              },
              {
                title:
                  'Bước 3: Sau khi Người bán hoàn thành nội dung của khóa học, chúng tôi sẽ tiến hàng kiểm duyệt nội dung khóa học dựa theo tiêu chí đảm bảo tuân thủ pháp luật và phù hợp với Thỏa thuận Dịch vụ chung và các chính sách khác của EMSO.'
              },
              {
                title:
                  'Bước 4: Khi Khóa học được Phê duyệt thành công, Người bán ký kết Thỏa thuận hợp tác giảng dạy để phân định rõ quyền, nghĩa vụ và phân bổ lợi nhuận giữa các bên.'
              },
              {
                title:
                  'Bước 5: EMSO đăng tải thông tin khóa học trên công cụ Không gian học tập của Nền tảng.'
              }
            ]
          }
        ]
      },
      {
        id: '3',
        title: 'Quy trình kiểm duyệt',
        sub_content: [
          {
            id: '3.1',
            title:
              'Quy trình kiểm duyệt Khóa học được thực hiện theo quy trình sau đây:',
            sub_content_child: [
              {
                title:
                  'Bước 1: Sau khi Người bán đăng tải nội dung khóa học lên Không gian học tập, Nền tảng Mạng xã hội EMSO tiến hành kiểm duyệt, kiểm tra thông tin về khóa học đăng tải trên Không gian học tập. Bộ phận kiểm duyệt của chúng tôi sẽ duyệt thông tin từ 1-5 ngày'
              },
              {
                title: 'Bước 2: Trả kết quả cho Người bán khóa học:',
                list_item_content: [
                  {
                    title:
                      'Trong trường hợp Khóa học đã đảm bảo thông tin kiểm duyệt, các nội dung khóa học sẽ được đăng tải công khai trên Không gian học tập của Nền tảng Mạng xã hội EMSO.'
                  },
                  {
                    title:
                      'Trong trường hợp Khóa học không đảm bảo thông tin kiểm duyệt, Người bán được hướng dẫn để sửa đổi, bổ sung nội dung khóa học và quay lại quy trình kiểm duyệt.'
                  }
                ]
              }
            ]
          },
          {
            id: '3.2',
            title:
              'Những nội dung kiểm duyệt của Nền tảng Mạng xã hội EMSO bao gồm:',
            sub_content_child: [
              {
                title:
                  'Thông tin Người bán: Tên, Số điện thoại, Chứng minh nhân dân/Căn cước công dân/Hộ chiếu. Nhằm xác minh danh tính của Người bán, đảm bảo Khóa học được đăng tải an toàn với Học viên. Ngoài ra, tùy thuộc vào nội dung khóa học, chúng tôi có thể yêu cầu Người bán cung cấp thêm Chứng chỉ giảng dạy.'
              },
              {
                title:
                  'Nội dung khóa học: Tên bài giảng; Giới thiệu; Danh sách và Nội dung bài học; Hình ảnh, Video bài giảng.'
              }
            ]
          },
          {
            id: '3.3',
            title:
              'Bộ phận kiểm duyệt sẽ kiểm duyệt nội dung của Khóa học dựa trên các quy định của Pháp luật có liên quan, Thỏa thuận Dịch vụ chung, Tiêu chuẩn cộng đồng và Thỏa thuận Dịch vụ của Không gian học tập của EMSO. Nội dung kiểm duyệt sẽ không được vi phạm theo các quy định, chính sách trên.',
            main_content:
              'Ngoài ra, nội dung khóa học còn phải phù hợp với mục đích khóa học mà Người bán muốn truyền tải. Không được đăng tải nội dung không liên quan đến khóa học.'
          }
        ]
      },
      {
        id: '4',
        title: 'Quy trình huỷ khoá học',
        sub_content: [
          {
            id: '4.1',
            title:
              'Trong trường hợp khóa học chưa được duyệt trên hệ thống, Người bán có thể hủy khóa học bằng cách bấm vào nút Thao tác và chọn “Hủy khóa học”. Người bán phải chắc chắn có muốn hủy khóa học này hay không. Sau khi đã hủy đăng ký khóa học, mọi thông tin về khóa học sẽ được xóa khỏi Không gian học tập của nền tảng.'
          },
          {
            id: '4.2',
            title:
              'Trong trường hợp khóa học đã được Nền tảng duyệt và đăng công khai trên Không gian học tập, chúng tôi không hỗ trợ Người bán Hủy khóa học.'
          }
        ]
      },
      {
        id: '5',
        title: 'Biện pháp xử lý hành vi vi phạm',
        main_content: (
          <>
            <p>
              Chính sách được áp dụng đối với tất cả Học viên và Người bán khi
              sử dụng tính năng Không gian học tập của EMSO. Chính sách này được
              chúng tôi xây dựng dựa trên các quy định của Pháp luật liên quan
              và Thỏa thuận sử dụng dịch vụ Không gian học tập của Nền tảng Mạng
              xã hội EMSO.
            </p>
            <p>
              Trường hợp Người dùng vi phạm các quy định tại Thỏa thuận sử dụng
              dịch vụ Không gian học tập và các quy định khác có liên quan, EMSO
              sẽ thực hiện chế tài như cảnh cáo, vô hiệu hóa tính năng Không
              gian học tập hoặc khóa tài khoản. Tùy thuộc vào mức độ vi phạm của
              Người dùng, EMSO sẽ thực hiện chế tài khác nhau.
            </p>
          </>
        ),
        sub_content: [
          {
            id: 'a',
            title:
              'Cảnh cáo là hình thức Nền tảng Mạng xã hội EMSO gửi các thông báo cảnh cáo về nội dung mà người dùng đăng tải.'
          },
          {
            id: 'b',
            title:
              'Vô hiệu hóa tính năng là hình thức Nền tảng Mạng xã hội EMSO khóa các tính năng trong Không gian học tập, cụ thể: không thể cung cấp bài giảng và không hiển thị bài giảng (đối với người bán) hoặc không thể truy cập và học tập trong Khóa học (đối với Học viên) trên Không gian học tập trong thời gian xử lý vi phạm.'
          },
          {
            id: 'c',
            title:
              'Khóa tài khoản là hình thức Người dùng bị ngưng hoạt động trên Nền tảng Mạng xã hội EMSO'
          }
        ]
      },
      {
        id: '6',
        title: 'Cơ chế giải quyết tranh chấp, khiếu nại',
        main_content:
          'Các tranh chấp, khiếu nại xảy ra trên Không gian học tập của Nền tảng Mạng xã hội EMSO sẽ được giải quyết theo trình tự, thủ tục của Quy định về Báo cáo khiếu nại của EMSO. '
      },
      {
        id: '7',
        title: 'Quy định về chính sách bảo mật và sở hữu trí tuệ',
        main_content:
          'Quy định về Chính sách Bảo mật và Sở hữu trí tuệ đối với công cụ Không gian Học tập được quy định tại Điều 8,9; Khoản 10.2 Điều 10 của Thỏa thuận Dịch vụ chung của EMSO và được cụ thể hóa tại Điều 7 của Thỏa thuận Sử dụng Dịch vụ Của Không gian học tập của Nền tảng Mạng xã hội EMSO'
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
