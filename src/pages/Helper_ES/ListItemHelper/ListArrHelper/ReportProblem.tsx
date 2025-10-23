import React from 'react';
import { Box, Link, Typography } from '@mui/material';

export const ReportProblem = [
  {
    id: 'report_problem',
    title: 'Chính sách và báo cáo',
    title_helper: 'Báo cáo sự cố với Emso',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Nếu xảy ra lỗi trên Emso, vui lòng làm theo hướng dẫn bên dưới
                để cho chúng tôi biết.
              </Typography>
            )
          }
        ],
        title_item: 'Đã xảy ra lỗi',
        item_child: [
          {
            id: '1',
            title_child: 'Báo cáo sự cố trên Emso.',
            box_child: (
              <Typography>
                Quy trình này dùng để báo cáo sự cố trên Emso, chẳng hạn như
                tính năng bị lỗi hoặc vấn đề về thanh toán. Bạn cũng có thể tìm
                hiểu cách báo cáo những nội dung khác trên Emso, chẳng hạn như
                Trang, trang cá nhân, bài viết hoặc quảng cáo.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Dựa trên báo cáo của người dùng Emso, chúng tôi có thể
                        xác định và khắc phục khi xảy ra lỗi. Nếu bạn cung cấp
                        chi tiết (ví dụ: thêm ảnh chụp màn hình và phần mô tả),
                        chúng tôi có thể tìm ra sự cố dễ dàng hơn. Báo cáo sự cố
                        khi sự cố đó xảy ra giúp cải thiện Emso và chúng tôi
                        đánh giá cao việc bạn đã dành thời gian cung cấp cho
                        chúng tôi thông tin này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo sự cố trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Đăng nhập Emso bằng máy tính.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                            Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Chọn Trợ giúp & hỗ trợ, rồi chọn Báo cáo sự cố và
                            làm theo hướng dẫn trên màn hình.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về việc dữ liệu nào sẽ được gửi cho chúng
                        tôi khi bạn báo cáo sự cố.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo vấn đề khác hoặc khắc phục sự cố khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Báo cáo nội dung lạm dụng hoặc spam.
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
                            Tìm hiểu cách báo cáo nội dung trên Emso, chẳng hạn
                            như trang cá nhân, bài viết, Trang, quảng cáo và hơn
                            thế nữa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Tìm hiểu điều nên làm khi bị chặn sử dụng tính năng,
                            tài khoản bị vô hiệu hóa hoặc gặp sự cố khi đăng
                            nhập.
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
            id: '2',
            title_child:
              'Điều gì sẽ xảy ra khi tôi báo cáo lỗi hoặc tính năng bị lỗi trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi có tính năng nào không hoạt động trên Emso, chúng
                        tôi sẽ tìm cách khắc phục ngay lập tức. Khi có người gửi
                        cho chúng tôi báo cáo về tính năng bị lỗi, chúng tôi sẽ
                        xem xét và đôi khi liên hệ để biết thêm thông tin nhằm
                        hỗ trợ chúng tôi giải quyết vấn đề.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu trạng thái Hộp thư hỗ trợ của tính năng bạn báo cáo
                        cho biết vấn đề đã được giải quyết nhưng bạn vẫn gặp sự
                        cố, vui lòng báo cáo lại vấn đề và lưu ý các bí quyết
                        sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến trang cá nhân hoặc Trang mạo danh đó.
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
                            Báo cáo tính năng bị lỗi ngay khi bạn thấy.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Giải thích rõ bạn đang làm gì khi xảy ra sự cố và
                            những bước chúng tôi có thể thực hiện để tái hiện sự
                            cố này.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Đính kèm ảnh chụp màn hình, nếu có.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Có thể tính năng này hoạt động đúng như thiết kế. Vì
                            vậy, hãy truy cập Trung tâm trợ giúp để xem có phải
                            như vậy không.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Việc báo cáo sự cố khi xảy ra sẽ góp phần cải thiện
                        Emso. Chúng tôi đánh giá cao việc bạn dành thời gian để
                        cung cấp thông tin này cho chúng tôi.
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
