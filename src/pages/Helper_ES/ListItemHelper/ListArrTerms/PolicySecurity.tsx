import { Box, Link, Typography } from '@mui/material';
import React from 'react';

type PolicyContent = string | JSX.Element | (() => JSX.Element);

interface BaseItem {
  id: string;
  title: string;
}

interface SubContentChild {
  id?: string;
  title: string | JSX.Element;
}

interface SubContent extends BaseItem {
  content?: PolicyContent;
  sub_content_child?: SubContentChild[];
  main_content?: PolicyContent;
}

interface ContentItem extends BaseItem {
  sub_content?: SubContent[];
  main_content?: PolicyContent;
}

interface PolicySecurityItem extends BaseItem {
  title_term: string;
  title_child_term: string;
  title_content: string;
  main_content: JSX.Element;
  list_content: ContentItem[];
  text_thanks: JSX.Element;
}

export const PolicySecurity: PolicySecurityItem[] = [
  {
    id: 'policy_security',
    title: 'Điều khoản EMSO',
    title_term: 'Điều khoản và chính sách',
    title_child_term: 'Chính sách riêng tư và tiêu chuẩn bảo mật',
    title_content:
      'CHÍNH SÁCH CỦA EMSO VỀ QUYỀN RIÊNG TƯ VÀ TIÊU CHUẨN BẢO MẬT',
    main_content: React.createElement(Box, { sx: { my: 2 } }, [
      React.createElement(
        Typography,
        { paragraph: true },
        'Chúng tôi muốn Người dùng nắm được các thông tin về việc các thông tin mà chúng tôi thu thập của người dùng, cũng như cách mà chúng tôi sử dụng và chia sẻ các thông tin đó. Điều này được nêu tại Thỏa Thuận Dịch Vụ Chung. Chúng tôi cụ thể nó ra bằng Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật của Mạng xã hội EMSO.'
      ),
      React.createElement(
        Typography,
        { paragraph: true, sx: { mt: 1 } },
        'Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật này giải thích cho người sử dụng về cách mà chúng tôi thu thập, sử dụng, chia sẻ, lưu giữ và chuyển thông tin. Chúng tôi cung cấp cho bạn các quyền mà bạn có trong từng mục của Chính Sách. Điều này giúp cho Người dùng đọc và hiểu rõ hơn bằng cách diễn đạt đơn giản hơn khiến các điều khoản trở nên dễ hiểu. Chúng tôi cam kết bảo vệ và tôn trọng quyền riêng tư của Người dùng.'
      ),
      React.createElement(
        Typography,
        { paragraph: true, sx: { mt: 1 } },
        'Người dùng cần phải biết cách kiểm soát quyền riêng tư và bảo mật các thông tin của mình để tối ưu việc sử dụng và tăng cường các trải nghiệm của Người dùng trên ứng dụng của Nền tảng.'
      )
    ]),
    list_content: [
      {
        id: '1',
        title: 'Phạm vi điều chỉnh của chính sách',
        sub_content: [
          {
            id: '1.1',
            title: 'Trò chuyện'
          },
          {
            id: '1.2',
            title: 'Nhóm'
          },
          {
            id: '1.3',
            title: 'Sự kiện'
          },
          {
            id: '1.4',
            title: 'Gọi vốn'
          },
          {
            id: '1.5',
            title: 'Tuyển dụng'
          },
          {
            id: '1.6',
            title: 'Trang'
          },
          {
            id: '1.7',
            title: 'Không gian học tập'
          },
          {
            id: '1.8',
            title: 'Không gian thương mại'
          },
          {
            id: '1.9',
            title: 'Đơn đặt hàng và thanh toán'
          },
          {
            id: '1.10',
            title: 'Hiến máu'
          },
          {
            id: '1.11',
            title: 'Không gian âm nhạc'
          }
        ],
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'Ngoài ra, chính sách này cũng áp dụng cho người dùng sử dụng hoặc đăng nhập vào nền tảng EMSO thông qua tài khoản Google, bao gồm trường hợp ứng dụng truy cập dữ liệu người dùng Google (Google User Data).'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi tuân thủ các chính sách của Google về bảo mật thông tin người dùng. Google API Services User Data Policy áp dụng cho mọi truy cập, sử dụng và xử lý dữ liệu từ tài khoản Google của người dùng. Chúng tôi chỉ yêu cầu các quyền truy cập cần thiết để thực hiện các chức năng được ủy quyền.'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi không lưu trữ hay chia sẻ thông tin từ Google cho bên thứ 3 mà không có sự đồng ý rõ ràng từ người dùng, ngoại trừ các trường hợp được yêu cầu bởi luật pháp. Người dùng có thể thu hồi quyền truy cập của ứng dụng vào dữ liệu Google của họ bất cứ lúc nào.'
          )
        ])
      },
      {
        id: '2',
        title: 'Quyền và nghĩa vụ của người sử dụng nền tảng của EMSO',
        sub_content: [
          {
            id: '2.1',
            title: 'Quyền của người sử dụng',
            sub_content_child: [
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement('strong', null, 'Quyền được biết: '),
                  'Người dùng có quyền được biết về cách chúng tôi thu thập, sử dụng và chia sẻ các thông tin mà chúng tôi thu thập từ người dùng theo phương thức chủ động hay các thông tin mà người dùng chia sẻ trong quá trình sử dụng dịch vụ của chúng tôi;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement('strong', null, 'Quyền đồng ý: '),
                  'Người dùng có quyền đồng ý về các điều khoản trong Thỏa Thuận Dịch Vụ Chung mà chúng tôi ban hành. Người dùng có quyền theo luật định về việc đồng ý khi tham gia vào nền tảng đồng nghĩa với việc chấp thuận với các văn bản mà EMSO ban hành khi sử dụng trong quá trình sử dụng nền tảng;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement('strong', null, 'Quyền truy cập: '),
                  'Người dùng có quyền truy cập vào nền tảng của EMSO trong quá trình sử dụng dịch vụ. Quyền truy cập vào các tính năng mà EMSO cung cấp cũng như các cài đặt của sản phẩm để cập nhật, chỉnh sửa, thay đổi các thông tin của mình và các cài đặt khác;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền rút lại sự đồng ý: '
                  ),
                  'Cùng với quyền đồng ý thì người dùng cũng có quyền rút lại sự đồng ý. Trong quá trình sử dụng dịch vụ tại bất kỳ thời điểm nào người dùng cũng có thể rút lại sự đồng ý đối với Thỏa Thuận Dịch Vụ Chung của Chúng tôi. Trừ những trường hợp khác do pháp luật quy định;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement('strong', null, 'Quyền xóa dữ liệu: '),
                  'Người dùng có quyền tự xóa các dữ liệu của mình khi sử dụng nền tảng hoặc yêu cầu chúng tôi xóa dữ liệu thuộc về người dùng, trừ các trường hợp khác do pháp luật quy định. Trong trường hợp người dùng yêu cầu chúng tôi xóa dữ liệu thì người dùng cần thực hiện đúng quy trình do EMSO ban hành;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền hạn chế xử lý dữ liệu: '
                  ),
                  'Người dùng có quyền yêu cầu Chúng tôi hạn chế xử lý dữ liệu đối với các dữ liệu thuộc sở hữu của Người dùng. Trình tự và thủ tục theo luật định;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền cung cấp dữ liệu: '
                  ),
                  'Người dùng có quyền cung cấp cho chúng tôi các dữ liệu cá nhân của mình nhằm mục đích cho việc sử dụng dịch vụ;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền phản đối xử lý dữ liệu: '
                  ),
                  'Người dùng có quyền phản đối việc chúng tôi xử lý dữ liệu khi chúng tôi nhằm ngăn chặn hoặc hạn chế tiết lộ dữ liệu cá nhân hoặc sử dụng cho mục đích quảng cáo, tiếp thị. Trình tự thủ tục theo quy định của EMSO và luật định;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền khiếu nại, tố cáo: '
                  ),
                  'Người dùng có quyền khiếu nại, tố cáo khi chúng tôi sử dụng các dữ liệu cá nhân bất hợp pháp;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Quyền yêu cầu bồi thường thiệt hại: '
                  ),
                  'Người dùng có quyền yêu cầu bồi thường thiệt hại khi xảy ra vi phạm. Điều này căn cứ vào thỏa thuận sử dụng dịch vụ và pháp luật hiện hành quy định;'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement('strong', null, 'Quyền tự bảo vệ: '),
                  'Người dùng có quyền tự bảo vệ dữ liệu cá nhân của mình.'
                ])
              }
            ]
          },
          {
            id: '2.2',
            title: 'Nghĩa vụ của người dùng',
            main_content: React.createElement(
              Typography,
              { paragraph: true },
              'Người dùng sử dụng Mạng xã hội EMSO có nghĩa vụ:'
            ),
            sub_content_child: [
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Người dùng có quyền tự bảo vệ dữ liệu cá nhân của mình hoặc yêu cầu EMSO bảo vệ dữ liệu cá nhân khi xảy ra dữ liệu bị rò rỉ hoặc mất an toàn. '
                  ),
                  'Người dùng có thể tự bảo vệ dữ liệu cá nhân bằng cách kích hoạt các tính năng bảo mật trên nền tảng như xác thực 2 lớp khi đăng nhập, giúp bảo vệ tài khoản bởi các đăng nhập trái phép.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Tôn trọng, bảo vệ dữ liệu của người dùng khác: '
                  ),
                  'Người dùng khi hoạt động trên nền tảng Mạng xã hội EMSO có nghĩa vụ tôn trọng, bảo vệ dữ liệu của người dùng khác như bảo vệ dữ liệu của chính bản thân mình'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Tham gia tuyên truyền, phổ biến kỹ năng bảo vệ dữ liệu cá nhân: '
                  ),
                  'Người dùng có nghĩa vụ tuyên truyền, phổ biến kỹ năng bảo vệ dữ liệu cá nhân cho người dùng khác.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Các nghĩa vụ khác do luật định: '
                  ),
                  'Người dùng có nghĩa vụ khác khi pháp luật có quy định. Có nghĩa vụ phối hợp với các cơ quan chức năng khi có yêu cầu.'
                ])
              }
            ]
          }
        ]
      },
      {
        id: '3',
        title: 'Các thông tin mà EMSO thu thập và mục đích của việc thu thập',
        main_content: React.createElement(
          Typography,
          { paragraph: true },
          'Để sử dụng Nền tảng Mạng xã hội EMSO, Người dùng đã đồng ý với các điều khoản thỏa thuận dịch vụ chung. Chúng tôi thu thập thông tin dựa trên hai nguồn thông tin: Thông tin mà Người dùng cung cấp và thông tin do chúng tôi chủ động thu thập.'
        ),
        sub_content: [
          {
            id: '3.1',
            title: 'Thông tin Người dùng cung cấp',
            sub_content_child: [
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Đối với Người dùng phổ thông: '
                  ),
                  'Thông tin dữ liệu cá nhân do Người dùng cung cấp theo quy định khi khởi tạo tài khoản khi sử dụng Nền tảng Mạng xã hội EMSO là những thông tin bao gồm: Họ và tên, ngày tháng năm sinh, số điện thoại, giới tính, thư điện tử (Email). Người dùng cần xác minh bằng Email hoặc số điện thoại khi khởi tạo tài khoản.'
                ])
              },
              {
                title: React.createElement(
                  Typography,
                  {
                    component: 'span',
                    sx: { fontStyle: 'italic', textDecoration: 'underline' }
                  },
                  'Lưu ý: Để sử dụng các tính năng nâng cao như Gọi Vốn; Tuyển Dụng; Không Gian Thương Mại, Không Gian Học Tập nhằm mục tiêu Kinh doanh, kiếm tiền trên Mạng xã hội EMSO Người dùng cần xác minh danh tính để mở khóa các chức năng này bằng cách cung cấp cho chúng tôi các thông tin như: số CMND/CCCD/Passport; nơi sinh; nghề nghiệp; địa chỉ.'
                )
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Đối với Người dùng là đại diện của Pháp Nhân; Tổ Chức; Doanh Nghiệp, '
                  ),
                  'cần cung cấp các thông tin như tên của Pháp Nhân, Tổ Chức, Doanh Nghiệp; mã số thuế; địa chỉ trụ sở đăng ký; địa chỉ liên hệ; Người đại diện theo pháp luật; chức vụ, địa chỉ thư điện tử quản trị, số điện thoại của người quản trị tài khoản.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  React.createElement(
                    'strong',
                    null,
                    'Ngoài ra còn có các thông tin Người dùng khởi tạo công khai hoặc chủ động cung cấp cho chúng tôi trong quá trình sử dụng dịch vụ '
                  ),
                  'bao gồm các hoạt động như: dòng trạng thái; ảnh đại diện; ảnh bìa; tên liên hệ tùy chỉnh; thông tin khảo sát người dùng điền thông qua nền tảng.'
                ])
              }
            ]
          },
          {
            id: '3.2',
            title: 'Mục đích của việc thu thập',
            main_content: React.createElement(
              Typography,
              { paragraph: true },
              'Người dùng cung cấp thông tin giúp chúng tôi có thông tin để khởi tạo tài khoản, xác minh danh tính đối với Người dùng nhằm mục đích để đảm bảo quyền lợi cho Người dùng. Trong trường hợp Người dùng quên mật khẩu hay mất tài khoản, dựa trên các thông tin được xác thực chúng tôi có thể cấp lại cho người dùng mật khẩu và lấy lại tài khoản để đảm bảo quyền và lợi ích cho Người dùng.'
            ),
            sub_content_child: [
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  'Việc cung cấp số điện thoại, thư điện tử (Email) giúp chúng tôi có thể xác minh việc đăng nhập của Người dùng là an toàn bằng cách xác minh qua số điện thoại, Email. Đây cũng chính là cách mà chúng tôi bảo mật thông tin tài khoản cho Người dùng. Nền tảng có chức năng xác thực hai lớp, Người dùng có thể tự bảo vệ tài khoản của của mình tốt hơn khi bật chế độ này, giúp việc kiểm soát đăng nhập của tài khoản trong quá trình sử dụng Nền tảng.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  'Trong trường hợp Người dùng quên mật khẩu, quên thông tin đăng nhập, thông qua các thông tin mà Người dùng chủ động cung cấp hoặc khởi tạo công khai trong quá trình sử dụng Nền tảng, Chúng tôi có thể sử dụng các thông tin đó khi xác minh tài khoản bằng cách yêu cầu Người dùng cung cấp các thông tin khớp với các thông tin mà Người dùng đã cung cấp trước đây khi tạo lập tài khoản hoặc một số thông tin Người dùng để lại trong quá trình sử dụng Nền tảng trước đây. Ngoài ra việc thu thập các dữ liệu từ quá trình sử dụng giúp Chúng tôi có thể đưa ra các đánh giá về trải nghiệm của Người dùng khi sử dụng Nền tảng. Dựa trên các thông tin này, Chúng tôi nâng cấp Nền tảng và phát triển các ứng dụng nhằm tối ưu hóa trải nghiệm của Người dùng. Việc thu thập các thông tin đó còn giúp cho chúng tôi lưu trữ thông tin theo đúng quy định của Pháp luật về lưu trữ thông tin.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  'Chúng tôi sử dụng các thông tin mà Người dùng chủ động cung cấp với mục đích để liên lạc với Người dùng: Chúng tôi liên lạc với Người dùng bằng các thông tin tài khoản Người dùng đã cung cấp khi đăng ký tài khoản, bao gồm thông tin liên hệ của Người dùng như số điện thoại, Email, địa chỉ liên lạc.'
                ])
              }
            ]
          },
          {
            id: '3.3',
            title: 'Thông tin mà chúng tôi chủ động thu thập',
            main_content: React.createElement(
              Typography,
              { paragraph: true },
              'Chúng tôi chủ động thu thập các thông tin bao gồm: Thông tin ứng dụng; Thiết bị và Mạng Internet; thông tin liên quan đến hệ điều hành thiết bị như là phiên bản, ngôn ngữ mặc định, chất lượng tín hiệu từ thiết bị, mức năng lượng và các dữ liệu tương tự. Hoạt động của tài khoản: Thời điểm, tần suất Tài khoản hoạt động trên Nền tảng, nội dung quảng cáo, các tương tác công khai, các giao dịch mà Người dùng thực hiện thông qua Tài khoản, báo cáo sự cố, hoạt động trên các website và ứng dụng liên kết đến dịch vụ của Người dùng.'
            )
          },
          {
            id: '3.4',
            title: 'Mục đích của việc thu thập',
            sub_content_child: [
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  'Chúng tôi chủ động thu thập thông tin từ Người dùng bao gồm nhưng không giới hạn là: Danh bạ điện thoại; thông tin vị trí; địa chỉ IP… Đây là những thông tin được thu thập dưới sự chấp thuận của Người dùng về việc cấp quyền cho Nền tảng truy cập.'
                ])
              },
              {
                title: React.createElement(Typography, { component: 'span' }, [
                  'EMSO sử dụng các thông tin này để nghiên cứu phát triển, vận hành các tính năng, dịch vụ Chúng tôi sử dụng Thông tin tài khoản để tìm hiểu xu hướng, xây dựng thống kê, đánh giá rủi ro, tìm hiểu nhu cầu sử dụng Dịch vụ của Người dùng nhằm vận hành, dự đoán và thiết kế các tính năng, dịch vụ mới cũng như để duy trì cải thiện các tính năng, dịch vụ khả dụng. Ngoài ra các thông tin này còn giúp chúng tôi khắc phục sự cố kỹ thuật, phát hiện gian lận (nếu có).'
                ])
              }
            ]
          }
        ]
      },
      {
        id: '4',
        title: 'DỮ LIỆU NGƯỜI DÙNG GOOGLE MÀ EMSO TRUY CẬP (DATA ACCESSED)',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO có thể truy cập các loại dữ liệu người dùng Google khi người dùng đăng nhập hoặc sử dụng các dịch vụ tích hợp Google, bao gồm:'
          ),
          React.createElement(Box, { component: 'ul', sx: { pl: 2 } }, [
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Thông tin hồ sơ cơ bản (tên, email, ảnh đại diện, ID tài khoản Google);'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Token xác thực truy cập do Google cấp;'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Các dữ liệu khác mà người dùng tự nguyện cấp quyền (ví dụ: tệp, ảnh, thông tin vị trí).'
            )
          ]),
          React.createElement(
            Typography,
            { paragraph: true },
            'Tất cả các dữ liệu này chỉ được truy cập khi người dùng chủ động đồng ý cấp quyền cho EMSO qua giao diện xác thực của Google.'
          )
        ])
      },
      {
        id: '5',
        title: 'CÁCH EMSO SỬ DỤNG DỮ LIỆU NGƯỜI DÙNG GOOGLE (DATA USAGE)',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO sử dụng dữ liệu người dùng Google cho các mục đích sau:'
          ),
          React.createElement(Box, { component: 'ul', sx: { pl: 2 } }, [
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Đăng nhập và xác thực tài khoản an toàn;'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Cá nhân hóa trải nghiệm của người dùng (hiển thị tên, ảnh đại diện Google...);'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Hỗ trợ người dùng trong các tình huống khôi phục tài khoản hoặc liên hệ xác minh;'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Phân tích hành vi sử dụng nhằm cải thiện chất lượng dịch vụ và phát triển tính năng mới.'
            )
          ]),
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO không sử dụng dữ liệu người dùng Google để quảng cáo, tiếp thị hoặc bán cho bên thứ ba khi chưa có sự đồng ý rõ ràng của người dùng.'
          )
        ])
      },
      {
        id: '6',
        title: 'CHIA SẺ DỮ LIỆU NGƯỜI DÙNG GOOGLE (DATA SHARING)',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO chỉ chia sẻ dữ liệu người dùng Google trong các trường hợp sau:'
          ),
          React.createElement(Box, { component: 'ul', sx: { pl: 2 } }, [
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Với nhà cung cấp dịch vụ kỹ thuật, thanh toán hoặc xác thực (như Google, MoMo, VNPAY, VTC PAY) để đảm bảo vận hành dịch vụ;'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Khi có yêu cầu hợp pháp từ cơ quan nhà nước có thẩm quyền;'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Với đối tác phân tích dữ liệu nhằm nâng cao chất lượng và trải nghiệm người dùng, dữ liệu chia sẻ trong trường hợp này sẽ được ẩn danh.'
            )
          ]),
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO không bán, cho thuê hoặc tiết lộ dữ liệu người dùng Google cho bất kỳ bên thứ ba nào vì mục đích thương mại.'
          )
        ])
      },
      {
        id: '7',
        title: 'LƯU GIỮ & XÓA DỮ LIỆU (DATA RETENTION & DELETION)',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'EMSO chỉ lưu giữ dữ liệu người dùng Google trong thời gian cần thiết để cung cấp dịch vụ hoặc theo yêu cầu pháp luật.'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Người dùng có thể yêu cầu xóa dữ liệu của mình bằng cách:'
          ),
          React.createElement(Box, { component: 'ul', sx: { pl: 2 } }, [
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Gửi email đến phapche@emso.vn, hoặc'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Thực hiện thao tác "Xóa tài khoản" trong phần cài đặt của ứng dụng.'
            )
          ]),
          React.createElement(
            Typography,
            { paragraph: true },
            'Sau khi xác minh, dữ liệu sẽ bị xóa hoàn toàn trong vòng 30 ngày làm việc.'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Nếu người dùng thu hồi quyền truy cập Google, ứng dụng sẽ dừng truy cập và hủy token ngay lập tức.'
          )
        ])
      },
      {
        id: '8',
        title: 'BẢO MẬT DỮ LIỆU NGƯỜI DÙNG GOOGLE (DATA STORAGE & PROTECTION)',
        main_content: React.createElement(
          Box,
          { component: 'ul', sx: { pl: 2 } },
          [
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'EMSO áp dụng các biện pháp bảo mật nghiêm ngặt như mã hóa dữ liệu, xác thực hai lớp (2FA), tường lửa và kiểm soát truy cập nội bộ.'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Mọi quyền truy cập dữ liệu đều được giới hạn với nhân sự có thẩm quyền và ghi lại trong nhật ký bảo mật.'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'EMSO hợp tác với các nhà cung cấp hạ tầng đạt chứng nhận ISO 27001, PCI DSS để bảo đảm tiêu chuẩn quốc tế về an toàn thông tin.'
            ),
            React.createElement(
              Typography,
              { component: 'li', paragraph: true },
              'Dữ liệu người dùng Google chỉ được lưu trữ trên các máy chủ an toàn tại Việt Nam hoặc khu vực được phép theo pháp luật.'
            )
          ]
        )
      },
      {
        id: '9',
        title: 'Lưu trữ thông tin của người dùng',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { variant: 'h6', gutterBottom: true },
            'Địa điểm và thời gian lưu trữ'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi lưu trữ thông tin về tài khoản của Người dùng tại các máy chủ đặt tại Việt Nam trong khoảng thời gian cần thiết để cung cấp dịch vụ theo Thỏa Thuận Dịch Vụ Chung của EMSO.'
          ),
          React.createElement(
            Typography,
            { variant: 'h6', gutterBottom: true },
            'Thời gian lưu trữ'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi lưu trữ trong vòng hai năm đối với các thông tin tài khoản, đăng nhập, địa chỉ IP và nhật ký xử lý thông tin.'
          ),
          React.createElement(
            Typography,
            { variant: 'h6', gutterBottom: true },
            'Đáp ứng pháp luật'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi đảm bảo hệ thống máy chủ đặt tại Việt Nam, có thể đáp ứng việc thanh tra, kiểm tra và cung cấp thông tin theo yêu cầu của cơ quan có thẩm quyền.'
          )
        ]),
        sub_content: [
          {
            id: '9.1',
            title: React.createElement(Typography, { component: 'span' }, [
              'Chúng tôi lưu trữ thông tin về tài khoản của Người dùng tại các máy chủ có địa chỉ IP ở Việt Nam trong một khoảng thời gian cần thiết để đáp ứng việc cung cấp dịch vụ theo Thỏa Thuận Dịch Vụ Chung của EMSO. Chúng tôi chỉ xử lý thông tin tài khoản của Người dùng trong thời gian Người dùng đồng ý với Thỏa Thuận Dịch Vụ Chung của EMSO  và kể từ khi Người dùng bắt đầu sử dụng Nền tảng.Thời gian lưu trữ được tuân thủ theo pháp luật hiện hành về việc lưu trữ thông tin.'
            ])
          },
          {
            id: '9.2',
            title: React.createElement(Typography, { component: 'span' }, [
              'Thời gian lưu trữ trong vòng hai năm đối với các thông tin về tài khoản, thời gian đăng nhập, đăng xuất, địa chỉ IP của Người dùng và nhật ký xử lý thông tin được đăng tải.'
            ])
          },
          {
            id: '9.3',
            title: React.createElement(Typography, { component: 'span' }, [
              'Chúng tôi đảm bảo hệ thống máy chủ đặt tại Việt Nam, cho phép tại thời điểm bất kỳ có thể đáp ứng việc thanh tra, kiểm tra, lưu trữ, cung cấp thông tin trên toàn bộ các trang mạng xã hội do chúng tôi quản lý cho các cơ quan có thẩm quyền quản lý.'
            ])
          }
        ]
      },
      {
        id: '10',
        title: 'Đối với thông tin mà chúng tôi chia sẻ',
        sub_content: [
          {
            id: '10.1',
            title: React.createElement(Typography, { component: 'span' }, [
              'Chúng tôi chia sẻ thông tin và nội dung cho nhà cung cấp dịch vụ hỗ trợ hoạt động kinh doanh của chúng tôi, chẳng hạn nhà cung cấp dịch vụ thanh toán như MOMO, VTC PAY, VNPAY - những nhà cung cấp dịch vụ thanh toán này phải đáp ứng điều kiện có chứng chỉ bảo mật thanh toán PCI DSS. Cho phép Người dùng có thể thanh toán các đơn hàng hoặc hóa đơn khi sử dụng các ứng dụng nâng cao của nền tảng an toàn và thuận tiện;'
            ])
          },
          {
            id: '10.2',
            title: React.createElement(Typography, { component: 'span' }, [
              'Bên xử lý thanh toán và nhà cung cấp dịch vụ hoàn tất giao dịch: Nếu bạn chọn mua “Điểm” hoặc thực hiện giao dịch liên quan đến thanh toán khác, chúng tôi sẽ chia sẻ dữ liệu với nhà cung cấp dịch vụ thanh toán tương ứng để tạo điều kiện thực hiện giao dịch này. Đối với giao dịch “Điểm”, chúng tôi chia sẻ ID giao dịch để cho phép chúng tôi nhận diện bạn và ghi có vào tài khoản của bạn với giá trị chính xác bằng “Điểm” khi bạn đã thực hiện thanh toán;'
            ])
          },
          {
            id: '10.3',
            title: React.createElement(Typography, { component: 'span' }, [
              'Nhà cung cấp dịch vụ phân tích: Chúng tôi sử dụng nhà cung cấp dịch vụ phân tích để giúp chúng tôi tối ưu hóa và cải thiện Nền Tảng. Nhà cung cấp dịch vụ phân tích bên thứ ba của chúng tôi cũng giúp chúng tôi phân phối các quảng cáo mục tiêu.'
            ])
          }
        ]
      },
      {
        id: '11',
        title: 'Đối với trẻ em dưới 14 tuổi',
        sub_content: [
          {
            id: '11.1',
            title: React.createElement(Typography, { component: 'span' }, [
              'Chúng tôi chỉ cung cấp dịch vụ cho người đã đủ 14 tuổi trở lên. Trong trường hợp Người dùng chưa đủ 14 tuổi và chưa có chứng minh nhân dân/thẻ căn cước công dân/hộ chiếu, thì Người giám hộ hợp pháp quyết định việc đăng ký thông tin cá nhân của người giám hộ;'
            ])
          },
          {
            id: '11.2',
            title: React.createElement(Typography, { component: 'span' }, [
              'Điều khoản này bảo đảm về quyền và lợi ích hợp pháp đối với trẻ em khi tham gia Nền tảng của chúng tôi và phù hợp với quy định của pháp luật hiện hành. Chúng tôi tin rằng với việc hạn chế độ tuổi tham gia Nền tảng và điều kiện tham gia với trẻ em có thể nâng cao việc bảo vệ quyền và lợi ích hợp pháp của trẻ vị thành niên, tránh khỏi các nguy cơ bị xâm phạm.'
            ])
          }
        ]
      },
      {
        id: '12',
        title: 'Bảo mật thông tin của người dùng',
        main_content: React.createElement(
          Typography,
          { paragraph: true },
          'Chúng tôi không ngừng nỗ lực bảo vệ Người dùng trước mọi nguy cơ mất an toàn thông tin. Chúng tôi luôn cố gắng xây dựng nền tảng về mặt kỹ thuật, liên tục duy trì các tính năng bảo mật mạnh mẽ và chuyên sâu nhằm bảo vệ Thông tin tài khoản của Người dùng được lưu trữ và xử lý một cách an toàn.'
        ),
        sub_content: [
          {
            id: '12.1',
            title: React.createElement(Typography, { component: 'span' }, [
              'EMSO tăng cường tính an toàn, bảo mật và toàn vẹn cho các dịch vụ trên Nền tảng, chống lại các hành vi có hại, cũng như bảo vệ cộng đồng tham gia Nền tảng nói riêng và lợi ích của cộng đồng nói chung. Người dùng chỉ tham gia và xây dựng cộng đồng trên Nền tảng nếu họ cảm thấy an toàn và bảo mật. Chúng tôi luôn nỗ lực để duy trì tính bảo mật (bao gồm cả tính sẵn có, tính xác thực, tính toàn vẹn và tính bảo mật) của sản phẩm và dịch vụ mà chúng tôi cung cấp;'
            ])
          },
          {
            title: React.createElement(Box, null, [
              React.createElement(
                Typography,
                { component: 'span', fontWeight: 'bold' },
                'Lưu ý: '
              ),
              React.createElement(
                Typography,
                {
                  component: 'span',
                  sx: { fontStyle: 'italic', textDecoration: 'underline' }
                },
                'Tuy nhiên, Người dùng đồng ý rằng mức độ bảo mật còn phụ thuộc vào Thiết bị Người dùng đang sử dụng, kết nối internet hoặc kết nối nội bộ của Người dùng và các yếu tố khác thuộc về trách nhiệm của bên thứ ba. Người dùng hiểu rõ và chấp nhận rủi ro về bảo mật( nếu có) khi sử dụng Dịch vụ.'
              )
            ])
          }
        ]
      },
      {
        id: '13',
        title: 'Quyền riêng tư của người dùng',
        main_content: React.createElement(Box, null, [
          React.createElement(
            Typography,
            { paragraph: true },
            'Chúng tôi cung cấp một số công cụ mà Người dùng có thể lựa chọn và sử dụng thông qua giao diện Người dùng để kiểm soát thông tin tài khoản, ví dụ tính năng quyền riêng tư cho phép kiểm soát Người dùng khác xem và bình luận nội dung của Người Dùng. Tính năng hạn chế hay chặn các tài khoản khác nếu Người dùng không muốn tương tác hay liên hệ với tài khoản đó; tính năng cảnh báo nguy cơ bảo mật khi truy cập các đường dẫn đến các Website mà hệ thống kỹ thuật của EMSO phát hiện.'
          ),
          React.createElement(
            Typography,
            { paragraph: true },
            'Người dùng có thể ẩn, tạm ẩn, bỏ theo dõi hoặc báo cáo các quảng cáo hay nội dung không mong muốn trong phần báo của bài viết.'
          )
        ])
      },
      {
        id: '14',
        title: 'Cách thức liên hệ với chúng tôi',
        main_content: React.createElement(
          Typography,
          { paragraph: true },
          'Trong trường hợp Người dùng có thắc mắc về Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Về Bảo Mật hoặc cho rằng bất kỳ nội dung nào được phát hành và công khai thông qua nền tảng, vi phạm quyền riêng tư và bảo mật của người dùng, quyền của bên thứ ba nào khác hoặc vi phạm các quy định về tiêu chuẩn cộng đồng, tiêu chuẩn về quyền riêng tư và chính sách bảo mật; vi phạm pháp luật, có quyền thông báo tới chúng tôi. Theo cách thức và đầy đủ thông tin sau đây:'
        ),
        sub_content: [
          {
            id: '14.1',
            title: React.createElement(
              Typography,
              { component: 'span' },
              'Tiêu đề: [Báo Cáo Vi Phạm; Thắc mắc]'
            )
          },
          {
            id: '14.2',
            title: React.createElement(
              Typography,
              { component: 'span' },
              'Thông tin bên khiếu nại; Thắc mắc( Họ và Tên, Email, số điện thoại liên hệ…)'
            )
          },
          {
            id: '14.3',
            title: React.createElement(
              Typography,
              { component: 'span' },
              'Thông tin vi phạm; Nội dung cần hỏi( Văn bản, ảnh chụp, Link, video,…)'
            )
          },
          {
            title: React.createElement(Box, null, [
              React.createElement(
                Typography,
                { paragraph: true, sx: { fontStyle: 'italic' } },
                'EMSO có nghĩa vụ phản hồi lại các thắc mắc và xử lý các báo cáo vi phạm mà chúng tôi nhận được trong một khoảng thời gian hợp lý.'
              ),
              React.createElement(
                Typography,
                { paragraph: true, sx: { fontStyle: 'italic' } },
                'Mọi Thông báo vi phạm hoặc trợ giúp, đề nghị phải được gửi tới địa chỉ Email hoặc liên hệ trực tiếp tại văn phòng làm việc của EMSO'
              )
            ])
          },
          {
            id: '14.4',
            title: React.createElement(
              Typography,
              { component: 'span' },
              'Người nhận: CÔNG TY CỔ PHẦN EMSO VIỆT NAM'
            )
          },
          {
            id: '14.5',
            title: React.createElement(
              Typography,
              { component: 'span' },
              'Địa chỉ: Block 34-35 tầng 2A, Tòa 2A, Thăng Long Garden 250 Minh Khai, Hai Bà Trưng, Hà Nội'
            )
          },
          {
            id: '14.6',
            title: React.createElement(Box, null, [
              React.createElement(Typography, { component: 'span' }, 'Email: '),
              React.createElement(
                Link,
                { sx: { cursor: 'pointer' } },
                'phapche@emso.vn'
              )
            ])
          },
          {
            title: React.createElement(Typography, { component: 'span' }, [
              'Thông qua Chính Sách Về Quyền Riêng Tư Và Tiêu Chuẩn Bảo Mật Chúng tôi muốn Người dùng hiểu rõ cách thức chúng tôi thu thập thông tin và bảo vệ Người dùng và cách thức Người dùng có thể tự bảo vệ mình khi hoạt động trên nền tảng của EMSO.'
            ])
          }
        ]
      }
    ],
    text_thanks: React.createElement(
      Typography,
      {
        variant: 'subtitle1',
        align: 'center',
        sx: { mt: 4, mb: 2 }
      },
      'Chúng tôi xin chân thành cảm ơn Người dùng đã tin tưởng và sử dụng Nền tảng của chúng tôi!'
    )
  }
];
