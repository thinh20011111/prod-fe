import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AdjustSetting = [
  {
    id: 'adjust_setting',
    title: 'Cài đặt tài khoản',
    title_helper: 'Điều chỉnh phần cài đặt tài khoản',
    list_item: [
      {
        id: 'adjust_setting',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Bạn có thể quản lý phần cài đặt cho tài khoản Emso bất cứ lúc
                nào.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Cài đặt của bạn trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách tìm phần cài đặt
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                            màn hình.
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Cài đặt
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
                            Nhấp vào mục cài đặt mà bạn muốn cập nhật trong
                            những lựa chọn ở thanh bên bên trái.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Phần cài đặt có những mục như
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chung: Chỉnh sửa các thông tin cơ bản như tên, tên
                            người dùng, email, số điện thoại di động hoặc phương
                            thức liên hệ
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
                            Bảo mật và đăng nhập: Thay đổi mật khẩu, bật cảnh
                            báo và các tính năng phê duyệt để bảo vệ tài khoản.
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
                            Trang cá nhân và gắn thẻ: Đặt đối tượng có thể xem
                            nội dung trên dòng thời gian của bạn và đối tượng có
                            thể xem nội dung mà bạn được gắn thẻ.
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
                            Chặn: Quản lý những người dùng, trang, nội dung và
                            tin nhắn mà bạn đã chặn.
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
                            Thông tin của bạn trên EMSO: Truy cập và quản lý
                            thông tin của bạn trên EMSO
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
                            Bài viết công khai: Bộ lọc các đối tượng có thể theo
                            dõi hoạt động công khai của bạn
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
                            Bật kiếm tiền: Chọn các phương thức kiếm tiền trên
                            EMSO.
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
            id: '3',
            title_child: 'Thêm email khỏi tài khoản Emso của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thay đổi, thêm hoặc gỡ địa chỉ email khỏi tài
                        khoản của mình trong phần cài đặt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm địa chỉ email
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
                            Nhấp vào Liên hệ trong tab Chung.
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
                            Nhấp vào Thêm email hoặc số di động khác, rồi nhập
                            email và nhấp vào Thêm.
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
                            Bạn có thể được yêu cầu nhập lại mật khẩu Emso. Nhập
                            mật khẩu của bạn và nhấp vào Gửi, rồi nhấp vào Đóng.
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
                            Khi bạn thêm địa chỉ email vào tài khoản của mình,
                            chúng tôi sẽ gửi email xác nhận đến địa chỉ email
                            mới của bạn. Nhấp vào liên kết trong email để xác
                            nhận rằng bạn muốn thêm email này vào tài khoản Emso
                            của mình.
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
            id: '4',
            title_child:
              'Thêm hoặc chỉnh sửa số điện thoại di động khỏi tài khoản Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong phần cài đặt, bạn có thể thêm hoặc gỡ số điện
                        thoại di động khỏi tài khoản của mình. Bạn nên thêm
                        email vào tài khoản để lấy lại quyền truy cập tài khoản
                        trong trường hợp bị mất quyền truy cập vào điện thoại di
                        động của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm số điện thoại di động đầu tiên hoặc số điện thoại
                        di động khác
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
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào + Thêm số điện thoại để thêm số điện thoại
                            đầu tiên hoặc nhấp vào + Thêm số điện thoại di động
                            khác để thêm số khác.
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
                            Nhập số điện thoại và chọn xem bạn muốn nhận mã xác
                            nhận qua tin nhắn văn bản hay qua cuộc gọi, rồi nhấp
                            vào Tiếp tục. Bạn có thể cần phải kiểm tra để chắc
                            chắn mình đã bật tin nhắn di động.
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
                            Nhập mã xác nhận và nhấp vào Xác nhận.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chỉnh sửa số điện thoại di động
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                            màn hình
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
                            Chọn phần Cài đặt & Quyền riêng tư, nhấp vào Cài đặt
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
                            Nhấp vào phần Chỉnh sửa ở hàng Số điện thoại.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhập số điện thoại của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp chọn Lưu thay đổi nếu bạn đã nhập hoàn chỉnh số
                            điện thoại muốn thay đổi.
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
                            Nhấp chọn Hủy nếu bạn không muốn chỉnh sửa số điện
                            thoại di động.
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
          }
        ]
      }
    ]
  },
  {
    id: 'user_name',
    title: 'Cài đặt tài khoản',
    title_helper: 'Tên người dùng',
    list_item: [
      {
        id: 'donations_page',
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
              'Cách tên người dùng và ID người dùng được sử dụng trên Trang cá nhân Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tên người dùng và ID người dùng là một phần của trang cá
                        nhân công khai. Nhờ đó, bạn bè tìm thấy bạn trên Emso.
                        Tên người dùng là địa chỉ web của trang cá nhân hoặc
                        Trang (ví dụ: Emso.com/tennguoidung).
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tên người dùng
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tên người dùng thường là biến thể từ tên của bạn, chẳng
                        hạn như nam.cao94 hoặc namcao4. Bạn có thể tạo tên người
                        dùng của riêng mình hoặc chọn tên người dùng mà Emso gợi
                        ý.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Dưới đây là một số điều bạn có thể thực hiện với tên
                        người dùng của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tạo liên kết tùy chỉnh (ví dụ: www.emso.com/namcao9)
                            đến trang cá nhân của bạn để có thể chia sẻ với bạn
                            bè hoặc đăng lên các trang web bên ngoài.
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
                            Truy cập thông tin về một người nào đó thông qua
                            Emso. Ví dụ: nếu tên người dùng của bạn là namcao9,
                            bạn bè bạn có thể đi đến “emso.com/namcao9 để xem
                            trang cá nhân và mọi thông tin công khai của bạn.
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
                      <Typography>
                        Bạn có thể kiểm soát thông tin nào bạn chia sẻ công
                        khai. Tìm hiểu cách điều chỉnh nội dung nào sẽ hiển thị
                        với mọi người trên trang cá nhân của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        ID người dùng
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        ID người dùng là một chuỗi chữ số tuy không nhận dạng cá
                        nhân bạn nhưng kết nối với trang cá nhân Emso của bạn.
                        Bạn tự động có một ID người dùng, bất kể có chọn tạo tên
                        người dùng hay không. Tìm hiểu cách tìm ID người dùng
                        của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: <Typography>ID người dùng có thể:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cho phép người có ID này xem trang cá nhân của bạn,
                            bao gồm mọi thông tin công khai. Tìm hiểu cách điều
                            chỉnh nội dung nào mọi người có thể xem trên trang
                            cá nhân.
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
                            Trợ giúp các ứng dụng khác cá nhân hóa trải nghiệm
                            của bạn bằng cách kết nối với tài khoản Emso của
                            bạn. Khi bạn để các ứng dụng kết nối với tài khoản
                            Emso của mình, ứng dụng có thể sử dụng ID người dùng
                            của bạn để xem thông tin công khai, như trang cá
                            nhân công khai và danh sách bạn bè của bạn.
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
                            Khi bạn gặp sự cố với ứng dụng hoặc game, ID người
                            dùng của bạn có thể giúp nhà phát triển điều tra vấn
                            đề tốt hơn nhằm hiểu rõ và giải quyết sự cố đó.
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
              'Nguyên tắc tạo tên người dùng hoặc tên hiển thị tùy chỉnh trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Khi bạn tạo tên người dùng tùy chỉnh cho Trang hoặc
                        trang cá nhân, lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn chỉ được có một tên người dùng cho Trang hoặc
                            trang cá nhân của mình và không thể lấy tên người
                            dùng mà người khác đang sử dụng.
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
                            Tên người dùng chỉ có thể chứa các ký tự chữ, số
                            (A–Z, 0–9) và dấu chấm ("."). Tên người dùng không
                            được chứa các thuật ngữ chung hoặc phần mở rộng
                            (.com, .net).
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
                            Tên người dùng phải dài tối thiểu 5 ký tự.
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
                            Không thể sử dụng dấu chấm (".") và chữ viết hoa để
                            phân biệt các tên người dùng. Ví dụ: namcao77,
                            Nam.Cao77 và nam.cao.77 đều được xem là tên người
                            dùng giống nhau.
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
                            Tên người dùng không được mạo danh người nào đó.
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
                            Tên người dùng phải tuân thủ Điều khoản của Emso.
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
                        Tên người dùng cho Trang
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng, bạn phải là quản trị viên thì mới có thể tạo
                        hoặc thay đổi tên người dùng cho Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn không thể tạo ngay tên người dùng cho Trang mới nếu
                        gần đây đã tạo nhiều Trang. Tên người dùng của Trang
                        cũng có thể bị gỡ do không hoạt động.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Cách đổi tên người dùng Emso',
            box_child: (
              <Typography>
                Hiện tại, tên người dùng chỉ có thể chứa các ký tự chữ và số
                (A-Z, 0-9) hoặc dấu chấm ("."). Trong tương lai, tên người dùng
                có thể chứa các ký tự phi La tinh.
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
                        Bạn có thể tùy chỉnh địa chỉ web cho trang cá nhân của
                        mình bằng cách chọn tên người dùng. Trước khi cập nhật
                        tên người dùng, bạn nên tìm hiểu nguyên tắc của chúng
                        tôi về tên người dùng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách thay đổi tên người dùng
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
                          <Typography>Nhấp vào Tên người dùng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhập tên người dùng mới và mật khẩu của bạn, rồi
                            nhấp vào Lưu thay đổi.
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
                        Quản trị viên Trang cũng có thể thay đổi tên người dùng
                        của các Trang mà họ hỗ trợ. Tìm hiểu cách thay đổi tên
                        người dùng của Trang.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child:
              'Nên làm gì nếu tên người dùng mình muốn lại không dùng được trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu không dùng được tên người dùng mà mình muốn, bạn cần
                        chọn tên mới chưa ai dùng. Bạn có thể xem nguyên tắc về
                        tên người dùng để tạo tên người dùng tùy chỉnh.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tên người dùng thường được cấp cho cá nhân hoặc doanh
                        nghiệp nào yêu cầu tên đó đầu tiên. Một tên người dùng
                        có thể không khả dụng nếu đã được dùng, ngay cả khi
                        Trang hoặc trang cá nhân liên kết với tên đó chưa được
                        đăng. Bạn có thể xem Điều khoản của chúng tôi để tìm
                        hiểu thêm về chính sách đối với tên người dùng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bạn phải là quản trị viên thì mới có thể đặt
                        tên người dùng cho Trang của mình.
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
    id: 'fix_lredundant_personogin',
    title: 'Cài đặt tài khoản',
    title_helper: 'Người liên hệ thừa kế',
    list_item: [
      {
        id: 'fix_login',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Người liên hệ thừa kế là người mà bạn chọn để quản lý trang cá
                nhân của mình nếu trang đó được tưởng nhớ. Bạn nên chỉ định
                trước người liên hệ thừa kế để quản lý trang cá nhân của mình
                sau khi trang được tưởng nhớ.
              </Typography>
            )
          }
        ],
        title_item: 'Chọn người liên hệ thừa kế',
        item_child: [
          {
            id: '1',
            title_child:
              'Những gì sẽ xảy ra với tài khoản Emso của tôi nếu tôi qua đời',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn hiện chỉ chọn được người liên hệ thừa kế cho trang
                        cá nhân chính và không chọn được cho trang cá nhân Emso
                        bổ sung. Bạn có thể chọn chỉ định người liên hệ thừa kế
                        để họ gìn giữ trang cá nhân chính được tưởng nhớ của bạn
                        hoặc xóa vĩnh viễn tài khoản của bạn khỏi Emso.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn không chọn xóa vĩnh viễn tài khoản, chúng tôi sẽ
                        chỉ đưa trang cá nhân chính vào trạng thái được tưởng
                        nhớ khi biết tin bạn qua đời.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Trang cá nhân được tưởng nhớ là nơi bạn bè cũng như gia
                        đình tụ họp và chia sẻ kỷ niệm sau khi một người qua
                        đời. Trang cá nhân được tưởng nhớ có những đặc điểm
                        chính sau đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Tưởng nhớ sẽ hiển thị bên cạnh tên của người đó
                            trên trang cá nhân của họ.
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
                            Tùy vào cài đặt quyền riêng tư của trang cá nhân đó,
                            bạn bè có thể chia sẻ kỷ niệm trên dòng thời gian
                            của trang cá nhân được tưởng nhớ.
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
                            Nội dung người đó chia sẻ (ví dụ: ảnh, bài viết) vẫn
                            còn trên Emso và hiển thị với đối tượng được chia
                            sẻ.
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
                            Trang cá nhân được tưởng nhớ không hiển thị trong
                            các gợi ý về Những người bạn có thể biết, quảng cáo
                            hoặc lời nhắc sinh nhật.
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
                            Không ai có thể đăng nhập vào tài khoản của trang cá
                            nhân được tưởng nhớ.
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
                            Không thể thay đổi trang cá nhân được tưởng nhớ nếu
                            trang đó không có người liên hệ thừa kế.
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
                            Đới với các Trang chỉ có một quản trị viên mà trang
                            cá nhân của người đó được tưởng nhớ, chúng tôi sẽ gỡ
                            Trang này khỏi Emso nếu nhận được yêu cầu tưởng nhớ
                            hợp lệ.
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
              'Làm cách nào để thêm, thay đổi hoặc xóa người liên hệ thừa kế của tôi trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thêm, thay đổi hoặc xóa người liên hệ thừa kế
                        trong Cài đặt chung cho trang cá nhân bất cứ lúc nào.
                        Bạn hiện chỉ chọn được người liên hệ thừa kế cho trang
                        cá nhân chính và không chọn được cho trang cá nhân Emso
                        bổ sung.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm người liên hệ thừa kế cho trang cá nhân chính của
                        bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên trang cá nhân chính của bạn, nhấp vào ảnh đại
                            diện ở trên cùng bên phải Emso.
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
                            Chọn Cài đặt & quyền riêng tư, sau đó nhấp vào Cài
                            đặt.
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
                            Bên dưới Cài đặt chung cho trang cá nhân, nhấp vào
                            Cài đặt tưởng nhớ.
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
                            Nhập tên bạn bè trong phần Chọn một người bạn và
                            nhấp vào Thêm.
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
                            Để bạn bè biết giờ đây họ là người liên hệ thừa kế
                            của bạn, hãy nhấp vào Gửi.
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
                        Lưu ý: Bạn phải từ 18 tuổi trở lên mới chọn được người
                        liên hệ thừa kế.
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
              'Tôi có thể chọn ai đó không phải là bạn bè trên Emso làm người liên hệ thừa kế của mình không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Hiện tại, bạn chỉ có thể thêm bạn bè trên Emso làm người
                        liên hệ thừa kế của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách thêm người liên hệ thừa kế.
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
