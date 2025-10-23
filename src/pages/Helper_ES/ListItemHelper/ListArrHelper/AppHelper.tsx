import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AppHelper = [
  {
    id: 'control_app',
    title: 'Ứng dụng',
    title_helper: 'Quản lý ứng dụng của bạn',
    list_item: [
      {
        id: 'control_app',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thêm và xóa ứng dụng',
        item_child: [
          {
            id: '1',
            title_child: 'Tìm và chơi game trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách tìm và chơi game trên Emso:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Chơi game ở menu bên trái.
                            (Lưu ý: Nếu bạn không thấy Chơi game, hãy nhấp vào
                            Xem thêm.)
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
                            Nhập tên game trong thanh tìm kiếm.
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
                            Sau khi tìm thấy game bạn muốn chơi, nhấp vào Chơi
                            game.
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
                        Trước khi bắt đầu chơi game, bạn có thể xem chi tiết về
                        thông tin bạn sẽ chia sẻ với game và những ai trên Emso
                        có thể thấy là bạn đang chơi game đó. Nhấp vào Chỉnh sửa
                        quyền này để điều chỉnh những cài đặt này.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tìm ứng dụng và game bạn đã thêm vào Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Xem và quản lý ứng dụng cũng như game bạn đã thêm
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                        Tìm hiểu thêm về việc điều chỉnh phần cài đặt quyền
                        riêng tư hoặc gỡ ứng dụng hoặc game bạn đã thêm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Gỡ ứng dụng hoặc game bạn đã thêm vào Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Gỡ ứng dụng hoặc game bạn đã thêm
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Đi đến ứng dụng hoặc game bạn muốn gỡ, rồi nhấp vào
                            Gỡ bên cạnh tên của ứng dụng hoặc game đó.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Bạn có thể chọn:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChild: (
                              <Typography>
                                Cho phép Emso thông báo với [ứng dụng hoặc game]
                                rằng bạn đã gỡ kết nối đăng nhập. Họ có thể sẽ
                                hướng dẫn bạn đăng nhập bằng cách khác.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Nhấp vào Gỡ một lần nữa để xác nhận.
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
                        Nếu đã kết nối tài khoản với ứng dụng hoặc game (như
                        chương trình khách hàng thân thiết hoặc gói đăng ký tin
                        tức), bạn có thể chọn gỡ riêng từng kết nối. Nhấp vào Gỡ
                        bên cạnh tài khoản đã kết nối để gỡ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Sau khi bị gỡ, ứng dụng hoặc game sẽ không còn đăng lên
                        dòng thời gian của bạn nữa. Nếu vẫn thấy bài viết trước
                        đây, bạn có thể gỡ bài viết đó.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Ứng dụng hoặc game có thể đã lưu trữ thông tin từ
                        lúc bạn sử dụng. Tuy nhiên, bạn có thể liên hệ với nhà
                        phát triển để yêu cầu họ xóa mọi thông tin nếu còn.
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
              'Cách kiểm soát quyền khi tạo tài khoản cho ứng dụng hoặc game bằng Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi tạo tài khoản cho ứng dụng hoặc game bằng Emso, bạn
                        có thể cấp cho ứng dụng/game đó quyền chia sẻ hoạt động
                        hoặc thông tin cá nhân của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách kiểm soát quyền của ứng dụng hoặc game khi đăng ký:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trước khi nhấp vào Chơi ngay hoặc Gửi đến di động,
                            hãy nhấp vào Xem lại thông tin bạn cung cấp bên dưới
                            thông tin mà ứng dụng sẽ nhận được.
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
                            Chọn thông tin bạn muốn chia sẻ (ví dụ: danh sách
                            bạn bè, ngày sinh)
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Tiếp tục đăng ký.</Typography>,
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
                        Lưu ý rằng bạn có thể chỉnh sửa cài đặt quyền riêng tư
                        của bạn cho ứng dụng hoặc game bất cứ lúc nào.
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
              'Tắt tiện ích tích hợp ứng dụng, game và trang web với Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn tắt tiện ích tích hợp ứng dụng, game và trang
                        web với Emso thì các ứng dụng hoặc game mà bạn đã kết
                        nối với tài khoản Emso của mình cũng sẽ bị gỡ. Bạn có
                        thể đã kết nối ứng dụng hoặc game với tài khoản của mình
                        bằng cách đăng nhập vào ứng dụng/game đó thông qua Emso
                        hoặc liên kết tài khoản của bạn trong ứng dụng/game đó
                        với Emso (ví dụ: chương trình khách hàng thân thiết hoặc
                        gói đăng ký tin tức).
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi tắt tiện ích tích hợp ứng dụng, game và trang web
                        với Emso, bạn sẽ không đăng nhập được vào ứng dụng, game
                        và trang web đó thông qua Emso. Bạn cũng sẽ không thể
                        kết nối tài khoản của mình trong các ứng dụng và trang
                        web khác với Emso. Bạn cũng có thể mất thông tin (ví dụ:
                        địa điểm yêu thích, điểm cao) mà không khôi phục được.
                        Ngoài ra, bài viết do ứng dụng hoặc game đăng trên dòng
                        thời gian của bạn có thể sẽ bị gỡ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Tắt tiện ích tích hợp ứng dụng, game và trang web với
                        Emso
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Cuộn xuống phần Tùy chọn, bên cạnh mục Ứng dụng,
                            trang web và game, nhấp vào Tắt.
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
      },
      {
        id: 'app1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Liên hệ nhà phát triển',
        item_child: [
          {
            id: '6',
            title_child:
              'Liên hệ với nhà phát triển ứng dụng hoặc trò chơi trên Emso',
            box_child: (
              <Typography>
                Lưu ý rằng một số nhà phát triển có thể đưa bạn đến thông tin
                trợ giúp của riêng họ.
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
                        Ứng dụng và trò chơi được nhà phát triển bên ngoài Emso
                        quản lý. Nếu bạn cần trợ giúp về ứng dụng hoặc trò chơi,
                        hãy liên hệ với nhà phát triển.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách liên hệ với nhà phát triển ứng dụng hoặc trò chơi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Mở ứng dụng hoặc trò chơi.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào Báo cáo/Liên hệ ở góc dưới cùng bên phải.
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
                        Lưu ý rằng bạn có thể phải cung cấp ID người dùng để nhà
                        phát triển giải quyết sự cố. Tìm hiểu thêm về cách tìm
                        ID người dùng.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu bạn còn có thắc mắc hoặc quan ngại về cách liên hệ
                        với nhà phát triển, hãy cho chúng tôi biết.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Tìm ID người dùng cho ứng dụng và game trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi liên hệ với nhà phát triển ứng dụng hoặc game, bạn
                        có thể phải cung cấp ID người dùng để họ giải đáp thắc
                        mắc hoặc quan ngại của bạn tốt hơn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tìm ID người dùng của bạn cho ứng dụng hoặc game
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Nhấp vào Xem và chỉnh sửa bên cạnh ứng dụng hoặc
                            game.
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
                            Cuộn xuống cuối trang. Bạn có thể tìm thấy và sao
                            chép ID người dùng của mình trong phần này.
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
            id: '8',
            title_child:
              'Tôi có thể tìm Trang Emso của ứng dụng hoặc game ở đâu?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể Thích Trang của ứng dụng hoặc game để xem bài
                        viết mới nhất của Trang đó trong Bảng tin của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để tìm Trang của ứng dụng hoặc game, hãy tìm kiếm ứng
                        dụng hoặc game rồi nhấp vào kết quả thể hiện số người
                        thích Trang này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Để tìm Trang của ứng dụng hoặc game, hãy tìm kiếm ứng
                        dụng hoặc game rồi nhấp vào kết quả thể hiện số người
                        thích Trang này.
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
        id: 'app2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông báo',
        item_child: [
          {
            id: '9',
            title_child:
              'Bật hoặc tắt thông báo về ứng dụng hoặc game trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Bật hoặc tắt thông báo về ứng dụng hoặc game
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ứng dụng và trang web</strong> ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Cuộn xuống <strong>Tùy chọn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Bên cạnh <strong>Thông báo về game và ứng dụng</strong>,
                        nhấp vào <strong>Bật</strong> hoặc <strong>Tắt</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu người bạn nào đó gửi cho bạn quá nhiều lời mời cài đặt
                    ứng dụng hoặc tham gia game, bạn có thể đi đến{' '}
                    <Link>cài đặt chặn</Link> và nhập tên người đó vào phần{' '}
                    <strong>Chặn lời mời cài đặt ứng dụng</strong>. Tìm hiểu
                    thêm về <Link>cách điều chỉnh thông báo</Link>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Gỡ bài viết do ứng dụng đăng mà bạn không muốn mọi người thấy trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong nhật ký hoạt động của mình, bạn có thể xem tất cả
                        các bài viết do ứng dụng đăng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Gỡ bài viết do ứng dụng đăng khỏi dòng thời gian và nhật
                        ký hoạt động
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            dưới cùng bên phải ảnh bìa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Nhật ký hoạt động.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào Bài viết của bạn ở menu bên trái, rồi nhấp
                            vào Bài viết từ ứng dụng khác.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh bài viết do ứng dụng đăng mà bạn muốn gỡ.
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
                            Chọn Xóa và nhấp lại vào Xóa để xác nhận.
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
            id: '11',
            title_child:
              'Kiểm soát xem ứng dụng có thể thay mặt bạn đăng bài viết lên Emso không',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn cấp cho ứng dụng quyền chia sẻ hoạt động của bạn
                        trên Emso, ứng dụng đó có thể đăng bài viết trên Bảng
                        feed, dòng thời gian, Trang hoặc nhóm.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kiểm soát xem ứng dụng có thể đăng bài viết bằng trang
                        cá nhân của bạn không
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Nhấp vào Xem và chỉnh sửa bên cạnh ứng dụng và cuộn
                            xuống phần quyền mà bạn muốn quản lý.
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
                            Nhấp vào Gỡ, rồi nhấp vào Gỡ một lần nữa để xác
                            nhận.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể không nhìn thấy các quyền như Đăng hoặc Đăng
                        nội dung lên nhóm thay mặt bạn đối với mọi ứng dụng. Khi
                        đó, ứng dụng không thể thay mặt bạn đăng bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý: Bạn có thể không nhìn thấy lựa chọn này đối với
                        một số ứng dụng. Khi đó, ứng dụng không thể thay mặt bạn
                        đăng bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bạn bè trên Emso sử dụng cùng một ứng dụng có thể gắn
                        thẻ tôi vào các bài viết của họ trong ứng dụng không?
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bạn bè đang dùng cùng một ứng dụng với
                        bạn, họ có thể gắn thẻ bạn vào các bài viết trong ứng
                        dụng, ngay cả khi bạn chỉnh sửa những cài đặt này. Tuy
                        nhiên, bạn có thể gỡ những bài viết đó khỏi dòng thời
                        gian của mình. Tìm hiểu thêm về cách điều chỉnh ai có
                        thể xem hoạt động của bạn trong ứng dụng.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách chỉnh sửa cài đặt khác cho ứng dụng.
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
    id: 'privacy_app',
    title: 'Ứng dụng',
    title_helper: 'Quyền riêng tư và chế độ hiển thị của ứng dụng',
    list_item: [
      {
        id: 'control_event',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quyền riêng tư của ứng dụng',
        item_child: [
          {
            id: '1',
            title_child:
              'Cách quản lý phần cài đặt quyền riêng tư cho ứng dụng, trang web và game bạn đã đăng nhập hoặc kết nối trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ứng dụng, trang web và game bạn đã kết nối hoặc đăng
                        nhập với tài khoản Emso có thể được ghi nhận là đang
                        hoạt động, đã bị gỡ hoặc hết hạn trong tài khoản - tùy
                        vào tần suất sử dụng của bạn và trạng thái của ứng
                        dụng/trang web đó.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách xem phần cài đặt của ứng dụng, trang web và game mà
                        bạn đã đăng nhập bằng Emso:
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                        Tại đây, bạn có thể thấy ứng dụng, trang web và game
                        đang hoạt động, đã hết hạn hoặc đã bị gỡ khỏi tài khoản.
                        Bạn có thể cập nhật thông tin chia sẻ với những ứng dụng
                        và trang web này, những người có thể thấy bạn sử dụng
                        ứng dụng hoặc trang web và thông báo bạn nhận được.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách chỉnh sửa phần cài đặt và thông tin chia sẻ với ứng
                        dụng, trang web và game:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu ứng dụng, trang web hoặc game đang hoạt động:
                            Hãy cập nhật thông tin bạn đang chia sẻ, đối tượng
                            thấy được là bạn có dùng ứng dụng hoặc trang web đó
                            và loại thông báo bạn muốn nhận.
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
                            Nếu ứng dụng, trang web hoặc game đã hết hạn: Nhấp
                            vào Gia hạn nếu bạn muốn gia hạn quyền truy cập.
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
                        Để xem thông tin về ứng dụng, trang web hoặc game đã bị
                        gỡ khỏi tài khoản, nhấp vào Xem ứng dụng và trang web đã
                        gỡ.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách ngăn không cho ứng dụng, trang web hoặc game truy
                        cập thông tin của bạn:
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Nhấp vào Gỡ bên cạnh ứng dụng, trang web hoặc game
                            bạn muốn gỡ.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ứng dụng, trang web hoặc game có thể truy cập thông tin
                        gì trên Emso?
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Một số thông tin về bạn được lấy từ trang cá nhân công
                        khai hoặc thông tin bạn đã đặt chế độ công khai. Ứng
                        dụng, trang web hoặc game có thể truy cập thông tin công
                        khai này bất kỳ lúc nào. Đối với những thông tin khác
                        không công khai thì ứng dụng, trang web hoặc game chỉ có
                        thể truy cập nếu bạn chọn chia sẻ thông tin đó với ứng
                        dụng, trang web hoặc game khi đăng nhập bằng tài khoản
                        Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography>
                        Ứng dụng, trang web hoặc game có thể ở trạng thái:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đang hoạt động: Nếu bạn đã dùng ứng dụng, trang web
                            hoặc game của bên thứ ba trong vòng 90 ngày qua thì
                            bất cứ lúc nào ứng dụng, trang web hoặc game đó cũng
                            có quyền truy cập mọi thông tin trên Emso mà bạn đã
                            chia sẻ với họ.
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
                            Hết hạn: Nếu bạn không đăng nhập vào một ứng dụng,
                            trang web hoặc game nào đó bằng tài khoản Emso trong
                            90 ngày qua thì quyền truy cập của ứng dụng, trang
                            web hoặc game đó vào thông tin không công khai của
                            bạn sẽ tự động hết hạn. Ứng dụng, trang web hoặc
                            game có thể vẫn sẽ giữ các thông tin không công khai
                            đã thu thập khi còn ở trạng thái đang hoạt động. Có
                            một vài trường hợp ngoại lệ:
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
                                Chúng tôi chỉ có thể đặt trạng thái hết hạn cho
                                quyền truy cập vào những thông tin mà bạn có thể
                                chuyển sang chế độ không công khai trên tài
                                khoản Emso. Một số thông tin thuộc dạng luôn
                                công khai trên Emso như tên và ảnh đại diện vẫn
                                có thể được truy cập sau 90 ngày không hoạt
                                động. Đây là thông tin công khai với tất cả mọi
                                người. Ứng dụng, trang web hoặc game cũng có thể
                                truy cập thông tin này ngay cả khi bạn không
                                phải là người dùng đang hoạt động.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Một số ứng dụng và trang web có những quyền để
                                theo dõi hoặc quản lý thông tin về các sản phẩm
                                kinh doanh của Emso, chẳng hạn như Trang, nhóm,
                                quảng cáo và tin nhắn. Ứng dụng và trang web có
                                những quyền này được gọi là Tiện ích tích hợp
                                cho doanh nghiệp. Chúng tôi không đặt trạng thái
                                hết hạn sau 90 ngày không hoạt động trong trường
                                hợp này, vì có thể những ứng dụng và trang web
                                như vậy cần truy cập liên tục vào các sản phẩm
                                trên (ngay cả khi gần đây bạn không đăng nhập
                                vào ứng dụng/trang web đó).
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Đã gỡ: Khi bạn gỡ ứng dụng, trang web hoặc game hay
                            nhà phát triển ứng dụng ngừng cung cấp ứng dụng cho
                            bạn thì ứng dụng, trang web hoặc game đó chỉ có thể
                            truy cập thông tin công khai trên tài khoản Emso của
                            bạn. Lưu ý:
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
                                Ứng dụng, trang web hoặc game có thể lưu trữ
                                thông tin từ lúc bạn còn sử dụng.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Thao tác gỡ ứng dụng, trang web hoặc game chỉ
                                ngăn không cho ứng dụng, trang web hoặc game đó
                                tiếp tục truy cập thông tin không công khai của
                                bạn thông qua Emso.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: <Typography>Lưu ý:</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Nếu bạn bắt đầu sử dụng lại ứng dụng, trang web
                                hoặc game sau 90 ngày không hoạt động thì ứng
                                dụng, trang web hoặc game đó có thể hoạt động
                                trở lại và truy cập được vào thông tin không
                                công khai mà bạn đã chọn chia sẻ trước đó.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Ứng dụng, trang web hoặc game có thể yêu cầu bạn
                                cho phép để tiếp tục truy cập thông tin không
                                công khai sau khi quyền truy cập hết hạn. Bạn có
                                thể phê duyệt hoặc từ chối yêu cầu của ứng dụng,
                                trang web hoặc game một cách trực tiếp hoặc
                                thông qua việc cập nhật phần cài đặt Emso của
                                mình bất cứ lúc nào.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Không phải lúc nào chúng tôi cũng xác định được
                                là bạn đã ngừng sử dụng một ứng dụng, trang web
                                hoặc game trong 90 ngày. Do đó, đôi khi chúng
                                tôi có thể chặn quyền truy cập của ứng dụng,
                                trang web hoặc game vào thông tin không công
                                khai của bạn ngay cả khi bạn đã sử dụng trong
                                vòng 90 ngày trước đó.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography>
                        Hãy truy cập Trung tâm trợ giúp của Instagram để tìm
                        hiểu thêm về khoảng thời gian bao lâu thì ứng dụng và
                        trang web đã thêm có quyền truy cập vào thông tin của
                        bạn trên Instagram.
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
              'Thay đổi đối tượng có thể xem ứng dụng bạn dùng trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cài đặt về chế độ hiển thị ứng dụng sẽ kiểm soát việc
                        người nào trên Emso có thể biết bạn dùng một ứng dụng
                        nào đó.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Điều chỉnh đối tượng có thể xem hoạt động của bạn trong
                        ứng dụng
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
                            Nhấp vào Ứng dụng và trang web ở menu bên trái.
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
                            Đi đến ứng dụng mà bạn muốn điều chỉnh đối tượng có
                            thể xem hoạt động của mình, rồi nhấp vào Xem và
                            chỉnh sửa.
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
                            Bên cạnh Đã đăng nhập bằng Emso, nhấp vào Chỉ mình
                            tôi. Tùy vào cài đặt trước đó của bạn, nút này có
                            thể hiển thị đối tượng khác, như Công khai hoặc Bạn
                            bè.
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
                            Chọn đối tượng sẽ thấy được bạn có dùng ứng dụng
                            này: Công khai, Bạn bè, Chỉ mình tôi hoặc Tùy chỉnh.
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
                        Đối tượng bạn đã chọn có thể thấy thông tin sau đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tên của bạn trong danh sách những người dùng ứng
                            dụng.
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
                            Đăng trên Bảng feed, dòng thời gian của bạn, hay
                            trong nhóm về trải nghiệm của bạn trong ứng dụng (vi
                            dụ: khi nghe hay vừa chạy xong một album).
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
                        Lưu ý rằng cài đặt về chế độ hiển thị ứng dụng trên Emso
                        sẽ không kiểm soát việc người nào có thể xem hoạt động
                        của bạn trong chính ứng dụng này. Bạn có thể liên hệ nhà
                        phát triển ứng dụng hoặc trang web để biết thêm thông
                        tin.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách chỉnh sửa cài đặt khác cho các ứng dụng.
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
              'Tại sao ứng dụng cần truy cập thông tin của tôi trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Một số ứng dụng có thể yêu cầu bạn cung cấp thông tin
                        trước khi sử dụng. Có thể dùng thông tin này để thực
                        hiện những việc sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tạo tài khoản dễ dàng hơn để bạn có thể dùng ứng
                            dụng ngay.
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
                            Hỗ trợ bạn tìm bạn bè cũng sử dụng ứng dụng hoặc trò
                            chơi đó.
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
                            Làm cho ứng dụng trở nên phù hợp hoặc thú vị hơn với
                            bạn.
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
                            Hỗ trợ bạn chia sẻ nội dung với mọi người trên Emso
                            dễ dàng hơn.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ứng dụng có thể xem được thông tin nào trên Emso?
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng khi đăng nhập ứng dụng bằng Emso, bạn cũng
                        cho phép ứng dụng truy cập:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tên, tên người dùng và ID người dùng (số tài khoản)
                            của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Ảnh đại diện của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Mạng mà bạn đã kết nối.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Những thông tin khác mà bạn công khai trên trang cá
                            nhân Emso.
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
                        Bạn có thể chọn cung cấp cho ứng dụng thông tin khác để
                        cá nhân hóa trải nghiệm của mình. Thông tin này bao gồm
                        danh sách bạn bè, giới tính, độ tuổi và vùng ngôn ngữ.
                        Sau này, ứng dụng có thể yêu cầu thêm thông tin nếu bạn
                        sử dụng tính năng cần thông tin đó.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Làm cách nào để chỉnh sửa việc ứng dụng có thể xem thông
                        tin nào trên Emso?
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu cách chỉnh sửa quyền riêng tư và cài đặt
                            cho ứng dụng của bạn. Bạn cũng có thể tắt trạng thái
                            tích hợp ứng dụng với Emso.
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
                            Tìm hiểu thêm cách ứng dụng có thể sử dụng thông tin
                            về bạn trong Chính sách nền tảng của chúng tôi.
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
            id: '4',
            title_child:
              'Tại sao tôi không thể thấy một số bạn bè của mình trên Emso trong một ứng dụng?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn không thấy một số bạn bè của mình trên Emso trong
                        một ứng dụng do họ có thể đã:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chỉnh sửa cài đặt quyền riêng tư của ứng dụng đó.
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
                            Tắt tùy chọn tích hợp ứng dụng của Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chặn ứng dụng đó.</Typography>,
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
                        Nếu bạn muốn kiểm soát nội dung mình thấy trong Bảng
                        feed, hãy tìm hiểu cách điều chỉnh tùy chọn Bảng feed
                        hoặc xem và quản lý bài viết từ phần Yêu thích.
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
              'Tôi đang chia sẻ email nào với các ứng dụng trên Emso?',
            box_child: (
              <Typography>
                Nếu có người tự xóa mình khỏi sự kiện, bạn không thể thêm họ vào
                lại.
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
                        Nếu đồng ý chia sẻ email, bạn sẽ cho phép ứng dụng gửi
                        email đến địa chỉ email Emso chính của mình. Nếu bạn
                        thay đổi email này, ứng dụng sẽ tự động nhận email mới
                        của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Sau khi bạn chia sẻ email nhưng lại không muốn ứng dụng
                        gửi email cho mình nữa, bạn cần trực tiếp hủy đăng ký
                        bằng cách nhấp vào liên kết hủy đăng ký ở cuối email
                        nhận từ ứng dụng.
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
        id: 'control_event1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Chặn ứng dụng',
        item_child: [
          {
            id: '6',
            title_child: 'Chặn hoặc bỏ chặn ứng dụng hay game trên Emso',
            box_child: (
              <Typography>
                Bạn chỉ chặn hoặc bỏ chặn được ứng dụng hoặc game trên Emso khi
                dùng máy tính.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bị chặn, ứng dụng hoặc game sẽ không thể truy cập bất kỳ
                    thông tin nào của bạn trên Emso, cũng không thể gửi cho bạn
                    bất kỳ yêu cầu nào. Nếu bạn không muốn ứng dụng hoặc game
                    liên hệ với mình, hãy{' '}
                    <strong>tìm hiểu cách gỡ ứng dụng hoặc game đó</strong>.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Chặn ứng dụng hoặc game
                  </Typography>
                )
              },
              {
                id: '3',
                text: <Typography>Cách chặn ứng dụng hoặc game:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Quyền riêng tư </strong>ở menu bên
                        trái, rồi nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Trong phần <strong>Chặn ứng dụng</strong>, hãy nhấp vào{' '}
                        <strong>Chỉnh sửa</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm vào danh sách chặn</strong> và
                        nhập tên ứng dụng hoặc game bạn muốn chặn.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Để bỏ chặn ứng dụng hoặc game, hãy nhấp vào{' '}
                        <strong>Bỏ chặn</strong> bên cạnh tên ứng dụng hoặc game
                        đó.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Bỏ chặn ứng dụng hoặc game
                  </Typography>
                )
              },
              {
                id: '3',
                text: <Typography>Cách bỏ chặn ứng dụng hoặc game:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Quyền riêng tư </strong>ở menu bên
                        trái, rồi nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Trong phần <strong>Chặn ứng dụng</strong>, hãy nhấp vào{' '}
                        <strong>Chỉnh sửa</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xem danh sách chặn của bạn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bỏ chặn</strong> bên cạnh ứng dụng hoặc
                        game.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Lưu ý: Ứng dụng hoặc game có thể thu thập thông tin khi bạn
                    dùng ứng dụng hay game đó. Nếu bạn muốn xóa thông tin này,
                    hãy <Link>liên hệ với nhà phát triển</Link>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '7',
            title_child:
              'Làm cách nào để chặn lời mời cài đặt ứng dụng từ bạn bè trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để chặn mọi lời mời cài đặt ứng dụng từ một người bạn cụ
                        thể, hãy đăng nhập Emso trên máy tính:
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
                            Nhấp vào Chặn ở menu bên trái.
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
                            Cuộn xuống phần Chặn lời mời cài đặt ứng dụng và
                            nhập tên hoặc email của bạn bè mà bạn muốn dừng nhận
                            lời mời cài đặt ứng dụng từ người này.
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
                        Lưu ý: Bạn bè sẽ không được thông báo khi bạn chặn lời
                        mời cài đặt ứng dụng từ họ.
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
              'Nếu tôi chặn ai đó trên Emso thì họ còn tương tác với tôi trong ứng dụng được không?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nếu chặn ai đó trên Emso, bạn vẫn sẽ nhìn thấy nội dung
                    người đó tạo trong ứng dụng. Bạn và họ sẽ không tương tác
                    được với nhau trong ứng dụng đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý rằng các ứng dụng này được nhà phát triển bên ngoài
                    vận hành và không phải do Meta xây dựng. Nếu vẫn tương tác
                    được với người mà bạn đã chặn trên Emso trong ứng dụng bên
                    ngoài, hãy liên hệ với nhà phát triển ứng dụng.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Meta không chịu trách nhiệm về dịch vụ hỗ trợ do nhà phát
                    triển cung cấp nhưng chúng tôi luôn nỗ lực để đảm bảo rằng
                    tất cả các nhà phát triển bên ngoài đều tuân thủ Điều khoản
                    dịch vụ. Nếu nhà phát triển không trả lời câu hỏi của bạn,
                    hãy báo cáo ứng dụng.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Những gì sẽ xảy ra khi bạn chặn hoặc gỡ ứng dụng/game trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn <Link>chặn</Link> hoặc <Link>gỡ</Link> ứng
                        dụng/game khỏi Trung tâm ứng dụng hay phần{' '}
                        <Link>cài đặt ứng dụng</Link>, ứng dụng/game này sẽ
                        không thể truy cập bất kỳ thông tin nào về bạn nữa.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tuy nhiên, nếu được bạn chia sẻ địa chỉ email, ứng dụng
                        hoặc game đó vẫn có thể gửi email đến địa chỉ này. Để
                        không phải nhận những email này nữa, hãy nhấp vào liên
                        kết hủy đăng ký trong email mà họ gửi đến (thường nằm ở
                        cuối email).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Ứng dụng hoặc game có thể lưu thông tin từ lúc
                        được bạn sử dụng. Bạn có thể{' '}
                        <Link>liên hệ trực tiếp với nhà phát triển</Link> để yêu
                        cầu họ xóa mọi thông tin nếu còn.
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
        id: 'privacy_app1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Chặn ứng dụng',
        item_child: [
          {
            id: '10',
            title_child: 'Báo cáo ứng dụng hoặc game trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Đóng góp ý kiến hoặc báo cáo ứng dụng/game
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ứng dụng và trang web</strong> ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xem và chỉnh sửa</strong> bên cạnh ứng
                        dụng hoặc game bạn muốn báo cáo
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Cuộn xuống dưới cùng và nhấp vào{' '}
                        <strong>Báo cáo ứng dụng này</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Chọn vấn đề, rồi nhấp vào <strong>Xong</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tìm hiểu cách <Link>chặn</Link> hoặc <Link>gỡ</Link> ứng
                    dụng hoặc game.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '11',
            title_child:
              'Tôi nên làm gì nếu bị ai đó quấy rối trong ứng dụng kết nối với Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tuy Meta không kiểm soát dịch vụ hỗ trợ do các nhà phát
                        triển ứng dụng cung cấp nhưng chúng tôi luôn cố gắng đảm
                        bảo tất cả các nhà phát triển bên ngoài đều tuân thủ
                        chính sách của chúng tôi. Vui lòng báo cáo trực tiếp cho
                        nhà phát triển ứng dụng về sự cố. Nếu bạn không nhận
                        được phản hồi thỏa đáng, vui lòng báo cáo ứng dụng cho
                        chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn nên chặn ứng dụng và người đang quấy rối bạn. Hành
                        động này sẽ ngăn không cho họ xem thông tin của bạn hoặc
                        liên hệ với bạn bằng bất kỳ cách nào trên Emso. Họ sẽ
                        không được thông báo cho biết bạn đã chặn họ.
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
