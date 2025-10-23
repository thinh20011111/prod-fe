import React from 'react';import { Box, Link, Typography } from '@mui/material';
import Switch from '@mui/material/Switch';
const label = { inputProps: { 'aria-label': 'Switch demo' } };

export const PictureAndVideo = [
  {
    id: 'picture',
    title: 'Tin',
    title_helper: 'Ảnh',
    list_item: [
      {
        id: 'picture',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thêm ảnh',
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để chia sẻ ảnh trên Emso?',

            item_title: [
              {
                id: '1',
                text: <Typography>Cách chia sẻ ảnh trên Emso:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở đầu Bảng feed hoặc dòng thời gian của bạn, hãy nhấp
                        vào <i className="fa-solid fa-image"></i>
                        <strong>Ảnh/Video</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Chọn ảnh mà bạn muốn chia sẻ.</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Nếu muốn, bạn có thể:</Typography>,
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-image"></i> để
                            thêm ảnh khác.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-user-tag"></i> để
                            gắn thẻ bạn bè. Tìm hiểu thêm về{' '}
                            <strong>cách tính năng gắn thẻ hoạt động</strong>.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-solid fa-location-dot"></i> để thêm
                            vị trí.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        childrent_label: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> rồi
                            nhấp vào <strong>Cảm xúc/Hoạt động</strong> để chia
                            sẻ cảm xúc hoặc việc bạn đang làm.
                          </Typography>
                        )
                      },
                      {
                        id: '5',
                        childrent_label: (
                          <Typography>
                            Di chuột qua ảnh và nhấp vào{' '}
                            <strong>Thêm ảnh/video</strong> hoặc{' '}
                            <strong>Chỉnh sửa tất cả</strong> để chỉnh sửa ảnh
                            của bạn.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn đối tượng rồi nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Tìm hiểu thêm về cách <strong>thêm ảnh vào album</strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để đăng ảnh lên dòng thời gian của bạn tôi trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách đăng ảnh lên dòng thời gian của bạn bè:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> ở
                        trên cùng bên trái trang bất kỳ trên Emso, rồi nhập tên
                        bạn của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Đi đến dòng thời gian của người bạn đó và nhấp vào{' '}
                        <strong>Ảnh/Video</strong> ở trên cùng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn ảnh trong thiết bị của bạn, sau đó nhấp vào{' '}
                        <strong>Mở</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: Khi bạn đăng nội dung nào đó lên dòng thời gian của
                    bạn bè, họ có thể <strong>chọn đối tượng</strong> cho bài viết
                    này. Hành động này sẽ kiểm soát ai có thể xem bài viết của
                    bạn trên dòng thời gian của họ và những nơi khác trên Emso
                    (ví dụ: Bảng tin, phần tìm kiếm).
                  </Typography>
                )
              }
            ]
          },
        ]
      },
      {
        id: 'picture1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Chỉnh sửa ảnh',
        item_child: [
          {
            id: '4',
            title_child: 'Làm cách nào để chỉnh sửa ảnh của tôi trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể chỉnh sửa ảnh trước khi chia sẻ trên Emso:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở đầu Bảng feed, nhấp vào{' '}
                        <i className="fa-solid fa-image"></i>
                        <strong>Ảnh/Video</strong> bên dưới{' '}
                        <strong>[Tên] ơi, bạn đang nghĩ gì?</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Chọn ảnh mà bạn muốn chia sẻ.</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Di chuột qua ảnh và nhấp vào{' '}
                        <i className="fa-solid fa-pen"></i>
                        <strong>Chỉnh sửa tất cả</strong>, rồi di chuột qua ảnh
                        mà bạn muốn chỉnh sửa và nhấp vào{' '}
                        <i className="fa-solid fa-pen"></i>
                        <strong>Chỉnh sửa</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào lựa chọn chỉnh sửa ở bên trái. Bạn có thể:
                      </Typography>
                    ),
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            Nhấp vào <strong>Chú thích</strong> để thêm chú
                            thích.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            <i className="fa-solid fa-tag"></i>Gắn thẻ bạn bè.
                            Tìm hiểu thêm về{' '}
                            <strong>cách hoạt động của tính năng gắn thẻ</strong>.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>
                            <i className="fa-regular fa-scissors"></i> Cắt ảnh.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        childrent_label: (
                          <Typography>
                            <i className="fa-solid fa-turn-down-right"></i> Xoay
                            ảnh.
                          </Typography>
                        )
                      },
                      {
                        id: '5',
                        childrent_label: (
                          <Typography>Thêm văn bản thay thế.</Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Khi chỉnh sửa xong, nhấp vào <strong>Lưu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-regular fa-arrow-left"></i>{' '}
                        rồi chọn đối tượng.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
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
              'Làm cách nào để xem ảnh của tôi ở chế độ toàn màn hình trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi xem ảnh bằng trình duyệt Chrome hoặc Firefox, bạn có thể
                    mở rộng ảnh ra toàn màn hình. Cách xem ảnh ở chế độ toàn màn
                    hình:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Nhấp vào ảnh để mở.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-solid fa-up-right-and-down-left-from-center"></i>{' '}
                        ở trên cùng bên phải.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Để thoát chế độ toàn màn hình, nhấn vào phím{' '}
                    <strong>Escape (ESC)</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '6',
            title_child:
              'Emso có thể đưa ra thời gian và địa điểm cho ảnh mà tôi đã chụp bằng cách nào?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn chụp ảnh, một số camera và điện thoại có camera sẽ
                    thêm thông tin về nơi bạn chụp cùng với ngày và giờ.
                  </Typography>
                )
              },

              {
                id: '2',
                text: (
                  <Typography>
                    Để tìm hiểu thêm về việc Emso nhận được những loại thông tin
                    nào khi bạn tải ảnh lên, hãy đọc{' '}
                    <strong>Chính sách sử dụng dữ liệu</strong> của chúng tôi.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Nếu bạn có câu hỏi khác hoặc ý kiến đóng góp về tính năng
                    này, hãy <strong>cho chúng tôi biết</strong>.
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
    id: 'video',
    title: 'Ảnh và video',
    title_helper: 'Video',
    list_item: [
      {
        id: 'video',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Bắt đầu',
        item_child: [
          {
            id: '1',
            title_child: 'Đăng video trên Emso',

            item_title: [
              {
                id: '1',
                text: <Typography>Cách tải video lên:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào <strong>[Tên] ơi, bạn đang nghĩ gì?</strong> ở
                        đầu Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-image"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm ảnh/video</strong>, rồi chọn video
                        bạn muốn đăng.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn đối tượng rồi nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Chúng tôi sẽ xử lý video và cho bạn biết khi video đã sẵn
                    sàng. Lưu ý rằng bạn sẽ không thấy bài viết có video cho đến
                    khi quá trình xử lý hoàn tất.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để thay đổi đối tượng nào có thể xem video của tôi trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách thay đổi đối tượng cho video bạn đã thêm:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso,
                        rồi nhấp vào tên bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Đi đến bài viết có video mà bạn muốn thay đổi.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào biểu tượng{' '}
                        <i className="fa-solid fa-comment-dots"></i> ở trên cùng
                        bài viết (ví dụ: Thông báo).
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: <Typography>Nhấp chọn bộ chọn đối tượng</Typography>
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp chọn đối tượng mà bạn muốn chia sẻ nội dung (Công
                        khai, Bạn bè, Riêng tư)
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý rằng bạn chỉ thay đổi được cài đặt quyền riêng tư cho
                    video mình thêm vào Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child: 'Tôi có thể tải định dạng file video nào lên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi khuyên dùng định dạng MP4 hoặc MOV. Tuy nhiên,
                        bạn có thể tải lên Emso các định dạng video nằm trong
                        danh sách đầy đủ sau đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>3g2 (Video trên di động).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>3gp (Video trên di động).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>3gpp (Video trên di động).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>asf (Video Windows Media).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>avi (Video AVI).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>dat (Video MPEG).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '7',
                        textChild: <Typography>divx (Video DIVX).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '8',
                        textChild: <Typography>dv (Video DV).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '9',
                        textChild: <Typography>f4v (Video Flash).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '10',
                        textChild: <Typography>flv (Video Flash).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '11',
                        textChild: (
                          <Typography>
                            gif (Định dạng trao đổi hình ảnh).
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '12',
                        textChild: <Typography>m2ts (Video M2TS).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '13',
                        textChild: <Typography>m4v (Video MPEG-4).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '14',
                        textChild: (
                          <Typography>mkv (Định dạng Matroska).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '15',
                        textChild: <Typography>mod (Video MOD).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '16',
                        textChild: (
                          <Typography>mov (QuickTime Movie).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '17',
                        textChild: <Typography>mp4 (Video MPEG-4).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '18',
                        textChild: <Typography>mpe (Video MPEG).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '19',
                        textChild: <Typography>mpeg (Video MPEG).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '20',
                        textChild: (
                          <Typography>mpeg4 (Video MPEG-4).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '21',
                        textChild: <Typography>mpg (Video MPEG).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '22',
                        textChild: <Typography>mts (Video AVCHD).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '23',
                        textChild: (
                          <Typography>nsv (Video Nullsoft).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '24',
                        textChild: (
                          <Typography>ogm (Định dạng Ogg Media).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '25',
                        textChild: (
                          <Typography>ogv (Định dạng Video Ogg).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '26',
                        textChild: (
                          <Typography>qt (QuickTime Movie).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '27',
                        textChild: <Typography>tod (Video TOD).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '28',
                        textChild: (
                          <Typography>ts (Dòng truyền tải MPEG).</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '29',
                        textChild: <Typography>vob (Video DVD).</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '30',
                        textChild: (
                          <Typography>wmv (Video Windows Media).</Typography>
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
                        Nếu bạn gặp sự cố khi tải video lên Emso, hãy thử các
                        mẹo này.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Làm cách nào để nhúng video từ Emso lên trang web?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Để chia sẻ nội dung từ Emso lên trang web của mình, bạn có
                    thể{' '}
                    <strong>
                      nhúng một bài viết Công khai hoặc video Công khai
                    </strong>
                    .
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Khi bạn nhúng bài viết có chứa video, thông điệp đăng cùng
                    với video đó sẽ được đưa vào cùng. Khi bạn nhúng video, chỉ
                    trình phát video mới được đưa vào cùng.
                  </Typography>
                )
              },
              {
                id: '3',
                text: <Typography>Cách nhúng video:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Mở Emso trên máy tính.</Typography>
                  },
                  {
                    id: '2',
                    label: <Typography>Đi đến video bạn muốn nhúng.</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        và chọn <strong>Nhúng</strong>. Lưu ý rằng bạn sẽ chỉ
                        thấy tùy chọn này nếu <strong>đối tượng</strong> xem video
                        là <strong>Công khai</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Sao chép mã hiển thị rồi dán vào trang web.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Nếu bạn nhúng video nhưng đối tượng xem video không còn là
                    Công khai, trang web sẽ hiển thị tin nhắn cho biết video
                    nhúng không còn ở đó nữa.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Lưu ý: Emso hiện không cung cấp tùy chọn tải video xuống.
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
    id: 'live_stream',
    title: 'Ảnh và video',
    title_helper: 'Phát trực tiếp',
    list_item: [
      {
        id: 'live_stream',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Với Tính năng Phát trực tiếp, bạn có thể phát trực tiếp các sự
                kiện, buổi biểu diễn và họp mặt trên Emso. Mọi người có thể xem
                bằng điện thoại, máy tính hoặc TV được kết nối. Bạn có thể phát
                trực tiếp trên Emso từ trang cá nhân, Trang, nhóm hoặc sự kiện.
              </Typography>
            )
          }
        ],
        title_item: 'Bắt đầu',
        item_child: [
          {
            id: '1',
            title_child: 'Phát trực tiếp trên Emso',

            item_title: [
              {
                id: '1',
                text: <Typography>Cách phát trực tiếp:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào <strong>[Tên] ơi, bạn đang nghĩ gì?</strong> ở
                        đầu Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>
                        , rồi nhấp vào <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chọn</strong> bên dưới{' '}
                        <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Viết điều gì đó về video trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong> ở dưới cùng bên
                        trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: Hãy sử dụng trình duyệt web và chọn nguồn video từ
                    phần mềm thứ ba như OBS Studio để phát trực tiếp trên máy
                    tính.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Lưu ý rằng nội dung phát của bạn phải tuân thủ chính sách
                    của chúng tôi. Tìm hiểu thêm về{' '}
                    <strong>chính sách dành cho Emso Live</strong> của chúng tôi.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    <strong>Tìm hiểu thêm</strong> về cách phát trực tiếp từ Phòng
                    họp mặt trên Emsochat lên Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Làm cách nào để phát trực tiếp trong nhóm Emso? ',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tính năng phát trực tiếp , bạn có thể phát trực tiếp các sự
                    kiện, buổi biểu diễn và họp mặt trên Emso. Mọi người có thể
                    xem bằng điện thoại, máy tính hoặc TV được kết nối. Bạn có
                    thể phát trực tiếp lên Emso trên trang cá nhân, Trang, nhóm
                    hoặc sự kiện.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Phần cài đặt quyền riêng tư của nhóm sẽ quyết định ai có thể
                    xem video trực tiếp của bạn. Tìm hiểu thêm về{' '}
                    <strong>quyền riêng tư của nhóm</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>Cách phát trực tiếp trong nhóm Emso:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào <strong>Nhóm</strong> ở menu
                        bên trái và chọn nhóm mà bạn muốn phát trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>[Tên] ơi, bạn đang nghĩ gì thế?...</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm vào bài viết của bạn</strong>, rồi
                        nhấp vào <i className="fa-solid fa-camcorder"></i>
                        <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn xem bạn muốn <strong>Phát trực tiếp</strong> hay{' '}
                        <strong>Tạo sự kiện phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn nguồn video, rồi nhấp vào{' '}
                        <strong>
                          Thêm chi tiết về bài viết để gắn thẻ bạn bè
                        </strong>
                        , thêm cảm xúc hoặc hoạt động, check in tại một vị trí
                        hoặc gây quỹ.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong> ở dưới cùng bên
                        trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Bạn có thể gắn thẻ tựa game cụ thể nếu đang phát trực tiếp
                    việc chơi game. Ở menu bên trái, cuộn xuống{' '}
                    <strong>Chơi game</strong> và tìm tựa game (ví dụ: Liên minh
                    huyền thoại) rồi chọn.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Lưu ý rằng nội dung phát của bạn phải tuân thủ chính sách
                    của chúng tôi. Tìm hiểu thêm về{' '}
                    <strong>chính sách dành cho Emso Live</strong> của chúng tôi.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Tìm hiểu thêm về <strong>cách phát trực tiếp</strong> trên Emso.
                  </Typography>
                )
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold: 'Lưu ý:',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn không nhìn thấy lựa chọn đăng trong nhóm, lý
                            do có thể là{' '}
                            <strong>
                              quản trị viên nhóm không cho phép loại bài viết
                              này
                            </strong>{' '}
                            trong nhóm. Nếu bạn là quản trị viên, hãy tìm hiểu
                            cách <strong>quản lý tính năng</strong> này trong nhóm
                            của mình.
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
                            Trong nhóm công khai,{' '}
                            <strong>bạn có thể cần quản trị viên phê duyệt</strong>{' '}
                            trước khi đăng hoặc bình luận lần đầu. Quy trình phê
                            duyệt có thể bao gồm bước trả lời câu hỏi xét quyền
                            tham gia và đồng ý với quy tắc nhóm. Chỉ quản trị
                            viên và người kiểm duyệt mới có thể xem câu trả lời
                            của bạn. Khi ai đó được phê duyệt làm người tham
                            gia, các bài viết trong tương lai của họ có thể vẫn
                            cần quản trị viên phê duyệt nếu quản trị viên đó đã
                            thiết lập cài đặt <strong>phê duyệt bài viết</strong>.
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
            title_child: 'Phát trực tiếp trên Trang Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tính năng phát trực tiếp , bạn có thể phát trực tiếp các sự
                    kiện, buổi biểu diễn và họp mặt trên Emso. Mọi người có thể
                    xem bằng điện thoại, máy tính hoặc TV được kết nối. Bạn có
                    thể phát trực tiếp lên Emso trên trang cá nhân, Trang, nhóm
                    hoặc sự kiện.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tất cả video trực tiếp đều <strong>công khai</strong>, nghĩa là
                    bất kỳ ai truy cập Trang của bạn đều có thể xem.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Phát trực tiếp trên Trang Emso
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Trải nghiệm Trang mới
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Bạn sẽ cần có <strong>quyền truy cập trên Emso</strong> để phát
                    trực tiếp trên Trang của mình.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Cách phát trực tiếp trên Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của bạn ở
                        trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xem tất cả trang cá nhân</strong>, rồi
                        chọn Trang mà bạn muốn chuyển sang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-video"></i>
                        <strong>Video trực tiếp</strong> bên dưới{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> ở đầu
                        Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chọn</strong> bên dưới{' '}
                        <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn <strong>Webcam</strong> hoặc{' '}
                        <strong>Phần mềm phát trực tiếp</strong> bên dưới{' '}
                        <strong>Chọn nguồn video</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>Video trực tiếp của bạn nói về điều gì?</strong>{' '}
                        ở bên phải để thêm tiêu đề và phần mô tả cho video trực
                        tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong> ở dưới cùng bên
                        trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Lưu ý: Hãy sử dụng trình duyệt web Google Chrome khi phát
                    trực tiếp trên máy tính.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Bạn cũng có thể <strong>lên lịch phát video trực tiếp</strong>.
                    Tìm hiểu thêm về các <strong>cài đặt và tính năng</strong> khác
                    nhau sẵn có để phát trực tiếp trên Emso từ Trang của bạn.
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Trang truyền thống
                  </Typography>
                )
              },

              {
                id: '10',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Cách phát trực tiếp trên Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ Bảng feed, nhấp vào{' '}
                        <i className="fa-solid fa-flag"></i>{' '}
                        <strong>Trang</strong> ở menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: <Typography>Truy cập Trang của bạn.</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-video"></i>{' '}
                        <strong>Trực tiếp</strong> bên cạnh <strong>Tạo</strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Dùng khóa luồng</strong> bên dưới{' '}
                        <strong>Bắt đầu</strong> và chọn <strong>Camera</strong>{' '}
                        để sử dụng webcam cho video.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Trong menu bên trái, chọn{' '}
                        <strong>Phát trực tiếp ngay</strong> hoặc{' '}
                        <strong>Lên lịch cho video trực tiếp</strong> với ngày
                        giờ trong tương lai.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Thêm tiêu đề và phần mô tả cho video trực tiếp. Tại đây,
                        bạn cũng có thể check in vị trí, thêm cảm xúc hoặc hoạt
                        động.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong> ở dưới cùng bên
                        trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '11',
                text: (
                  <Typography>
                    Bạn cũng có thể <strong>lên lịch phát video trực tiếp</strong>.
                    Tìm hiểu thêm về các<strong> cài đặt và tính năng</strong> khác
                    nhau sẵn có để phát trực tiếp trên Emso từ Trang của bạn.
                  </Typography>
                )
              },
              {
                id: '12',
                text: (
                  <Typography>
                    Lưu ý rằng nội dung phát của bạn phải tuân thủ chính sách
                    của chúng tôi. Tìm hiểu thêm về{' '}
                    <strong>chính sách dành cho Emso Live</strong> của chúng tôi.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '4',
            title_child:
              'Làm cách nào để lên lịch phát video trực tiếp trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách lên lịch phát video trực tiếp trên máy tính:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> ở đầu
                        Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        sau đó nhấp vào <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>Lên lịch cho sự kiện phát trực tiếp</strong> ở
                        cột bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Ở cột bên trái, chọn nơi bạn muốn phát video trực tiếp
                        (lên dòng thời gian, Trang do bạn quản lý hoặc trong
                        nhóm).
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: <Typography>Đặt tên cho sự kiện.</Typography>
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Chọn ngày giờ phát video trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Chọn cách cài đặt quyền riêng tư bạn muốn cho video trực
                        tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tải ảnh bìa lên</strong> hoặc{' '}
                        <strong>Chọn ảnh minh họa</strong> để thêm ảnh vào thông
                        báo về video trực tiếp. Nếu không thêm ảnh, mặc định sẽ
                        là ảnh bìa của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '10',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tạo sự kiện</strong> ở dưới cùng bên
                        trái.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn nhúng video nhưng đối tượng xem video không còn là
                    Công khai, trang web sẽ hiển thị tin nhắn cho biết video
                    nhúng không còn ở đó nữa.
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        <strong>Bài viết dạng bản công bố</strong>. Chi tiết
                        buổi phát trực tiếp sắp tới sẽ được đăng lên Trang, nhóm
                        hoặc trang cá nhân của bạn ngay khi bạn lên lịch phát
                        video trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        <strong>Bài viết chứa video trực tiếp</strong>. Vào ngày
                        giờ phát đã lên lịch của bạn, bài viết chứa video trực
                        tiếp sẽ tự động đăng lên Trang, nhóm hoặc trang cá nhân
                        của bạn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tìm hiểu thêm về{' '}
                    <strong>
                      các phần cài đặt sẵn có để lên lịch phát video trực tiếp{' '}
                    </strong>
                    trên Emso trong Trung tâm trợ giúp doanh nghiệp.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Làm cách nào để phát trực tiếp trên Emso bằng phần mềm phát trực tiếp?',
            box_child: (
              <Typography>
                Để phát trực tiếp lên Emso, bạn cần{' '}
                <strong>tải xuống phần mềm phát trực tiếp</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách tạo buổi phát trực tiếp trên Emso:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập <strong>https://www.emso.com/live/create</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tạo buổi phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn nơi bạn muốn đăng nội dung phát trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chọn</strong> từ mô-đun{' '}
                        <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phần mềm phát trực tiếp</strong> từ
                        phần <strong>Chọn nguồn video</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Bật <strong>Khóa luồng ổn định</strong> trong phần{' '}
                        <strong>Cài đặt nâng cao</strong>. Nếu không chọn như
                        trên, bạn sẽ không sử dụng khóa luồng này được nữa sau
                        khi kết thúc video đang phát.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Sao chép và dán URL máy chủ và Khóa luồng hoặc Khóa
                        luồng ổn định vào phần cài đặt của phần mềm phát trực
                        tiếp. Sau đó, bắt đầu phát luồng video từ bộ mã hóa. Màn
                        hình xem trước sẽ xuất hiện
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label: (
                      <Typography>
                        Viết phần mô tả và tiêu đề cho video phát trực tiếp từ
                        phần <strong>Thêm chi tiết về bài viết</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp ngay</strong>. Nếu bạn
                        muốn lên lịch phát trực tiếp vào lúc khác, hãy nhấp vào{' '}
                        <strong>Lúc khác</strong> trong menu thả xuống{' '}
                        <strong>Khi nào bạn sẽ phát trực tiếp?</strong>. Chọn
                        ngày và giờ, rồi nhấp vào{' '}
                        <strong>Lên lịch phát video trực tiếp</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Đối tượng
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Trong buổi phát trực tiếp, mọi người có thể bày tỏ cảm xúc
                    và bình luận. Bạn có thể trả lời bình luận hoặc phản hồi lại
                    họ khi đang phát trực tiếp.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Nếu đang phát trực tiếp trên dòng thời gian của mình, bạn có
                    thể <strong>chọn đối tượng</strong>. Khi kết thúc, buổi phát
                    trực tiếp vẫn ở tại nơi bạn chia sẻ dưới dạng bài viết có
                    video.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Khóa luồng và khóa luồng ổn định
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Đừng chia sẻ Khóa luồng hoặc Khóa luồng ổn định của bạn. Bất
                    kỳ ai có quyền truy cập thông tin khóa luồng của bạn đều có
                    thể truyền video lên bài viết của bạn.
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Lưu ý rằng bạn sẽ không thể dùng khóa luồng lần nữa sau khi
                    buổi phát trực tiếp kết thúc, trừ khi bạn đã BẬT lựa chọn
                    khóa luồng ổn định lúc tạo buổi phát trực tiếp.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Khóa luồng ổn định tồn tại lâu dài và có thể sử dụng lại sau
                    khi kết thúc buổi phát trực tiếp. Với khóa luồng ổn định,
                    bạn chỉ được phát mỗi lần một video trực tiếp.
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Nhúng buổi phát trực tiếp
                  </Typography>
                )
              },
              {
                id: '10',
                text: (
                  <Typography>
                    Bạn có thể nhúng buổi phát trực tiếp của mình vào một trang
                    web. Chọn trang cho buổi phát trực tiếp, rồi nhấp vào{' '}
                    <strong>Video đang phát</strong> bên dưới{' '}
                    <strong>Cài đặt</strong> trong bảng điều khiển bên trái, rồi
                    bật <strong>Nhúng video trực tiếp</strong>. Nhấp vào{' '}
                    <strong>Lấy mã nhúng</strong>, rồi sao chép và dán mã nhúng
                    vào trang web.
                  </Typography>
                )
              },
              {
                id: '11',
                text: (
                  <Typography>
                    Lưu ý: Bạn cũng có thể{' '}
                    <strong>phát trực tiếp bằng API Emso Live</strong> hoặc{' '}
                    <strong>phát trực tiếp bằng công cụ đăng</strong>.
                  </Typography>
                )
              },
              {
                id: '12',
                text: (
                  <Typography>
                    Lưu ý rằng nội dung phát của bạn phải tuân thủ chính sách
                    của chúng tôi. Tìm hiểu thêm về{' '}
                    <strong>chính sách dành cho Emso Live</strong> của chúng tôi.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '4',
            title_child:
              'Làm cách nào để lên lịch phát video trực tiếp trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Với phần mềm phát trực tiếp, bạn vừa hiển thị được màn hình
                    máy tính, vừa sử dụng được thiết bị phát khi phát trực tiếp
                    lên Emso.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Phần mềm phát trực tiếp (còn gọi là phần mềm mã hóa) phù hợp
                    nhất với bạn có thể phụ thuộc vào loại nội dung phát trực
                    tiếp.
                  </Typography>
                )
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold: 'Đối tác về phần mềm phát trực tiếp:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có một số nhà phát triển và chương trình mà bạn có thể
                        sử dụng để phát trực tiếp trên Emso, bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Open Broadcaster Software.</strong>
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
                            <strong>Streamlabs OBS.</strong>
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
                        Xem danh sách đầy đủ{' '}
                        <strong>các đối tác phần mềm phát trực tiếp</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thiết lập:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Quy trình thiết lập phần mềm phát trực tiếp phụ thuộc
                        vào phần mềm bạn sử dụng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Sao chép và dán URL máy chủ và khóa luồng vào phần mềm
                        mã hóa của bạn. Mỗi phần mềm mã hóa có một cấu hình
                        riêng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Trong hầu hết các trường hợp, bạn cần tìm và chỉnh sửa
                        cài đặt phát trực tiếp. Đồng thời, đặt kiểu phát trực
                        tiếp là Máy chủ phát trực tiếp tùy chỉnh hoặc Máy chủ
                        RTMP và nhập URL máy chủ và/hoặc khóa luồng đã sao chép.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Xem lại tài liệu trợ giúp của bộ mã hóa để biết thêm
                        thông tin về cách cấu hình luồng RTMP tùy chỉnh.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Nguyên tắc định dạng video:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tìm hiểu <strong>nguyên tắc định dạng video</strong> để phát
                        trực tiếp trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Hãy cân nhắc bật kết nối an toàn nếu phần mềm mã
                        hóa của bạn hỗ trợ RTMPS.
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
        id: 'live_stream1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Sử dụng Emso Live',
        item_child: [
          {
            id: '7',
            title_child: 'Thêm nút quyên góp vào video trực tiếp trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn chỉ có thể thêm nút quyên góp để hỗ trợ các tổ
                            chức phi lợi nhuận hoặc chiến dịch gây quỹ cho tổ
                            chức phi lợi nhuận. Chiến dịch gây quỹ cá nhân không
                            đủ điều kiện sử dụng nút quyên góp.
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
                            Để thêm nút quyên góp, bạn phải là quản trị viên
                            trang.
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
                            Tính năng này chỉ dùng được ở một số nơi.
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
            ],
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Thêm nút vào video trực tiếp trên máy tính bằng Live
                    Producer
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Tại bất kì điểm bắt đầu Live nào, hãy truy cập "Live
                        Producer" với vai trò quản trị viên Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chọn</strong> bên dưới{' '}
                        <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào ô mô tả bên phải, chọn{' '}
                        <i className="fa-sharp fa-solid fa-heart"></i>
                        <strong>Gây quỹ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn một tổ chức phi lợi nhuận hoặc trang gây quỹ bạn
                        muốn kêu gọi mọi người quyên góp.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhập tiêu đề và phần mô tả của bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Nút quyên góp trên iPhone, iPad và Android
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Nút quyên góp trên iPhone hoặc iPad
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Cách thêm nút quyên góp vào video trực tiếp trên trang cá
                    nhân hoặc Trang đủ điều kiện trên iPhone hoặc iPad:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> hoặc{' '}
                        <strong>Tạo bài viết</strong> ở đầu Bảng feed hoặc Trang
                        của bạn, rồi nhấn vào{' '}
                        <i className="fa-solid fa-camera"></i>
                        <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Ở dưới cùng, nhấn vào{' '}
                        <i className="fa-solid fa-heart"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn một tổ chức phi lợi nhuận hoặc trang gây quỹ bạn
                        muốn kêu gọi mọi người quyên góp.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Nút quyên góp trên Android
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Cách thêm nút quyên góp vào video trực tiếp trên Android:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> hoặc{' '}
                        <strong>Tạo bài viết</strong> ở đầu Bảng feed hoặc Trang
                        của bạn, rồi nhấn vào{' '}
                        <i className="fa-solid fa-camera"></i>
                        <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Ở dưới cùng, nhấn vào{' '}
                        <i className="fa-solid fa-heart"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn một tổ chức phi lợi nhuận hoặc trang gây quỹ bạn
                        muốn kêu gọi mọi người quyên góp.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Nếu là tổ chức phi lợi nhuận, bạn có thể{' '}
                    <strong>
                      xem cách để đủ điều kiện sử dụng công cụ gây quỹ của Emso
                    </strong>
                    .
                  </Typography>
                )
              }
            ]
          },
          {
            id: '8',
            title_child:
              'Làm cách nào để thêm hiệu ứng vào video trực tiếp của tôi trên Emso?',
            box_child: (
              <Typography>
                Để thêm hiệu ứng vào video trực tiếp, hãy đăng nhập ứng dụng
                Emso dành cho iOS hoặc Android.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách thêm hiệu ứng vào video trực tiếp:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Mở ứng dụng Emso dành cho iOS hoặc Android.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> ở đầu
                        Bảng feed, rồi nhấn vào{' '}
                        <i className="fa-solid fa-video"></i>
                        <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấn vào <strong>Phát trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <i className="fa-regular fa-wand-magic-sparkles"></i> để
                        thêm hiệu ứng.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Bạn có thể nhấn để chọn hiệu ứng ở cuối màn hình hoặc vuốt
                    để xem hiệu ứng khác.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Làm cách nào để thêm ai đó vào video trực tiếp của tôi trên Emso?',
            box_child: (
              <Typography>
                Chỉ có thể thêm một người nào đó vào video trực tiếp trên trang
                cá nhân/<strong>nhóm</strong> hoặc tham gia video trực tiếp bằng ứng
                dụng Emso dành cho iOS hoặc Android.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Lưu ý: mỗi lần bạn chỉ có thể phát trực tiếp với một người,
                    nhưng có thể xóa và thêm bạn bè khác vào video trong suốt
                    buổi phát trực tiếp.
                  </Typography>
                )
              },

              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách phát trực tiếp trên Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <strong>(Tên) ơi, bạn đang nghĩ gì thế? </strong> ở đầu
                        Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấn vào <strong>Video trực tiếp</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấn vào <i className="fa-solid fa-user-check"></i> ở
                        dưới cùng để mời bạn bè hoặc thành viên nhóm xem video
                        trực tiếp của bạn. Khi bạn bè đang xem, nhấn vào{' '}
                        <i className="fa-solid fa-user-check"></i> rồi chọn một
                        người bạn trong danh sách người xem và nhấn vào{' '}
                        <strong>
                          <i className="fa-solid fa-user-check"></i>
                        </strong>
                        , rồi nhấn vào <strong>Gửi yêu cầu</strong> hoặc{' '}
                        <strong>
                          <i className="fa-solid fa-user-check"></i>
                        </strong>
                        . Người bạn này sẽ nhận được thông báo tham gia video
                        trực tiếp của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Bạn cũng có thể thêm một người bạn hoặc thành viên nhóm
                        đã yêu cầu tham gia video trực tiếp của mình bằng cách
                        nhấn vào <i className="fa-solid fa-user-check"></i> và
                        nhấn vào <strong>Phê duyệt</strong> bên cạnh tên của họ.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Khi bạn muốn xóa một người khỏi video trực tiếp của
                        mình, hãy nhấn vào{' '}
                        <i className="fa-solid fa-square-x"></i> trên video của
                        người bạn đó.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Khi bạn đang phát trực tiếp, bạn bè và thành viên nhóm cũng
                    có thể yêu cầu tham gia video và cần được bạn phê duyệt.
                  </Typography>
                )
              },

              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Cách tham gia video trực tiếp:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấn vào{' '}
                        <i className="fa-sharp fa-light fa-user-plus"></i> ở
                        cuối video trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nếu bạn muốn tham gia video trực tiếp với tư cách Trang,
                        nhấn vào <i className="fa-regular fa-chevron-down"></i>,
                        rồi nhấn vào Trang. Bạn chỉ có thể tham gia với tư cách
                        Trang nếu người phát cũng phát với tư cách Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấn vào <strong>Gửi yêu cầu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Khi yêu cầu được chấp nhận, bạn sẽ nhận được thông báo
                        chuẩn bị tham gia video trực tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Bạn cũng có thể tham gia video trực tiếp mà mình được
                        mời bằng cách đi đến thông báo và nhấn vào{' '}
                        <strong>Tham gia</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Lưu ý rằng người sáng tạo nội dung trực tiếp có thể đã tắt
                    tính năng yêu cầu tham gia.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Làm cách nào để chia sẻ video trực tiếp trên Emso sau khi video đó kết thúc?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn phát trực tiếp trên Emso, video trực tiếp của bạn sẽ
                    tự động tải lên trang cá nhân, Trang hoặc nhóm sau khi buổi
                    phát trực tiếp kết thúc.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>Cách chia sẻ lại video trực tiếp:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Bên dưới bài viết, nhấp vào{' '}
                        <i className="fa-solid fa-share"></i>
                        <strong>Chia sẻ</strong> ở dưới cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn nơi bạn muốn chia sẻ bài viết này. Tùy theo cài đặt
                        quyền riêng tư của bài viết, bạn có thể thấy các lựa
                        chọn sau:
                      </Typography>
                    ),
                    childrent: [
                      {
                        id: '1',
                        childrent_label: <Typography>Chia sẻ ngay</Typography>,
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bài viết sẽ được chia sẻ lên Bảng tin và dòng
                                thời gian của bạn theo phần cài đặt quyền riêng
                                tư hiện tại.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>Chia sẻ lên tin của bạn</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bài viết sẽ được chia sẻ lên Tin của bạn theo
                                cài đặt quyền riêng tư hiện tại.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>Chia sẻ lên Bảng tin</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bạn có thể điều chỉnh bài viết (ví dụ: thêm phần
                                mô tả) trước khi chia sẻ. Bạn có thể nhấp vào{' '}
                                <strong>công cụ chọn lọc đối tượng</strong> để thay
                                đổi đối tượng, rồi nhấp vào{' '}
                                <strong>Bài viết</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        childrent_label: (
                          <Typography>Gửi trong Emso chat</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Chọn bạn bè hoặc nhóm mà bạn muốn gửi tin nhắn
                                riêng, rồi nhấp vào <strong>Gửi</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        childrent_label: (
                          <Typography>Chia sẻ lên nhóm</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Nhập tên nhóm và thêm phần mô tả, rồi nhấp vào{' '}
                                <strong>Đăng</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        childrent_label: (
                          <Typography>
                            Chia sẻ lên trang cá nhân của bạn bè
                          </Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Nhập tên bạn bè, rồi nhấp vào{' '}
                                <strong>Đăng</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '7',
                        childrent_label: (
                          <Typography>Chia sẻ lên Trang</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bạn chỉ có thể chia sẻ lên Trang mình quản lý.
                                Nhấp vào menu thả xuống để chọn Trang, rồi nhấp
                                vào <strong>Chia sẻ</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '8',
                        childrent_label: (
                          <Typography>Lựa chọn khác...</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Chọn để xem thêm tùy chọn chia sẻ bài viết.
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
      },
      {
        id: 'live_stream2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Khắc phục sự cố',
        item_child: [
          {
            id: '11',
            title_child:
              'Có những nguyên tắc nào về định dạng video để phát trực tiếp trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tính năng phát trực tiếp trên Emso hỗ trợ nhiều quy cách
                        video khác nhau. Tốc độ Internet và khả năng phần cứng
                        sẽ là yếu tố xác định lựa chọn phù hợp nhất cho bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Những nguyên tắc này sẽ hữu ích trong hầu hết các tình
                        huống. Để có kết quả tốt nhất, hãy nhớ phát thử trước
                        khi tiến hành bất kỳ sự kiện nào theo kế hoạch.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Đề xuất dành cho video trực tiếp',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Lựa chọn dành cho video:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Độ phân giải: 1080p (1920 x 1080)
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
                            Khung hình/giây: 30 khung hình/giây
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
                            Khoảng tốc độ bit: 3.000-6.000 Kbps
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Khung hình chính: 2 giây</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Codec của video: H.264, Cấp 4.1
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Giới hạn thời gian 8 giờ</Typography>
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
                        Lựa chọn dành cho âm thanh:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Tốc độ lấy mẫu: 44,1 kHz</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Bố cục kênh: âm thanh stereo</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Tốc độ bit: 128 Kbps</Typography>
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
                        Tìm hiểu thêm về{' '}
                        <strong>toàn bộ quy cách phát trực tiếp được hỗ trợ</strong>
                        . Bạn cũng có thể tìm hiểu thêm về{' '}
                        <strong>cách phát trực tiếp trên Emso</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '12',
            title_child:
              'Video trực tiếp trên Emso có giới hạn thời gian không?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Có. Giới hạn thời gian cho phiên video trực tiếp trên Emso
                    là 8 giờ.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '13',
            title_child:
              'Có giới hạn thời gian khi phát trực tiếp trên Emso không?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có giới hạn về thời lượng bạn phát trực tiếp trên Emso.
                        Giới hạn này sẽ thay đổi tùy vào thiết bị nào bạn dùng
                        để phát trực tiếp.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Máy tính</strong>: Giới hạn thời gian phát
                            trực tiếp là 8 giờ.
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
                            <strong>
                              Phần mềm phát trực tiếp bên ngoài/API
                            </strong>
                            : Giới hạn thời gian phát trực tiếp là 8 giờ.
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
                            <strong>Thiết bị di động</strong>: Giới hạn thời
                            gian phát trực tiếp là 8 giờ.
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
            id: '14',
            title_child: 'Tôi gặp sự cố khi phát trực tiếp lên Emso.',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đang tìm cách phát trực tiếp lên Emso nhưng gặp
                        sự cố:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phải đảm bảo bạn sử dụng trình duyệt web Google
                            Chrome khi phát trực tiếp trên máy tính.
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
                            Lưu ý rằng sau khi bạn bắt đầu phát trực tiếp, có
                            thể mất 10 giây để luồng video hiển thị ở khu vực
                            xem trước.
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
                            Kiểm tra xem URL máy chủ và/hoặc khóa luồng có được
                            sao chép chính xác không.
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
                            Phải đảm bảo kết nối Internet ổn định.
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
                            Tắt phần mềm chặn quảng cáo hoặc các plugin trình
                            duyệt có thể ngăn việc tải của trình phát video.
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
                            Kiểm tra cài đặt tường lửa và phải đảm bảo đã cho
                            phép RTMP.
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
                            Đảm bảo khóa và URL máy chủ vẫn nằm trong thời hạn
                            hiệu lực 7 ngày. Nếu đã vượt quá thời hạn này, hãy
                            tạo URL và khóa mới.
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
            id: '15',
            title_child:
              'Tôi có thể lưu video trực tiếp trên Emso vào máy tính sau khi video kết thúc không?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Có, bạn có thể tải video trực tiếp của mình trên Emso xuống
                    máy tính sau khi buổi phát trực tiếp kết thúc nếu bạn chưa
                    xóa video đó. Sau khi buổi phát trực tiếp kết thúc, video sẽ
                    tự động đăng lên dòng thời gian và lưu vào thư viện video
                    trên Emso của bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Cách tải video trực tiếp xuống máy tính:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>Đăng nhập Emso bằng máy tính.</Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Sau khi buổi phát trực tiếp kết thúc, nhấp vào ảnh đại
                        diện ở góc trên cùng bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Video</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Video của bạn</strong>, rồi nhấp vào
                        video mà bạn muốn tải xuống từ thư viện video.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải, rồi nhấp vào{' '}
                        <strong>Tải video xuống</strong>. Video sẽ bắt đầu tải
                        xuống trên máy tính.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nếu video không tự động bắt đầu tải xuống, bạn nên làm
                        mới trình duyệt. Nhấp vào , rồi nhấp vào{' '}
                        <strong>Tải xuống</strong> để tải video xuống.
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
    id: 'album',
    title: 'Ảnh và video',
    title_helper: 'Album',
    list_item: [
      {
        id: 'album',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Bạn có thể tạo album trên Emso bằng bộ sưu tập ảnh, video hoặc
                bài viết từ thời gian hay địa điểm đặc biệt, chẳng hạn như tiệc
                sinh nhật hoặc kỳ nghỉ.
              </Typography>
            )
          }
        ],
        title_item: 'Bắt đầu',
        item_child: [
          {
            id: '1',
            title_child: 'Tạo album trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể tạo album trên Emso bằng bộ sưu tập ảnh và video.
                    Không thể thêm video dạng phát trực tiếp vào album.
                  </Typography>
                )
              },
              {
                id: '2',
                text: <Typography>Cách tạo album mới:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào tên bạn ở bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Bên dưới ảnh đại diện của bạn, nhấp vào{' '}
                        <strong>Ảnh</strong>, rồi nhấp vào{' '}
                        <strong>Album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-square-plus"></i>{' '}
                        <strong>Tạo album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-duotone fa-images"></i>
                        <strong>Tải ảnh hoặc video lên</strong> và chọn ảnh hoặc
                        video trên thiết bị của bạn để thêm vào album, rồi nhấp
                        vào <strong>Mở</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>Chọn đối tượng và nhập tên album.</Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Sau khi đăng album, bạn có thể thêm mô tả vào album đó.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Cách thêm mô tả vào album:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào tên bạn ở bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Bên dưới ảnh đại diện của bạn, nhấp vào{' '}
                        <strong>Ảnh</strong>, rồi nhấp vào{' '}
                        <strong>Album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào album mà bạn muốn thêm mô tả.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải album, nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i> rồi nhấp
                        vào <strong>Cập nhật album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Sau khi thêm mô tả, nhấp vào <strong>Lưu</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Bạn cũng có thể{' '}
                    <strong>di chuyển ảnh hoặc video giữa các album</strong> nếu
                    cần.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Tìm hiểu thêm về <strong>album trên Emso</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Xóa trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn xóa album thì cũng sẽ xóa các ảnh trong album đó.
                    Sau khi xóa album, bạn không thể khôi phục lại được album
                    đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: Bạn không thể xóa một số album ảnh, trong đó có Ảnh
                    đại diện, Ảnh bìa và Ảnh từ di động. Bạn vẫn có thể{' '}
                    <strong>xóa ảnh</strong> trong các album đó.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Cách xóa album:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso,
                        rồi nhấp vào tên trang cá nhân của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ảnh</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Album</strong>, sau đó nhấp vào album
                        muốn xóa.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải và nhấp vào{' '}
                        <strong>Xóa album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xóa album</strong> để xác nhận.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Tìm hiểu{' '}
                    <strong>
                      cách quản lý phần cài đặt quyền riêng tư của album.
                    </strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child: 'Thêm vào album hiện có trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn chỉ thêm được vào <strong>album mình đã tạo</strong> hoặc{' '}
                    <strong>album chung mà bạn là người đóng góp</strong>. Không thể
                    thêm video trực tiếp vào album.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: Bạn có thể tải lên đến 1000 ảnh vào một album.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Cách thêm ảnh hoặc video vào album hiện có:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso,
                        rồi nhấp vào tên trang cá nhân của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ảnh</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Album</strong>, rồi nhấp vào album bạn
                        muốn thêm ảnh.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: <Typography>Nhấp chọn “Cập nhật Album”</Typography>
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>Nhấp chọn Tải ảnh hoặc video lên</Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Chọn ảnh hoặc video muốn thêm rồi nhấp “Mở”
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp chọn “Lưu thay đổi” để lưu ảnh mới thêm.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Cài đặt quyền riêng tư của album sẽ xác định{' '}
                    <strong>ai có thể xem bài viết của bạn</strong>. Bạn không thể
                    thay đổi quyền riêng tư của bài viết nếu không thay đổi
                    quyền riêng tư của album.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Tìm hiểu cách <strong>thêm ảnh vào album sau khi đăng</strong>.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'album2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt và quyền riêng tư',
        item_child: [
          {
            id: '10',
            title_child:
              'Thay đổi cài đặt quyền riêng tư của album ảnh trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách chỉnh sửa phần cài đặt quyền riêng tư cho album ảnh:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải Emso, bạn hãy nhấp vào ảnh đại diện
                        của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ảnh</strong>, rồi nhấp vào{' '}
                        <strong>Album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào album mà bạn muốn thay đổi phần cài đặt quyền
                        riêng tư.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải, nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i>, rồi
                        nhấp vào <strong>Cập nhật album</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào phần cài đặt quyền riêng tư hiện tại (Ví dụ:{' '}
                        <strong>Công khai</strong>).
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>Nhấp vào để chọn đối tượng mới.</Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu thay đổi để hoàn tất</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Chỉ người đăng album mới thay đổi được phần cài đặt quyền
                    riêng tư. Tìm hiểu những gì nên làm nếu bạn không thích ảnh
                    gắn thẻ mình.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tìm hiểu cách{' '}
                    <strong>chỉnh sửa cài đặt quyền riêng tư cho từng ảnh</strong>.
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
    id: 'fix_picture_video',
    title: 'Ảnh và video',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_picture_video',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Dưới đây là những hướng dẫn về cách khắc phục sự cố ảnh và
                video. Nếu bạn nhìn thấy ảnh hoặc video vi phạm{' '}
                <strong>Tiêu chuẩn cộng đồng của Emso</strong>, hãy tìm hiểu cách{' '}
                <strong>báo cáo</strong>.
              </Typography>
            )
          }
        ],
        title_item: 'Ảnh',
        item_child: [
          {
            id: '1',
            title_child: 'Tôi không tải được ảnh lên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi đăng hoặc tải ảnh lên Emso, hãy
                        thử một số cách sau đây.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Quản lý phần mềm chặn quảng cáo
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn đang sử dụng phần mềm chặn quảng cáo, hãy
                            tắt đi hoặc đảm bảo đưa Emso vào trường hợp ngoại
                            lệ.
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
                        Kiểm tra định dạng ảnh
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tải lên ảnh gốc thay vì phiên bản đã chỉnh sửa.
                            Nguyên nhân không tải ảnh lên được có thể là do
                            chỉnh sửa ảnh (ví dụ: bằng iPhoto hoặc Photoshop)
                            trước khi tải lên.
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
                            Bạn nên tải lên file JPEG, BMP, PNG, GIF hoặc TIFF.
                            Nếu bạn tải file PNG lên, tốt nhất nên giữ kích
                            thước file đó dưới 1 MB. File PNG lớn hơn 1 MB có
                            thể bị bể hình.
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
                            Kiểm tra kích thước ảnh. Bạn nên tải lên các ảnh
                            dưới 15 MB.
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
                        Cập nhật trình duyệt
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đảm bảo bạn đang sử dụng phiên bản mới nhất của{' '}
                            <strong>trình duyệt</strong>.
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
                        Kiểm tra hộp thư hỗ trợ của Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu vẫn gặp sự cố, hãy đi đến{' '}
                            <strong>Hộp thư hỗ trợ</strong>. Nếu đã nhận cảnh cáo về
                            việc đăng nội dung lạm dụng, bạn có thể{' '}
                            <strong>tạm thời bị chặn</strong> tải ảnh lên.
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
                        Hãy cho chúng tôi biết nếu bạn vẫn gặp sự cố khi thêm
                        ảnh
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu vẫn gặp sự cố dù đã thử những gợi ý này, hãy tìm
                            hiểu cách <strong>báo cáo sự cố</strong>.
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
              'Ảnh đang tải dưới dạng hộp đen, hộp trống hoặc hình ảnh bị vỡ.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu không thể xem ảnh trên Emso và thay vào đó bạn đang
                        thấy hộp đen, hộp trống hoặc hình ảnh bị vỡ, bạn có thể{' '}
                        <strong>báo cáo sự cố</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Lý do bạn có thể bị chặn sử dụng tính năng trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi hiểu rằng có thể bạn có ý tốt hoặc chưa biết{' '}
                        <strong>
                          chính sách của chúng tôi về hành vi được chấp nhận
                        </strong>
                        . Chúng tôi cũng hiểu rằng lệnh chặn này có thể gây khó
                        chịu cho bạn. Để Emso luôn cởi mở và thân thiện, chúng
                        tôi cố gắng ngăn mọi người lạm dụng Emso, cho dù là vô
                        tình, ngay cả khi bạn cảm thấy điều mình làm là có thể
                        chấp nhận được.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Lý do bạn có thể bị chặn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hệ thống bảo mật của chúng tôi nhận thấy nội dung
                            bạn đăng hoặc chia sẻ có vẻ đáng ngờ hoặc mang tính
                            lạm dụng.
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
                            Các tin nhắn hoặc lời mời kết bạn mà bạn gửi bị đánh
                            dấu là không mong muốn.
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
                            Bạn làm điều gì đó không tuân thủ Tiêu chuẩn cộng
                            đồng của chúng tôi.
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
                        <strong>Lưu ý</strong>: Thời hạn chặn phụ thuộc vào mức
                        độ nghiêm trọng của hành vi vi phạm và lịch sử của bạn
                        trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Cách tránh bị chặn trong tương lai
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xem lại <strong>Tiêu chuẩn cộng đồng</strong> của chúng
                            tôi để biết những loại nội dung nào được phép chia
                            sẻ trên Emso.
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
                            Chỉ nhắn tin cho những người mà bạn đã quen biết.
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
                            Chỉ gửi lời mời kết bạn đến những người mà bạn quen
                            biết.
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
              'Tôi không thấy nút "Thêm ảnh" trong album của mình trên Emso. Làm cách nào để thêm ảnh?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể không thấy nút Thêm ảnh nếu:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Bạn đã thêm 1.000 ảnh vào album. Lựa chọn Thêm ảnh sẽ
                        biến mất khỏi album khi bạn đạt giới hạn này. Bạn có thể
                        tạo lập một album với những hình ảnh mới
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Album được tạo tự động. Bạn sẽ không thấy nút Thêm ảnh
                        khi xem những album sau:
                      </Typography>
                    ),
                    childrent: [
                      {
                        childrent_label:
                          'Video: Album này gồm tất cả các video mà bạn đã tải lên Nền tảng. Để thêm vào album, bạn cần đăng một video.'
                      },
                      {
                        childrent_label:
                          'Ảnh đáng chú ý: Album này gồm tất cả các ảnh mà bạn đã thêm vào phần đáng chú ý trên trang cá nhân. Để thêm vào album, bạn cần đánh dấu ảnh là đáng chú ý.'
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Đã xảy ra lỗi khi tôi gắn thẻ ảnh trên Emso.',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tính năng gắn thẻ ảnh hoạt động khác nhau tùy theo thiết bị.{' '}
                    <strong>Tìm hiểu thêm về tính năng gắn thẻ ảnh</strong> và cách
                    hoạt động của tính năng này.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu tính năng gắn thẻ ảnh không hoạt động đúng cách, hãy
                    <strong> cho chúng tôi biết</strong>.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'fix_picture_video1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Video',
        item_child: [
          {
            id: '7',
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
                            Video thuộc<strong> định dạng được hỗ trợ</strong>. Định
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
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Thêm cùng một video nhiều lần cũng sẽ không hữu
                        hiệu. Bạn vẫn có thể sử dụng Internet trong khi thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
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
            id: '8',
            title_child: 'Tôi gặp sự cố khi phát trực tiếp lên Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đang tìm cách phát trực tiếp lên Emso nhưng gặp
                        sự cố:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phải đảm bảo bạn sử dụng trình duyệt web Google
                            Chrome khi phát trực tiếp trên máy tính.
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
                            Lưu ý rằng sau khi bạn bắt đầu phát trực tiếp, có
                            thể mất 10 giây để luồng video hiển thị ở khu vực
                            xem trước.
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
                            Kiểm tra xem URL máy chủ và/hoặc khóa luồng có được
                            sao chép chính xác không.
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
                            Phải đảm bảo kết nối Internet ổn định.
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
                            Tắt phần mềm chặn quảng cáo hoặc các plugin trình
                            duyệt có thể ngăn việc tải của trình phát video.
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
                            Kiểm tra cài đặt tường lửa và phải đảm bảo đã cho
                            phép RTMP.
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
                            Đảm bảo khóa và URL máy chủ vẫn nằm trong thời hạn
                            hiệu lực 7 ngày. Nếu đã vượt quá thời hạn này, hãy
                            tạo URL và khóa mới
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
                    Nếu bạn muốn gỡ video đó khỏi Emso, hãy yêu cầu người đăng
                    <strong> gỡ video xuống</strong>.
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
                itemChild: [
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
                        ở trên cùng bên ph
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
                itemChild: [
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
                        , rồi nhấp vào{' '}
                        <strong>
                          Nhật ký hoạt động{' '}
                          <i className="fa-regular fa-list"></i>
                        </strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Xem lại bài viết có gắn thẻ</strong> bạn
                        hoặc <strong>Hoạt động có gắn thẻ bạn</strong> ở menu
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
  },
  {
    id: 'tag',
    title: 'Ảnh và video',
    title_helper: 'Gắn thẻ',
    list_item: [
      {
        id: 'album',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tính năng gắn thẻ hoạt động như thế nào',
        item_child: [
          {
            id: '1',
            title_child:
              'Tính năng gắn thẻ trên Emso là gì và hoạt động như thế nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi gắn thẻ ai đó, bạn tạo một liên kết đến trang cá
                        nhân của họ. Điều này nghĩa là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bài viết mà bạn gắn thẻ người đó cũng có thể được
                            thêm vào dòng thời gian của họ.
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
                                Ví dụ: bạn có thể gắn thẻ vào ảnh để cho biết ai
                                có mặt trong đó hoặc đăng trạng thái mới và cho
                                biết mình đang ở cạnh ai. Nếu bạn gắn thẻ bạn bè
                                trong trạng thái mới cập nhật của mình, bất kỳ
                                ai xem trạng thái đó đều có thể nhấp vào tên của
                                người bạn này và đi đến trang cá nhân của họ.
                                Trạng thái mới của bạn cũng có thể hiển thị trên
                                dòng thời gian của người bạn đó.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Khi bạn gắn thẻ ai đó, họ sẽ được thông báo.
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
                            Ngoài ra, nếu bạn hoặc bạn bè gắn thẻ ai đó trong
                            bài viết của bạn, bài viết đó có thể hiển thị với
                            đối tượng bạn chọn và bạn bè của người được gắn thẻ.
                            Tìm hiểu thêm về điều gì sẽ xảy ra khi bạn{' '}
                            <strong>tạo thẻ</strong>.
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
                            Thẻ trong ảnh và bài viết của những người không phải
                            là bạn bè có thể hiển thị trong phần xem lại dòng
                            thời gian. Đây là nơi bạn quyết định có để thẻ xuất
                            hiện trên dòng thời gian của mình hay không. Bạn
                            cũng có thể chọn xem lại thẻ do bất kỳ ai gắn, bao
                            gồm bạn bè mình.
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
        id: 'tag1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '4',
            title_child:
              'Tính năng gắn thẻ trên Emso là gì và hoạt động như thế nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi gắn thẻ ai đó, bạn tạo một liên kết đến trang cá
                        nhân của họ. Điều này nghĩa là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bài viết mà bạn gắn thẻ người đó cũng có thể được
                            thêm vào dòng thời gian của họ.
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
                                Ví dụ: bạn có thể gắn thẻ vào ảnh để cho biết ai
                                có mặt trong đó hoặc đăng trạng thái mới và cho
                                biết mình đang ở cạnh ai. Nếu bạn gắn thẻ bạn bè
                                trong trạng thái mới cập nhật của mình, bất kỳ
                                ai xem trạng thái đó đều có thể nhấp vào tên của
                                người bạn này và đi đến trang cá nhân của họ.
                                Trạng thái mới của bạn cũng có thể hiển thị trên
                                dòng thời gian của người bạn đó.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Khi bạn gắn thẻ ai đó, họ sẽ được thông báo.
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
                            Ngoài ra, nếu bạn hoặc bạn bè gắn thẻ ai đó trong
                            bài viết của bạn, bài viết đó có thể hiển thị với
                            đối tượng bạn chọn và bạn bè của người được gắn thẻ.
                            Tìm hiểu thêm về điều gì sẽ xảy ra khi bạn{' '}
                            <strong>tạo thẻ</strong>.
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
                            Thẻ trong ảnh và bài viết của những người không phải
                            là bạn bè có thể hiển thị trong phần xem lại dòng
                            thời gian. Đây là nơi bạn quyết định có để thẻ xuất
                            hiện trên dòng thời gian của mình hay không. Bạn
                            cũng có thể chọn xem lại thẻ do bất kỳ ai gắn, bao
                            gồm bạn bè mình.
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
        id: 'tag2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Ai có thể thấy thẻ',
        item_child: [
          {
            id: '5',
            title_child:
              'Ai có thể xem ảnh của tôi và ảnh mà tôi được gắn thẻ trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ảnh của bạn và ảnh mà bạn được gắn thẻ sẽ hiển thị với:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Đối tượng được chia sẻ</strong>.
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
                            Những người được gắn thẻ trong ảnh.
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
                            <strong>
                              Bạn bè mà người được gắn thẻ chọn để thêm
                            </strong>{' '}
                            vào đối tượng.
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
                        Để điều chỉnh ai có thể xem ảnh bạn tải lên, hãy thay
                        đổi đối tượng hoặc xóa họ. Nếu bị gắn thẻ trong ảnh mình
                        không thích, bạn có thể <strong>gỡ thẻ</strong> hoặc yêu cầu
                        người đó gỡ ảnh xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng ảnh và bài viết đã ẩn khỏi dòng thời gian của
                        bạn vẫn hiển thị với những người này ở các nơi khác trên
                        Emso, chẳng hạn như trên Bảng feed và trong phần tìm
                        kiếm. Để xem và xem lại bài viết bạn đã ẩn khỏi dòng
                        thời gian của mình, hãy truy cập{' '}
                        <strong>nhật ký hoạt động</strong>.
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
              'Khi tôi gắn thẻ một người nào đó trong bài viết hoặc ảnh, những ai có thể xem bài viết hoặc ảnh đó?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn gắn thẻ một người nào đó, ảnh hoặc bài viết đó có
                    thể được chia sẻ với người được gắn thẻ lẫn bạn bè của họ.
                    Điều này có nghĩa là nếu bạn không đưa bạn bè của họ vào đối
                    tượng thì bạn bè của họ vẫn có thể xem được nội dung đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Ví dụ: nếu bạn gắn thẻ Hoa vào một bức ảnh và chia sẻ bức
                    ảnh đó với bạn bè của bạn, đối tượng sẽ được mở rộng thành
                    Bạn bè (+), nghĩa là bao gồm bạn bè của bạn và bạn bè của
                    Hoa.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách ẩn ảnh hoặc bài viết của bạn để bạn bè của người được
                    gắn thẻ không xem được:
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Nếu bạn không muốn bạn bè của người được gắn thẻ xem ảnh,
                    bài viết hoặc nội dung khác của mình, bạn có thể tắt mục cài
                    đặt này cho từng bài viết trước hoặc sau khi đăng. Cách tắt
                    mục cài đặt này:
                  </Typography>
                ),
                itemChild: [
                  {
                    id: '1',
                    label: <Typography>Đi đến ảnh hoặc bài viết.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chỉnh sửa đối tượng</strong> trên menu bên
                        phải.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu thay đổi </strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Lưu ý:
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Đối tượng cũng được mở rộng thành Bạn bè (+) khi người khác
                    gắn thẻ bài viết hoặc ảnh của bạn. Tìm hiểu cách{' '}
                    <strong>phê duyệt hoặc bỏ qua thẻ</strong> được bạn bè thêm vào
                    bài viết của bạn để cho phép thẻ xuất hiện trên Emso hay
                    không.
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Tìm hiểu thêm về cách{' '}
                    <strong>
                      gắn thẻ mọi người hoặc Trang trong ảnh trên Emso
                    </strong>
                    .
                  </Typography>
                )
              }
            ]
          },
          {
            id: '7',
            title_child:
              'Nếu một người thêm thẻ vào ảnh hoặc bài viết khác do tôi chia sẻ, ai có thể nhìn thấy thẻ đó?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi một người thêm thẻ vào nội dung do bạn chia sẻ, thẻ
                        đó sẽ hiển thị với:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Đối tượng bạn chọn cho bài viết hoặc ảnh đó
                            </strong>
                            .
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
                            Người được gắn thẻ trong bài viết đó và bạn bè của
                            họ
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
                        Nếu bạn muốn điều chỉnh chế độ hiển thị này, hãy nhấp
                        vào <strong>bộ chọn đối tượng</strong> bên cạnh tin, chọn{' '}
                        <strong>Tùy chỉnh</strong> và bỏ chọn ô{' '}
                        <strong>Bạn bè của người được gắn thẻ</strong>. Bạn có
                        thể xem lại và phê duyệt thẻ từ những người không phải
                        bạn bè. Bạn cũng có thể xem lại thẻ mà bạn bè thêm vào
                        bài viết của bạn bằng cách bật tính năng xem lại thẻ.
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
              'Kiểm soát những ai có thể xem bài viết và ảnh bạn được gắn thẻ trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Chọn đối tượng có thể xem bài viết mà bạn đã được gắn thẻ
                    sau khi bài viết đó xuất hiện trên trang cá nhân của bạn
                  </Typography>
                )
              },

              {
                id: '2',
                card: {
                  avt: 'https://snapi.emso.asia/system/media_attachments/files/110/433/970/703/421/166/original/74336e4518e43691.jpeg',
                  title: 'Thay đổi cài đặt tại đây',
                  type: 'Ai có thể xem bài viết có gắn thẻ bạn trên trang cá nhân của bạn?',
                  text_child: '',
                  icon: <i className="fa-solid fa-users-line"></i>,
                  btn: 'Bạn của bạn bè'
                }
              },

              {
                id: '3',
                text: <Typography></Typography>,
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Trang cá nhân và gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm mục cài đặt{' '}
                        <strong>
                          Ai có thể xem bài viết mà bạn được gắn thẻ trên trang
                          cá nhân?
                        </strong>{' '}
                        và nhấp vào <strong>Chỉnh sửa</strong> ở ngoài cùng bên
                        phải.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn đối tượng gồm những người (như{' '}
                        <strong>Bạn bè</strong>) mà bạn muốn họ có thể xem bài
                        viết bạn được gắn thẻ.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Bạn cũng có thể xem lại ảnh và bài viết có gắn thẻ mình
                    trước khi ảnh/bài viết đó xuất hiện trên trang cá nhân bằng
                    lựa chọn{' '}
                    <strong>
                      Xem lại bài viết có gắn thẻ bạn trước khi bài viết xuất
                      hiện trên trang cá nhân của bạn?
                    </strong>{' '}
                    trong phần cài đặt <strong>Trang cá nhân và gắn thẻ</strong>
                    .
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Lưu ý rằng ảnh và bài viết bạn ẩn khỏi trang cá nhân của
                    mình sẽ hiển thị với đối tượng được chia sẻ ảnh/bài viết đó
                    ở nơi khác trên Emso, chẳng hạn như trong Bảng feed và phần
                    Tìm kiếm.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Xem cài đặt<strong> Trang cá nhân và gắn thẻ</strong> của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Tôi đã ẩn ảnh hoặc bài viết được gắn thẻ khỏi dòng thời gian Emso của mình, nhưng mọi người vẫn nhìn thấy',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn ẩn ảnh hoặc bài viết mình được gắn thẻ khỏi dòng
                        thời gian, mọi người sẽ không thấy nội dung đó khi truy
                        cập dòng thời gian của bạn. Tuy nhiên, ảnh hoặc bài viết
                        sẽ vẫn hiển thị với đối tượng được chia sẻ ở những nơi
                        khác trên Emso, chẳng hạn như trong Bảng feed hoặc phần
                        Tìm kiếm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>Lưu ý:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Người tải ảnh lên sẽ chọn đối tượng cho ảnh đó. Nếu
                            bạn được gắn thẻ vào nội dung nào đó mình không
                            thích, bạn có thể <strong>gỡ thẻ</strong> hoặc yêu cầu
                            người đăng gỡ nội dung đó xuống.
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
                            Bạn cũng có thể điều chỉnh{' '}
                            <strong>
                              phần cài đặt quyền riêng tư về trang cá nhân và
                              gắn thẻ
                            </strong>{' '}
                            để chọn đối tượng có thể xem nội dung trên dòng thời
                            gian của bạn.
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
        id: 'tag3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Phê duyệt hoặc gỡ thẻ',
        item_child: [
          {
            id: '11',
            title_child:
              'Ai có thể gắn thẻ tôi và làm cách nào để biết khi ai đó gắn thẻ tôi trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bất kỳ ai cũng có thể gắn thẻ bạn trong ảnh và bài viết
                    khác. Thẻ từ những người không phải là bạn bè có thể xuất
                    hiện trong phần <strong>xem lại dòng thời gian</strong>. Tại
                    đây, bạn có thể quyết định có cho phép các thẻ đó xuất hiện
                    trên dòng thời gian của mình hay không. Hãy nhớ rằng bài
                    viết bạn chọn không cho hiển thị trên dòng thời gian của
                    mình vẫn có thể xuất hiện trong Bảng feed và nơi khác trên
                    Emso.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tùy theo cài đặt, bạn sẽ nhận được thông báo khi ai đó gắn
                    thẻ mình. Trong phần cài đặt, bạn có thể chọn nhận thông báo
                    nào về thẻ.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Bạn cũng có thể chọn xem lại ảnh mà bạn bè gắn thẻ mình
                    trước khi ảnh đó xuất hiện trên dòng thời gian của bạn bằng
                    cách bật tính năng <strong>xem lại dòng thời gian</strong>.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Nếu không thích nội dung nào đó mà mình được gắn thẻ, bạn có
                    thể <strong>gỡ thẻ</strong> hoặc{' '}
                    <strong>yêu cầu người gắn thẻ gỡ bài viết</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '12',
            title_child:
              'Làm cách nào để gỡ thẻ khỏi ảnh hoặc bài viết mà tôi được gắn thẻ trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nếu gặp khó khăn khi tìm ảnh hoặc bài viết mình muốn ẩn, bạn
                    có thể sử dụng <strong>nhật ký hoạt động để tìm.</strong>
                  </Typography>
                )
              },

              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Gỡ thẻ khỏi bài viết
                  </Typography>
                ),
                itemChild: [
                  {
                    id: '1',
                    label: <Typography>Đi đến bài viết đó.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Gỡ thẻ</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Gỡ thẻ khỏi ảnh
                  </Typography>
                ),
                itemChild: [
                  {
                    id: '1',
                    label: <Typography>Đi đến ảnh.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Gỡ thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>OK</strong> để xác nhận.
                      </Typography>
                    )
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Khi gỡ thẻ, hãy lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thẻ đó sẽ không còn xuất hiện trên bài viết hoặc ảnh
                            nữa, nhưng bài viết hoặc ảnh đó vẫn hiển thị với đối
                            tượng được chia sẻ.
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
                            Mọi người có thể xem bài viết hoặc ảnh ở các vị trí
                            như Bảng feed hoặc kết quả tìm kiếm.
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
                        Để gỡ bài viết hoặc ảnh đó khỏi Emso, bạn có thể{' '}
                        <strong>yêu cầu người đăng gỡ xuống</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '13',
            title_child:
              'Ai có thể gắn thẻ tôi vào một vị trí và làm cách nào để biết mình được gắn thẻ trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bất kỳ ai cũng có thể gắn thẻ bạn vào bài viết của họ,
                        kể cả khi họ thêm vị trí. Bạn sẽ nhìn thấy thông báo nếu
                        mình được gắn thẻ. Nếu ai đó không phải bạn bè gắn thẻ
                        bạn, bạn sẽ nhận được yêu cầu phê duyệt thẻ trước khi
                        thẻ xuất hiện trên dòng thời gian của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: <Typography>Nếu muốn, bạn có thể:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong> Gỡ bài viết</strong> khỏi dòng thời gian của
                            mình.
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
                            <strong>Gỡ thẻ</strong> bất cứ lúc nào.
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
                            Bật lựa chọn <strong>xem lại bài viết</strong> trước khi
                            bài viết xuất hiện trên dòng thời gian của bạn.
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
                            Xem lại <strong>cài đặt tài khoản</strong> để kiểm soát
                            việc ai có thể xem khi bài viết về bạn xuất hiện
                            trên dòng thời gian của bạn.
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
                        Tìm hiểu thêm về{' '}
                        <strong>cách tính năng chia sẻ vị trí</strong> của bạn hoạt
                        động.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '14',
            title_child:
              'Bật tính năng Xem lại dòng thời gian để xem bài viết có gắn thẻ bạn',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn bè gắn thẻ bạn trong bài viết trên Emso, bài viết đó
                    sẽ tự động xuất hiện trên trang cá nhân của bạn. Nếu bạn
                    muốn xét duyệt tất cả bài viết (bao gồm cả bài viết của bạn
                    bè) trước khi các bài viết đó xuất hiện trên trang cá nhân
                    của bạn, hãy bật tính năng Xem lại dòng thời gian.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: nếu ai đó không phải là bạn bè gắn thẻ bạn trong bài
                    viết, bạn sẽ được nhắc xét duyệt trước khi bài viết đó xuất
                    hiện trên trang cá nhân của mình, ngay cả khi chưa bật tính
                    năng Xem lại dòng thời gian.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Bật tính năng Xem lại dòng thời gian hoặc xem lại phần cài
                    đặt cho tính năng này
                  </Typography>
                )
              },

              {
                id: '4',
                card: {
                  avt: 'https://snapi.emso.asia/system/media_attachments/files/110/433/970/703/421/166/original/74336e4518e43691.jpeg',
                  title: 'Thay đổi cài đặt tại đây',
                  type: 'Xem lại bài viết có gắn thẻ bạn trước khi bài viết xuất hiện trên trang cá nhân của bạn?',
                  text_child:
                    'Tính năng này chỉ kiểm soát những gì được phép xuất hiện trên trang cá nhân của bạn. Bài viết có gắn thẻ bạn vẫn sẽ hiển thị trong kết quả tìm kiếm, Bảng tin và những nơi khác trên Emso.',
                  icon: '',
                  btn: <Switch {...label} />
                }
              },

              {
                id: '3',
                text: <Typography></Typography>,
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Trang cá nhân và gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm mục cài đặt{' '}
                        <strong>
                          Ai có thể xem bài viết mà bạn được gắn thẻ trên trang
                          cá nhân?
                        </strong>{' '}
                        và nhấp vào <strong>Chỉnh sửa</strong> ở ngoài cùng bên
                        phải.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn <strong>Đã bật</strong> hoặc{' '}
                        <strong>Đã tắt</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    <strong>Lưu ý</strong>: Tính năng Xem lại dòng thời gian chỉ
                    kiểm soát nội dung được phép xuất hiện trên trang cá nhân
                    của bạn. Bài viết mà bạn được gắn thẻ vẫn có thể xuất hiện
                    trong phần Tìm kiếm, Bảng feed và những nơi khác trên Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '15',
            title_child:
              'Chọn đối tượng có thể nhìn thấy bài viết có gắn thẻ bạn trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Khi ai đó gắn thẻ bạn trong một bài viết, bài viết đó sẽ
                    hiển thị với:
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Đối tượng được chọn</strong> bởi người tạo bài viết.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Đối tượng bạn chỉ định trong{' '}
                    <strong>phần cài đặt Trang cá nhân và gắn thẻ</strong>. Bạn có
                    thể chọn tự động thêm bạn bè, chọn bạn bè cụ thể hoặc không
                    thêm bất kỳ ai vào đối tượng của bài viết mà mình được gắn
                    thẻ.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Chọn đối tượng cho bài viết có gắn thẻ bạn
                  </Typography>
                )
              },

              {
                id: '4',
                card: {
                  avt: 'https://snapi.emso.asia/system/media_attachments/files/110/433/970/703/421/166/original/74336e4518e43691.jpeg',
                  title: 'Thay đổi cài đặt tại đây',
                  type: 'Khi bạn được gắn thẻ trong một bài viết, bạn muốn thêm ai vào đối tượng của bài viết nếu họ chưa thể nhìn thấy bài viết đó?',
                  text_child:
                    'Họ có thể nhìn thấy các bài viết này ở những nơi như Bảng feed và tìm kiếm.',
                  icon: <i className="fa-duotone fa-user-group"></i>,
                  btn: 'Bạn bè'
                }
              },

              {
                id: '3',
                text: <Typography></Typography>,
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Trang cá nhân và gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm cài đặt{' '}
                        <strong>
                          Khi bạn được gắn thẻ trong một bài viết, bạn muốn thêm
                          ai vào đối tượng của bài viết nếu họ chưa thể nhìn
                          thấy bài viết?
                        </strong>{' '}
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Chọn đối tượng (ví dụ: <strong>Chỉ mình tôi</strong>).
                      </Typography>
                    )
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cài đặt này mặc định áp dụng cho{' '}
                            <strong>Bạn bè</strong>. Điều đó có nghĩa là khi bạn
                            được gắn thẻ trong một bài viết thì bạn và bạn bè
                            đều xem được bài viết này, dù họ không phải là đối
                            tượng ban đầu.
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
                            Bài viết bạn được gắn thẻ có thể chia sẻ với đối
                            tượng ban đầu và bạn bè mà bạn gợi ý. Những người
                            này có thể nhìn thấy bài viết đó trong Bảng feed,
                            phần tìm kiếm và các nơi khác trên Emso.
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
                        Xem cài đặt <strong>Trang cá nhân và gắn thẻ</strong> của
                        bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '16',
            title_child:
              'Nếu tôi không thích ảnh mà mình được gắn thẻ trên Emso thì sao?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu không hài lòng về ảnh mà mình được gắn thẻ trên
                        Emso, bạn có thể<strong> gỡ thẻ đó</strong>.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Emso không thể yêu cầu mọi người gỡ ảnh không vi phạm{' '}
                        <strong>Điều khoản dịch vụ</strong> của chúng tôi. Ngoài
                        việc gỡ thẻ, bạn có thể làm một số điều như sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gửi tin nhắn đến người gắn thẻ đề nghị họ gỡ thẻ đó
                            xuống.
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
                            <strong>Chặn người</strong> đã gắn thẻ bạn. Hành động
                            này sẽ gỡ thẻ và ngăn họ gắn thẻ hoặc liên hệ với
                            bạn trên Emso.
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
                            Nếu bài viết mang tính lạm dụng, hãy{' '}
                            <strong>báo cáo với chúng tôi</strong>.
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
                        Tìm hiểu thêm về <strong>cách gắn thẻ trên Emso</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '17',
            title_child: 'Làm cách nào để báo cáo ảnh lạm dụng trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Báo cáo ảnh không tuân thủ <strong>Tiêu chuẩn cộng đồng</strong>{' '}
                    của chúng tôi
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh bạn muốn báo cáo. Nếu trang cá nhân bị khóa
                        và bạn không thể xem ảnh với kích thước đầy đủ, hãy nhấp
                        vào <strong>Tìm hỗ trợ hoặc báo cáo ảnh</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Tìm hỗ trợ hoặc báo cáo ảnh</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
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
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn không cảm thấy thoải mái với ảnh có gắn thẻ bạn và
                    ảnh đó vi phạm <strong>Tiêu chuẩn cộng đồng</strong>,
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tìm hiểu cách <strong>báo cáo các loại nội dung khác</strong>.
                  </Typography>
                )
              }
            ]
          }
        ]
      }
    ]
  }
];
