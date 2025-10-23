import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AccountHack = [
  {
    id: 'account_hack',
    title: 'Chính sách và báo cáo',
    title_helper: 'Tài khoản bị hack và tài khoản giả',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Tài khoản của bạn đại diện cho bạn và chỉ có bạn mới có quyền
                truy cập tài khoản của mình. Nếu ai đó lấy được quyền truy cập
                tài khoản của bạn hoặc tạo tài khoản giả mạo bạn hay người khác,
                chúng tôi muốn hỗ trợ. Chúng tôi cũng khuyến khích bạn cung cấp
                thông tin về tài khoản đại diện cho người, thú cưng, nhân vật
                nổi tiếng hoặc tổ chức giả mạo hay hư cấu.
              </Typography>
            )
          }
        ],
        title_item: 'Tài khoản bị hack',
        item_child: [
          {
            id: '1',
            title_child:
              'Khôi phục tài khoản nếu bạn cho rằng tài khoản Emso của mình bị hack hoặc nếu ai đó đang sử dụng trái phép tài khoản của bạn',
            item_textBold: [
              {
                id: '1',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu cho rằng ai đó đã hack hoặc chiếm tài khoản của
                        mình, bạn nên truy cập trang này để bảo vệ tài khoản.
                        Chúng tôi sẽ yêu cầu bạn thay đổi mật khẩu và xem lại
                        hoạt động đăng nhập gần đây.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tài khoản của bạn có thể đã bị hack nếu bạn thấy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Email hoặc mật khẩu đã thay đổi.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Tên hoặc ngày sinh đã thay đổi.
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
                            Có lời mời kết bạn gửi đến những người mà bạn không
                            quen biết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Tin nhắn gửi đi nhưng bạn không phải là người viết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Có những bài viết hoặc quảng cáo được thực hiện
                            nhưng không phải do bạn tạo ra.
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
                        Bạn cũng có thể cân nhắc các công cụ và bí quyết này để
                        giữ an toàn cho tài khoản của mình. Bạn cũng có thể tìm
                        hiểu cách tự bảo vệ mình trước phần mềm độc hại có khả
                        năng ảnh hưởng đến tài khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu email liên kết với tài khoản Emso đã thay
                        đổi, bạn có thể hủy bỏ thay đổi này. Khi email thay đổi,
                        chúng tôi sẽ gửi tin nhắn đến tài khoản email trước cùng
                        với một liên kết đặc biệt. Bạn có thể nhấp vào liên kết
                        này để hủy bỏ việc thay đổi email và bảo vệ tài khoản.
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
