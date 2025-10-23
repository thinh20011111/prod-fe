import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const LoginAndPassword = [
  {
    id: 'login',
    title: 'Đăng nhập và mật khẩu',
    title_helper: 'Đăng nhập tài khoản của bạn',
    list_item: [
      {
        id: 'login',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Nếu bạn gặp sự cố khi đăng nhập, hãy tìm hiểu những điều bạn có
                thể làm.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Đăng nhập tài khoản Emso của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng nhập bằng thông tin đăng nhập Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>
                          Truy cập vào
                          <Link> https://emso.vn/</Link>
                          </Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào Email hoặc số điện thoại và nhập một trong
                            các nội dung sau:
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Email: Bạn có thể đăng nhập bằng bất kỳ email
                                nào được liệt kê trên tài khoản Emso của mình.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Số điện thoại: Nếu đã xác nhận số di động của
                                mình trong tài khoản, bạn có thể nhập số đó vào
                                đây (không thêm bất kỳ số 0 nào hoặc bất kỳ ký
                                hiệu nào trước mã quốc gia).
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Tên người dùng: Bạn cũng có thể đăng nhập bằng
                                tên người dùng nếu đã thiết lập tên này.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhập mật khẩu của bạn và nhấp vào Đăng nhập.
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
                        Nếu bạn gặp sự cố khi đăng nhập
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn gặp sự cố khi đăng nhập, hãy tìm hiểu những
                            gì cần làm tiếp theo.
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
                            Nếu gặp sự cố về mật khẩu, hãy tìm hiểu cách đặt lại
                            mật khẩu.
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
            title_child: 'Đăng xuất khỏi Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng xuất khỏi Emso trên máy tính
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
                            Nhấp vào Đăng xuất ở cuối menu đang hiển thị.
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
                        Nếu bạn đã đăng nhập tài khoản Emso trên nhiều thiết bị:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu đã đăng nhập tài khoản Emso trên nhiều thiết bị,
                            bạn cần phải đăng xuất từng thiết bị.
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
                            Tìm hiểu cách quản lý nơi bạn đăng nhập Emso hoặc
                            cách đăng xuất tài khoản di động bằng máy tính.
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
                        Nếu bạn muốn tạm ngừng sử dụng Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu muốn tạm ngừng sử dụng Emso, hãy tìm hiểu cách
                            tạm thời vô hiệu hóa tài khoản của bạn.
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
                        Nếu bạn không nhìn thấy lựa chọn menu đăng xuất:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu gặp sự cố với giao diện Emso trên trình duyệt
                            web, có thể bộ nhớ đệm hoặc dữ liệu tạm thời của bạn
                            có vấn đề.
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
                            Bạn có thể đăng xuất bằng cách xóa bộ nhớ đệm và dữ
                            liệu tạm thời của trình duyệt web. Tìm hiểu cách
                            thực hiện việc này trong phần cài đặt hoặc các lựa
                            chọn của trình duyệt web.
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
            title_child: 'Thêm hoặc gỡ tài khoản đã lưu khỏi điện thoại',
            box_child: (
              <Typography>
                Mở ứng dụng Emso trên thiết bị di động hoặc điều hướng đến Emso
                từ trình duyệt di động để thêm hoặc gỡ tài khoản đã lưu trên
                điện thoại.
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
                        Bạn có thể thêm tài khoản vào thiết bị di động để đăng
                        nhập tài khoản của mình dễ dàng hơn về sau.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi đăng nhập ứng dụng Emso lần đầu tiên trên thiết bị,
                        bạn sẽ nhìn thấy lời nhắc sử dụng tính năng đăng nhập
                        bằng một lần nhấn. Bạn có thể chọn mục này thay vì nhập
                        email hoặc số điện thoại di động và mật khẩu vào lần
                        sau. Sau đó, bạn có thể gỡ tài khoản khỏi thiết bị nếu
                        muốn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Tôi không biết mình có còn tài khoản Emso hay không.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu trước đây bạn đã tạo lập tài khoản EMSO và chưa thực
                        hiện xóa vĩnh viễn tài khoản EMSO thì tài khoản EMSO của
                        bạn vẫn tồn tại trên Nền tảng. Trong trường hợp bạn muốn
                        tìm lại tài khoản những không còn thông tin đăng nhập,
                        Chúng tôi sẽ thực hiện hỗ trợ tìm tài khoản cho bạn bằng
                        cách sử dụng các thông tin do bạn cung cấp như email, số
                        điện thoại di động, hoặc tên người dùng liên kết với tài
                        khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Sau khi đăng nhập được vào tài khoản của mình, bạn có
                        thể thực hiện đặt lại mật khẩu và tiếp tục sử dụng tài
                        khoản đó hoặc xóa vĩnh viễn tài khoản.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Hợp nhất các trang cá nhân hoặc trang Emso',
            box_child: (
              <Typography>
                Nếu bạn muốn xóa tài khoản nhưng gặp sự cố khi đăng nhập, hãy
                thử các mẹo này.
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
                        Vì việc duy trì nhiều tài khoản cá nhân là vi phạm Tiêu
                        chuẩn cộng đồng nên chúng tôi không có cách hợp nhất
                        nhiều tài khoản. Tuy nhiên, bạn có thể chuyển về một tài
                        khoản theo cách thủ công và giữ lại thông tin quan trọng
                        với mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trước khi bạn đóng bất kỳ tài khoản nào của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tải xuống thông tin bạn đã thêm vào tải khoản mà
                            không muốn giữ lại.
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
                            Nếu bạn quản lý Nhóm hoặc Trang bất kỳ, hãy thêm tài
                            khoản mình giữ lại vào Nhóm hoặc Trang đó với vai
                            trò quản trị viên.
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
                        Khi đã chuyển tất cả thông tin về một tài khoản, bạn có
                        thể xóa mọi tài khoản trùng lặp. Tìm hiểu thêm về chính
                        sách tài khoản của chúng tôi.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tránh bị mất quyền truy cập tài khoản Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong trường hợp bạn quên mật khẩu đăng nhập, để tránh
                        trường hợp bị vô hiệu hóa tài khoản và không thể đăng
                        nhập vào tài khoản nữa, bạn có thể sử dụng các lựa chọn
                        khỏi phục như sau
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cập nhật cách để chúng tôi liên hệ với bạn. Chúng
                            tôi có thể gửi mã xác nhận để bạn đặt lại mật khẩu
                            thông qua email hoặc số điện thoại di động đáng tin
                            cậy. Hãy đảm bảo bạn là người duy nhất có thể truy
                            cập địa chỉ email và số điện thoại di động trong tài
                            khoản Emso của mình.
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
                            Thêm email hoặc số điện thoại di động khác vào tài
                            khoản phòng khi phương thức liên hệ chính bị xâm
                            phạm. Đảm bảo không ai có quyền truy cập bất kỳ
                            email nào liên kết với Emso của bạn và mật khẩu
                            email khác với mật khẩu tài khoản Emso.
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
                            Trên tài khoản Emso, hãy sử dụng tên thật và ngày
                            sinh thật để chúng tôi tìm thấy trang cá nhân của
                            bạn nếu bạn mất quyền truy cập.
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
    id: 'change_password',
    title: 'Đăng nhập và mật khẩu',
    title_helper: 'Đổi mật khẩu',
    list_item: [
      {
        id: 'donations_page',
        title_child: [
          
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Thay đổi hoặc đặt lại mật khẩu Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        <strong>Thay đổi mật khẩu:</strong>  
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải,
                            rồi nhấp vào Cài đặt và quyền riêng tư.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Nhấp vào Cài đặt.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Đổi mật khẩu, rồi nhấp vào tài khoản bạn
                            muốn cập nhật.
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
                            Nhập mật khẩu hiện tại và mật khẩu mới của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Nhấp vào Đổi mật khẩu.</Typography>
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
                        <strong>Cách đổi mật khẩu trên Emso nếu bạn đã đăng nhập:</strong>  
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải,
                            rồi nhấp vào Cài đặt và quyền riêng tư.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Nhấp vào Cài đặt.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Bảo mật và đăng nhập.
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
                            Nhấp vào Chỉnh sửa bên cạnh Đổi mật khẩu.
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
                            Nhập mật khẩu hiện tại và mật khẩu mới của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Nhấp vào Lưu thay đổi.</Typography>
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
            title_child: 'Tạo mật khẩu Emso mạnh',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Khi tạo mật khẩu mới, hãy lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nên đặt mật khẩu dễ nhớ, dễ sử dụng đối với bạn
                            nhưng khó với người khác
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
                            Mật khẩu Emso nên khác với mật khẩu mà bạn sử dụng
                            để đăng nhập tài khoản khác, như email hoặc tài
                            khoản ngân hàng.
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
                            Mật khẩu càng dài càng an toàn.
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
                            Không nên sử dụng email, số điện thoại hay sinh nhật
                            của bạn làm mật khẩu.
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
                            Tránh sử dụng những từ phổ biến như "Mật khẩu".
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
                            Sử dụng công cụ quản lý mật khẩu. Có nhiều ứng dụng
                            khác nhau để lưu trữ mật khẩu của bạn một cách an
                            toàn.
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
                            Đừng chia sẻ mật khẩu với bất kỳ ai, dù là trên mạng
                            hay gặp mặt trực tiếp. Nếu bạn lỡ chia sẻ, hãy đổi
                            mật khẩu càng sớm càng tốt.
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
                        Nếu nhìn thấy thông báo cho biết mật khẩu bạn nhập không
                        đủ mạnh, hãy thử kết hợp chữ hoa và chữ thường. Bạn cũng
                        có thể làm cho mật khẩu trở nên phức tạp hơn bằng cách
                        thêm cụm từ hoặc chuỗi từ dễ nhớ với bạn nhưng không ai
                        khác biết.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách thêm tính năng xác thực 2 yếu tố vào tài
                        khoản Emso để tăng cường bảo mật.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể tìm hiểu những gì nên làm nếu cho rằng
                        tài khoản của mình đã bị hack.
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
              'Emso có thể gửi cho tôi mật khẩu Emso của tôi mà không cần đặt lại không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi không thể gửi bản sao mật khẩu cho bạn mà
                        không đặt lại mật khẩu.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu đã đăng nhập, bạn có thể đổi mật khẩu trong Cài đặt.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu gặp sự cố đăng nhập hoặc không nhớ mật khẩu, bạn có
                        thể đổi mật khẩu. Lưu ý rằng bạn phải có quyền truy cập
                        email hoặc số điện thoại di động liên kết với tài khoản
                        Emso của mình để đặt lại mật khẩu thành công.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể thực hiện một số bước để khôi phục tài khoản
                        nếu không thể sử dụng email hoặc số điện thoại liên kết
                        với tài khoản đó.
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
    id: 'fix_login',
    title: 'Đăng nhập và mật khẩu',
    title_helper: 'Khắc phục sự cố đăng nhập',
    list_item: [
      {
        id: 'fix_login',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Trợ giúp đăng nhập',
        item_child: [
          {
            id: '1',
            title_child: 'Khôi phục tài khoản Emso khi không đăng nhập được.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu gặp sự cố khi đăng nhập tài khoản Emso, bạn hãy thử
                        một số cách sau đây.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Khôi phục tài khoản Emso bằng trang Tìm tài khoản của
                        bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến trang Tìm tài khoản của bạn https://emso.vn/settings/security và làm theo hướng dẫn. Hãy
                            nhớ dùng máy tính hoặc điện thoại di động mà trước
                            đây bạn đã dùng để đăng nhập tài khoản Emso.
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
                            Tìm kiếm tài khoản bạn muốn khôi phục. Bạn có thể
                            tìm kiếm tài khoản theo tên, địa chỉ email hoặc số
                            điện thoại.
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
                            Làm theo các bước trên màn hình để đặt lại mật khẩu
                            cho tài khoản.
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
              'Khắc phục sự cố khi đăng nhập bằng số điện thoại trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi đăng nhập Emso bằng số di động,
                        bạn có thể thử các cách sau::
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy nhớ nhập đầy đủ số điện thoại di động của bạn,
                            bao gồm mã quốc gia.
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
                            Bỏ đi mọi số 0 thừa, dấu cộng (+) hoặc các ký tự đặc
                            biệt khác.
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
                        Nếu vẫn gặp sự cố, bạn có thể thử khôi phục tài khoản:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập emso.com/login/identify và làm theo hướng
                            dẫn.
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
                            Hãy nhớ dùng máy tính hoặc điện thoại di động mà
                            trước đây bạn đã dùng để đăng nhập tài khoản Emso.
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
                        Các hình thức tham khảo về khắc phục sự cố khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tham khảo các bí quyết khắc phục sự cố khi đăng
                            nhập.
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
                            Tìm hiểu về cách thức bảo vệ tài khoản nếu bạn cho
                            rằng tài khoản của mình bị xâm phạm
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
                            Tìm hiểu thêm về những gì bạn có thể làm nếu đã bật
                            tính năng xác thực 2 yếu tố và không thể đăng nhập.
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
            title_child: 'Tôi phải nhập mã bảo mật mỗi khi đăng nhập Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn sử dụng xác thực 2 yếu tố hoặc nhận cảnh báo về
                        những lần đăng nhập mà chúng tôi không nhận dạng được,
                        chúng tôi cần ghi nhớ thông tin trình duyệt web và máy
                        tính của bạn để có thể nhận dạng máy tính hoặc trình
                        duyệt đó khi bạn thử đăng nhập lần sau. Một số tính năng
                        của trình duyệt web ngăn chặn điều này. Nếu bật chế độ
                        lướt xem riêng tư hoặc thiết lập trình duyệt để xóa lịch
                        sử mỗi khi đóng, bạn có thể phải nhập mã bảo mật mỗi khi
                        đăng nhập. Tìm hiểu thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu trình duyệt web của bạn có tính năng lướt xem riêng
                        tư hoặc chế độ ẩn danh, việc sử dụng chúng để truy cập
                        Emso thường sẽ dẫn đến tình trạng này sau khi cửa sổ
                        trình duyệt đóng.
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
        id: 'create_donations1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Trợ giúp về mật khẩu',
        item_child: [
          {
            id: '4',
            title_child:
              'Không thể đặt lại mật khẩu do đã đạt đến giới hạn đặt lại mật khẩu',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong trường hợp không thể đặt lại mật khẩu do đạt đến
                        giới hạn đặt lại mật khẩu, bạn có thể kiểm tra thư mục
                        Spam hoặc Thư rác để tìm các email chứa liên kết đặt lại
                        mật khẩu.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để đảm bảo an toàn cho tài khoản của ban, Chúng tôi giới
                        hạn số lần nhất định mỗi ngày đối với yêu cầu đặt lại
                        mật khẩu. Khi đã số lần yêu cầu đặt lại mật khẩu của bạn
                        đạt đến giới hạn này, bạn phải chờ 24h sau mới có thể
                        đặt lại mật khẩu.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: nếu bạn vẫn gặp sự cố, chúng tôi có thể hỗ trợ
                        bạn khôi phục tài khoản.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Sự cố khi đặt lại mật khẩu Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Không nhận được email đặt lại mật khẩu',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đã yêu cầu mật khẩu mới nhưng chưa nhận được
                        email đặt lại mật khẩu:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kiểm tra thư mục spam hoặc thư rác trong những tài
                            khoản email liên kết với tài khoản Emso của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Thử đặt lại mật khẩu lần nữa.</Typography>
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
                text_bold: 'Nhìn thấy thông báo lỗi',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhìn thấy một trong những thông báo lỗi này khi
                        đặt lại mật khẩu, vui lòng thử các bước sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mã không hợp lệ: Sao chép toàn bộ mã số từ email bạn
                            nhận được và dán mã đó vào chỗ trống có tiêu đề Nhập
                            mã.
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
                        Liên kết không hợp lệ: Sao chép toàn bộ liên kết từ
                        email bạn nhận được và dán liên kết đó vào thanh tìm
                        kiếm của trình duyệt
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
              'Khôi phục tài khoản nếu bạn không thể truy cập email hoặc số di động trên tài khoản',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Cách lưu đơn đăng ký và đối tượng có thể gửi',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau đây là một số cách bạn có thể thử để vào lại tài
                        khoản và đặt lại mật khẩu.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Sử dụng email hoặc số điện thoại thay thế để đăng nhập
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn có thể vào lại tài khoản Emso của mình bằng cách sử
                        dụng email hoặc số điện thoại di động thay thế được liệt
                        kê trong tài khoản.
                      </Typography>
                    )
                  },

                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Nếu bạn không biết mình có thông tin thay thế nào:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy sử dụng máy tính hoặc điện thoại di động mà bạn
                            từng dùng để đăng nhập tài khoản Emso, đi đến
                            emso.com/login/identify và làm theo hướng dẫn.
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
                            Tìm hiểu cách đặt lại mật khẩu khi đã vào lại tài
                            khoản.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Kiểm tra xem số di động của bạn có đúng không
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy nhớ nhập toàn bộ số điện thoại di động của mình,
                            bao gồm cả mã quốc gia.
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
                            Bỏ mọi số 0 thừa, dấu cộng (+) hoặc ký tự đặc biệt
                            khác.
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
                        Thử lấy lại quyền truy cập vào tài khoản email
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Nếu đăng ký Emso bằng địa chỉ email nhưng không thể truy
                        cập vào tài khoản email đó nữa, bạn có thể thử liên hệ
                        với nhà cung cấp dịch vụ email để khôi phục tài khoản
                        email.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Để bắt đầu, tìm lựa chọn tương tự Bạn gặp sự cố đăng
                            nhập? hoặc Quên mật khẩu? trên màn hình đăng nhập
                            vào email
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
                            Nếu lấy lại được quyền truy cập vào email, bạn có
                            thể hoàn thành các bước đặt lại mật khẩu.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nguồn lực hữu ích khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tham khảo các bí quyết khắc phục sự cố khi đăng
                            nhập.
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
                            Tìm hiểu về việc bạn có thể làm nếu cho rằng tài
                            khoản của mình bị chiếm hoặc hack.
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
                            Tìm hiểu thêm về những gì bạn có thể làm nếu gặp sự
                            cố khi tìm tài khoản của mình bằng trang Tìm tài
                            khoản của bạn.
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
      },
      {
        id: 'nonprofit2',
        title_item: 'Nguồn lực khác',
        item_child: [
          {
            id: '1',
            title_child: 'Phương hướng giải quyết',
            item_textBold: [
              {
                id: '1',
                text_child: [
                  {
                    id: '1',
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn gặp sự cố khi đăng nhập tài khoản Emso của
                            mình, trước tiên, hãy tham khảo những bí quyết này.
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
                            Tìm hiểu thêm về những việc bạn có thể làm nếu cho
                            rằng tài khoản của mình bị hack.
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
                            Tìm hiểu thêm về những việc bạn có thể làm nếu không
                            đặt lại được mật khẩu do không thể truy cập vào địa
                            chỉ email hoặc số điện thoại của bạn.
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
                            Tìm hiểu về cách thiết lập tính năng xác thực 2 yếu
                            tố trên Emso. Cùng với mật khẩu, xác thực 2 yếu tố
                            là tính năng bảo mật để bảo vệ tài khoản Emso của
                            bạn.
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
                            Tìm hiểu thêm về cách bảo vệ tài khoản của bạn.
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
    id: 'post_identity_documents',
    title: 'Đăng nhập và mật khẩu',
    title_helper: 'Xác minh danh tính người dùng',
    list_item: [
      {
        id: 'fix_donations',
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
            title_child: 'Các loại giấy tờ tùy thân Emso chấp nhận',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu mất quyền truy cập tài khoản hoặc cần xác nhận tên
                        mình trên Emso, bạn có thể cần gửi cho chúng tôi bản sao
                        giấy tờ có tên mình. Bạn có một số lựa chọn khác nhau
                        bao gồm giấy tờ tùy thân có ảnh do chính phủ cấp, giấy
                        tờ nhận dạng từ các tổ chức phi chính phủ, giấy phép
                        hoặc chứng chỉ chính thức có tên bạn hoặc giấy tờ khác
                        như phiếu đăng ký tạp chí hoặc thư từ.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Có thể có yêu cầu đặc biệt về giấy tờ tùy thân trong một
                        số trường hợp, như ủy quyền cho nhà quảng cáo chạy quảng
                        cáo về vấn đề thời sự, bầu cử hoặc chính trị.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy nhớ chỉ gửi giấy tờ được yêu cầu. Việc gửi giấy tờ
                        không cần thiết có thể làm chậm quá trình xét duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Không che giấu thông tin trên giấy tờ tùy thân bằng
                        phương thức kỹ thuật số
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Để ngăn chặn việc sử dụng giấy tờ tùy thân giả và những
                        hành vi lạm dụng khác, chúng tôi không chấp nhận ảnh đã
                        qua chỉnh sửa kỹ thuật số nhằm che giấu thông tin.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể che đi các thông tin không cần thiết
                        trên giấy tờ tùy thân trước khi chụp ảnh giấy tờ.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Hãy nhớ chỉ gửi giấy tờ được yêu cầu. Việc gửi giấy tờ
                        không cần thiết có thể làm chậm quá trình xét duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Giấy tờ tùy thân do chính phủ cấp
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography>
                        Để xác nhận tên hoặc lấy lại quyền truy cập vào tài
                        khoản của mình, bạn có thể gửi cho chúng tôi 1 giấy tờ
                        tùy thân do chính phủ cấp.
                      </Typography>
                    )
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography>
                        Mọi giấy tờ tùy thân bạn gửi cho chúng tôi phải có:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tên và ngày sinh của bạn, hoặc
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Tên và ảnh của bạn.</Typography>,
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
                        Sau đây là một số ví dụ về giấy tờ tùy thân do chính phủ
                        cấp được chúng tôi chấp nhận:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Giấy phép lái xe</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Chứng minh nhân dân</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Hộ chiếu</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Giấy khai sinh</Typography>,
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
            title_child: 'Cách tải giấy tờ tùy thân lên Emso',
            box_child: (
              <Typography>
                Hãy nhớ chỉ gửi giấy tờ được yêu cầu. Việc gửi giấy tờ không cần
                thiết có thể làm chậm quá trình xét duyệt.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tải giấy tờ tùy thân lên
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Dùng camera hoặc thiết bị di động chụp ảnh cận cảnh
                            giấy tờ tùy thân của bạn trong phòng có đủ ánh sáng.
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
                            Lưu ảnh vào thiết bị di động hoặc máy tính.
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
                            Làm theo hướng dẫn trên màn hình để tải giấy tờ tùy
                            thân của bạn lên.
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
            title_child:
              'Lý do Emso có thể yêu cầu bạn tải giấy tờ tùy thân lên',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có vài lý do khiến bạn phải gửi bản sao giấy tờ tùy thân
                        lên Emso. Ví dụ như:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xác nhận rằng tài khoản mà bạn đang truy cập thuộc
                            về bạn: Vấn đề bảo mật của bạn rất quan trọng với
                            chúng tôi. Chúng tôi yêu cầu giấy tờ tùy thân để
                            ngoài bạn ra, không ai có thể đăng nhập được vào tài
                            khoản của bạn.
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
                            Xác minh danh tính của bạn trong trường hợp bạn sử
                            dụng các công cụ của Nền tảng như Gọi vốn, Tuyển
                            dụng, Không gian học tập,…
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
                        Chúng tôi cũng có thể yêu cầu mọi người xác nhận danh
                        tính của mình nhằm góp phần ngăn chặn hành vi lạm dụng
                        như lừa đảo, gian lận và ảnh hưởng chính trị từ nước
                        ngoài.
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
              'Những gì sẽ diễn ra với giấy tờ tùy thân của bạn sau khi gửi cho Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau khi bạn gửi bản sao giấy tờ tùy thân cho chúng tôi,
                        tài liệu này sẽ được mã hóa và lưu trữ an toàn. Giấy tờ
                        tùy thân của bạn sẽ không hiển thị trên trang cá nhân
                        của bạn cho bạn bè hay những người khác trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để đảm bảo giấy tờ tùy thân dùng cho việc xác nhận danh
                        tính là giấy tờ thật, chúng tôi sử dụng cả hệ thống xét
                        duyệt thủ công và tự động. Chúng tôi cũng có thể hợp tác
                        với các nhà cung cấp dịch vụ đáng tin cậy để xác nhận
                        danh tính của bạn. Mục đích là để phát hiện và ngăn chặn
                        các nguy cơ như mạo danh hoặc đánh cắp danh tính, qua đó
                        giữ an toàn cho bạn và cộng đồng Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Để cải thiện hệ thống phát hiện giấy tờ tùy thân giả và
                        hành vi lạm dụng liên quan, chúng tôi có thể lưu trữ an
                        toàn giấy tờ tùy thân của bạn trong vòng tối đa 1 năm.
                        Chúng tôi sẽ luôn thông báo lập tức cho bạn nếu thực
                        hiện điều này. Bạn có thể thay đổi bất cứ lúc nào tại
                        phần Cài đặt xác nhận danh tính.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu bạn đang tải giấy tờ tùy thân lên để được cho phép
                        chạy quảng cáo về vấn đề xã hội, bầu cử hoặc chính trị,
                        chúng tôi có thể lưu trữ tên, ngày sinh, ngày hết hạn
                        giấy tờ tùy thân của bạn lâu hơn một năm. Đây là vì các
                        lý do pháp lý và có mục đích đảm bảo quảng cáo trên Emso
                        được an toàn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Khi bạn chụp ảnh giấy tờ tùy thân, ảnh này có thể được
                        lưu trữ trên thiết bị của bạn. Vì lý do an toàn, bạn nên
                        xóa ảnh này khỏi thư viện ảnh của thiết bị sau khi hoàn
                        tất quá trình tải giấy tờ tùy thân lên.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về các loại giấy tờ tùy thân chúng tôi
                        chấp nhận và cách gửi giấy tờ tùy thân của bạn cho Emso.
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
