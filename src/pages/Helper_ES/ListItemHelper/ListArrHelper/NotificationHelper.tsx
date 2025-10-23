import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const NotificationHelper = [
  {
    id: 'notification_post_email_message',
    title: 'Thông báo',
    title_helper: 'Thông báo đẩy, qua email và tin nhắn văn bản',
    list_item: [
      {
        id: 'adjust_setting',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông báo đẩy',
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để điều chỉnh thông báo đẩy trên di động từ Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn đã tải ứng dụng Emso xuống, chúng tôi có thể gửi
                        cho bạn hai loại thông báo trên di động:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thông báo ngoài ứng dụng (được hiện trên màn hình
                            khóa của thiết bị): gửi đến khi bạn không sử dụng
                            Emso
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
                            Thông báo trong ứng dụng: Những thông báo này hiển
                            thị dưới dạng con số trên Thông báo trong phần điều
                            hướng của Emso hoặc trên ứng dụng Emso của điện
                            thoại. Bạn không thể tắt hoàn toàn thông báo trong
                            ứng dụng, nhưng có thể chọn nội dung thông báo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Điều chỉnh thông báo đẩy',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trải nghiệm mới trên trình duyệt di động được cập nhật
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấn vào menu.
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
                            Nhấn vào Cài đặt và quyền riêng tư.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấn vào Cài đặt.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấn vào Cài đặt thông báo.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Tại đây, nhấn để điều chỉnh nội dung thông báo và
                            cách bạn nhận thông báo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trải nghiệm truyền thống trên trình duyệt di động
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn vào menu ở trên cùng bên phải Emso.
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
                            Cuộn xuống và nhấn vào Cài đặt.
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
                            Nhấn vào Thông báo bên dưới Tùy chọn.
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
                            Cuộn xuống và nhấn vào Thông báo đẩy bên dưới Bạn
                            nhận thông báo qua.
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
                            Tại đây, nhấn để điều chỉnh nội dung thông báo và
                            cách bạn nhận thông báo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Tắt thông báo đẩy',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách điều chỉnh thông báo đẩy trên thiết bị di động
                        iPhone hoặc iPad:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn vào <i className="fa-regular fa-gear"></i>.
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
                            Nhấn vào Thông báo, rồi nhấn vào Emso.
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
                            Nhấn vào bên cạnh Cho phép thông báo để bật hoặc tắt
                            thông báo từ Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách điều chỉnh thông báo đẩy trên thiết bị di động
                        Android (Hệ điều hành 6.0 trở lên):
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Đi đến phần cài đặt thiết bị.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấn vào Ứng dụng & thông báo.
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
                            Nhấn vào Emso, rồi nhấn vào Thông báo.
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
                            Bật hoặc tắt thông báo từ Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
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
              'Làm cách nào để bật thông báo đẩy của Emso thông qua Google Chrome hoặc Firefox?',
            box_child: (
              <Typography>
                Chỉ Google Chrome dành cho Android mới dùng được tính năng thông
                báo đẩy của Emso.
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
                        Cách bật thông báo đẩy của Emso trên Google Chrome:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cài đặt phiên bản Chrome mới nhất.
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
                            Mở trình duyệt và đăng nhập Emso.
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
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                            Emso.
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Cài đặt.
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
                            Nhấp vào Thông báo trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Cuộn xuống và nhấp vào Trình duyệt.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            Ở bên phải Thông báo đẩy, nhấp để chọn Bật hoặc Tắt.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu bạn gặp sự cố, hãy xóa dữ liệu duyệt web và
                        cookie rồi đóng và mở lại trình duyệt.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'adjust_setting',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông báo qua email',
        item_child: [
          {
            id: '3',
            title_child:
              'Làm cách nào để điều chỉnh thông báo qua email từ Emso?',
            box_child: (
              <Typography>
                Nếu chưa có tài khoản Emso, bạn có thể từ chối nhận email từ
                Emso bằng cách nhấp vào liên kết Hủy đăng ký ở cuối email.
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
                        Thông báo qua email là thông tin mới về Emso mà bạn nhận
                        được qua email. Cách điều chỉnh thông báo qua email từ
                        Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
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
                        id: '2',
                        textChild: (
                          <Typography>
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Cài đặt.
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
                            Nhấp vào Thông báo ở bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Cuộn xuống và chọn Email.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Tại đây, bạn có thể điều chỉnh tần suất và nội dung
                            mà bạn muốn nhận thông báo qua email.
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
                        Nếu bạn có nhiều email liên kết với tài khoản, chúng tôi
                        sẽ gửi thông báo đến email mà bạn chọn làm email chính
                        trong Cài đặt tài khoản chung. Nếu email chính của bạn
                        dừng nhận email, chúng tôi sẽ gửi thông báo đến địa chỉ
                        email phụ. Nếu không có địa chỉ email phụ hoặc đã tắt
                        thông báo hoàn toàn, bạn sẽ không nhận được thông báo
                        qua email nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu thông báo đến từ ứng dụng bên ngoài Emso,
                        bạn luôn có thể chặn ứng dụng đó.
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
  },
  {
    id: 'fix_notification',
    title: 'Thông báo',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_login',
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
              'Tôi vẫn nhận được thông báo đẩy trên Emso dù đã "tắt" các thông báo này.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn vẫn nhận được thông báo đẩy dù đã tắt chúng,
                        điều này có thể do bạn mới cập nhật ứng dụng Emso của
                        mình. Bạn có thể cần tắt thông báo đẩy một lần nữa.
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
              'Tôi không nhận được thông báo qua email về tài khoản Emso của mình.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố về thông báo qua email:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy thử các bước sau nếu không tìm được email xác
                            nhận đăng ký Emso.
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
                            Kiểm tra cài đặt thông báo qua email để đảm bảo bạn
                            đã bật thông báo qua email.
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
                            Kiểm tra bộ lọc email rác hoặc spam để chắc chắn
                            email mà Emso gửi không nằm trong thư mục này. Nếu
                            email Emso gửi nằm trong thư mục này, hãy thêm miền
                            email @emsomail.com vào danh sách người gửi an toàn
                            của tài khoản email.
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
                            Nếu bạn vẫn không nhận được email từ Emso, hãy liên
                            hệ với ISP (Nhà cung cấp dịch vụ Internet) của bạn
                            để đảm bảo rằng họ không chặn lưu lượng truy cập
                            email từ Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách báo cáo sự cố nếu sự cố vẫn tiếp diễn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child:
              'Tôi nhận được thông báo qua email hoặc tin nhắn văn bản về tài khoản Emso không phải của mình.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhận được thông báo qua email hoặc tin nhắn văn
                        bản về tài khoản Emso không phải của mình, có thể ai đó
                        đã cố thêm email hoặc số điện thoại di động của bạn vào
                        tài khoản nào đó, cũng như tạo tài khoản mới bằng email
                        hoặc số di động đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu ai đó tạo tài khoản thành công bằng email của bạn,
                        hãy điền vào mẫu này.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Để dừng nhận thông báo trên điện thoại, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gỡ số điện thoại của bạn khỏi tài khoản Emso. Tìm
                            hiểu cách gỡ số điện thoại di động hoặc thêm số khác
                            vào tài khoản.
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
                            Soạn STOP để trực tiếp trả lời tin nhắn văn bản
                            (SMS). Bạn cũng có thể dừng nhận thông báo qua tin
                            nhắn văn bản cho tất cả tài khoản bằng cách gửi STOP
                            đến một trong các mã như liệt kê bên dưới.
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
        ]
      }
    ]
  }
];
