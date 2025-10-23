import { Box, Link, Typography } from '@mui/material';import React from 'react';

export const AccessibilityHelper = [
  {
    id: 'accessibility',
    title: 'Sử dụng Emso',
    title_helper: 'Trợ năng',
    list_item: [
      {
        id: 'control_app',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Emso cam kết mang đến trải nghiệm tích cực cho tất cả mọi người.
                Tìm hiểu về các tính năng và công nghệ hỗ trợ người khuyết tật,
                chẳng hạn như khiếm thị và khiếm thính, để họ có thể khai thác
                tối đa Emso.
              </Typography>
            )
          },
        ],
        title_item: 'Phím tắt',
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để điều hướng Emso bằng phím tắt?',
            box_child: (
              <Typography>
                Đăng nhập Emso trên máy tính để sử dụng phím tắt.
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
                        Emso có các lối tắt (các phím truy cập) dành cho những
                        người điều hướng bằng bàn phím. Các trình duyệt web khác
                        nhau (ví dụ: Firefox, Internet Explorer) có thể có những
                        phím tắt khác nhau.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Phím tắt chỉ hoạt động khi bạn đang ở bên ngoài ô văn
                        bản. Nếu bạn gặp sự cố khi sử dụng phím tắt, hãy cho
                        chúng tôi biết.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách bật hoặc tắt phím tắt.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Lối tắt hành động
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Có một số lối tắt để bạn thực hiện những việc như thích,
                        bình luận hoặc chia sẻ nội dung trên Emso. Các lối tắt
                        này chỉ sử dụng một phím trên bàn phím.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            J và K - Cuộn giữa các tin trong Bảng feed.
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
                            enter/return - Xem thêm về tin đã chọn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>P - Đăng trạng thái mới.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            L - Thích hoặc bỏ thích tin đã chọn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>C - Bình luận về tin đã chọn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>S - Chia sẻ tin đã chọn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            O - Mở file đính kèm từ tin đã chọn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '8',
                        textChild: <Typography>/ - Tìm kiếm.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Q - Tìm kiếm người liên hệ để chat.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '10',
                        textChild: (
                          <Typography>
                            ? - Mở danh sách các phím tắt này khi đang ở trong
                            Bảng feed.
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
                        Phím tắt có thể không hoạt động trong cuộc gọi video
                        hoặc trình phát video.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Làm cách nào để tắt phím tắt của Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tắt phím tắt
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
                            Nhấp vào Màn hình & trợ năng, rồi nhấp vào Bàn phím.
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
                            Nhấp vào Tắt bên dưới mục Dùng phím tắt có một ký
                            tự.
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
        title_item: 'Trình đọc màn hình và công nghệ hỗ trợ',
        item_child: [
          {
            id: '4',
            title_child:
              'Làm cách nào để báo cáo sự cố về Emso và công nghệ hỗ trợ tôi đang sử dụng?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi sử dụng cài đặt công nghệ hỗ trợ
                        như trình đọc màn hình, công cụ phóng đại hoặc phương
                        thức nhập thay thế trên Emso,hãy cho chúng tôi biết qua
                        mẫu này. Có thể bạn phải đăng nhập Emso thì mới sử dụng
                        được mẫu nói trên.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Trước khi báo cáo
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố về Emso nhưng không liên quan đến công
                        nghệ hỗ trợ, hãy tìm hiểu cách báo cáo sự cố về Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu bạn dùng thiết bị di động, hãy nhớ sử dụng hệ điều
                        hành và ứng dụng Emso cập nhật. Việc cập nhật ứng dụng
                        và hệ điều hành có thể giải quyết sự cố. Bạn có thể kiểm
                        tra các phiên bản trong ứng dụng Cài đặt cho thiết bị
                        của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Khi báo cáo vấn đề, hãy cung cấp thông tin về thiết bị
                        của bạn, công nghệ hỗ trợ bạn đang sử dụng và việc bạn
                        đang làm trên Emso khi xảy ra sự cố. Những thông tin này
                        hỗ trợ chúng tôi tái tạo sự cố.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nội dung cần có trong báo cáo
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>Thông tin về thiết bị của bạn:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Thương hiệu</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Mẫu mã</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Hệ điều hành</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Ví dụ: Apple iPhone 12 với hệ điều hành iOS 14.5.1 hoặc
                        Google Pixel 5 với hệ điều hành Android 11.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography>
                        Thông tin về công nghệ hỗ trợ hoặc cài đặt công nghệ hỗ
                        trợ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Tên</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Số phiên bản</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Tính năng bạn sử dụng</Typography>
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
                      <Typography>
                        Thông tin về việc bạn đang làm trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sản phẩm hoặc tính năng của Emso
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Emso URL</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Các bước bạn đã làm khi xảy ra sự cố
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
              'Khi thêm số di động vào tài khoản thì tôi có thể truy cập Emso dễ dàng hơn như thế nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi sử dụng công nghệ hỗ trợ, có thể khó vượt qua một số
                        điểm kiểm tra bảo mật của chúng tôi. Nếu thêm số di động
                        vào tài khoản Emso của mình, bạn sẽ có cách khác để xác
                        minh tài khoản nếu cần vượt qua bất kỳ điểm kiểm tra nào
                        trong số này. Lưu ý rằng các điểm kiểm tra này có thể
                        yêu cầu quyền truy cập Internet.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể thêm số di động trong phần cài đặt di động.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Tìm hiểu cách kiểm soát ai có thể xem thông tin liên hệ
                        trên trang cá nhân của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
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
        title_item: 'Phụ đề và file phương tiện',
        item_child: [
          {
            id: '7',
            title_child:
              'Làm cách nào để thêm hoặc gỡ chú thích trong video của tôi trên Emso?',
            box_child: (
              <Typography>
                Sau đây là cách thêm chú thích vào video mà bạn tải lên trang cá
                nhân. Bạn cũng có thể thêm chú thích vào video mà bạn tải lên
                Trang.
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
                        Bạn có thể thêm chú thích vào video để tiếp cận được
                        nhiều đối tượng hơn bằng cách sử dụng định dạng file
                        SubRip (.srt). Nếu bạn chỉ mới bắt đầu, hãy tìm hiểu về
                        quy ước đặt tên cho các file .srt và những vấn đề định
                        dạng thường gặp với đuôi .srt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm chú thích vào video
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Ảnh/Video ở đầu dòng thời gian hoặc Bảng
                            feed.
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
                            Chọn video từ máy tính của bạn, rồi nhấp vào Đăng.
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
                            Chúng tôi sẽ thông báo cho bạn khi video đã sẵn
                            sàng. Nhấp vào thông báo hoặc ngày giờ màu xám ở đầu
                            bài viết trên Bảng feed hoặc dòng thời gian.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải và chọn Chỉnh sửa video.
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
                            Nhấp vào Chọn file bên dưới phần Tải file SRT lên,
                            rồi chọn file .srt từ máy tính của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
                        Để thêm chú thích bằng các ngôn ngữ khác, hãy lặp lại
                        các bước từ 4 đến 6 cho từng ngôn ngữ bạn muốn thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Gỡ chú thích khỏi video bạn đã tải lên
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Nhấp vào video để mở rộng.</Typography>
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
                            trên cùng bên phải và chọn Chỉnh sửa video.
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
                            Bên cạnh Chú thích, hãy nhấp vào X bên cạnh file mà
                            bạn muốn gỡ.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
              'Làm cách nào để video không tự động phát trong Bảng tin trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thay đổi cài đặt tự động phát video bất cứ
                        lúc nào.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách dừng phát video tự động trên máy tính:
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
                            Nhấp vào Video trong menu bên trái.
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
                            Nhấp vào menu thả xuống bên cạnh Video tự động phát
                            và chọn Tắt.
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
                        Tìm hiểu cách tắt video tự động phát trên thiết bị
                        iPhone hoặc Android.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '9',
            title_child: 'Làm cách nào để bật phụ đề cho video trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Máy tính
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bạn có thể điều chỉnh cài đặt video của mình để luôn
                        hiển thị phụ đề (nếu có).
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
                            Cuộn xuống và nhấp vào Video ở cột bên trái.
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
                            Nhấp vào Tắt account bên cạnh Luôn hiển thị phụ đề.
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
                            Chọn Bật để bật phụ đề cho video trên Emso (nếu có).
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
                            Tính năng đang phát triển.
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
        id: 'app3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Kích cỡ và độ tương phản của văn bản',
        item_child: [
          {
            id: '10',
            title_child: 'Làm cách nào để Emso hiển thị lớn hơn trên màn hình?',
            box_child: (
              <Typography>
                Các bài viết văn bản ngắn có thể hiển thị lớn hơn mọi lựa chọn
                bạn đã đặt trên thiết bị.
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
                        Phóng to
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn đang sử dụng Emso trên máy tính, hãy sử dụng
                        tính năng thu phóng tích hợp trên trình duyệt (ví dụ:
                        Safari) để Emso hiển thị lớn hơn trên màn hình. Tính
                        năng này sẽ phóng to toàn bộ trang chứ không chỉ văn
                        bản.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấn và giữ ctrl (PC) hoặc command (Mac) trên bàn
                            phím.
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
                            Nhấn + để phóng to hoặc - để thu nhỏ.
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
                        Cỡ chữ
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bạn có thể thay đổi cỡ chữ khi sử dụng một số trình
                        duyệt web như Google Chrome. Nếu bạn cần trợ giúp thay
                        đổi cỡ chữ, hãy tham khảo trung tâm trợ giúp của trình
                        duyệt.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '11',
            title_child:
              'Làm cách nào để điều chỉnh độ tương phản của văn bản trong Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Máy tính
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn đang sử dụng máy tính Apple:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Mở Tùy chọn hệ thống.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Nhấp vào Trợ năng.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấp vào Hiển thị.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp để chọn ô bên cạnh Đảo màu.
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
                        Nếu hiện sử dụng thiết bị Windows, bạn có thể thay đổi
                        mục cài đặt độ tương phản trong phần cài đặt Trợ năng.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          }
        ]
      },
    ]
  }
];
