import React from 'react';
import regulation from 'src/assets/images/regulation.png';
import agreement from 'src/assets/images/agreement.png';
import policy from 'src/assets/images/policy.png';
import instruct from 'src/assets/images/instruct.png';
export const ActionSpaceMarket = [
  {
    id: 'action_space_market',
    title: 'Điều khoản EMSO',
    title_term: 'Điều khoản và chính sách riêng',
    title_child_term: 'Không gian thương mại',
    list_summary_content: [
      {
        id: 'regulation',
        title_content: 'Quy chế hoạt động không gian thương mại',
        img: regulation,
        content_box: (
          <>
            <p>
              Công cụ Không Gian Thương Mại trên nền tảng Mạng xã hội EMSO được
              xây dựng và phát triển với tâm huyết, nhằm thúc đẩy và nâng cao
              hoạt động thương mại điện tử của người dân Việt Nam, từ đó đóng
              góp tích cực vào sự phát triển kinh tế và xã hội của đất nước....
            </p>
          </>
        ),
        urlDocx:
          'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/helper/QUY%20CH%E1%BA%BE%20HO%E1%BA%A0T%20%C4%90%E1%BB%98NG%20KGTM.docx',
        nameDocx: 'Quy chế hoạt động KGTM'
      },
      {
        id: 'deal_service',
        title_content: 'Thoả thuận dịch vụ chung không gian thương mại',
        img: agreement,
        content_box: (
          <>
            <p>
              Thỏa Thuận Dịch Vụ Chung Không Gian Thương Mại là thỏa thuận giữa
              Người dùng và Mạng xã hội EMSO gồm các nội dung chính như: Quyền
              và nghĩa vụ của các bên, Quy định về đăng bán sản phẩm trên Không
              gian thương mại, Danh mục các sản phẩm bị cấm bán....
            </p>
          </>
        ),
        urlDocx:
          'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/helper/TH%E1%BB%8EA%20THU%E1%BA%ACN%20D%E1%BB%8ACH%20V%E1%BB%A4%20CHUNG%20KH%C3%94NG%20GIAN%20TH%C6%AF%C6%A0NG%20M%E1%BA%A0I.docx',
        nameDocx: 'Thoả thuận dịch vụ chung không gian thương mại'
      },
      {
        id: 'emso_mall',
        title_content:
          'CHÍNH SÁCH VỀ GIAN HÀNG EMSO MALL TRONG KHÔNG GIAN THƯƠNG MẠI EMSO',
        img: policy,
        content_box: (
          <>
            <p>
              EMSO Mall tạo ra một môi trường lành mạnh và minh bạch cho cả
              người mua và người bán. Bạn sẽ có những trải nghiệm mua sắm tuyệt
              vời với các sản phẩm chính hãng, chất lượng cao và nhiều lợi ích
              khác nhằm góp phần xây dựng một không gian thương mại lành
              mạnh....
            </p>
          </>
        ),
        urlDocx:
          'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/helper/Ch%C3%ADnh%20s%C3%A1ch%20v%E1%BB%81%20shop%20mall.docx',
        nameDocx: 'Chính sách về emso mall'
      },
      {
        id: 'product_guide',
        title_content:
          'HƯỚNG DẪN VỀ DANH MỤC HÀNG HÓA KHÔNG VẬN CHUYỂN HOẶC HẠN CHẾ VẬN CHUYỂN TRÊN CÔNG CỤ KHÔNG GIAN THƯƠNG MẠI CỦA EMSO',
        img: instruct,
        content_box: (
          <p>
            Để đảm bảo việc vận chuyển hàng hóa một cách an toàn và hợp pháp
            người dùng cần đọc kỹ hướng dẫn của EMSO về danh mục hàng hóa không
            vận chuyển hoặc hạn chế....
          </p>
        ),
        urlDocx:
          'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/helper/H%C3%A0ng%20h%C3%B3a%20kh%C3%B4ng%20v%E1%BA%ADn%20chuy%E1%BB%83n%20ho%E1%BA%B7c%20h%E1%BA%A1n%20ch%E1%BA%BF%20v%E1%BA%ADn%20chuy%E1%BB%83n%20c%E1%BB%A7a%20%C4%91%E1%BB%91i%20t%C3%A1c%20giao%20h%C3%A0ng%20c%E1%BB%A7a%20EMSO.docx',
        nameDocx:
          'Hàng hóa không vận chuyển hoặc hạn chế vận chuyển của đối tác giao hàng của EMSO'
      }
    ]
  }
];
