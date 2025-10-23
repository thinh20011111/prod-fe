import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const WatchHelper = [
  {
    id: 'send_watch',
    title: 'Video trên Watch',
    title_helper: 'Xem các chương trình và video',
    list_item: [
      {
        id: 'send_watch',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Tìm hiểu thêm về cách khám phá video và chương trình nguyên gốc
                trên Emso Watch.
              </Typography>
            )
          }
        ],
        title_item: 'Tìm video',
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để tìm chương trình và video trên Emso Watch?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Tìm chương trình và video',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trên Bảng feed, rồi nhấp vào <strong>Watch</strong> ở
                        menu bên trái, hoặc nhấp chọn vào phần Watch ở đầu Bảng
                        feed. Từ đó, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Tìm kiếm video</strong> để tìm
                            chương trình hoặc video cụ thể.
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
                            Nhấp vào <strong>Chương trình</strong>, sau đó cuộn
                            để lướt xem theo hạng mục (ví dụ:{' '}
                            <strong>
                              Đang theo dõi, Chương trình bạn bè đang theo dõi,
                              Nguyên tác trên Emso
                            </strong>
                            ).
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
                            Nhấp vào <strong>Video đã lưu</strong> để xem video
                            hoặc tập <strong>đã lưu</strong> của chương trình.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Theo dõi chương trình
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể theo dõi chương trình nếu muốn nhận thông báo
                        khi có tập mới.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Để theo dõi chương trình khi bạn đang xem một tập, hãy
                        nhấp vào <i className="fa-solid fa-square-plus"></i> bên
                        cạnh tên chương trình. Bạn cũng có thể theo dõi chương
                        trình trên Trang bằng cách nhấp vào{' '}
                        <strong>Theo dõi</strong> ở đầu Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Khi đã theo dõi, bạn có thể tìm thấy chương trình trong
                        danh sách xem. Bạn có thể quản lý thông báo trong phần{' '}
                        <strong>cài đặt danh sách xem</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Làm cách nào để tìm video trực tiếp trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>Cách tìm video trực tiếp trên Emso:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng tin, nhấp vào <strong>Watch</strong> ở bên
                        trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Trực tiếp</strong> bên dưới{' '}
                        <strong>Watch</strong> ở bên trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Nếu đang tìm kiếm một video hoặc chủ đề cụ thể, hãy nhấp vào{' '}
                    <strong>Tìm kiếm</strong> ở đầu màn hình, rồi{' '}
                    <strong>lọc để thu hẹp kết quả</strong>.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Tìm hiểu cách{' '}
                    <strong>quản lý thông báo về video trực tiếp</strong>.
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
    id: 'fix_watch',
    title: 'Video trên Watch',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_watch',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Dưới đây, bạn sẽ tìm thấy hướng dẫn về cách khắc phục sự cố với
                video. Nếu bạn thấy video vi phạm{' '}
                <strong>Tiêu chuẩn cộng đồng của Emso</strong>, hãy tìm hiểu cách{' '}
                <strong>báo cáo</strong>.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Tôi không xem hoặc phát được video trên Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi phát video trên Emso, hãy thử một số bí quyết bên
                        dưới.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kiểm tra kết nối internet:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn đang sử dụng Wi-Fi, hãy thử kết nối lại mạng
                            hoặc kết nối với mạng khác.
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
                            Nhấp vào <strong>Chương trình</strong>, sau đó cuộn
                            để lướt xem theo hạng mục (ví dụ:{' '}
                            <strong>
                              Đang theo dõi, Chương trình bạn bè đang theo dõi,
                              Nguyên tác trên Emso
                            </strong>
                            ).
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Cập nhật trình duyệt:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn nên dùng phiên bản mới nhất của một trong các
                            trình duyệt sau đây để có được trải nghiệm tốt nhất
                            có thể khi sử dụng Emso: <strong>Chrome</strong>,{' '}
                            <strong>Firefox</strong>, <strong>Safari</strong> hoặc
                            <strong> Microsoft Edge</strong>.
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
                            Nếu máy tính của bạn đang chạy Windows 7 (2009-2012)
                            hoặc phiên bản Windows cũ hơn, bạn có thể sử dụng
                            trình duyệt khác để khắc phục sự cố.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Khởi động lại máy tính:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đóng trình duyệt Internet và khởi động lại máy tính.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Hãy cho chúng tôi biết nếu bạn vẫn gặp sự cố khi phát
                        video:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu vẫn gặp sự cố sau khi thử thực hiện các gợi ý
                            trên, bạn có thể <strong>báo cáo sự cố</strong>.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Bạn vẫn còn gặp sự cố khác?
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Báo cáo video trên Emso Watch</strong> hoặc{' '}
                            <strong>Thước phim</strong> mà bạn cho rằng vi phạm{' '}
                            <strong>Tiêu chuẩn cộng đồng</strong> của chúng tôi.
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
                            Khắc phục sự cố nếu bạn đang{' '}
                            <strong>phát trực tiếp lên Emso</strong>.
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
                            Tìm hiểu những gì bạn có thể làm nếu gặp sự cố khi
                            <strong> tải video lên Emso</strong>.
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
            title_child: 'Tôi không thêm được video trên Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn không thể thêm video, hãy đảm bảo:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Video thuộc <strong>định dạng được hỗ trợ</strong>. Định
                            dạng khuyên dùng là MP4 hoặc MOV. Bạn có thể thay
                            đổi định dạng bằng phần mềm video (ví dụ: iMovie).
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
                            Thời lượng và kích thước video. Thời lượng tối đa là
                            240 phút. Kích thước file tối đa là 4,0 GB.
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
                            Bạn đang sử dụng phiên bản mới nhất của trình duyệt.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Bạn có kết nối mạng mạnh.</Typography>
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
                        Lưu ý: Thêm cùng một video nhiều lần cũng sẽ không hữu
                        hiệu. Bạn vẫn có thể sử dụng Internet trong khi thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu mất nhiều giờ để thêm, hãy cho chúng tôi biết. Tìm
                        hiểu cách <strong>báo cáo sự cố</strong>.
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
              'Video trực tiếp mà tôi đang xem trên Emso gặp sự cố khi phát.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu video trực tiếp tạm dừng, dừng đột ngột hoặc gặp sự
                        cố khi phát, nguyên nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Kết nối mạng của người phát yếu.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nội dung phát bị tạm dừng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Kết nối mạng của bạn yếu.</Typography>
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
                        Nếu kết nối mạng của bạn yếu, thử di chuyển đến vị trí
                        nào có kết nối mạng tốt hơn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu bạn không thể bắt đầu phát video trực tiếp, trình
                        duyệt hoặc phần cứng thiết bị của bạn có thể không hỗ
                        trợ video trực tiếp. Thử cập nhật trình duyệt trên thiết
                        bị của bạn hoặc thử xem video trực tiếp bằng một thiết
                        bị khác.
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
              'Khi cuộn qua Bảng feed, tôi thấy các video đang phát không có tiếng. Việc này ảnh hưởng như thế nào đến gói dữ liệu di động của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Video tự động phát sẽ tự động bắt đầu khi bạn cuộn.
                        Video sử dụng nhiều dữ liệu hơn các bài viết khác trên
                        Emso và có thể ảnh hưởng đến gói dữ liệu di động của
                        bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể thay đổi cài đặt tự động phát video bất cứ
                        lúc nào. Tìm hiểu cách{' '}
                        <strong>
                          dừng tính năng tự động phát video trong Bảng feed
                        </strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Cài đặt tự động phát trên ứng dụng Emso dành cho iOS
                        hoặc Android:
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Khi <strong>thay đổi cài đặt</strong> trên thiết bị di động,
                        bạn có thể áp dụng một trong các lựa chọn sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong> Khi dùng Wi-Fi và dữ liệu di động</strong>:
                            Video sẽ tự động phát khi có kết nối dữ liệu di
                            động. Mức dữ liệu sử dụng sẽ tùy thuộc vào lượng
                            thời gian bạn dành để xem video. Khi bạn cuộn qua
                            một video tự động phát trong Bảng feed, điện thoại
                            của bạn sẽ sử dụng ít dữ liệu hơn so với khi bạn
                            dừng lại để xem video đó trong khoảng thời gian lâu
                            hơn.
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
                            <strong>Chỉ khi có kết nối Wi-Fi</strong>: Video sẽ
                            chỉ tự động phát khi điện thoại hoặc máy tính bảng
                            của bạn có kết nối Wi-Fi. Nếu đang dùng Emso qua kết
                            nối dữ liệu di động, bạn phải nhấp vào video để
                            phát. Nếu bạn nhấp vào và phát video khi đang dùng
                            kết nối dữ liệu di động thì video đó sẽ sử dụng dữ
                            liệu di động.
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
                            <strong>Không bao giờ tự động phát video</strong>:
                            Bạn luôn phải nhấp vào video để phát. Nếu bạn nhấp
                            vào và phát video khi đang dùng kết nối dữ liệu di
                            động thì video đó sẽ sử dụng dữ liệu di động.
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
                        Lưu ý: Bạn có thể sẽ phải nhấp vào video để phát dù đã
                        cài đặt chế độ tự động phát là{' '}
                        <strong>Khi dùng Wi-Fi và dữ liệu di động</strong>. Việc
                        này có thể xảy ra khi kết nối di động chậm hoặc nếu gần
                        đây bạn đã sử dụng một lượng lớn dữ liệu di động.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Tôi muốn gỡ video có mặt mình trên Emso.',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nếu được gắn thẻ trong video mà mình không muốn nhìn thấy
                    trên Emso, bạn có thể gỡ thẻ. Khi gỡ xong, video sẽ không
                    còn liên kết đến dòng thời gian của bạn nữa.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn muốn gỡ video đó khỏi Emso, hãy yêu cầu người đăng{' '}
                    <strong>gỡ video xuống</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách gỡ video có gắn thẻ khỏi dòng thời gian của bạn:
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
                      <Typography>Cuộn xuống video mà bạn muốn gỡ.</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn <strong>Gỡ thẻ</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách tìm và gỡ video có gắn thẻ bằng Nhật ký hoạt động:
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
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>
                        , rồi nhấp vào <strong>Nhật ký hoạt động</strong>
                        <i className="fa-regular fa-list"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Xem lại bài viết có gắn thẻ bạn</strong>{' '}
                        hoặc<strong> Hoạt động có gắn thẻ</strong> bạn ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên cạnh video mà bạn muốn gỡ.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn <strong>Báo cáo/Gỡ thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Chọn mục mô tả chính xác nhất về vấn đề và làm theo
                        hướng dẫn trên màn hình.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Nếu ai đó liên tục gắn thẻ bạn trong video khiến bạn xấu hổ,
                    hãy cân nhắc việc <strong>xóa họ khỏi danh sách bạn bè</strong>{' '}
                    hoặc chặn họ.
                  </Typography>
                )
              }
            ]
          },
        ]
      }
    ]
  }
];
