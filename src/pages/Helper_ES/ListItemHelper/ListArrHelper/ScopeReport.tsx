import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const ScopeReport = [
  {
    id: 'scope_report',
    title: 'Chính sách và báo cáo',
    title_helper: 'Báo cáo vi phạm quyền riêng tư',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child:
              'Tôi muốn báo cáo ảnh hoặc video trên Emso vi phạm quyền riêng tư của tôi.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bị gắn thẻ vào nội dung nào đó mà bạn
                        không thích, bạn có thể gỡ thẻ đó. Nếu ảnh hoặc video đó
                        vi phạm Tiêu chuẩn cộng đồng của chúng tôi, bạn có thể
                        tìm hiểu thêm về cách báo cáo ảnh/video với chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn thấy cần gỡ một ảnh hoặc video nào đó trên Emso
                        do vi phạm quyền của mình, hãy điền vào mẫu này. Chúng
                        tôi sẽ xem xét báo cáo của bạn và thực hiện hành động
                        thích hợp dựa trên Tiêu chuẩn cộng đồng.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Báo cáo ảnh hoặc video vi phạm quyền riêng tư của con bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 20 }}
                      ></Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu con bạn dưới 14 tuổi: Nếu bạn muốn yêu cầu xóa
                            hình ảnh của con, hãy gửi báo cáo khiếu nại cho
                            chúng tôi
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nếu con bạn từ 13 đến dưới 18 tuổi: Mặc dù chúng tôi
                            hiểu cảm giác lo lắng của bạn khi làm cha mẹ nhưng
                            rất tiếc, chúng tôi không thể hành động thay mặt cho
                            bé nếu con bạn trên 14 tuổi, trừ khi bé không đủ
                            năng lực thể chất hoặc tinh thần để tự báo cáo vấn
                            đề này với chúng tôi. Bạn nên nói chuyện với con
                            mình về vấn đề này và hỗ trợ bé tự gửi yêu cầu gỡ
                            nội dung này.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child:
              'Làm cách nào để báo cáo ảnh hoặc video trên Emso vi phạm quyền riêng tư của ai đó đang bị ốm, nằm viện hoặc không đủ điều kiện sức khỏe?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn bè hoặc người thân của bạn không đủ điều kiện
                        tinh thần hoặc thể chất để báo cáo bài viết này, chúng
                        tôi có thể giúp bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn là đại diện hoặc người giám hộ hợp pháp của
                        người này, hãy điền vào mẫu này. Chúng tôi sẽ xem xét
                        thông tin bạn cung cấp và cho bạn biết chúng tôi có thể
                        áp dụng biện pháp xử lý nào.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bạn bè hoặc người thân của bạn không đủ
                        điều kiện tinh thần hoặc thể chất để duy trì tài khoản
                        Emso, chúng tôi có thể giúp bạn xóa tài khoản đó.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
