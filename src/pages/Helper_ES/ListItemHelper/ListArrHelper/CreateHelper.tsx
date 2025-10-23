import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const CreateHelper = [
  {
    id: 'create_account',
    title: '',
    title_helper: 'Cách tạo tài khoản',
    list_item: [
      {
        id: 'create',
        title_item: 'Tạo tài khoản',
        item_child: [
          {
            id: '1',
            title_child: 'Tạo tài khoản Emso',
            box_child: (
              <Typography>
                Lưu ý: Bạn phải từ 13 tuổi trở lên thì mới tạo được tài khoản
                Emso.
              </Typography>
            ),
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Tạo tài khoản Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Người dùng truy cập{' '}
                        <a
                          style={{ color: '#7165E0' }}
                          href="https:////emso.vn/login"
                        >
                          https://emso.vn/login
                        </a>{' '}
                        và nhấp chọn <strong>Đăng nhập tài khoản bằng Google</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nếu bạn dùng App, bạn có thể bấm vào <strong>Đăng nhập bằng Google</strong>. hoặc <strong>Đăng nhập bằng Apple</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Đổi lại mật khẩu trong Form yêu cầu đổi mật khẩu lần đầu nhằm bảo mật hơn tài khoản của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Để hoàn tất quá trình tạo tài khoản, bạn cần xác nhận
                        bằng email của mình.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Nếu bạn gặp sự cố khi đăng ký, đăng nhập lần đầu
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nếu bạn gặp sự cố về mật khẩu, hãy tìm hiểu{' '}
                        <strong> cách đặt lại mật khẩu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nếu bạn vẫn không thể đăng nhập, hãy tìm hiểu{' '}
                        <strong> các cách khôi phục tài khoản</strong>.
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
              'Tại sao chúng tôi lại đề nghị thêm số điện thoại di động vào tài khoản?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        <strong>
                          Chúng tôi có thể sử dụng số điện thoại di động của bạn
                          cho các mục đích như:
                        </strong>
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                               <strong>Giúp bạn đăng nhập</strong> Nếu quên mật khẩu,
                            bạn cần có số di động hoặc địa chỉ email đã cập nhật
                            để đặt lại.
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
                               <strong>Giúp bạn mua sắm</strong> Nếu trong trường hợp bạn mua sắm trên EMSO, bạn cần có số điện thoại để người bán hàng hoặc đơn vị vận chuyển có thể liên hệ.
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
                            Giữ an toàn cho tài khoản của bạn bằng cách chọn các
                            tính năng như 
                            <strong>cảnh báo qua email hoặc tin nhắn văn bản về những
                            lần đăng nhập không nhận ra</strong> 
                            hoặc
                            <strong>xác thực 2 yếu tố.</strong> 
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
                        Tìm hiểu thêm về cách chúng tôi sử dụng số điện thoại
                        hoặc địa chỉ email của bạn trong
                        <strong> Chính sách quyền riêng tư</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        <strong> Lưu ý:</strong> Sau khi xác nhận số điện thoại,
                        bạn có thể điều chỉnh <strong> cài đặt thông báo</strong>
                        . Bạn cũng có thể <strong> gỡ số điện thoại di động</strong>
                        khỏi tài khoản của mình bất cứ lúc nào.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Tạo mật khẩu Emso mạnh',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        <strong>Khi tạo mật khẩu mới, hãy lưu ý:</strong>
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mật khẩu nên dễ nhớ với bạn nhưng khó đoán với người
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
                    id: '2',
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
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể tìm hiểu
                        <strong> những gì nên làm nếu cho rằng tài khoản của mình đã bị
                        hack.</strong>
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Tên bị từ chối khi tạo tài khoản Emso',

            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Chúng tôi yêu cầu mọi người sử dụng tên thường gọi trên{' '}
                    <Link>tài khoản Emso</Link> của họ để bạn luôn biết mình
                    đang kết nối với ai. Chúng tôi chặn việc sử dụng một số tên
                    nhất định để ngăn mọi người tạo tài khoản giả mạo hoặc có
                    dụng ý xấu. Chúng tôi rất lấy làm tiếc nếu tên bạn bị chặn
                    do nhầm lẫn.
                  </Typography>
                )
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Nếu bạn đang tiến hành tạo tài khoản cá nhân:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Hãy đảm bảo tên bạn tuân thủ <Link>các nguyên tắc</Link>{' '}
                        của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Thử đăng ký lại trên <Link>emso.vn</Link>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nếu bạn vẫn gặp sự cố khi đăng ký hoặc cho rằng tên mình
                        bị từ chối do nhầm lẫn, hãy cho chúng tôi biết
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Nếu bạn đang tạo tài khoản để quảng cáo doanh nghiệp, sản
                    phẩm, tổ chức hoặc ý tưởng, hãy tạo Trang Emso. Tìm hiểu
                    thêm về <strong> Trang EMSO</strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: '6',
            title_child:
              'Điểm khác biệt giữa tài khoản và trang cá nhân trên Emso.',
            box_child: (
              <Typography>
                Trung tâm tài khoản hiện không hỗ trợ trang cá nhân Emso phụ.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: 'Tài khoản Emso của bạn',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn phải tạo tài khoản Emso thì mới dùng được Emso. Tài
                        khoản là nơi để bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhập thông tin về bản thân như
                            <strong> tên thường gọi </strong>, email, số điện thoại di
                            động, ngày sinh và giới tính. Bạn có thể phải xác
                            nhận rằng đây là tên gọi thường ngày của mình.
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
                            Tạo mật khẩu để đăng nhập tài khoản và truy cập
                            trang cá nhân chính của bạn.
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
                text_bold: 'Trang cá nhân chính của bạn',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang cá nhân chính là trang cá nhân bạn tạo khi đăng ký
                        tài khoản Emso. Bạn phải có trang cá nhân chính và chỉ
                        có thể xóa trang cá nhân chính nếu xóa tài khoản Emso.
                        Trang cá nhân chính phải đang hoạt động thì bạn mới có
                        thể tạo và sử dụng trang cá nhân Emso bổ sung.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trang cá nhân này đại diện cho bạn trên Emso và là nơi
                        bạn có thể chia sẻ thông tin về chính mình (ví dụ: sở
                        thích, ảnh, video, thành phố hiện tại và quê quán). Đây
                        cũng là nơi bạn sẽ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Sử dụng tên thường gọi</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Cập nhật số di động.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Quản lý một số phần cài đặt như <strong>mọi người có thể tìm và liên hệ với bạn bằng thông
                            tin liên hệ của bạn như thế nào</strong>.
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
                            Truy cập Trang mà bạn quản lý với vai trò quản trị
                            viên.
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
                            Quản lý các phần cài đặt tài khoản của bạn, chẳng
                            hạn như:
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
                                <strong>Thông tin tài khoản:</strong> Thông tin
                                liên hệ, tiêu chí về ngôn ngữ, thông tin thanh
                                toán và thông tin chung khác về tài khoản của
                                bạn.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Bảo mật:</strong> Thông tin đăng nhập,
                                ứng dụng và trang web được kết nối với tài khoản
                                của bạn.
                              </Typography>
                            )
                          },
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Xóa hoặc vô hiệu hóa tài khoản Emso của bạn. Thao
                            tác xóa hoặc vô hiệu hóa tài khoản cũng sẽ xóa hoặc{' '}
                            <Link>vô hiệu hóa</Link> tất cả các trang cá nhân mà
                            tài khoản đó quản lý. Tìm hiểu thêm về việc vô hiệu
                            hóa hoặc <Link>xóa tài khoản</Link>.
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
        id: 'confirm',
        title_item: 'Xác nhận tài khoản',
        item_child: [
          {
            id: 'confirm_1',
            title_child:
              'Hoàn tất quá trình tạo tài khoản Emso và xác nhận email hoặc số di động',

            item_title: [
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Để hoàn tất quá trình tạo tài khoản, bạn cần xác nhận rằng
                    bạn sở hữu email hoặc số điện thoại di động dùng để tạo tài
                    khoản:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Để xác nhận email, hãy nhập mã bạn nhận được qua
                        email mà bạn nhận được khi tạo tài khoản. Hãy kiểm tra hòm thư rác nếu bạn không thấy email đến.
                      </Typography>
                    )
                  },
                ]
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Khi bạn xác nhận email hoặc số di động, chúng tôi biết mình
                    gửi thông tin tài khoản đến đúng chỗ.
                  </Typography>
                )
              },
              {
                id: 'item_four',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Hãy xác nhận email hoặc số di động
                    của bạn sớm nhất có thể. Bạn có thể không sử dụng được tài
                    khoản của mình khi chưa xác nhận email hoặc số di động. Nếu
                    bạn không xác nhận, tài khoản có thể bị xóa sau một năm
                    không hoạt động.
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'confirm_3',
            title_child: 'Tìm email xác nhận đăng ký Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn tạo tài khoản Emso bằng email, chúng tôi sẽ gửi
                        liên kết xác nhận đến email đó. Nếu bạn không tìm thấy
                        email xác nhận:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy kiểm tra thư mục thư rác. Nếu bạn dùng Gmail,
                            hãy kiểm tra email thuộc hạng mục{' '}
                            <strong>Xã hội</strong>.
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
                            Đảm bảo rằng bạn đã nhập đúng email. Nếu nhập sai
                            email, bạn có thể <Link>thay đổi</Link> và gửi lại
                            email.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                    ]
                  },
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
