import { Box, Link, Typography } from '@mui/material';import React from 'react';

export const AppMobile = [
  {
    id: 'app_mobile_android',
    title: 'Ứng dụng Emso trên di động',
    title_helper: 'Ứng dụng Android',
    list_item: [
      {
        id: 'control_app',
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
              'Làm cách nào để tìm phiên bản mới nhất của ứng dụng Emso và nâng cấp?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm thấy các phiên bản mới nhất của ứng dụng
                        Emso bằng cách truy cập trang Emso dành cho di động hoặc
                        truy cập cửa hàng ứng dụng của điện thoại (ví dụ: App
                        Store, Google Play). Từ đây, bạn có thể xem có gì mới
                        với ứng dụng và cài đặt phiên bản mới nhất.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Ứng dụng Emso hỗ trợ những hệ điều hành nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ứng dụng Emso dành cho Android, iPhone và iPad hỗ trợ
                        các hệ điều hành sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Android: 6.0 trở lên</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>iPhone: iOS 13.4 trở lên</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>iPad: iOS 13.4 trở lên</Typography>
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
                        Nếu hệ điều hành của bạn được hỗ trợ, bạn có thể thường
                        xuyên nhận được các bản cập nhật cho ứng dụng Emso và
                        truy cập các tính năng mới ngay khi ra mắt. Để có trải
                        nghiệm tốt nhất, bạn nên cập nhật thiết bị của mình lên
                        hệ điều hành mới nhất hiện nay.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold:
                  'Điều gì xảy ra khi hệ điều hành của tôi không được hỗ trợ nữa?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi chúng tôi ngừng hỗ trợ một hệ điều hành nào đó, bạn
                        vẫn có thể sử dụng ứng dụng Emso nhưng sẽ không nhận
                        được bản cập nhật nào nữa và sẽ không thể truy cập các
                        tính năng mới của chúng tôi.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Một thời gian sau, bạn có thể nhận thấy ứng dụng hoạt
                        động chậm cũng như các vấn đề khác do Emso ra mắt tính
                        năng mới và thực hiện một số thay đổi. Bạn sẽ không thể
                        cập nhật ứng dụng để khắc phục những vấn đề này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn nên sử dụng thiết bị có hệ điều hành được hỗ trợ để
                        có trải nghiệm tốt nhất khi sử dụng Emso.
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
                            Thông báo đẩy: gửi đến khi bạn không sử dụng Emso
                            (ví dụ: trên màn hình khóa của thiết bị).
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
                            Thông báo trong ứng dụng: gửi đến khi bạn đang sử
                            dụng Emso. Những thông báo này hiển thị dưới dạng
                            con số trên Thông báo trong phần điều hướng của Emso
                            hoặc trên ứng dụng Emso của điện thoại. Bạn không
                            thể tắt hoàn toàn thông báo trong ứng dụng, nhưng có
                            thể chọn nội dung thông báo.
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
                id: '2',
                text_bold: 'Điều chỉnh thông báo đẩy',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách điều chỉnh nội dung thông báo đẩy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấn vào{' '}
                            <i className="fa-regular fa-bars"></i>.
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
                            Trên Bảng feed, nhấn vào{' '}
                            <i className="fa-regular fa-bars"></i>.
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
              }
            ]
          },
          {
            id: '4',
            title_child:
              'Tôi gặp sự cố khi cài đặt phiên bản mới nhất của ứng dụng Emso dành cho Android.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi cài đặt phiên bản mới nhất của ứng
                        dụng Emso dành cho Android, hãy thử những mẹo khắc phục
                        sự cố sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kiểm tra dung lượng trống trên điện thoại hoặc máy
                            tính bảng của bạn:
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
                            Hủy và khởi động lại quá trình tải xuống.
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
                            Đăng xuất Emso, rồi thử tải xuống lại.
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
                            Xem lại các mẹo khắc phục sự cố tải xuống của
                            Google.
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
                            Gỡ cài đặt ứng dụng Emso, khởi động lại điện thoại
                            rồi cài đặt lại ứng dụng Emso từ Cửa hàng Google
                            Play.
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
            title_child:
              'Tại sao ứng dụng Emso yêu cầu quyền truy cập các tính năng trên Android của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn cài đặt ứng dụng Emso trên Android, điện thoại
                        hoặc máy tính bảng của bạn sẽ cho bạn biết rằng ứng dụng
                        đó yêu cầu quyền truy cập thông tin hoặc sử dụng các
                        tính năng từ Android của bạn. Hầu hết các ứng dụng đều
                        cần những quyền nhất định để chạy trên Android và chúng
                        tôi sử dụng những quyền này để chạy các tính năng trong
                        ứng dụng. Lưu ý rằng Android kiểm soát cách đặt tên các
                        quyền và cách đặt tên những quyền đó không nhất thiết
                        phản ánh cách ứng dụng Emso sử dụng chúng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Chúng tôi nhận ra rằng một số quyền trong những quyền
                        này nghe rất đáng sợ nên chúng tôi muốn cung cấp thêm
                        thông tin về cách chúng tôi sử dụng chúng. Bên dưới, bạn
                        sẽ tìm thấy danh sách một số quyền mà chúng tôi yêu cầu
                        cho ứng dụng Emso cũng như ví dụ về cách chúng tôi sử
                        dụng mỗi quyền đó. Lưu ý rằng danh sách này không bao
                        gồm tất cả những quyền Android mà chúng tôi yêu cầu hoặc
                        tất cả việc sử dụng những quyền đó của chúng tôi.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tôi gặp sự cố với ứng dụng Emso dành cho Android.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trước tiên, hãy nhớ cập nhật ứng dụng Emso dành cho
                        Android lên phiên bản mới nhất.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách cập nhật ứng dụng:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến Cửa hàng Play hoặc tải xuống phiên bản mới
                            nhất ngay từ Emso.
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
                            Tại đó, bạn có thể tải xuống phiên bản mới của ứng
                            dụng Emso mà mình chưa có.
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
                        Nếu bạn gặp sự cố khi tải ứng dụng xuống, hãy kiểm tra
                        kết nối Internet. Để có kết quả tốt nhất, hãy kết nối
                        với Wi-Fi trước khi tải xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu cách này không khắc phục được sự cố, hãy cho chúng
                        tôi biết.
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
              'Làm cách nào để gỡ cài đặt ứng dụng Emso khỏi điện thoại hoặc máy tính bảng của tôi?',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Android',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Để gỡ cài đặt ứng dụng Emso khỏi thiết bị Android của
                        bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi tới cài đặt của Android và mở trình quản lý ứng
                            dụng của bạn
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Nhấn vào Emso</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấn vào Gỡ cài đặt</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'iPhone và iPad',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Để gỡ cài đặt ứng dụng Emso khỏi iPhone hoặc iPad:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn và giữ biểu tượng ứng dụng
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhấn vào x xuất hiện</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Để xác nhận, nhấn vào Xóa</Typography>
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
            id: '10',
            title_child:
              'Làm cách nào để bật hoặc tắt tính năng tự động cập nhật ứng dụng Emso dành cho Android?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể đảm bảo mình luôn sử dụng phiên bản ứng dụng
                        Emso mới nhất bằng cách bật cập nhật tự động. Cách bật
                        hoặc tắt cập nhật tự động:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Mở ứng dụng Cửa hàng Play.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấn vào góc trên cùng bên trái, rồi nhấn vào Cài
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
                            Nhấn vào Tự động cập nhật ứng dụng rồi chọn một
                            trong các lựa chọn sau:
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
                                Không tự động cập nhật ứng dụng.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Tự động cập nhật ứng dụng với mọi mạng. Có thể
                                áp dụng cước dữ liệu.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Chỉ tự động cập nhật ứng dụng qua Wi-Fi.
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
        ]
      }
    ]
  },
  {
    id: 'app_mobile_ios',
    title: 'Ứng dụng Emso trên di động',
    title_helper: 'Ứng dụng cho iPhone và iPad',
    list_item: [
      {
        id: 'control_event',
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
              'Tôi đã cố tải xuống ứng dụng Emso dành cho iPhone hoặc iPad nhưng không được.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi tải xuống ứng dụng Emso dành cho
                        iPhone hoặc iPad, hãy thử các mẹo khắc phục sự cố sau
                        đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kiểm tra dung lượng trống trên điện thoại hoặc máy
                            tính bảng của bạn.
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
                        Nếu còn dưới 100 MB, bạn có thể gỡ cài đặt một số ứng
                        dụng để có thêm dung lượng, rồi thử tải xuống lại.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kiểm tra kết nối Internet của bạn. Để có kết quả tốt
                            nhất, hãy kết nối với Wi-Fi và thử tải xuống lần
                            nữa.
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
                            Hủy và khởi động lại quá trình tải xuống.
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
                            Đăng xuất Emso, rồi thử tải xuống lại.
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
                            Xem lại các mẹo khắc phục sự cố tải xuống của Apple.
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
                            Gỡ cài đặt ứng dụng Emso của bạn, khởi động lại điện
                            thoại rồi cài đặt lại ứng dụng Emso từ App Store.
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
            title_child: 'Ứng dụng Emso hỗ trợ những hệ điều hành nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ứng dụng Emso dành cho Android, iPhone và iPad hỗ trợ
                        các hệ điều hành sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Android: 6.0 trở lên</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>iPhone: iOS 13.4 trở lên</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>iPad: iOS 13.4 trở lên</Typography>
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
                        Nếu hệ điều hành của bạn được hỗ trợ, bạn có thể thường
                        xuyên nhận được các bản cập nhật cho ứng dụng Emso và
                        truy cập các tính năng mới ngay khi ra mắt. Để có trải
                        nghiệm tốt nhất, bạn nên cập nhật thiết bị của mình lên
                        hệ điều hành mới nhất hiện nay.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold:
                  'Điều gì xảy ra khi hệ điều hành của tôi không được hỗ trợ nữa?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi chúng tôi ngừng hỗ trợ một hệ điều hành nào đó, bạn
                        vẫn có thể sử dụng ứng dụng Emso nhưng sẽ không nhận
                        được bản cập nhật nào nữa và sẽ không thể truy cập các
                        tính năng mới của chúng tôi.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Một thời gian sau, bạn có thể nhận thấy ứng dụng hoạt
                        động chậm cũng như các vấn đề khác do Emso ra mắt tính
                        năng mới và thực hiện một số thay đổi. Bạn sẽ không thể
                        cập nhật ứng dụng để khắc phục những vấn đề này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn nên sử dụng thiết bị có hệ điều hành được hỗ trợ để
                        có trải nghiệm tốt nhất khi sử dụng Emso.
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
              'Làm cách nào để tìm phiên bản mới nhất của ứng dụng Emso và nâng cấp?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm thấy các phiên bản mới nhất của ứng dụng
                        Emso bằng cách truy cập trang Emso dành cho di động hoặc
                        truy cập cửa hàng ứng dụng của điện thoại (ví dụ: App
                        Store, Google Play). Từ đây, bạn có thể xem có gì mới
                        với ứng dụng và cài đặt phiên bản mới nhất.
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
                            Thông báo đẩy: gửi đến khi bạn không sử dụng Emso
                            (ví dụ: trên màn hình khóa của thiết bị).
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
                            Thông báo trong ứng dụng: gửi đến khi bạn đang sử
                            dụng Emso. Những thông báo này hiển thị dưới dạng
                            con số trên Thông báo trong phần điều hướng của Emso
                            hoặc trên ứng dụng Emso của điện thoại. Bạn không
                            thể tắt hoàn toàn thông báo trong ứng dụng, nhưng có
                            thể chọn nội dung thông báo.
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
                id: '2',
                text_bold: 'Điều chỉnh thông báo đẩy',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách điều chỉnh nội dung thông báo đẩy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấn vào{' '}
                            <i className="fa-regular fa-bars"></i>.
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
                            Trên Bảng feed, nhấn vào{' '}
                            <i className="fa-regular fa-bars"></i>.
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
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Làm thế nào để đăng xuất khỏi ứng dụng Emso dành cho iPhone hoặc iPad?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách đăng xuất khỏi ứng dụng Emso dành cho iPhone:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn vào <i className="fa-regular fa-bars"></i> ở
                            dưới cùng bên phải Emso.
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
                            Cuộn xuống dưới cùng và nhấn vào Đăng xuất.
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
                        Để đăng xuất khỏi ứng dụng Emso dành cho iPad:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn vào <i className="fa-regular fa-bars"></i> ở
                            dưới cùng bên phải Emso.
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
                            Cuộn xuống dưới cùng và nhấn vào Đăng xuất.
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
            id: '6',
            title_child:
              'Thêm tiện ích Emso vào màn hình chính của thiết bị di động',
            box_child: (
              <Typography>
                Tiện ích trên màn hình chính chỉ dùng được trên iPhone, iPad và
                thiết bị Android. Nếu sử dụng iPhone hoặc iPad, bạn phải cài đặt
                ứng dụng Emso và iOS 14 trở lên. Nếu sử dụng thiết bị Android,
                bạn phải cài đặt ứng dụng Emso và Android 6.0 trở lên.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold:
                  'Làm cách nào để cài đặt tiện ích trên màn hình chính?',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography>iPhone:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên thiết bị, hãy đi đến màn hình chính mà bạn muốn
                            thêm tiện ích.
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
                            Nhấn và giữ không gian trống cho đến khi ứng dụng
                            bắt đầu chuyển động.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấn vào + ở trên cùng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấn vào trường tìm kiếm và nhập Emso. Nhấn vào ứng
                            dụng Emso.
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
                            Chọn tiện ích bạn muốn thêm, rồi nhấn vào Thêm tiện
                            ích.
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
                            Nhấn và kéo tiện ích đến vị trí bạn muốn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: <Typography>Nhấn vào Xong.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: <Typography>iPad:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên thiết bị, vuốt hết sang màn hình chính bên
                            trái. Tiếp tục vuốt cho đến khi bảng điều khiển Chế
                            độ xem hôm nay mở ra.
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
                            Nhấn và giữ không gian trống cho đến khi ứng dụng
                            bắt đầu chuyển động.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấn vào + ở trên cùng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấn vào trường tìm kiếm và nhập Emso. Nhấn vào ứng
                            dụng Emso.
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
                            Chọn tiện ích bạn muốn thêm, rồi nhấn vào Thêm tiện
                            ích.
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
                            Nhấn và kéo tiện ích đến vị trí bạn muốn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: <Typography>Nhấn vào Xong.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Làm cách nào để gỡ tiện ích trên màn hình chính?',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography>iPhone:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên thiết bị, hãy đi đến màn hình chính có tiện
                            ích.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhấn và giữ tiện ích.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấn vào Gỡ tiện ích.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: <Typography>iPad:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên thiết bị, hãy đi đến bảng điều khiển Chế độ xem
                            hôm nay.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhấn và giữ tiện ích.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấn vào Gỡ tiện ích.</Typography>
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
  }
];
