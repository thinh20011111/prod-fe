import React from 'react';
import stream from 'src/assets/images/stream.png';
export const ActionLiveVideo = [
  {
    id: 'action_live_video',
    title: 'Điều khoản EMSO',
    title_term: 'Điều khoản và chính sách riêng',
    title_child_term: 'Quy chế phát sóng video',
    list_summary_content: [
      {
        id: 'terms_action_live_video',
        img: stream,
        title_content: 'QUY CHẾ PHÁT SÓNG VIDEO TRỰC TIẾP',
        content_box: (
          <p>
            Các buổi phát xem trước qua phần mềm phát trực tiếp sẽ phải tuân thủ
            Tiêu chuẩn cộng đồng của chúng tôi và chính sách về EMSO Live. Ngoài
            ra, EMSO có thể giữ lại những nội dung này để xem xét và thực thi.
            Khi phát trực tiếp trên EMSO, bạn phải tuân theo các quy định của
            chúng tôi. EMSO có quyền kiểm tra và xử lý các nội dung vi phạm. Bạn
            cần đọc và chấp nhận Quy Chế của EMSO trước khi sử dụng dịch vụ.
          </p>
        ),
        urlDocx:
          'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/helper/QUY%20CH%E1%BA%BE%20PH%C3%81T%20S%C3%93NG%20VIDEO%20TR%E1%BB%B0C%20TI%E1%BA%BEP.docx',
        nameDocx: 'Quy chế phát sóng video trực tiếp'
      }
    ]
  }
];
