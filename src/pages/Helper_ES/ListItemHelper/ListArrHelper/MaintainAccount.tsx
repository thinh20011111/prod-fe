import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const MaintainAccount = [
  {
    id: 'security_features',
    title: 'Duy trì tính bảo mật cho tài khoản của bạn',
    title_helper: 'Tính năng và bí quyết bảo mật',
    list_item: [
      {
        id: 'security_features',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Sử dụng các tính năng bảo mật của chúng tôi - như cảnh báo và
                phê duyệt đăng nhập, đồng thời xem lại cũng như cập nhật Cài đặt
                bảo mật của bạn bất kỳ lúc nào.
              </Typography>
            )
          }
        ],
        title_item: 'Bảo vệ tài khoản của bạn',
        item_child: [
          {
            id: '1',
            title_child: 'Bảo vệ tài khoản Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau đây là một số cách bạn có thể thực hiện để bảo vệ
                        tài khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Bảo vệ mật khẩu
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không sử dụng mật khẩu Emso ở bất cứ nơi nào khác
                            khi online, không bao giờ chia sẻ mật khẩu với người
                            khác.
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
                            Mật khẩu phải khó đoán, nên đừng dùng tên của bạn
                            hoặc những từ phổ biến.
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
                            Tìm hiểu thêm về cách tạo mật khẩu mạnh.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Không bao giờ chia sẻ thông tin đăng nhập
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kẻ lừa đảo có thể tạo trang web giả trông giống
                            Emso, rồi yêu cầu bạn đăng nhập bằng email và mật
                            khẩu của bạn.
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
                            Luôn kiểm tra URL của trang web trước khi bạn nhập
                            thông tin đăng nhập. Khi nghi ngờ, hãy nhập
                            www.emso.com vào trình duyệt của mình để truy cập
                            Emso.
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
                            Đừng chuyển tiếp email từ EMSO đến người khác, vì
                            trong đó có thể có thông tin nhạy cảm về tài khoản
                            của bạn.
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
                            Tìm hiểu thêm về cách tránh lừa đảo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng xuất Emso khi dùng chung máy tính với người khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu quên, bạn có thể đăng xuất từ xa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Không chấp nhận lời mời kết bạn từ những người bạn không
                        biết
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kẻ lừa đảo có thể tạo tài khoản giả để kết bạn với
                            mọi người.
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
                            Sau khi kết bạn, kẻ lừa đảo có thể spam dòng thời
                            gian của bạn, gắn thẻ bạn vào bài viết và gửi cho
                            bạn tin nhắn độc hại.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Không bao giờ nhấp vào liên kết đáng ngờ, ngay cả khi
                        liên kết này có vẻ như đến từ bạn bè hay công ty mà bạn
                        biết
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Các liên kết này bao gồm cả liên kết trên Emso (ví
                            dụ: trên bài viết) hoặc trong email.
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
                            Lưu ý rằng EMSO không bao giờ gửi email hỏi mật khẩu
                            của bạn.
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
                            Nếu bạn nhìn thấy liên kết đáng ngờ trên Emso, hãy
                            báo cáo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cảnh giác với phần mềm độc hại
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phần mềm độc hại có thể phá hoại máy tính, máy chủ
                            hoặc mạng máy tính.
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
                            Tìm hiểu các dấu hiệu máy tính hoặc thiết bị bị
                            nhiễm độc và cách gỡ phần mềm độc hại.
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
                            Luôn cập nhật trình duyệt web và gỡ ứng dụng hoặc
                            trình bổ trợ trình duyệt đáng ngờ.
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
                id: '9',
                label_child: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Sử dụng những biện pháp bảo mật bổ sung
                  </Typography>
                ),
                item_textChild: [
                  {
                    id: '1',
                    textChild: (
                      <Typography>
                        Bạn cũng có thể nhận cảnh báo về những lần đăng nhập
                        không nhận dạng được và thiết lập tính năng xác thực 2
                        yếu tố.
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
                        Nếu đăng nhập Emso bằng máy tính, bạn có thể sử dụng
                        Kiểm tra bảo mật để xem lại cài đặt bảo mật của mình.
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
            title_child:
              'Sử dụng công cụ Kiểm tra bảo mật để tăng cường bảo mật cho tài khoản Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể dùng công cụ Kiểm tra bảo mật để xem lại và
                        thêm tính năng bảo mật cho tài khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nhờ công cụ Kiểm tra bảo mật, bạn sẽ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhận cảnh báo khi ai đó đăng nhập tài khoản của bạn
                            trên máy tính hoặc thiết bị di động lạ.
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
                            Tìm hiểu cách bảo vệ mật khẩu của bạn.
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
                            Bật tính năng xác thực hai yếu tố, đây là tính năng
                            tùy chọn để bạn tăng cường bảo mật cho tài khoản
                            Emso.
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
              'Emso có sử dụng tính năng lướt xem an toàn (HTTPS) không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có. Lướt xem an toàn (HTTPS) là một tính năng bảo mật tự
                        động mã hóa kết nối của bạn với Emso. Tính năng này bảo
                        vệ tài khoản của bạn bằng cách khiến mọi người khó truy
                        cập thông tin của bạn trên Emso khi bạn chưa cho phép.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Kết nối an toàn là tính năng cần có để kết nối với Emso
                        và không tắt được.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Đăng xuất Emso trên máy tính, điện thoại hoặc máy tính bảng khác',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể quản lý nơi mình đăng nhập Emso trong phần
                        cài đặt Bảo mật và đăng nhập. Phần Nơi bạn đã đăng nhập
                        liệt kê những nơi bạn đang đăng nhập. Mỗi mục bao gồm
                        ngày, giờ, vị trí và loại thiết bị.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng xuất Emso trên máy tính, điện thoại hoặc máy tính
                        bảng khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Vào phần cài đặt Bảo mật và đăng nhập.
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
                            Vào phần Nơi bạn đã đăng nhập. Bạn có thể phải nhấp
                            vào Xem thêm để thấy tất cả các phiên mình đăng
                            nhập.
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
                            Tìm phiên mà bạn muốn kết thúc. Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis-vertical"></i>{' '}
                            rồi nhấp vào Đăng xuất.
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
                        Khi nhấp vào Đăng xuất, bạn sẽ đăng xuất Emso trên thiết
                        bị đó ngay lập tức.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child:
              'Vị trí lạ trong phần "Nơi bạn đã đăng nhập" trên tài khoản Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhìn thấy vị trí mà mình không nhận ra, trước
                        tiên hãy kiểm tra xem vị trí đó có liên quan đến thiết
                        bị di động của bạn không. Thông thường, khi đăng nhập
                        bằng thiết bị di động, bạn sẽ được chuyển qua địa chỉ IP
                        không phản ánh đúng vị trí thực sự của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn không nhận ra một vị trí và vị trí đó không kết
                        nối với thiết bị di động, nguyên nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chúng tôi có thông tin không chính xác: Đôi khi,
                            chúng tôi chỉ có thể cung cấp vị trí gần đúng nên
                            thông tin có thể không chính xác so với vị trí thực
                            sự của bạn.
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
                            Bạn quên đăng xuất: Bạn có thể nhìn thấy vị trí của
                            thiết bị di động mà mình vẫn đang đăng nhập. Nếu bạn
                            cho rằng mình vẫn còn đăng nhập trên thiết bị di
                            động của người khác, bạn có thể đăng xuất.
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
                            Ai đó có quyền truy cập vào tài khoản Emso của bạn:
                            Nếu bạn cho rằng ai đó đã đăng nhập vào tài khoản
                            của mình, trước tiên bạn phải đăng xuất, rồi thay
                            đổi mật khẩu để bảo vệ tài khoản.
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
          }
        ]
      }
    ]
  },
  {
    id: 'warning_login',
    title: 'Duy trì tính bảo mật cho tài khoản của bạn',
    title_helper: 'Cảnh báo đăng nhập',
    list_item: [
      {
        id: 'warning_login',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý cảnh báo và phương thức xác thực',
        item_child: [
          {
            id: '1',
            title_child:
              'Nhận cảnh báo về lần đăng nhập Emso không nhận dạng được',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể cải thiện độ bảo mật của tài khoản Emso bằng
                        cách nhận cảnh báo khi ai đó tìm cách đăng nhập từ một
                        thiết bị hoặc trình duyệt web mà chúng tôi không nhận
                        ra. Cảnh báo này cho bạn biết thiết bị nào đã cố đăng
                        nhập và vị trí của thiết bị.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nhận cảnh báo về những lần đăng nhập lạ
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến phần Cài đặt bảo mật và đăng nhập.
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
                            Cuộn xuống Nhận cảnh báo về những lần đăng nhập
                            không nhận ra và nhấp vào Chỉnh sửa.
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
                            Chọn nơi bạn muốn nhận cảnh báo, chẳng hạn như tài
                            khoản email hoặc thông báo trên Emso từ thiết bị đã
                            nhận dạng.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Lưu thay đổi.</Typography>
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
                        Sau khi bạn bắt đầu nhận cảnh báo về các lần đăng nhập
                        không nhận ra:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi nhận cảnh báo đăng nhập, bạn có thể nhấp hoặc
                            nhấn vào Đây là tôi để cho chúng tôi biết bạn nhận
                            ra hoạt động đăng nhập đó.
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
                            Nếu không nhận ra hoạt động đăng nhập đó, hãy nhấp
                            hoặc nhấn vào Đây không phải tôi để chúng tôi giúp
                            bạn đặt lại mật khẩu và bảo vệ tài khoản của bạn.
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
                            Bạn có thể lưu thiết bị hoặc trình duyệt vào danh
                            sách trình duyệt đáng tin cậy hoặc thiết bị đã nhận
                            dạng. Nhờ đó, bạn sẽ không nhận cảnh báo về máy tính
                            hoặc thiết bị di động mà bạn thường sử dụng để đăng
                            nhập Emso. Đừng chọn cách này nếu bạn đang sử dụng
                            máy tính công cộng (như máy tính trong thư viện hoặc
                            quán cà phê).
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
                        Bạn có thể tìm thấy danh sách các thiết bị gần đây đã
                        đăng nhập tài khoản Emso của mình trong Cài đặt bảo mật
                        và đăng nhập.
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
        id: 'warning_login1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Khắc phục vấn đề với tính năng xác thực 2 yếu tố',
        item_child: [
          {
            id: '6',
            title_child:
              'Đăng xuất Emso trên máy tính, điện thoại hoặc máy tính bảng khác',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể quản lý nơi mình đăng nhập Emso trong phần
                        cài đặt Bảo mật và đăng nhập. Phần Nơi bạn đã đăng nhập
                        liệt kê những nơi bạn đang đăng nhập. Mỗi mục bao gồm
                        ngày, giờ, vị trí và loại thiết bị.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng xuất Emso trên máy tính, điện thoại hoặc máy tính
                        bảng khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Vào phần cài đặt Bảo mật và đăng nhập.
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
                            Vào phần Nơi bạn đã đăng nhập. Bạn có thể phải nhấp
                            vào Xem thêm để thấy tất cả các phiên mình đăng
                            nhập.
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
                            Tìm phiên mà bạn muốn kết thúc. Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis-vertical"></i>{' '}
                            rồi nhấp vào Đăng xuất.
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
                        Khi nhấp vào Đăng xuất, bạn sẽ đăng xuất Emso trên thiết
                        bị đó ngay lập tức.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Xem lại lần đăng nhập Emso gần đây',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu đã bật xác thực 2 yếu tố, bạn sẽ phải xem lại lần
                        đăng nhập gần đây bất cứ khi nào có ai đó cố đăng nhập
                        tài khoản của bạn và không cung cấp mã bảo mật. Chúng
                        tôi sẽ cho bạn biết việc này diễn ra ở đâu và bạn có thể
                        cho chúng tôi biết đó có phải là bạn (bằng cách nhấp vào
                        Đây là tôi) hay không (bằng cách nhấp vào Đây không phải
                        là tôi).
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu phê duyệt lần cố gắng đăng nhập đó, bạn cũng sẽ có
                        tùy chọn ghi nhớ trình duyệt web hoặc thiết bị di động
                        để đăng nhập nhanh hơn sau này. Bạn chỉ nên thực hiện
                        thao tác này nếu máy tính hoặc thiết bị di động là của
                        bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn không nhận ra trình duyệt web hoặc thiết bị di
                        động đó, hãy làm theo hướng dẫn được cung cấp để bảo vệ
                        tài khoản. Sau khi đăng nhập lại vào tài khoản, bạn có
                        thể muốn xem xét các bí quyết bảo mật này.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu đã bật tính năng xác thực 2 yếu tố và phải
                        nhập mã mỗi lần đăng nhập trên thiết bị đã lưu, bạn có
                        thể cần thay đổi cài đặt trình duyệt.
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
    id: 'spam',
    title: 'Duy trì tính bảo mật cho tài khoản của bạn',
    title_helper: 'Tránh hành vi lừa đảo và spam',
    list_item: [
      {
        id: 'control_group',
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
            title_child: 'Quản lý spam trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Spam là hành vi liên hệ với mọi người bằng nội dung hoặc
                        yêu cầu mà họ không mong muốn. Hành vi này bao gồm việc
                        gửi tin nhắn hàng loạt, đăng quá nhiều liên kết hoặc
                        hình ảnh lên dòng thời gian của mọi người và gửi lời mời
                        kết bạn cho những người bạn không quen biết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Spam có thể được phát tán khi mọi người nhấp vào liên
                        kết không an toàn hoặc cài đặt phần mềm độc hại. Đôi
                        khi, kẻ lừa đảo có thể giành quyền truy cập vào tài
                        khoản Emso của mọi người, rồi dùng để gửi spam.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn nhấp vào nội dung nào đó mà hóa ra là spam hoặc
                        tài khoản của bạn tạo bài viết, sự kiện, nhóm hoặc Trang
                        không mong muốn, hãy thử các bước sau:
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bảo mật tài khoản
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu có thể đăng nhập tài khoản, bạn nên đổi mật
                            khẩu. Nếu không thể đăng nhập tài khoản, bạn có thể
                            bảo vệ tài khoản.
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
                            Nếu ai đó liên tục đăng nội dung bạn cho là spam,
                            hãy cân nhắc việc hủy kết bạn, chặn hoặc báo cáo
                            người đó.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem lại hoạt động của tài khoản và gỡ toàn bộ spam
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kiểm tra lịch sử đăng nhập của bạn để xem có lần
                            đăng nhập đáng ngờ nào không.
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
                            Xem lại bài viết và lượt thích gần đây.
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
                            Kiểm tra Nhật ký hoạt động và xóa mọi hoạt động
                            không mong muốn.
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
                            Kiểm tra các ứng dụng và game đã cài đặt và xóa bất
                            cứ thứ nào bạn không tin tưởng.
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
                            Xóa mọi ảnh, bài viết, Trang, nhóm hoặc sự kiện mà
                            bạn không tạo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo spam cho chúng tôi
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp spam trên Emso, hãy báo cáo cho chúng tôi.
                        Khi đó, bạn đóng vai trò quan trọng trong việc giúp
                        chúng tôi bảo vệ người khác không bị lừa đảo.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tìm hiểu thêm
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Có thể bạn đã nhấp vào liên kết độc hại, tải xuống file
                        xấu hoặc đăng nhập Trang Emso giả mạo và ai đó lấy được
                        quyền truy cập tài khoản của bạn. Tìm hiểu thêm về việc
                        bảo mật tài khoản.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tránh hành vi lừa đảo trên Emso',
            box_child: (
              <Typography>
                Nếu nhìn thấy trên Emso có nội dung mà bạn cho là lừa đảo, hãy
                báo cáo với chúng tôi.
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
                        Trải nghiệm của bạn trên Emso phải luôn an toàn và bảo
                        mật. Chúng tôi gỡ nội dung có chủ đích lừa gạt, cố ý
                        xuyên tạc thông tin hoặc lừa đảo/lợi dụng người khác
                        nhằm chiếm đoạt tài sản/tiền bạc.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Những bí quyết, công cụ này sẽ hỗ trợ bạn giữ an toàn
                        trên mạng và bảo vệ tài khoản của mình.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Giới thiệu về hành vi lừa đảo',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Kẻ lừa đảo nhắm vào mọi người để lừa họ đưa tiền hoặc
                        thông tin nhạy cảm cho chúng. Chúng có thể dùng email đề
                        xuất kế hoạch đầu tư nhanh chóng và dễ dàng hoặc tin
                        nhắn văn bản khẩn cấp từ ai đó tự nhận là bạn bè của bạn
                        đang gặp khó khăn. Một hình thức khác là email lừa đảo
                        tự nhận là do EMSO gửi để thông báo cho bạn về sự cố với
                        tài khoản của bạn và yêu cầu bạn nhấp ngay vào liên kết
                        để tìm hiểu thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Chúng có thể tạo tài khoản giả nhằm giả vờ là người khác
                        hoặc xâm phạm tài khoản mạng xã hội hiện có với mục đích
                        cố lừa gạt hoặc lừa đảo bạn/bạn bè của bạn để chiếm đoạt
                        tiền, thông tin cá nhân hoặc quyền truy cập vào (các)
                        tài khoản của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu bạn nhận được email hoặc tin nhắn đáng ngờ tự
                        nhận là do Emso gửi, đừng nhấp vào bất kỳ liên kết hoặc
                        file đính kèm nào. Bạn có thể xem email do Emso gửi gần
                        đây trong phần Cài đặt Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Hành vi lừa đảo thường gặp
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Lừa đảo đầu tư: Kẻ lừa đảo có thể hứa hẹn sinh lời
                            không thực tế - như đề nghị biến khoản tiền nhỏ
                            thành số tiền lớn hơn (ví dụ: $100 = $1000) - và dụ
                            dỗ bạn gửi tiền. Kẻ lừa đảo thường biến mất cùng
                            khoản thanh toán. Một số hình thức lừa đảo đầu tư
                            giả nên đề phòng bao gồm trò lừa "một vốn bốn lời",
                            mô hình Ponzi hoặc mưu đồ "làm giàu nhanh chóng".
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
                            Lừa đảo tình cảm: Kẻ lừa đảo có thể gửi tin nhắn
                            lãng mạn đến người chúng không biết, thường giả vờ
                            là đã ly hôn, góa bụa hoặc có cuộc hôn nhân tồi tệ
                            và cho biết chúng đang tìm kiếm một mối quan hệ.
                            Chúng có thể nói rằng mình cần tiền hoặc thông tin
                            của bạn để mua vé máy bay hoặc nộp đơn xin thị thực.
                            Vì mục tiêu của chúng là chiếm được lòng tin của bạn
                            trước nên chúng có thể trò chuyện với bạn nhiều tuần
                            hoặc tháng, rồi mới hỏi đến tiền.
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
                            Lừa đảo việc làm: Kẻ lừa đảo có thể đăng tin tuyển
                            dụng gây hiểu nhầm hoặc giả mạo để tìm cách lấy
                            thông tin cá nhân hoặc tiền của bạn. Tránh các tin
                            tuyển dụng có vẻ hấp dẫn đến mức khó tin hoặc yêu
                            cầu bạn thanh toán trước một khoản nào đó thì đơn
                            ứng tuyển mới được cân nhắc. Khi nhấp vào liên kết
                            trong tin tuyển dụng, hãy cảnh giác với những trang
                            web có vẻ không liên quan đến tin tuyển dụng ban đầu
                            hoặc hỏi thông tin nhạy cảm (ví dụ: giấy tờ tùy thân
                            do chính phủ cấp) nhưng không sử dụng tính năng lướt
                            xem an toàn (https). Để tìm hiểu thêm bí quyết, hãy
                            đọc nguyên tắc khi tìm việc làm trên Emso của chúng
                            tôi.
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
                            Lừa đảo xổ số: Kẻ lừa đảo có thể dùng tài
                            khoản/Trang mạo danh người bạn biết hoặc tổ chức hợp
                            pháp (ví dụ: cơ quan chính phủ) để tuyên bố bạn là
                            một trong số ít người trúng xổ số. Bạn có thể nhận
                            giải sau khi nộp trước một khoản phí nhỏ. Kẻ lừa đảo
                            có thể yêu cầu bạn cung cấp thông tin cá nhân (như
                            địa chỉ thực hoặc thông tin ngân hàng) để "xác minh
                            danh tính" trước khi nhận giải.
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
                            Lừa đảo cho vay: Kẻ lừa đảo có thể gửi tin nhắn và
                            chia sẻ bài viết đề nghị cho vay nóng lãi suất thấp
                            với điều kiện phải trả trước một khoản phí nhỏ. Sau
                            khi bạn trả tiền lần đầu, chúng có thể yêu cầu bạn
                            đưa thêm tiền để được vay nhiều hơn hoặc đơn giản là
                            dừng trò chuyện và biến mất cùng với số tiền của
                            bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Lừa đảo quyên góp: Kẻ lừa đảo có thể dùng tài khoản
                            online giả vờ đại diện cho tổ chức từ thiện, trại
                            trẻ mồ côi hoặc nhân vật tôn giáo. Sau đó, chúng đề
                            nghị bạn quyên góp.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            Lừa đảo thừa kế: Kẻ lừa đảo tự nhận là luật sư hoặc
                            người đại diện của chính quyền và liên hệ với bạn để
                            giải quyết tài sản của người quá cố. Chúng có thể
                            nói rằng bạn có quyền hưởng thừa kế và yêu cầu bạn
                            cung cấp thông tin cá nhân (như địa chỉ thực hoặc
                            thông tin ngân hàng) để nhận khoản thừa kế nói trên.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Lừa đảo thương mại: Kẻ lừa đảo có thể tự nhận là
                            đang bán hàng hóa và dịch vụ trên mạng, thường với
                            giá rẻ đến mức khó tin. Chúng sẽ cố thuyết phục bạn
                            rằng bạn có thể mua với giá rẻ hơn nữa nếu chuyển
                            cuộc trò chuyện sang các kênh giao tiếp khác (như
                            email hay ứng dụng chat). Sau khi bạn thanh toán,
                            chúng sẽ dừng trả lời và hàng hóa sẽ không bao giờ
                            được giao.Chúng có thể cố tạo cảm giác gấp gáp để
                            thúc đẩy mọi người nhanh chóng đặt hàng và yêu cầu
                            thanh toán bằng tiền ảo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Lưu ý: Dù Chính sách bảo vệ mua hàng của EMSO áp
                                dụng đối với mặt hàng đủ điều kiện, mua qua tính
                                năng thanh toán trực tiếp trên Emso/Instagram,
                                nhưng EMSO không hoàn tiền cho bất kỳ giao dịch
                                ngang hàng hoặc giao dịch diễn ra ngoài nền tảng
                                nào. Đây là một số bí quyết mua sắm an toàn khi
                                giao dịch ngang hàng để mua hàng qua Emso
                                Marketplace, đặc biệt là nếu mặt hàng cần vận
                                chuyển. Bạn cũng có thể tìm hiểu thêm về điểm
                                khác biệt giữa hình thức mua hàng bằng tính năng
                                thanh toán và tự đi lấy hàng.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Dịch vụ gói đăng ký trả phí: Kẻ lừa đảo có thể mời
                            bạn mua quyền truy cập trọn đời vào dịch vụ gói đăng
                            ký rất được ưa thích mà chỉ cần thanh toán một lần.
                            Sau đó, chúng không bao giờ giao hàng.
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
            title_child: 'Tài khoản của bạn bè tôi gửi spam',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tài khoản của bạn bè bạn có thể đã bị xâm phạm. Nguyên
                        nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phần mềm độc hại hoặc virus máy tính.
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
                            Thông tin đăng nhập bị xâm phạm do hành vi lừa đảo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về cách bảo vệ tài khoản và đối phó với
                        spam.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Cách Emso bảo vệ bạn khỏi spam',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi muốn mọi người cảm thấy an toàn khi sử dụng
                        Emso nên ngăn chặn và loại bỏ spam là ưu tiên hàng đầu
                        của chúng tôi. Nhằm đảm bảo tính bảo mật của cộng đồng,
                        công ty chúng tôi có các đội ngũ chuyên bảo vệ mọi
                        người. Chúng tôi cũng đã xây dựng các công cụ để ngăn
                        chặn và gỡ spam khỏi Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nếu bạn muốn báo cáo spam:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu cách báo cáo cho chúng tôi. Khi báo cáo
                            spam, bạn góp phần bảo vệ những người khác khỏi lừa
                            đảo.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nếu bạn đang có vấn đề liên quan đến spam:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu những việc khác bạn có thể thực hiện nếu
                            tài khoản của bạn nhận được spam.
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
                            Tìm hiểu cách phòng tránh lừa đảo.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nếu tài khoản của bạn có vấn đề:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu những việc cần làm nếu tài khoản của bạn bị
                            vô hiệu hóa.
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
                            Tìm hiểu những việc cần làm nếu bạn không thể sử
                            dụng một tính năng nào đó.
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
            id: '5',
            title_child: 'Bảo vệ bản thân khỏi hành vi lừa đảo trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thực hiện các bước để bảo vệ bản thân khỏi
                        hành vi lừa đảo trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm những gì bạn có thể làm nếu cho rằng mình đã bị lừa
                        đảo.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Giới thiệu về hành vi lừa đảo
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Hành động lừa đảo là khi ai đó cố tìm cách truy cập tài
                        khoản Emso của bạn bằng cách gửi liên kết hoặc tin nhắn
                        đáng ngờ yêu cầu bạn cung cấp thông tin cá nhân. Nếu
                        đăng nhập được tài khoản của bạn, kẻ lừa đảo có thể sử
                        dụng tài khoản đó để gửi spam.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ví dụ về hành vi lừa đảo
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Joey nhận được email cho biết anh cần đăng nhập tài
                        khoản Emso để đọc một thông báo quan trọng về tài khoản
                        của mình. Email này liên kết đến một trang web không
                        phải là trang web Emso. Sau đó, anh được yêu cầu nhập
                        tên người dùng và mật khẩu của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách xác định email hoặc tin nhắn đáng ngờ
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Nếu biết cách nhận ra tin nhắn hoặc email đáng ngờ, bạn
                        có thể tránh các hành vi lừa đảo
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Không tin tưởng các tin nhắn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Yêu cầu gửi tiền</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Tặng quà</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Đe dọa xóa hoặc cấm tài khoản Emso của bạn
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Email về tài khoản của bạn luôn được gửi từ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>emso.com</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>emsomail.com</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography>
                        Bạn luôn có thể truy cập www.emso.com hoặc mở ứng dụng
                        Emso để kiểm tra các tin nhắn quan trọng của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '12',
                    label_child: (
                      <Typography>Không trả lời tin nhắn yêu cầu:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Mật khẩu</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Số an sinh xã hội</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Thông tin thẻ tín dụng</Typography>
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
            id: '6',
            title_child:
              'Tôi nhận được email hoặc tin nhắn đáng ngờ có vẻ do Emso gửi đến',
            box_child: (
              <Typography>
                Emso không bao giờ hỏi mật khẩu của bạn qua email hoặc gửi cho
                bạn mật khẩu dưới dạng file đính kèm.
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
                        Đôi khi, những kẻ lừa đảo tạo email giả trông giống như
                        do Emso gửi đến. Những email này thường giống như:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thông báo về lời mời kết bạn, tin nhắn, sự kiện, ảnh
                            và video.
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
                            Tuyên bố giả rằng bạn vi phạm Tiêu chuẩn cộng đồng
                            của chúng tôi.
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
                            Cảnh báo cho biết sẽ có điều gì đó xảy ra với tài
                            khoản của bạn nếu bạn không cập nhật tài khoản đó
                            hoặc có biện pháp xử lý nhất định.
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
                            Tuyên bố hoặc thông báo về ưu đãi hấp dẫn đến khó
                            tin (ví dụ: bạn đã trúng Xổ số Emso).
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về việc cần làm nếu ai đó gửi cho bạn tin
                        nhắn khiến bạn khó chịu.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: nếu email/tin nhắn của Emso có vẻ khác lạ, đừng
                        mở email/tin nhắn đó hay bất kỳ file đính kèm nào. Thay
                        vào đó, hãy báo cáo cho emso thông qua các kênh báo cáo
                        hoặc qua liên kết báo cáo hiển thị trên khắp Emso.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child:
              'Tôi nhận được tin nhắn từ một người yêu cầu cung cấp mật khẩu Emso, tôi cần làm gì?',
            box_child: (
              <Typography>
                Emso không bao giờ hỏi mật khẩu của bạn qua email hoặc gửi cho
                bạn mật khẩu dưới dạng file đính kèm.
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
                        Mật khẩu của bạn mang tính riêng tư, không chia sẻ mật
                        khẩu công khai hoặc cho bất kỳ ai mật khẩu khi họ yêu
                        cầu. Không trả lời tin nhắn yêu cầu cung cấp số an sinh
                        xã hội hoặc thông tin thẻ tín dụng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Hành vi lừa đảo là khi một người nào đó cố gắng truy cập
                        tài khoản Emso của bạn bằng cách gửi tin nhắn hoặc liên
                        kết đáng ngờ, yêu cầu bạn cung cấp thông tin cá nhân.
                        Nếu đăng nhập được tài khoản của bạn, kẻ lừa đảo có thể
                        sử dụng tài khoản đó để gửi spam. Không tin những tin
                        nhắn đòi tiền, tặng quà, đe dọa xóa hoặc cấm tài khoản
                        Emso của bạn. Tìm hiểu thêm về cách bảo vệ bản thân khỏi
                        hành vi lừa đảo.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể tìm hiểu thêm về cách bảo vệ tài khoản.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '8',
            title_child:
              'Tôi bị cảnh báo do gửi tin nhắn quấy rối hoặc spam trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Việc gửi spam hoặc tham gia hành vi quấy rối là vi phạm
                        Tiêu chuẩn cộng đồng của chúng tôi. Nếu nhận được cảnh
                        báo là gửi spam trên Emso, có thể bạn đã:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gửi lời mời kết bạn đến những người mà bạn không
                            quen biết trong đời thực.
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
                            Đăng hoặc chia sẻ nội dung quá nhanh hoặc quá thường
                            xuyên trong khoảng thời gian ngắn.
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
                            Gắn thẻ hoặc gửi tin nhắn cho những người không phải
                            là bạn bè.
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
                            Gửi cho ai đó tin nhắn hoặc liên kết mà họ đánh dấu
                            là không mong muốn.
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
                            Liên hệ với mọi người vì mục đích thương mại dù họ
                            không chấp thuận. Nếu muốn sử dụng Emso cho doanh
                            nghiệp của mình, bạn nên tạo Trang Emso.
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
            id: '9',
            title_child: 'Thông báo khôi phục tài khoản trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhận được email từ Emso có tên Khôi phục tài
                        khoản Emso và cho rằng ai đó đã bắt đầu quá trình này mà
                        chưa có sự cho phép của bạn, hãy thực hiện các bước sau
                        đây để bảo vệ tài khoản:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Liên hệ ngay với tất cả bạn bè nằm trong thông báo
                            đó và bảo họ bỏ qua mọi thông báo họ nhận được.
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
                            Truy cập trang này để bảo vệ tài khoản. Đừng quên
                            thay đổi mật khẩu và xem lại hoạt động đăng nhập gần
                            đây.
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
                        Lưu ý: Emso không bao giờ gửi email yêu cầu bạn cung cấp
                        mật khẩu. Nếu bạn có bất kỳ câu hỏi nào về vấn đề này,
                        hãy truy cập phần Bảo mật của Trung tâm trợ giúp.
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
