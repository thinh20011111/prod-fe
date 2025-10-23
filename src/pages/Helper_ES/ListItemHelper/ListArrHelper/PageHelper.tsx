import React from 'react';import { Box, Link, Typography } from '@mui/material';
import { buttonColor } from 'src/constants/styles';

export const PageHelper = [
  {
    id: 'interact_page',
    title: 'Trang',
    title_helper: 'Tương tác với Trang',
    list_item: [
      {
        id: 'interact_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thích và theo dõi',
        item_child: [
          {
            id: '1',
            title_child: 'Thích hoặc theo dõi Trang Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nếu bạn muốn thể hiện sự ủng hộ và xem thông tin mới từ
                    Trang trên Bảng feed, hãy nhấn thích Trang đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn chỉ muốn xem thông tin mới của Trang, hãy theo dõi
                    Trang đó.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách thích Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Truy cập Trang.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-thumbs-up"></i>
                        <strong>Thích</strong> bên dưới ảnh bìa của Trang.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Khi thích Trang nào, bạn sẽ tự động theo dõi Trang đó. Nghĩa
                    là bạn có thể nhìn thấy thông tin mới của Trang trên Bảng
                    feed.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Các Trang bạn thích sẽ xuất hiện trong phần{' '}
                    <strong>Giới thiệu</strong> trên trang cá nhân hoặc Trang
                    của bạn, bên dưới <strong>Thích</strong>. Bài viết bạn thích
                    trên Trang có thể xuất hiện trong Bảng feed. Bạn có thể xuất
                    hiện trên Trang mình thích hoặc trong các quảng cáo về Trang
                    đó.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách theo dõi Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Truy cập Trang.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        rồi nhấp vào <strong>Theo dõi</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Các Trang bạn thích sẽ xuất hiện trong phần{' '}
                    <strong>Giới thiệu</strong> trên trang cá nhân hoặc Trang
                    của bạn, bên dưới <strong>Thích</strong>. Bài viết bạn thích
                    trên Trang có thể xuất hiện trong Bảng feed. Bạn có thể xuất
                    hiện trên Trang mình thích hoặc trong các quảng cáo về Trang
                    đó.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Lưu ý rằng trải nghiệm của bạn có thể thay đổi khi chúng tôi
                    thử nghiệm tính năng mới.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Ý nghĩa của hành động thích hoặc theo dõi Trang',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi ai đó thích Trang, họ đang thể hiện sự ủng hộ đối
                        với Trang và muốn xem nội dung của Trang đó. Trang sẽ
                        hiển thị là đã thích trong phần Giới thiệu trên trang cá
                        nhân của người đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi ai đó theo dõi một Trang, họ có thể nhận được thông
                        tin mới về Trang đó trong Bảng feed của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: <Typography>Lưu ý rằng:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Người nào thích Trang thì sẽ tự động theo dõi.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ngay cả khi thích Trang, mọi người vẫn có thể bỏ
                            theo dõi, nghĩa là họ không nhận thông tin mới về
                            Trang nữa.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Mọi người có thể theo dõi Trang ngay cả khi chưa
                            thích.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Tên hoặc ảnh đại diện của người thích Trang có thể
                            hiển thị trên Trang hoặc trong quảng cáo về Trang.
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
            id: '3',
            title_child: 'Bỏ thích Trang Emso',

            item_title: [
              {
                id: '1',
                text: <Typography>Cách bỏ thích Trang:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến Trang đó bằng cách nhấp vào tên Trang trong Bảng
                        feed hoặc tìm kiếm Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Bên dưới ảnh bìa của Trang, hãy nhấn vào{' '}
                        <i className="fa-solid fa-thumbs-up"></i>
                        <strong>Đã thích</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Chia sẻ Trang với bạn bè trên Emso',
            item_title: [
              {
                id: '1',
                text: <Typography>Cách chia sẻ Trang với bạn bè:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến Trang mà bạn muốn chia sẻ với bạn bè.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên dưới ảnh bìa của Trang, rồi chọn{' '}
                        <i className="fa-solid fa-share"></i>
                        <strong>Chia sẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>bộ chọn đối tượng</strong> bên dưới tên
                        của bạn và chọn{' '}
                        <strong>
                          Bạn bè, Bạn bè cụ thể hoặc Bạn bè ngoại trừ...
                        </strong>
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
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
        id: 'interact_page1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Chia sẻ với Trang',
        item_child: [
          {
            id: '7',
            title_child:
              'Làm cách nào để đăng lên Trang trên Emso và ai có thể xem nội dung đó?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Chỉ có quản trị viên của Trang mới có thể đăng tải bài viết,
                    ảnh, video trên trang. Đối với những Người dùng không phải
                    là quản trị viên của Trang, Người dùng chỉ có thể tương tác
                    bằng cách bình luận, bày tỏ cảm xúc đối với các bài đăng của
                    Trang.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Bạn chỉ đăng được trên Trang nào cho phép khách truy cập
                    đăng.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>Cách đăng trên Trang mà bạn truy cập:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào{' '}
                        <strong>Tìm kiếm trên Emso</strong> ở trên cùng bên
                        trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Tìm kiếm Trang bạn muốn đăng, rồi chọn Trang đó trong
                        menu thả xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tạo bài viết</strong> ở đầu Trang rồi
                        viết bài.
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
              }
            ]
          },
          {
            id: '8',
            title_child: 'Gửi tin nhắn riêng đến Trang Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn chỉ có thể gửi tin nhắn riêng đến những Trang đã bật
                    tính năng nhắn tin. Cách gửi tin nhắn riêng đến Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> trên
                        Emso ở đầu Emso và nhập tên của Trang mà bạn muốn nhắn
                        tin. Nhấn vào Trang trong kết quả tìm kiếm để đi đến
                        Trang đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Gửi tin nhắn</strong> hoặc{' '}
                        <i className="fa-brands fa-facebook-messenger"></i> bên
                        dưới ảnh bìa của Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhập tin nhắn của bạn và nhấn enter để gửi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn không nhìn thấy lựa chọn nhắn tin cho Trang, điều đó
                    có nghĩa là Trang đã tắt tính năng này. Để liên hệ với Trang
                    đã tắt tin nhắn, bạn có thể <strong>đăng trên Trang</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Lưu ý rằng các Trang, kể cả những Trang do Emso vận hành, có
                    thể dùng ứng dụng hoặc bot nhắn tin tự động để tăng cường
                    trải nghiệm chat trên nền tảng Emso Chat
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'interact_page3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quyền riêng tư và báo cáo',
        item_child: [
          {
            id: '12',
            title_child: 'Quản lý phần Giới thiệu trên trang cá nhân Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nhờ phần Giới thiệu trên trang cá nhân, bạn có thể chia sẻ
                    với người khác điều mình quan tâm, chẳng hạn như bộ phim
                    hoặc cuốn sách bạn đã thêm, tin từ ứng dụng và trò chơi mà
                    bạn sử dụng cũng như những thứ bạn thích. Tìm hiểu cách{' '}
                    <strong>cập nhật phần Giới thiệu</strong> trên trang cá nhân của
                    bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu thuộc đối tượng của nội dung mà bạn thêm hoặc tin mà ứng
                    dụng và game chia sẻ, mọi người có thể xem các nội dung đó.
                    Bạn có thể chỉnh sửa quyền riêng tư của từng phần hoặc chọn
                    ẩn hoàn toàn một phần nào đó bằng Emso trên máy tính.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Thêm thông tin vào phần Giới thiệu trên trang cá nhân
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Bạn có thể thích một Trang về âm nhạc, sách, chương trình
                    TV, phim ảnh, ứng dụng và trò chơi hoặc trò chơi điện tử để
                    thêm vào phần Giới thiệu trên trang cá nhân của mình. Để xóa
                    nội dung đã thích khỏi phần Giới thiệu, bạn có thể bỏ thích
                    Trang đó.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Một số ứng dụng có thể thêm nội dung vào phần Giới thiệu của
                    bạn dựa trên hoạt động mà bạn thực hiện trong ứng dụng (ví
                    dụ: một số ứng dụng phát nhạc).
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách hiển thị hoặc ẩn phần Giới thiệu trên trang cá nhân của
                    bạn:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào
                        <strong> [tên của bạn]</strong> ở đầu menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xem thêm</strong> bên dưới ảnh bìa và
                        chọn <strong>Quản lý các phần</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào các phần bạn muốn thêm hoặc gỡ.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Bạn còn có thể ẩn một phần bằng cách nhấp vào{' '}
                    <i className="fa-light fa-circle-ellipsis"></i> ở trên cùng
                    bên phải của phần đó và chọn <strong>Ẩn phần</strong>.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Khi bạn ẩn một phần, nội dung bạn đã thích vẫn hiển thị với
                    đối tượng được bạn chia sẻ phần đó ở nơi khác trên Emso,
                    chẳng hạn như trong Bảng feed và phần tìm kiếm.
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Tìm hiểu thêm về
                    <strong> cách chỉnh sửa hoặc gỡ thông tin cơ bản</strong> trên
                    trang cá nhân của bạn.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Nếu đang chia sẻ tin từ một ứng dụng hoặc trò chơi, bạn có
                    thể <strong>điều chỉnh đối tượng</strong> của các tin sau này.
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography>
                    Lưu ý rằng khi bạn chia sẻ nội dung nào đó trên dòng thời
                    gian của mình, đối tượng bạn chọn cũng có thể thấy nội dung
                    đó ở nơi khác trên Emso, như Bảng tin và phần tìm kiếm.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '13',
            title_child: 'Chặn hoặc bỏ chặn Trang Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Sau khi bạn chặn Trang, Trang đó sẽ không tương tác với bài
                    viết, thích hoặc trả lời bình luận của bạn được nữa. Bạn sẽ
                    không thể đăng trên Trang hoặc gửi tin nhắn đến Trang. Nếu
                    thích hoặc theo dõi Trang, bạn sẽ bỏ thích và bỏ theo dõi
                    Trang đó.
                  </Typography>
                )
              },

              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách chặn Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>Truy cập Trang bạn muốn chặn.</Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên dưới ảnh bìa của Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Chặn Trang</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>"chặn để" Xác nhận</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách bỏ chặn Trang:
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
                        Nhấn vào <strong>Cài đặt & Quyền riêng tư</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chặn</strong> ở cột bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Trong phần<strong> Chặn Trang</strong>, nhấp vào{' '}
                        <strong>Chỉnh sửa</strong> rồi nhấp vào{' '}
                        <strong>Xem danh sách chặn của bạn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bỏ chặn</strong> bên cạnh tên Trang.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Tìm hiểu <strong>cách chặn </strong>hoặc
                    <strong> bỏ chặn trang cá nhân</strong> trên Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '14',
            title_child: 'Báo cáo Trang',

            item_title: [
              {
                id: '1',
                text: <Typography></Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến Trang bạn muốn báo cáo bằng cách nhấp vào tên
                        Trang trong Bảng tin của bạn hoặc tìm kiếm Trang đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên dưới ảnh bìa của Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong> Báo cáo Trang</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Để gửi ý kiến đóng góp, nhấp vào lựa chọn mô tả chính
                        xác nhất vi phạm <strong>Tiêu chuẩn cộng đồng</strong>{' '}
                        của Trang này.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo cáo
                        đến Emso. Đối với một số loại nội dung, chúng tôi không
                        yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng ý kiến đóng
                        góp của bạn để ghi nhận vào hệ thống của chúng tôi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn không truy cập được Trang mình muốn báo cáo, hãy cân
                    nhắc việc nhờ bạn bè báo cáo Trang đó.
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
    id: 'create_page',
    title: 'Trang',
    title_helper: 'Tạo và quản lý Trang',
    list_item: [
      {
        id: 'create_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tạo Trang Emso',
        item_child: [
          {
            id: '1',
            title_child:
              'Sự khác biệt giữa Trang cá nhân, Trang và Nhóm trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trang cá nhân
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Trang cá nhân</strong> là nơi trên Emso để bạn có
                    thể chia sẻ thông tin về chính mình như sở thích, ảnh,
                    video, tỉnh/thành phố hiện tại và quê quán.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Người sáng tạo nội dung cũng có thể kết nối với fan bằng
                    cách <strong>bật chế độ chuyên nghiệp</strong> trên trang cá
                    nhân. Khi người sáng tạo nội dung{' '}
                    <strong>bật chế độ chuyên nghiệp</strong>, bất kỳ ai cũng có thể
                    theo dõi trang cá nhân của người sáng tạo nội dung đó và xem
                    nội dung công khai của họ trong Bảng feed của mình. Nếu là
                    người sáng tạo nội dung đang bật chế độ chuyên nghiệp trên
                    trang cá nhân, bạn vẫn chia sẻ được thông tin và bài viết
                    với chỉ bạn bè hoặc với đối tượng công khai. Để xem trang cá
                    nhân của bạn, hãy nhấp hoặc nhấn vào tên hoặc ảnh đại diện
                    của bạn ở đầu Emso.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trang
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Bạn phải có trang cá nhân thì mới có thể{' '}
                    <strong>tạo Trang</strong> hoặc hỗ trợ quản lý Trang. Trang là
                    nơi trên Emso để các nghệ sĩ, người của công chúng, doanh
                    nghiệp, thương hiệu, tổ chức và tổ chức phi lợi nhuận kết
                    nối với fan hoặc khách hàng của họ. Khi một người nào đó
                    thích hoặc theo dõi <strong>Trang</strong> trên Emso, họ có thể
                    bắt đầu nhìn thấy thông tin mới của Trang đó trong Bảng tin.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Để xem ví dụ về Trang, hãy xem ảnh chụp màn hình bên dưới.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Nhóm
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography>
                    Bạn phải có trang cá nhân thì mới có thể tạo{' '}
                    <strong>nhóm</strong> hoặc hỗ trợ quản lý nhóm.{' '}
                    <strong>Nhóm</strong> là nơi để chia sẻ về sở thích chung với
                    một số người nhất định. Bạn có thể tạo nhóm về mọi chủ đề -
                    buổi sum họp gia đình, đội chơi thể thao sau giờ làm, câu
                    lạc bộ sách - và{' '}
                    <strong>tùy chỉnh cài đặt quyền riêng tư</strong> của nhóm tùy
                    vào việc bạn muốn ai tham gia và nhìn thấy nhóm. Khi tham
                    gia một nhóm trên Emso, bạn bắt đầu nhìn thấy nội dung của
                    nhóm đó trong Bảng tin.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tạo Trang Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    {' '}
                    Trang Emso là sản phẩm để các doanh nghiệp, thương hiệu và
                    người của công chúng chia sẻ thông tin mới cũng như kết nối
                    với mọi người.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    {' '}
                    Bất kỳ ai có tài khoản Emso đều có thể tạo Trang hoặc hỗ trợ
                    quản lý Trang nếu có{' '}
                    <strong>quyền truy cập Trang hoặc vai trò trên Trang</strong>.
                    Khi một người nào đó thích hoặc theo dõi Trang trên Emso, họ
                    có thể bắt đầu nhìn thấy thông tin mới của Trang đó trong
                    Bảng tin.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    {' '}
                    Lưu ý: <strong>Trang khác với Nhóm</strong>.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Tạo Trang
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập <strong>emso.com/pages/create.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập <strong>Tên Trang</strong> và{' '}
                        <strong>Hạng mục</strong>. Bạn cũng có thể thêm tiểu sử
                        Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tạo Trang</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nếu muốn tùy chỉnh Trang, bạn có thể thêm tiểu sử, ảnh
                        đại diện và ảnh bìa.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xong</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text: (
                  <Typography>
                    {' '}
                    Lưu ý: Trang do bạn quản lý có thể có trải nghiệm Trang mới.
                    Tìm hiểu<strong> về trải nghiệm Trang mới</strong>.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    {' '}
                    Tìm hiểu{' '}
                    <strong>những gì cần làm nếu gặp sự cố khi tạo Trang</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child:
              'Khi nào nên tạo Trang hoặc bật chế độ chuyên nghiệp cho trang cá nhân',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Nếu mục tiêu của bạn là đại diện cho doanh nghiệp, thương
                    hiệu hoặc sản phẩm trên Emso, hãy tạo Trang. Trên Trang, bạn
                    có thể tương tác với mọi người trên Emso, đồng thời quản lý
                    và theo dõi sự tương tác đó bằng các công cụ của Trang.
                  </Typography>
                )
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Nếu mục tiêu là chia sẻ thông tin mới với đối tượng rộng hơn
                    trên trang cá nhân - nơi bạn kết nối với bạn bè và gia đình,
                    bạn có thể bật chế độ chuyên nghiệp. Khi bạn bật chế độ
                    chuyên nghiệp, bất kỳ ai trên Emso cũng có thể theo dõi bạn
                    để xem thông tin mới mà bạn chia sẻ công khai trong Bảng
                    feed của họ, ngay cả khi các bạn không phải là bạn bè trên
                    Emso. Bạn có thể chọn đăng nội dung cho đối tượng công khai
                    hoặc chỉ bạn bè.
                  </Typography>
                )
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Dù sử dụng trang cá nhân ở chế độ chuyên nghiệp hay Trang,
                    bạn đều có thể sở hữu số lượng người theo dõi không giới hạn
                    và theo dõi lên đến 5.000 người. Bạn có thể có đến 5.000 bạn
                    bè trên trang cá nhân ngay cả ở chế độ chuyên nghiệp.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'create_page2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Mời bạn bè',
        item_child: [
          {
            id: '6',
            title_child:
              'Mời bạn bè thích/theo dõi Trang hoặc trang cá nhân trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể mời bạn bè thích/theo dõi Trang hoặc theo dõi
                    trang cá nhân trên Emso. Nếu muốn tạo điều kiện cho người
                    theo dõi mời bạn bè của họ{' '}
                    <strong>theo dõi trang cá nhân của mình</strong>, bạn phải bật{' '}
                    <strong>chế độ chuyên nghiệp</strong>.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách mời bạn bè thích hoặc theo dõi Trang:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến Trang mà bạn muốn chia sẻ với bạn bè.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên dưới ảnh bìa của Trang và chọn{' '}
                        <strong>Mời bạn bè</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào tên của các trang cá nhân mà bạn muốn mời thích
                        hoặc theo dõi Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Gửi lời mời</strong>.
                      </Typography>
                    )
                  }
                ]
              },

              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách mời bạn bè theo dõi trang cá nhân:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đăng nhập ứng dụng Emso dành cho iPhone hoặc Android.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Đi đến trang cá nhân bạn muốn mời bạn bè theo dõi.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấn vào <i className="fa-light fa-circle-ellipsis"></i>{' '}
                        bên dưới ảnh bìa.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấn vào <strong>Mời bạn bè</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: <Typography>Chọn người bạn muốn mời.</Typography>
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấn vào <strong>Gửi lời mời</strong> ở dưới cùng.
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
    id: 'name',
    title: 'Trang',
    title_helper: 'Tên và tên người dùng',
    list_item: [
      {
        id: 'name',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tên',
        item_child: [
          {
            id: '1',
            title_child: 'Thay đổi tên Trang Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể yêu cầu đổi tên Trang của mình. Lưu ý rằng thao
                    tác đổi tên Trang sẽ không ảnh hưởng đến{' '}
                    <strong>tên người dùng</strong> của Trang.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tìm hiểu thêm về <strong>nguyên tắc về tên Trang</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Cách thay đổi tên Trang Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp chọn Trang ở cột menu bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp chọn vào Trang bạn muốn đổi tên
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp chọn phần “Chỉnh sửa thông tin trang” ở cột menu
                        bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn phần tên Trang và chỉnh sửa tên Trang theo nhu cầu
                        của bạn
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Hệ thống lưu tên Trang mà bạn vừa chỉnh sửa, hoàn tất
                        quá trình chỉnh sửa tên Trang
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '6',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Trang truyền thống
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Bạn phải là<strong> quản trị viên</strong> thì mới có thể yêu
                    cầu đổi tên Trang của mình.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Lưu ý: Bạn không thể đổi tên Trang thông qua API.
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ Bảng feed, nhấp vào{' '}
                        <i className="fa-solid fa-flag"></i>
                        <strong>Trang</strong> trong menu bên trái
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: <Typography>Chọn Trang của bạn.</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-gear"></i>{' '}
                        <strong>Cài đặt</strong> ở cột dưới cùng bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thông tin Trang</strong> ở cột bên
                        trái.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Cập nhật tên Trang và nhấp vào phía bên ngoài ô tên
                        trang.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Xem lại yêu cầu của bạn rồi nhấp vào{' '}
                        <strong>Yêu cầu thay đổi</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold:
                  'Nếu bạn không nhìn thấy tùy chọn chỉnh sửa tên Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn không có vai trò trên Trang hoặc quyền truy cập
                            Trang cho phép bạn đổi tên Trang. Tìm hiểu cách{' '}
                            <strong>
                              xem vai trò trên Trang hoặc quyền truy cập Trang
                              của bạn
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
                            Gần đây, bạn hoặc quản trị viên khác đã đổi tên
                            Trang của bạn.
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
                            Có thể{' '}
                            <strong>Trang của bạn đang chịu một số giới hạn</strong>
                            .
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
        id: 'name2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tên người dùng',
        item_child: [
          {
            id: '3',
            title_child: 'Tạo tên người dùng cho Trang Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tên người dùng tạo điều kiện để mọi người tìm thấy bạn trên
                    Emso. Tên người dùng cũng được sử dụng trong địa chỉ web cho
                    trang cá nhân hoặc Trang của bạn (ví dụ: emso.com/tên người
                    dùng).
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tên người dùng của Trang sẽ xuất hiện bên dưới tên Trang và
                    trong URL của Trang để mọi người dễ tìm và ghi nhớ Trang. Ví
                    dụ: tên người dùng có thể là @giadinhcuaan nếu tên Trang là
                    Gia đình của An.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Bạn có thể tạo tên người dùng cho Trang nếu là{' '}
                    <strong>
                      quản trị viên của Trang truyền thống hoặc có quyền truy
                      cập trên Emso
                    </strong>{' '}
                    vào Trang mới
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>Cách tạo tên người dùng cho Trang:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp chọn Trang ở cột menu bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp chọn vào Trang bạn muốn đổi tên người dùng
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp chọn phần “Chỉnh sửa thông tin trang” ở cột menu
                        bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chỉnh sửa phần “Tên người dùng” theo yêu cầu của bạn
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Hệ thống lưu tên người dùng mà bạn vừa chỉnh sửa, hoàn
                        tất quá trình chỉnh sửa tên người dùng
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Thay đổi tên người dùng và địa chỉ web của Trang',
            box_child: (
              <>
                <Typography>
                  Trang bạn quản lý có thể thuộc trải nghiệm Trang truyền thống
                  hoặc trải nghiệm Trang mới. <strong>Trải nghiệm Trang mới</strong>{' '}
                  hiện chỉ có cho một số Trang.
                </Typography>
                <Typography>
                  Để thay đổi tên người dùng cho Trang, hãy đăng nhập Emso bằng
                  máy tính.
                </Typography>
              </>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tên người dùng tạo điều kiện để mọi người tìm thấy bạn trên
                    Emso. Tên người dùng cũng được sử dụng trong địa chỉ web cho
                    trang cá nhân hoặc Trang của bạn (ví dụ: emso.com/tên người
                    dùng). Bạn chỉ có thể thay đổi tên người dùng cho Trang của
                    mình khi đăng nhập Emso trên máy tính.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trang truyền thống
                  </Typography>
                )
              },

              {
                id: '3',
                text: (
                  <Typography>
                    Bạn phải là quản trị viên thì mới có thể thay đổi tên người
                    dùng cho Trang của mình. Nếu bạn là quản trị viên:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp chọn Trang ở cột menu bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp chọn vào Trang bạn muốn đổi địa chỉ web của Trang
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp chọn phần “Chỉnh sửa thông tin trang” ở cột menu
                        bên trái màn hình
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chỉnh sửa phần “Trang web” theo yêu cầu của bạn
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Hệ thống lưu địa chỉ web mà bạn vừa chỉnh sửa, hoàn tất
                        quá trình chỉnh sửa địa chỉ web.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trải nghiệm Trang mới
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Nếu có <strong>quyền truy cập vào công việc</strong> trên Trang,
                    bạn không thể thay đổi tên người dùng cho Trang. Nếu có{' '}
                    <strong>quyền truy cập trên Emso</strong> vào Trang, bạn có thể{' '}
                    <strong>chuyển sang Trang của bạn</strong> và thay đổi tên người
                    dùng trên Emso.
                  </Typography>
                )
              },

              {
                id: '6',
                text: (
                  <Typography>
                    Cách thay đổi tên người dùng của Trang với quyền truy cập
                    trên Emso:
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
                        Nhấp vào ảnh đại diện của Trang ở trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Cài đặt & quyền riêng tư</strong>, rồi
                        nhấp vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Bên cạnh <strong>Tên người dùng</strong>, nhấp vào{' '}
                        <strong>Chỉnh sửa</strong> và nhập tên người dùng mới.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nếu tên người dùng đó dùng được, nhấp vào
                        <strong> Lưu thay đổi</strong>.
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
              'Nguyên tắc tạo tên người dùng hoặc tên hiển thị tùy chỉnh trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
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
                            phân biệt các tên người dùng. Ví dụ: namcao94,
                            Nam.Cao.94 và nam.cao.9 đều được xem là tên người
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
                            Tên người dùng phải tuân thủ <strong>Điều khoản</strong>{' '}
                            của Emso.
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
                id: '3',
                text_bold: 'Tên người dùng cho Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Lưu ý rằng, bạn phải là <strong>quản trị viên</strong> thì
                        mới có thể tạo hoặc thay đổi tên người dùng cho Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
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
          }
        ]
      }
    ]
  },
  {
    id: 'control_page',
    title: 'Trang',
    title_helper: 'Quản lý phần Cài đặt Trang',
    list_item: [
      {
        id: 'control_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Vai trò trên Trang',
        item_child: [
          {
            id: '1',
            title_child: 'Tìm hiểu về vai trò và quyền truy cập Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold:
                  'Giới thiệu về quyền truy cập Trang trong trải nghiệm Trang mới',

                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Vai trò trên Trang truyền thống đã được cập nhật trong
                        trải nghiệm Trang mới. Thay vì vai trò trên Trang, mọi
                        người có thể được cấp quyền truy cập trên Emso hoặc
                        quyền truy cập vào công việc để tham gia quản lý Trang.
                        So sánh vai trò trên Trang truyền thống với quyền truy
                        cập trên Emso và quyền truy cập vào công việc trong trải
                        nghiệm Trang mới:
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: '',
                table: [
                  {
                    id: '1',
                    thead: [
                      {
                        id: '1',
                        title1: 'Vai trò trên Trang truyền thống',
                        title2:
                          'Quyền truy cập Trang trong Trải nghiệm Trang mới'
                      }
                    ],
                    tbody: [
                      {
                        id: '1',
                        td1: 'Quản trị viên',
                        td2: 'Với vai trò là Quản trị viên, Người dùng có quyền truy cập trên Emso với toàn quyền kiểm soát.'
                      },
                      {
                        id: '2',
                        td1: 'Biên tập viên',
                        td2: 'Quyền truy cập trên Emso với quyền kiểm soát một phần'
                      },
                      {
                        id: '3',
                        td1: 'Người kiểm duyệt',
                        td2: 'Với vai trò là Người kiểm duyệt, Người dùng có quyền truy cập vào công việc dành cho Trả lời tin nhắn, Hoạt động trong cộng đồng, Quảng cáo, Thông tin chi tiết.'
                      },
                      {
                        id: '4',
                        td1: 'Nhà quảng cáo',
                        td2: 'Quyền truy cập vào công việc dành cho Quảng cáo, Thông tin chi tiết'
                      },
                      {
                        id: '5',
                        td1: 'Nhà phân tích',
                        td2: 'Quyền truy cập vào công việc dành cho Thông tin chi tiết'
                      },
                      {
                        id: '6',
                        td1: 'Người quản lý cộng đồng',
                        td2: 'Quyền kiểm duyệt đoạn chat Trực tiếp của người quản lý cộng đồng'
                      }
                    ]
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Quyền truy cập trên Emso',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Những người có quyền truy cập trên Emso với toàn quyền
                        kiểm soát hoặc quyền kiểm soát một phần. Họ có thể
                        chuyển sang Trang và quản lý Trang trên Emso hoặc bằng
                        các công cụ khác của Emso. Những người có quyền truy cập
                        trên Emso với toàn quyền kiểm soát hoặc quyền kiểm soát
                        một phần có thể quản lý các mục sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Nội dung</strong>: Tạo, quản lý hoặc xóa bất
                            kỳ nội dung nào trên Trang, chẳng hạn như bài viết,
                            tin và hơn thế nữa.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Tin nhắn</strong>: Trả lời tin nhắn trực
                            tiếp với tư cách Trang trong Hộp thư.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Bình luận</strong>: Trả lời bình luận trên
                            Trang và chỉnh sửa hoặc xóa những bình luận do Trang
                            tạo.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>Tài khoản liên kết</strong>: Thêm, quản lý
                            hoặc gỡ tài khoản liên kết.
                          </Typography>
                        )
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            <strong>Quảng cáo</strong>: Tạo, quản lý và xóa
                            quảng cáo.
                          </Typography>
                        )
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            <strong>Thông tin chi tiết</strong>: Sử dụng thông
                            tin chi tiết về Trang, bài viết hoặc quảng cáo để
                            phân tích hiệu quả của Trang.
                          </Typography>
                        )
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            <strong>Sự kiện</strong>: Tạo, chỉnh sửa và xóa sự
                            kiện do Trang tổ chức.
                          </Typography>
                        )
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            <strong>Xóa và cấm</strong>: Xóa hoặc cấm một người
                            nào đó trên Trang.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ngoài ra, những người có quyền truy cập trên Emso với
                        toàn quyền kiểm soát thì có thể quản lý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Cài đặt</strong>: Quản lý và chỉnh sửa tất
                            cả các mục cài đặt, chẳng hạn như thông tin Trang và
                            xóa Trang.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bạn cấp quyền truy cập trên Emso với toàn
                        quyền kiểm soát cho người khác, họ sẽ có quyền truy cập
                        giống như bạn. Điều này có nghĩa là họ có thể cấp cho
                        người khác quyền truy cập để quản lý Trang, xóa bất kỳ
                        ai khỏi Trang (kể cả bạn) hoặc xóa Trang.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text_bold: 'Quyền truy cập vào công việc',
                text_child: [
                  {
                    id: '1',
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Nội dung</strong>: Tạo, quản lý hoặc xóa bài
                            viết, tin và hơn thế nữa. Trả lời bình luận và cập
                            nhật thông tin Trang.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>
                              Tin nhắn và Hoạt động trong cộng đồng
                            </strong>
                            : Trả lời tin nhắn trực tiếp với tư cách Trang trong
                            Hộp thư, bình luận, quản lý nội dung không mong muốn
                            và báo cáo hoạt động trên Trang.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Quảng cáo</strong>: Tạo, quản lý và xóa
                            quảng cáo, cùng những công việc khác liên quan đến
                            quảng cáo.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>Thông tin chi tiết</strong>: Xem hiệu quả
                            của Trang, nội dung, quảng cáo và những số liệu
                            khác.
                          </Typography>
                        )
                      }
                    ]
                  }
                ]
              },
              {
                id: '5',
                text_bold: 'Quyền của Người quản lý cộng đồng',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Người quản lý cộng đồng có quyền kiểm duyệt đoạn chat
                        trong <strong>buổi phát trực tiếp của Trang</strong>. Họ
                        không thể chuyển sang Trang hoặc quản lý Trang đó trên
                        Emso. Người quản lý cộng đồng có thể kiểm duyệt đoạn
                        chat bằng các hành động sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Xóa hoặc báo cáo bình luận.</Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Đình chỉ quyền chat của người dùng vào buổi phát
                            trực tiếp trong 15 phút.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Cấm người dùng tham gia buổi phát trực tiếp hiện tại
                            hoặc tất cả các buổi phát trực tiếp trên Trang.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Ghim bình luận lên đầu đoạn chat trực tiếp.
                          </Typography>
                        )
                      }
                    ]
                  }
                ]
              },
              {
                id: '6',
                text_bold:
                  'Giới thiệu về vai trò trên Trang đối với Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có 6 loại vai trò khác nhau cho những người quản lý
                        Trang truyền thống. Khi tạo Trang, bạn sẽ tự động trở
                        thành quản trị viên của Trang. Điều đó nghĩa là bạn có
                        thể thay đổi diện mạo của Trang và đăng nội dung với tư
                        cách Trang. Chỉ quản trị viên mới có thể{' '}
                        <strong>chỉ định và thay đổi vai trò của người khác</strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nhiều người có thể có vai trò trên một Trang,
                        nhưng mỗi người cần có tài khoản Emso cá nhân của riêng
                        mình.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bảng bên dưới đưa ra 6 vai trò của Trang (ngang) và chức
                        năng của các vai trò đó (dọc):
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '7',
                text_bold:
                  'Giới thiệu về vai trò trên Trang đối với Trang truyền thống',
                table: [
                  {
                    id: 1,
                    th: [
                      {
                        id: '1',
                        text: 'Quản trị viên',
                        show: false
                      },
                      {
                        id: '2',
                        text: 'Quản trị viên',
                        show: true
                      },
                      {
                        id: '4',
                        text: 'Người kiểm duyệt',
                        show: true
                      }
                    ],
                    tb: [
                      {
                        id: '1',
                        name: 'Quản lý các vai trò và phần cài đặt của Trang',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '2',
                        name: 'Chỉnh sửa Trang và thêm ứng dụng',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '3',
                        name: 'Tạo và xoá bài viết với tư cách Trang',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '4',
                        name: 'Gửi tin nhắn với tư cách Trang',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          },
                          {
                            id: '3',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '5',
                        name: 'Trả lời và xóa bình luận cũng như bài viết trên Trang',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          },
                          {
                            id: '3',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      }
                    ]
                  }
                ],
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách <strong>cấp cho ai đó một vai trò </strong>
                        trên Trang của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Xem vai trò trên hoặc quyền truy cập Trang Emso',
            item_title: [
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Vai trò</strong> của bạn xác định những việc bạn có thể
                    làm trên Trang.
                  </Typography>
                )
              },

              {
                id: '3',
                text: <Typography>Cách xem vai trò của bạn:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ Bảng feed, nhấp vào{' '}
                        <i className="fa-solid fa-flag"></i>{' '}
                        <strong>Trang</strong> trong menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: <Typography>Đi đến Trang của bạn</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào<strong> Vai trò trên Trang</strong> ở cột bên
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
                    Tại đây, bạn có thể xem vai trò bên dưới tên mình.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Tìm hiểu cách <strong>quản lý các vai trò cho Trang</strong>.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Trải nghiệm Trang mới
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Vai trò trên Trang truyền thống đã được cập nhật trong trải
                    nghiệm Trang mới. Thay vì vai trò trên Trang, mọi người có
                    thể được cấp quyền truy cập trên Emso hoặc quyền truy cập
                    vào công việc để tham gia quản lý Trang. Bạn có thể xem
                    quyền truy cập của mình nếu có{' '}
                    <strong>quyền truy cập trên Emso</strong> vào Trang.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography>
                    Cách xem quyền truy cập Trang trên Emso:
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
                        Nhấp vào tên Trang trong menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Quản lý</strong> bên dưới ảnh bìa của
                        Trang, rồi nhấp vào{' '}
                        <strong>Quyền truy cập Trang</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào tên của bạn để xem quyền truy cập.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Thay đổi phần cài đặt thông báo trên Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn thay đổi phần cài đặt thông báo về Trang mình
                        quản lý, phần cài đặt thông báo của những người khác
                        quản lý Trang này sẽ không bị ảnh hưởng. Những người
                        khác làm việc trên Trang vẫn sẽ nhận được thông báo về
                        Trang theo cách họ cài đặt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu đã bật thông báo trong phần cài đặt Trang mà vẫn
                        chưa nhận được thông báo nào, đó có thể là do bạn tắt
                        thông báo trên thiết bị di động của mình. Nhấn vào{' '}
                        <strong>Cài đặt</strong>, rồi nhấn{' '}
                        <strong>Thông báo</strong> trên thiết bị di động và đảm
                        bảo thông báo về Emso đang bật.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể nhận được một số thông báo về Trang tùy theo{' '}
                        <strong>vai trò của bạn trên Trang</strong>. Khi thay đổi
                        phần cài đặt thông báo, bạn có thể chọn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhận thông báo trên Emso mỗi khi có hoạt động trên
                            Trang hoặc cứ sau 12 - 24 giờ về tất cả các hoạt
                            động.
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
                            Loại hoạt động mà bạn nhận thông báo.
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
                            Nhận thông báo mỗi khi Trang có tin nhắn.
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
                            Nhận email hoặc tin nhắn văn bản mỗi khi có hoạt
                            động trên Trang.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Tắt tất cả thông báo.</Typography>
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
                        Cách thay đổi cài đặt thông báo về Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, nhấp vào <strong>Trang</strong> ở
                            menu bên trái.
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
                            Chọn Trang bạn muốn thay đổi phần cài đặt thông báo.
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
                            Nhấp vào <strong>Cài đặt</strong> ở cuối cột bên
                            trái.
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
                            Nhấp vào <strong>Thông báo</strong> ở cột bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Chỉnh sửa cài đặt thông báo.</Typography>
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
                        Bạn cũng có thể xem tất cả thông báo bằng cách nhấp vào{' '}
                        <strong>Thông báo</strong> ở đầu Trang. Tại đây, bạn có
                        thể đánh dấu tất cả thông báo là đã đọc bằng cách nhấp
                        vào <strong>Đánh dấu tất cả là đã đọc</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể nhấp vào{' '}
                        <i className="fa-solid fa-bell"></i> ở đầu Emso. Tại
                        đây, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đánh dấu tất cả thông báo là đã đọc
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đi đến phần cài đặt thông báo</Typography>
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
                      <Typography>
                        Tìm hiểu cách{' '}
                        <strong>
                          quản lý các thông báo về Trang mà bạn có thể nhận được
                          trên trang cá nhân chính của mình
                        </strong>
                        .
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
        id: 'control_page2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt chế độ hiển thị và quyền riêng tư',
        item_child: [
          {
            id: '5',
            title_child: 'Kiểm soát đối tượng có thể xem Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn phải là <strong>quản trị viên</strong> có toàn quyền
                        truy cập trên Emso thì mới xem và chỉnh sửa được cài đặt
                        quyền riêng tư cho Trang của mình. Nếu là quản trị viên
                        hoặc có quyền truy cập trên Emso, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thiết lập{' '}
                            <strong>các hạn chế về quốc gia và độ tuổi</strong> để
                            kiểm soát đối tượng có thể xem cũng như thích Trang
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
                          <Typography>
                            Kiểm soát xem{' '}
                            <strong>
                              khách truy cập có thể đăng trên Trang của bạn hay
                              không
                            </strong>
                            .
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
                              Chặn một số từ nhất định hoặc từ ngữ tục tĩu trên
                              Trang của bạn
                            </strong>{' '}
                            hoặc <strong>bật công cụ Hỗ trợ kiểm duyệt</strong> cho
                            trang mới.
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
                            <strong>Ẩn hoặc xóa từng bình luận</strong> hoặc
                            <strong> giới hạn đối tượng có thể bình luận</strong> về
                            bài viết trên Trang của bạn.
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
                            Quản lý{' '}
                            <strong>
                              cách người khác gắn thẻ hoặc nhắc đến Trang của
                              bạn
                            </strong>
                            .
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
                        Bạn cũng có thể{' '}
                        <strong>hủy đăng hoặc vô hiệu hóa Trang của mình</strong> để
                        Trang đó không hiển thị công khai.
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
              'Thêm hoặc chỉnh sửa hạn chế về quốc gia và độ tuổi cho Trang',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Quản trị viên Trang truyền thống và những người có toàn
                        quyền truy cập trên Emso vào Trang mới có thể thêm hoặc
                        chỉnh sửa giới hạn quốc gia và tuổi cho Trang của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Giới hạn tuổi</strong>: Bạn có thể sử dụng
                            tính năng giới hạn tuổi để giới hạn đối tượng cho
                            Trang của mình. Ví dụ: nếu Trang có chủ đề về rượu
                            hoặc sản phẩm người lớn, bạn có thể cân nhắc sử dụng
                            giới hạn độ tuổi.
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
                        Khi bạn thêm các giới hạn, chỉ những người đáp ứng yêu
                        cầu mới nhìn thấy Trang của bạn. Bất kỳ ai thích Trang
                        nhưng không phù hợp với yêu cầu đều bị xóa. Bạn có thể
                        cập nhật giới hạn của Trang bất cứ lúc nào, nhưng người
                        bị xóa sẽ không được thêm lại trừ khi họ thích Trang của
                        bạn một lần nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu Trang có giới hạn tuổi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn có thể không chia sẻ được bài đăng lên các trang
                            web bên ngoài.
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
                            Bạn và những người khác sẽ không thể nhìn thấy Trang
                            đó khi đã đăng xuất khỏi Emso.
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
                        Tìm hiểu cách <strong>hạn chế đối tượng</strong> của bài
                        viết trên Trang của bạn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thêm hoặc chỉnh sửa giới hạn tuổi cho Trang của mình,
                        bạn phải là <strong>quản trị viên</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách thêm hoặc chỉnh sửa giới hạn tuổi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> ở menu bên trái.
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
                            Đi đến Trang của bạn và nhấp vào{' '}
                            <i className="fa-solid fa-gear"></i>
                            <strong>Cài đặt</strong> ở dưới cùng bên trái.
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
                            Trong phần <strong>Cài đặt chung</strong>, nhấp vào{' '}
                            <strong> Giới hạn tuổi</strong>.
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
                            Chọn nhóm tuổi có thể xem Trang của bạn.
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
            id: '10',
            title_child: 'Quản lý check in cho Trang của doanh nghiệp',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Bật check in',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách cho phép mọi người check in tại Trang của doanh
                        nghiệp:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin Trang</strong>{' '}
                            ở menu bên trái.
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
                            Cuộn xuống <strong>Vị trí</strong>.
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
                            Lựa chọn vị trí chính xác của bạn
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Nhấp chọn Lưu thay đổi</Typography>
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
                        Nếu không cho phép check in được, hãy{' '}
                        <strong>thay đổi danh mục của Trang.</strong>
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Tắt check in',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách tắt check in tại Trang doanh nghiệp:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin</strong> Trang
                            ở menu bên trái.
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
                            Nhấp chọn “Trang của tôi không có vị trí”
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
    id: 'setting_page',
    title: 'Trang',
    title_helper: 'Tùy chỉnh Trang',
    list_item: [
      {
        id: 'setting_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Ảnh đại diện và ảnh bìa',
        item_child: [
          {
            id: '1',
            title_child: 'Thêm hoặc thay đổi ảnh đại diện cho Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách thêm hoặc thay đổi ảnh đại diện cho Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đi đến Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-camera"></i> ở
                            dưới cùng bên phải ảnh đại diện của Trang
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
                            Chọn một lựa chọn và làm theo hướng dẫn trên màn
                            hình.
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
                        Tìm hiểu về <strong>kích thước</strong> ảnh đại diện Trang.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Thêm hoặc thay đổi ảnh bìa của Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tất cả ảnh bìa đều <strong>công khai</strong>, nghĩa là bất
                        kỳ ai truy cập Trang đều có thể thấy ảnh bìa.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm hoặc thay đổi ảnh bìa trên Trang của bạn
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Cách thêm hoặc thay đổi ảnh bìa trên Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Nhấp vào tên Trang ở menu bên trái để đi đến Trang.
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
                            Nhấp vào <i className="fa-solid fa-camera"></i>
                            <strong>Chỉnh sửa ảnh bìa</strong> ở dưới cùng bên
                            phải ảnh bìa của Trang.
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
                            Nhấp vào <strong>Tải ảnh lên</strong> để tải ảnh lên
                            từ máy tính. Bạn cũng có thể nhấp vào Chọn ảnh để sử
                            dụng ảnh mà mình đã tải lên Trang.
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
                            Sau khi chọn ảnh, hãy nhấp vào ảnh đó và kéo ảnh lên
                            xuống để đặt lại vị trí.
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Cách thêm hoặc thay đổi ảnh bìa trên Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-camera"></i>
                            <strong>Chỉnh sửa</strong> ở dưới cùng bên phải ảnh
                            bìa của Trang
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
                            Nhấp vào <strong>Tải ảnh lên</strong> để tải ảnh từ
                            máy tính lên. Bạn cũng có thể nhấp vào{' '}
                            <strong>Chọn từ Ảnh</strong> để sử dụng ảnh mà bạn
                            đã tải lên Trang.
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
                            Sau khi chọn ảnh, hãy nhấp vào ảnh đó và kéo lên
                            hoặc xuống để đặt lại vị trí.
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Nguyên tắc ảnh bìa
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Khi chọn ảnh bìa, hãy lưu ý những điểm sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sử dụng hình ảnh đặc trưng đại diện cho Trang của
                            bạn, như món phổ biến trên menu, ảnh nghệ thuật
                            trong album hoặc ảnh chụp mọi người đang dùng sản
                            phẩm của bạn.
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
                            Hãy sáng tạo và thử nghiệm để biết hình ảnh nào mà
                            đối tượng phản hồi tích cực nhất.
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
                            Xem lại <strong>kích thước ảnh bìa</strong> trước khi
                            tải ảnh lên.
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
                            Đảm bảo ảnh bìa tuân thủ các{' '}
                            <strong>Điều khoản về Trang</strong>. Ảnh bìa không được
                            đánh lừa, gây hiểu nhầm hoặc vi phạm bản quyền của
                            bất kỳ ai.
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
        id: 'setting_page2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Hạng mục và hình mẫu',
        item_child: [
          {
            id: '3',
            title_child:
              'Những tính năng dùng được dựa trên hạng mục của Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang sẽ có sẵn các tính năng khác nhau tùy theo hạng
                        mục của Trang. Bảng dưới đây trình bày các hạng mục
                        Trang khác nhau (ngang) và tính năng dành cho các hạng
                        mục đó (dọc):
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: '',
                table: [
                  {
                    id: 1,
                    th: [
                      {
                        id: '1',
                        text: '	Doanh nghiệp hoặc thương hiệu',
                        show: true
                      },
                      {
                        id: '2',
                        text: 'Cộng đồng hoặc người của công chúng',
                        show: true
                      }
                    ],
                    tb: [
                      {
                        id: '1',
                        name: 'Mô tả ngắn',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '2',
                        name: 'Trang web',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      },
                      {
                        id: '3',
                        name: 'Dịch vụ',
                        check: [
                          {
                            id: '1',
                            check_child: 'x',
                            show: true
                          }
                        ]
                      }
                    ]
                  }
                ],
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách <strong> thay đổi hạng mục của Trang.</strong>
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Chỉnh sửa hạng mục của Trang trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Hạng mục Trang xuất hiện bên dưới tên Trang trong phần
                        tìm kiếm để mọi người tìm thấy nội dung mình cần. Trang
                        sẽ có <strong>các tính năng khác nhau</strong> tùy theo hạng
                        mục bạn chọn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Hãy nêu cụ thể khi chọn hạng mục. Ví dụ: chọn "Phở Hà
                        Nội" thay vì "Phở". Không giới hạn số lần bạn chỉnh sửa
                        hạng mục Trang.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể chọn lên đến 3 hạng mục để khách hàng biết
                        thêm về dịch vụ cụ thể bạn cung cấp.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách chỉnh sửa hạng mục Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin Trang</strong>{' '}
                            ở bên trái Trang.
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
                            Bên cạnh <strong>Hạng mục</strong>, nhập tối đa 3
                            hạng mục và chọn một mục trong danh sách thả xuống.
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
        id: 'setting_page3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Chỉnh sửa chi tiết Trang',
        item_child: [
          {
            id: '6',
            title_child: 'Thêm thông tin cơ bản vào Trang',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tùy theo hạng mục Trang, bạn có thể thêm các loại thông
                        tin cơ bản khác nhau vào Trang của mình. Ví dụ: nếu hạng
                        mục Trang là <strong>Doanh nghiệp địa phương</strong>,
                        bạn có thể thêm địa chỉ, số điện thoại và thông tin khác
                        về doanh nghiệp của mình.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách thêm thông tin vào Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, nhấp vào <strong>Trang</strong> ở
                            menu bên trái.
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
                            Đi đến Trang của bạn và nhấp vào{' '}
                            <strong>Chỉnh sửa thông tin Trang</strong> ở bên
                            trái.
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
                            Nhấp vào phần bạn muốn chỉnh sửa và thêm thông tin.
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
                        Thông tin này sẽ xuất hiện trong phần{' '}
                        <strong>Giới thiệu</strong> của Trang và ở bên phải dòng
                        thời gian trên Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách <strong>thay đổi hạng mục của Trang</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Thêm hoặc chỉnh sửa địa chỉ trên Trang Emso',
            box_child: (
              <Typography>
                Bài viết này áp dụng cho địa chỉ thực được liệt kê trên Trang
                của bạn. Để thay đổi địa chỉ web (URL) của Trang, hãy{' '}
                <strong>thay đổi tên người dùng của Trang</strong>.
              </Typography>
            ),
            item_textBold: [
              {
                id: '2',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên Trang, bạn có thể cập nhật địa chỉ
                        của Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách thêm hoặc chỉnh sửa địa chỉ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang của bạn
                            <strong> Chỉnh sửa thông tin Trang.</strong>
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
                            Nhấn vào <strong>Vị trí</strong> ở trên cùng.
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
                            Bên dưới <strong>Vị trí</strong>, hãy nhập địa chỉ
                            doanh nghiệp của bạn. Lưu ý rằng bạn có thể kéo bản
                            đồ để đặt lại vị trí của doanh nghiệp.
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
                        Lưu ý rằng bạn chỉ có thể thêm một địa chỉ. Nếu bạn
                        không thể thêm địa chỉ vào Trang của mình, hãy{' '}
                        <strong>kiểm tra vai trò trên Trang</strong> của bạn để đảm
                        bạn bạn là quản trị viên hoặc thử{' '}
                        <strong>thay đổi hạng mục Trang</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu bạn{' '}
                        <strong>
                          kết nối Trang của mình với trang cá nhân Instagram
                        </strong>{' '}
                        thì khi thêm hoặc cập nhật địa chỉ của Trang, bạn cũng
                        sẽ thêm vị trí vào Bản đồ Instagram.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách thêm địa chỉ cho Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chuyển sang Trang bạn muốn sử dụng, rồi đi đến Trang
                            của bạn.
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
                            Bên dưới ảnh đại diện của Trang, nhấp vào{' '}
                            <strong>Giới thiệu</strong>.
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
                            Ở bên trái, chọn{' '}
                            <strong>Thông tin liên hệ và cơ bản</strong>.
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
                            Trong <strong>Thông tin liên hệ</strong>, nhấp vào{' '}
                            <strong>Thêm địa chỉ</strong>, rồi nhập địa chỉ
                            doanh nghiệp của bạn. Bạn có thể kéo bản đồ để đặt
                            lại vị trí của doanh nghiệp.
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
                            Nhấp vào <strong>Lưu</strong>.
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
                        Cách chỉnh sửa địa chỉ cho Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chuyển sang Trang bạn muốn sử dụng, rồi đi đến Trang
                            của bạn.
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
                            Bên dưới ảnh đại diện của Trang, nhấp vào{' '}
                            <strong>Giới thiệu</strong>.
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
                            Ở bên trái, chọn{' '}
                            <strong>Thông tin liên hệ và cơ bản</strong>.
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
                            Bên cạnh địa chỉ của bạn, hãy nhấp vào{' '}
                            <i className="fa-solid fa-pen"></i>, rồi cập nhật
                            địa chỉ. Bạn có thể kéo bản đồ để đặt lại vị trí của
                            doanh nghiệp.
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
                            Nhấp vào <strong>Lưu</strong>.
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
                        Lưu ý rằng bạn chỉ có thể thêm một địa chỉ. Nếu bạn
                        không thể thêm địa chỉ vào Trang của mình, hãy{' '}
                        <strong>kiểm tra quyền truy cập trang của bạn</strong> hoặc{' '}
                        <strong>thử thay đổi hạng mục Trang</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '8',
            title_child: 'Thêm hoặc thay đổi giờ làm việc trên Trang Emso',
            box_child: (
              <Typography>
                Doanh nghiệp chịu ảnh hưởng từ COVID-19 có thể cập nhật Trang
                của mình với các thay đổi tạm thời về dịch vụ như tạm thời đóng
                cửa hay tạm thời cung cấp dịch vụ khác (ví dụ: giao hàng, đặt
                mua rồi tự đến lấy).
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách thêm hoặc thay đổi giờ làm việc:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang của bạn và nhấp vào{' '}
                            <strong>Chỉnh sửa thông tin Trang</strong> ở bên
                            trái.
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
                            Cuộn xuống phần <strong>Giờ mở cửa</strong>. Tại
                            đây, bạn có thể thêm hoặc{' '}
                            <strong>thay đổi giờ mở cửa</strong>. Bạn cũng có
                            thể chọn Thay đổi tạm thời về dịch vụ nếu doanh
                            nghiệp tạm thời đóng cửa hoặc cung cấp dịch vụ khác.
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
                            <strong>Mở cửa vào khung giờ đã chọn</strong> nhất
                            định để nhập giờ mà bạn muốn. Để thêm giờ làm việc
                            khác, nhấp vào <i className="fa-solid fa-plus"></i>.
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
                        Nếu không thấy phần <strong>Giờ mở cửa</strong>, bạn có
                        thể cần <strong>thay đổi hạng mục của Trang</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách thêm hoặc thay đổi giờ làm việc:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập Emso, rồi nhấp vào ảnh đại diện của bạn ở
                            trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Nhấp vào ảnh đại diện của Trang ở trên cùng bên phải
                            rồi nhấp vào tên Trang.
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
                            Nhấp vào <strong>Giới thiệu</strong>, rồi nhấp vào{' '}
                            <strong>Thông tin liên hệ và cơ bản</strong>.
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
                            Nhấp vào <strong>Thêm giờ làm việc</strong>. Tại
                            đây, bạn có thể thêm hoặc thay đổi giờ làm việc.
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
                            Nhấp vào <strong>Mở cửa vào khung giờ</strong> nhất
                            định để nhập giờ mà bạn muốn. Để thêm giờ làm việc
                            khác, nhấp vào <i className="fa-solid fa-plus"></i>.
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
            id: '10',
            title_child:
              'Thêm Tuyên bố quyền sở hữu và quyền tác giả vào Trang Emso',
            item_textBold: [
              {
                id: '2',
                text_bold:
                  'Cách thêm Tuyên bố quyền sở hữu và quyền tác giả vào Trang:',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Trang truyền thống
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin Trang</strong>{' '}
                            ở menu bên trái.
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
                            Tìm phần{' '}
                            <strong>
                              Tuyên bố quyền sở hữu và quyền tác giả
                            </strong>{' '}
                            và thêm thông tin của bạn. Thay đổi của bạn sẽ tự
                            động được lưu.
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
            id: '10',
            title_child: 'Quản lý check in cho Trang của doanh nghiệp',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Bật check in',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách cho phép mọi người check in tại Trang của doanh
                        nghiệp:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin Trang</strong>{' '}
                            ở menu bên trái.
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
                            Cuộn xuống <strong>Vị trí</strong>.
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
                            Bên dưới bản đồ, nhấp để chọn hộp kiểm bên cạnh{' '}
                            <strong>
                              Khách hàng ghé thăm doanh nghiệp tại địa chỉ của
                              tôi (việc bỏ chọn hộp kiểm này sẽ ẩn địa chỉ và
                              lượt check in của bạn)
                            </strong>
                            .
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
                        Nếu không cho phép check in được, hãy{' '}
                        <strong>thay đổi danh mục của Trang.</strong>
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Tắt check in',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách tắt check in tại Trang doanh nghiệp:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chỉnh sửa thông tin</strong> Trang
                            ở menu bên trái.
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
                            Bên dưới bản đồ, hãy nhấp để bỏ chọn hộp kiểm bên
                            cạnh{' '}
                            <strong>
                              Khách hàng ghé thăm doanh nghiệp tại địa chỉ của
                              tôi (việc bỏ chọn hộp kiểm này sẽ ẩn địa chỉ và
                              lượt check in của bạn)
                            </strong>
                            .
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
                            Nhấp vào <strong>Lưu thay đổi</strong>.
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
        id: 'setting_page4',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Nút kêu gọi hành động',
        item_child: [
          {
            id: '12',
            title_child: 'Thêm nút hành động vào Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thêm nút hành động vào Trang, bạn phải là{' '}
                        <strong>
                          quản trị viên, biên tập viên, người kiểm duyệt hoặc
                          nhà quảng cáo
                        </strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Với nút hành động, khách hàng có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Liên hệ với bạn qua Emso Chat hoặc trang web của bạn
                            hay bằng email/điện thoại
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Cửa hàng</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Đặt món</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Đặt dịch vụ</Typography>,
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
                        Cách thêm nút hành động vào Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào + <strong>Thêm nút hành động</strong> bên
                            dưới ảnh bìa của Trang.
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
                            Chọn nút trong menu thả xuống và làm theo hướng dẫn
                            trên màn hình.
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
                            Nhấp vào <strong>Lưu</strong>.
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
            id: '13',
            title_child: 'Chỉnh sửa hoặc xóa nút hành động trên Trang',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Chỉnh sửa nút hành động trên Trang',
                text_child: [
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn phải là{' '}
                        <strong>
                          quản trị viên, biên tập viên, người kiểm duyệt hoặc
                          nhà quảng cáo
                        </strong>{' '}
                        của Trang thì mới thay đổi được nút hành động trên Trang
                        đó.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Cách thay đổi nút hành động trên Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào nút hành động bên dưới ảnh bìa của Trang và
                            chọn <strong>Chỉnh sửa nút</strong>.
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
                            Chỉnh sửa thông tin của nút hành động hoặc nhấp để
                            đổi sang nút hành động khác.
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
                            Nhấp vào <strong>Lưu</strong>.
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
                text_bold: 'Xóa nút hành động trên Trang',
                text_child: [
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách thay đổi nút hành động trên Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào nút hành động bên dưới ảnh bìa của Trang và
                            chọn <strong>Xóa nút</strong>.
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
                            Nhấp vào <strong>Xóa nút</strong>.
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
        id: 'setting_page5',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý tab và phần',
        item_child: [
          {
            id: '14',
            title_child: 'Quản lý các tab và phần trên Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tab xuất hiện ở cột bên trái của Trang và phần xuất hiện
                        ở giữa Trang. Khi bạn sắp xếp lại tab bên trái Trang,
                        các phần ở giữa Trang cũng sẽ thay đổi theo trật tự
                        tương ứng. Ví dụ: nếu bạn sắp xếp lại các tab của Trang
                        để tab Ảnh xuất hiện đầu tiên, phần Ảnh ở giữa Trang
                        cũng sẽ xuất hiện đầu tiên.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu là{' '}
                        <strong>quản trị viên hoặc biên tập viên Trang</strong>, bạn
                        có thể thêm, gỡ hoặc sắp xếp lại một số tab và phần của
                        Trang.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng có một số tab và phần không gỡ được (chẳng
                        hạn như{' '}
                        <strong>
                          Trang chủ, Giới thiệu, Lượt thích, Bài viết, Ảnh và
                          Video
                        </strong>
                        ), một số khác không sắp xếp lại được (chẳng hạn như
                        Trang chủ). Bạn cũng không thể thêm một số tab và phần
                        nhất định (chẳng hạn như <strong>Nhóm</strong>) vào
                        Trang vị trí.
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
    id: 'post_page',
    title: 'Trang',
    title_helper: 'Đăng',
    list_item: [
      {
        id: 'post_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông tin cơ bản',
        item_child: [
          {
            id: '1',
            title_child:
              'Thích hoặc bình luận về bài viết của Trang khác với tư cách Trang của bạn',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thích hoặc bình luận với tư cách Trang của bạn về bài
                        viết của Trang khác, bạn cần:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Là{' '}
                            <strong>
                              quản trị viên, biên tập viên hoặc người kiểm duyệt
                            </strong>{' '}
                            của Trang.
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
                text_bold: 'Trải nghiệm Trang mới',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thích hoặc bình luận về bài viết của Trang khác với
                        tư cách Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang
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
                            Đi đến bài viết của Trang mà bạn muốn thích hoặc
                            bình luận. Tại đây, bạn có thể:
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
                                Nhấp vào <strong>Thích</strong> để thích bài
                                viết.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nhấp vào <strong>Bình luận</strong>, nhập bình
                                luận của bạn rồi nhấn Enter để bình luận.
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
                id: '2',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thích hoặc bình luận về bài viết của Trang khác với
                        tư cách Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến bài viết của Trang mà bạn muốn thích hoặc
                            bình luận.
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
                            Nhấp vào ảnh đại diện của bạn ở góc dưới cùng bên
                            phải bài viết.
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
                            Chọn Trang bạn muốn thích hoặc bình luận với tư cách
                            là Trang đó.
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
                            Thích hoặc bình luận về bài viết.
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
                        Lưu ý: Lưu ý rằng trang cá nhân của một người không
                        giống với Trang. Trang có thể đại diện thương hiệu,
                        doanh nghiệp hoặc dành cho mục đích xã hội. Bạn có thể
                        đăng, thích hoặc bình luận với tư cách Trang trên Trang
                        khác, nhưng không thể làm như vậy trên trang cá nhân của
                        một người.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Chia sẻ ảnh hoặc video từ Trang Emso của bạn',
            item_textBold: [
              {
                id: '1',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ ảnh hoặc video từ Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Ở đầu Bảng feed hoặc Trang, nhấp vào{' '}
                            <strong>Ảnh/video</strong>.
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
                            Nhấp vào <strong>Thêm ảnh/video</strong> và chọn
                            ảnh/video để tải lên.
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
                            Di chuột qua bản xem trước ảnh và nhấp vào:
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
                                <strong>Chỉnh sửa</strong> để xem các tùy chọn
                                chỉnh sửa ảnh - bao gồm{' '}
                                <strong>Cắt, Xoay, Gắn thẻ</strong> ảnh hoặc
                                thêm văn bản/văn bản thay thế.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Thêm ảnh/video</strong> để chọn
                                ảnh/video khác nhằm tải lên bài viết của bạn.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Viết thông tin mới (không bắt buộc) và nhấp vào{' '}
                            <strong>Đăng</strong>.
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
                        Ảnh bạn đăng sẽ được thêm vào phần Ảnh trên Trang của
                        bạn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ ảnh hoặc video từ Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào <strong>Trang</strong> ở menu
                            bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Tạo bài viết</strong> ở đầu Trang.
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
                            Nhấp vào <strong>Thêm ảnh/video </strong>và chọn
                            ảnh/video để tải lên.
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
                            Di chuột qua bản xem trước ảnh và nhấp vào:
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
                                <strong>Chỉnh sửa</strong> để xem các tùy chọn
                                chỉnh sửa ảnh - bao gồm{' '}
                                <strong>Cắt, Xoay, Gắn thẻ</strong> ảnh hoặc
                                thêm văn bản/văn bản thay thế.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Thêm ảnh/video</strong> để chọn
                                ảnh/video khác nhằm tải lên bài viết của bạn.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Viết thông tin mới (không bắt buộc) và nhấp vào{' '}
                            <strong>Đăng</strong>.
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
                        Ảnh bạn đăng sẽ được thêm vào phần Ảnh trên Trang của
                        bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Chia sẻ liên kết từ Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi chia sẻ liên kết từ Trang, bạn có thể thêm bản xem
                        trước vào bài viết của mình. Bản xem trước có thể bao
                        gồm tối đa 10 hình ảnh với phần mô tả và URL trang đích
                        duy nhất.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ liên kết từ Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào <strong>Trang</strong> ở menu
                            bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Tạo bài viết</strong> ở đầu dòng
                            thời gian của Trang và nhập liên kết bạn muốn chia
                            sẻ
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
                                Lưu ý: Hình ảnh từ trang web có thể tự động được
                                thêm vào bản xem trước của bài viết
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Đăng</strong>.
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
                        Lưu ý: Nếu bạn muốn gỡ bản xem trước liên kết, hãy nhấp
                        vào X trên hình ảnh xem trước rồi mới đăng.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Ghim mục lên đầu Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        <strong>Quản trị viên hoặc biên tập viên</strong> có thể
                        ghim mục lên đầu Bảng feed của Trang. Khi bạn ghim một
                        bài viết:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bài viết đó sẽ chuyển lên đầu Trang.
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
                            {' '}
                            <i className="fa-sharp fa-solid fa-thumbtack"></i>
                            sẽ xuất hiện trên bài viết.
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách ghim bài viết lên đầu Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> ở menu bên trái.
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
                            Đi đến Trang, rồi đi đến bài viết trên Trang.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải bài viết.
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
                            Chọn <strong>Ghim bài viết</strong>.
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
                        Để bỏ ghim bài viết, nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i> ở trên
                        cùng bên phải bài viết và nhấp vào
                        <strong> Bỏ ghim khỏi bài viết</strong>.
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
        id: 'post_page3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Bản nháp và bài viết đã lên lịch',
        item_child: [
          {
            id: '14',
            title_child:
              'Lên lịch đăng bài và quản lý bài viết đã lên lịch cho Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tạo bài viết và lên lịch đăng bài viết này
                        trên Trang của mình trong tương lai. Người có các{' '}
                        <strong>
                          vai trò trên Trang hoặc quyền truy cập Trang
                        </strong>{' '}
                        sau đây có thể tạo và chỉnh sửa bài viết đã lên lịch:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Người có quyền truy cập trên Emso và quyền truy cập
                            vào Công việc đối với Trang mới.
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
                            Quản trị viên và biên tập viên hỗ trợ quản lý Trang
                            truyền thống.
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
                        Lưu ý rằng thời gian lên lịch đều tương ứng với múi giờ
                        hiện tại của bạn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Lên lịch đăng bài viết',
                text_child: [
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Trang truyền thống
                      </Typography>
                    )
                  },

                  {
                    id: '5',
                    label_child: (
                      <Typography>Cách lên lịch bài viết:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp chọn phần ở bên phải
                            <strong> Tạo bài viết</strong> ở bên phải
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
                            Tạo bài viết, thêm ảnh, thêm video, nội dung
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
                            {' '}
                            Nhấp chọn biểu tượng lịch{' '}
                            <i className="fa-solid fa-calendar-days"></i> bên
                            cạnh lựa chọn <strong> Đăng</strong>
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
                            Chọn ngày và giờ trong tương lai mà bạn muốn đăng
                            bài viết của mình.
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
                            Nhấp vào <strong> Lên lịch</strong> ở dưới cùng bên
                            phải.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lên lịch</strong> ở dưới cùng bên
                            phải.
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
                text_bold: 'Quản lý bài viết đã lên lịch',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Trải nghiệm Trang mới
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách chỉnh sửa, sao chép, đổi lịch đăng bài hoặc xóa bài
                        viết đã lên lịch:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Nhấp vào ảnh đại diện của Trang ở trên cùng bên
                            phải, rồi nhấp vào{' '}
                            <strong>Meta Business Suite</strong>.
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
                            Nhấp vào <strong>Công cụ lập kế hoạch</strong> ở
                            menu bên trái.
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
                            Tìm bài viết bạn muốn chỉnh sửa trong lịch và nhấp
                            vào bài viết đó. Bạn có thể chuyển giữa chế độ xem
                            bài viết theo <strong>Tuần</strong> hoặc theo{' '}
                            <strong>Tháng</strong> ở trên cùng bên trái.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i>. Tại
                            đây, bạn có thể:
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
                                <strong>Chỉnh sửa bài viết</strong>: Chỉnh sửa
                                văn bản, file phương tiện, liên kết hoặc vị trí
                                của bài viết.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Sao chép bài viết</strong>: Tạo bản sao
                                của bài viết này dưới dạng bài viết mới.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                <strong>Đổi lịch đăng bài</strong>: Chọn ngày và
                                giờ mới để đăng bài viết.
                              </Typography>
                            )
                          },
                          {
                            id: '4',
                            listChildText: (
                              <Typography>
                                <strong>Chuyển đến bản nháp</strong>: Hủy thời
                                gian đăng theo lịch và chuyển bài viết đến phần{' '}
                                <strong>bản nháp của Trang</strong>.
                              </Typography>
                            )
                          },
                          {
                            id: '5',
                            listChildText: (
                              <Typography>
                                <strong> Xóa bài viết</strong>: Xóa bài viết.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>Trang</Typography>
                    )
                  },

                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Cách lên lịch lại, chỉnh sửa hoặc xóa bài viết đã lên
                        lịch:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào<strong> Công cụ đăng</strong> ở menu bên
                            trái.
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
                            Bên dưới <strong>Bài viết</strong>, nhấp vào{' '}
                            <strong>Đã lên lịch</strong>.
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
                            Nhấp vào bài viết bạn muốn chỉnh sửa.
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
                            Trong bản xem trước bài viết, nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> rồi
                            chọn <strong>Chỉnh sửa bài viết</strong> để chỉnh
                            sửa bài viết hoặc chọn lựa chọn khác như{' '}
                            <strong>
                              Sao chép bài viết, Đổi lịch đăng bài, Chuyển đến
                              Bản nháp
                            </strong>{' '}
                            và<strong> Xóa bài viết.</strong>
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
            id: '15',
            title_child: 'Thay đổi ngày của bài viết trên Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là <strong>quản trị viên hoặc biên tập viên</strong> của
                        Trang truyền thống hoặc có{' '}
                        <strong>
                          quyền truy cập trên Emso hoặc quyền truy cập vào công
                          việc
                        </strong>{' '}
                        đối với Trang mới, bạn có thể thay đổi ngày của bài viết
                        trên Trang thành ngày sớm hơn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách thay đổi ngày bài viết trên Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Đi đến bài viết đó trên dòng thời gian của Trang.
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
                            trên cùng bên phải bài viết.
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
                            Chọn <strong>Chỉnh sửa ngày</strong>.
                            <img
                              src="https://scontent.fsgn2-6.fna.fbcdn.net/v/t39.2365-6/32235180_475851612846490_4665354735757295616_n.png?_nc_cat=110&ccb=1-7&_nc_sid=d673ab&_nc_ohc=n_wq3JWxHxwAX-gZyfW&_nc_ht=scontent.fsgn2-6.fna&oh=00_AfABTXkVVPN9aJLy148eoP3KNC43yoUZxBbjq6mJspyDUg&oe=649F694B"
                              alt=""
                            />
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
                            Chọn ngày, giờ, tháng, năm mà bạn muốn bài viết xuất
                            hiện trên dòng thời gian của Trang.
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
                            Nhấp vào <strong>Lưu</strong>.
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
                        Hiện tại, 01/01/1905 là ngày sớm nhất có thể đăng bài
                        viết. Lưu ý rằng bạn không thể thay đổi ngày{' '}
                        <strong>bài viết được quảng cáo</strong> hoặc chỉnh thành
                        ngày trong tương lai.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn còn có thể tạo bài viết mới và lùi ngày để bài viết
                        đó xuất hiện trong quá khứ trên Trang.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách lùi ngày bài viết:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Công cụ đăng</strong>.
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
                            Nhấp vào +<strong>Tạo</strong> rồi nhấp vào{' '}
                            <strong>Chia sẻ ngay</strong>
                            <i className="fa-sharp fa-solid fa-caret-down"></i>{' '}
                            và chọn <strong>Lùi ngày</strong> từ danh sách thả
                            xuống.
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
                            Chọn ngày, tháng, năm trong quá khứ mà bạn muốn bài
                            viết xuất hiện trên dòng thời gian của Trang.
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
                            Nhấp vào <strong>Lùi ngày</strong>, rồi nhấp vào{' '}
                            <strong>Bài viết đã lên lịch</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bạn không thể lùi ngày bài viết về trước thời
                        điểm tạo Trang. Tìm hiểu thêm về{' '}
                        <strong>cách lên lịch bài viết</strong>.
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
        id: 'post_page4',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Sự kiện',
        item_child: [
          {
            id: '16',
            title_child: 'Làm cách nào để tạo sự kiện cho Trang Emso của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Mọi sự kiện do Trang tổ chức đều hiển thị{' '}
                        <strong>công khai</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Tạo sự kiện do Trang tổ chức',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Trải nghiệm Trang mới
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Nhấp chọn mục Xem thêm</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Trong thanh cuộn xuống, nhấp chọn mục Sự kiện
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Chọn Tạo sự kiện mới</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Điền các hạng mục Chi tiết sự kiện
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
                            Nhấp chọn Đăng sự kiện để hoàn tất quá trình Tạo sự
                            kiện mới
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Trang truyền thống
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Sự kiện</strong> rồi{' '}
                            <strong>Tạo sự kiện</strong>.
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
                            Nhấp vào <strong>Online</strong> hoặc{' '}
                            <strong>Trực tiếp</strong>.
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
                            Thêm chi tiết sự kiện, rồi nhấp vào{' '}
                            <strong>Đăng sự kiện</strong>.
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
                        Tìm hiểu cách <strong>chỉnh sửa sự kiện</strong>.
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
        id: 'post_page5',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Video',
        item_child: [
          {
            id: '18',
            title_child: 'Đăng hoặc chỉnh sửa video trên Trang Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang là cầu nối để các doanh nghiệp, thương hiệu và
                        người của công chúng kết nối với người hâm mộ trên Emso.
                        Nếu không có Trang, bạn có thể{' '}
                        <strong>đăng video từ trang cá nhân của mình</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thêm video vào Trang',
                text_child: [
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách đăng video lên Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Bên dưới ảnh bìa của Trang, nhấp vào{' '}
                            <strong>Video</strong>, rồi nhấp vào{' '}
                            <strong>Tải video lên</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Chọn video trong máy tính.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Thêm chi tiết khác, nếu muốn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Không bắt buộc: Nhấp vào{' '}
                                <strong>Tùy chọn cho video</strong> để thêm tiêu
                                đề, thẻ, phụ đề hoặc hình thu nhỏ.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Đăng</strong>.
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
                text_bold: 'Chỉnh sửa video trên Trang',
                text_child: [
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách chỉnh sửa video trên Trang:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang của bạn và nhấp vào{' '}
                            <strong>Video</strong> bên dưới ảnh bìa của Trang.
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
                            Nhấp vào video để mở ở chế độ toàn màn hình.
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
                            <i className="fa-light fa-circle-ellipsis"></i>, rồi
                            nhấp vào <strong>Chỉnh sửa video</strong>.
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
                            Nhấp vào <strong>Tùy chọn cho video</strong> để
                            chỉnh sửa tiêu đề, thẻ, phụ đề hoặc hình thu nhỏ.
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
                            Nhấp vào <strong>Lưu</strong>.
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
                id: '4',
                text_bold: 'Tùy chọn cho video',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đang sử dụng Emso trên máy tính, hãy chọn Tùy
                        chọn cho video khi tải lên hoặc chỉnh sửa video để có
                        thêm quyền kiểm soát đối với cách video hiển thị. Bạn có
                        thể chọn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Tiêu đề video</strong>: Để thêm tiêu đề cho
                            video.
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
                            <strong>Thêm thẻ</strong>: Để thêm các thẻ liên quan
                            đến nội dung của video hoặc Trang.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <strong>Thêm phụ đề</strong>,
                        styleList: {
                          listStyleType: 'disc'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                <strong>Thêm phụ đề tạo tự động</strong>: Để bật
                                phụ đề do máy tính tạo cho video.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Tải chú thích lên</strong>: Để tải lên
                                phụ đề của bạn dưới dạng file .srt.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: <strong>Thay đổi hình thu nhỏ</strong>,
                        styleList: {
                          listStyleType: 'disc'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                <strong>Chọn hình thu nhỏ gợi ý</strong>: Để sử
                                dụng hình thu nhỏ được gợi ý tự động.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Tải hình ảnh lên</strong>: Để tải lên
                                hình ảnh của bạn và sử dụng làm hình thu nhỏ.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                <strong>Chọn từ video</strong>: Để chọn hình thu
                                nhỏ từ video.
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
            id: '19',
            title_child: 'Thêm phụ đề vào video của Trang trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thêm phụ đề vào video trên Trang của mình để
                        video đó tiếp cận được nhiều đối tượng hơn. Bạn có thể
                        tự động tạo rồi chỉnh sửa phụ đề, cũng có thể tự viết
                        phụ đề hoặc tải <strong>file SubRip (.srt)</strong> lên.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Cách thêm phụ đề vào video trên Trang:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Trải nghiệm Trang mới
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <strong>[name] ơi, bạn đang nghĩ gì?</strong> ở đầu
                            bảng feed, rồi nhấp vào{' '}
                            <i className="fa-regular fa-image"></i>.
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
                            Nhấp vào và chọn video từ máy tính.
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
                            Sau khi tải video lên, nhấp vào{' '}
                            <strong>Tùy chọn cho video</strong> trên hình thu
                            nhỏ của video.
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
                            Nhấp vào <strong>Thêm phụ đề</strong> ở bên trái,
                            rồi chọn xem bạn muốn tự động tạo phụ đề hay tải
                            file SubRip (.srt) lên.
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
                            Nhấp vào <strong>Lưu</strong>, rồi nhấp vào{' '}
                            <strong>Đăng</strong>.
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Trang truyền thống
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào
                            <i className="fa-solid fa-calendar"></i>{' '}
                            <strong>Sự kiện</strong> ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Video</strong> ở đầu dòng thời gian
                            của Trang, rồi chọn video từ máy tính của bạn.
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
                            Sau khi tải video lên, nhấp vào{' '}
                            <strong>Lựa chọn cho video</strong> ở cột bên phải,
                            rồi nhấp vào <strong>Thêm phụ đề</strong>.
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
                            Sau khi tải video lên, hãy chọn xem bạn muốn tự động
                            tạo phụ đề hoặc tải file SubRip (.srt) lên.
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
                            Nhấp vào <strong>Tiếp</strong>, rồi nhấp vào{' '}
                            <strong>Đăng</strong>.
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
                        Nếu chọn tải file .srt lên, hãy nhớ <strong>đặt tên</strong>{' '}
                        và <strong>định dạng</strong> file phụ đề đúng cách trước
                        khi tải lên.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Để thêm phụ đề vào video hiện có trên Trang, hãy tìm bài
                        viết đó trên dòng thời gian của Trang, nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i> ở góc
                        trên cùng bên phải, chọn{' '}
                        <strong>Chỉnh sửa bài viết</strong> và làm theo các bước
                        nêu trên.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Nếu chọn tải file .srt lên, hãy nhớ <strong>đặt tên</strong>{' '}
                        và <strong>định dạng</strong> file phụ đề đúng cách trước
                        khi tải lên.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý: Khi xem video trên Trang của bạn với âm thanh bị
                        tắt, mọi người sẽ tự động nhìn thấy phụ đề. Khi xem
                        video bật âm thanh, mọi người phải bật phụ đề thì mới
                        thấy được phụ đề. Mọi người sẽ thấy phụ đề theo{' '}
                        <strong>ngôn ngữ ưu tiên</strong> của mình.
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
        id: 'post_page6',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Gắn thẻ và nhắc đến người khác',
        item_child: [
          {
            id: '21',
            title_child:
              'Gắn thẻ trang cá nhân hoặc Trang Emso khác trong ảnh/bài viết trên Trang của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể gắn thẻ Trang khác trong ảnh của Trang mình
                        nếu Trang đó <strong>cho phép người khác gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể gắn thẻ mọi người trong ảnh trên Trang của
                        mình nếu họ từ 18 tuổi trở lên và đã thích Trang này.
                        Trang cá nhân này sẽ nhận được thông báo về thẻ và có
                        thể chọn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Chấp nhận thẻ</strong>. Trang cá nhân này sẽ
                            được gắn thẻ trong ảnh/bài viết trên Trang và có thể
                            chia sẻ ảnh/bài viết đó lên dòng thời gian của họ
                            (tùy vào <strong>cài đặt Xem lại dòng thời gian</strong>{' '}
                            của trang cá nhân nói trên).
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
                            <strong>Từ chối thẻ</strong>. Trang cá nhân này sẽ
                            không được gắn thẻ trong bài viết trên Trang, đồng
                            thời bài viết cũng không chia sẻ lên dòng thời gian
                            của trang cá nhân đó.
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
                text_bold:
                  'Gắn thẻ Trang hoặc người khác trong ảnh/bài viết trên Trang của bạn',
                text_child: [
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách gỡ thẻ khỏi ảnh:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Tìm và nhấp vào ảnh bạn muốn gắn thẻ, rồi nhấp vào{' '}
                            <i className="fa-solid fa-tag"></i> ở trên cùng bên
                            phải.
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
                            Nhấp vào X trên thẻ để gỡ thẻ.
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
                            Nhấp vào <strong>Gắn thẻ xong</strong> ở dưới cùng.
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Trang truyền thống
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đi đến Trang của bạn</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn Tạo bài viết</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhập nội dung bài viết, Thêm ảnh, video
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
                            Gắn thẻ Trang, Người mà bạn muốn bằng cách nhấp chọn
                            vào biểu tượng{' '}
                            <i
                              className="fa-solid fa-user"
                              style={{ color: buttonColor.backgroundColor }}
                            ></i>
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
                            Nhập tên Trang, Người mà bạn muốn gắn thẻ
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: <Typography>Nhấp chọn Đăng.</Typography>,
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
    id: 'message_page',
    title: 'Trang',
    title_helper: 'Nhắn tin',
    list_item: [
      {
        id: 'message_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông tin cơ bản',
        item_child: [
          {
            id: '4',
            title_child: 'Xem tin nhắn của Trang trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách xem tin nhắn của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>
                            <strong>Trang</strong> ở menu bên trái.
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
                            Truy cập vào Trang mà bạn muốn xem tin nhắn.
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
                            Nhấp vào <strong>Hộp thư</strong> ở menu bên trái
                            của Trang.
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
                        Tìm hiểu cách <strong>bật tính năng nhắn tin</strong> cho
                        Trang của bạn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách xem tin nhắn của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Ở trên cùng bên phải Bảng feed, nhấp vào{' '}
                            <i className="fa-brands fa-facebook-messenger"></i>.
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
                        Tìm hiểu cách <strong>bật tính năng nhắn tin</strong> cho
                        Trang của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tạo tin nhắn tự động',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tạo tin nhắn khi vắng mặt tự động gửi đến
                        những người nhắn tin cho Trang của mình khi trạng thái
                        nhắn tin của Trang được đặt thành vắng mặt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể{' '}
                        <strong>lên lịch trạng thái nhắn tin của Trang</strong> khớp
                        với giờ làm việc hoặc{' '}
                        <strong>
                          thay đổi thủ công trạng thái nhắn tin của Trang
                        </strong>{' '}
                        thành vắng mặt bất cứ lúc nào.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là{' '}
                        <strong>
                          quản trị viên, biên tập viên hoặc người kiểm duyệt
                        </strong>{' '}
                        của Trang truyền thống, bạn có thể tạo tin nhắn khi vắng
                        mặt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách tạo tin nhắn tự động:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Cài đặt hộp thư ở menu bên trái
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp ô Thêm lựa chọn</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Gợi ý những câu mà mọi người có thể hỏi Trang của
                            bạn, rồi thiết lập tin trả lời tự động cho các câu
                            hỏi đó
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
                            Nhấp chọn Lưu thay đổi để hoàn tất quá trình tạo tin
                            nhắn tự động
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
                            Bên dưới <strong>Khi điều này diễn ra</strong>, chọn
                            thời gian bạn vắng mặt.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Bên dưới <strong>Tin nhắn</strong>, nhập tin nhắn
                            khi vắng mặt mới.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lưu thay đổi</strong> ở dưới cùng
                            bên phải.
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
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu có{' '}
                        <strong>
                          quyền truy cập trên Emso hoặc quyền truy cập vào công
                          việc
                        </strong>{' '}
                        đối với Trang, bạn có thể đăng nhập{' '}
                        <strong>Meta Business Suite</strong> để quản lý tin nhắn của
                        Trang đó.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách tạo tin nhắn khi vắng mặt cho Trang mà bạn có quyền
                        truy cập trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập Emso, rồi nhấp vào ảnh đại diện của bạn ở
                            trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Nhấp vào{' '}
                            <i className="fa-brands fa-facebook-messenger"></i>{' '}
                            ở trên cùng bên phải Emso.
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
                            Ở trên cùng bên phải, nhấp vào{' '}
                            <strong>Hệ thống tự động hóa</strong>. Tại đây:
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
                                Nếu bạn tạo tin nhắn khi vắng mặt lần đầu, hãy
                                tìm <strong>Tin nhắn khi vắng mặt</strong> bên
                                dưới <strong>Gợi ý cho bạn</strong> và nhấp vào{' '}
                                <strong>Dùng thử</strong>. Bạn có thể sẽ cần
                                cuộn sang trái hoặc phải để tìm.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nếu bạn từng tạo tin nhắn khi vắng mặt, hãy tìm{' '}
                                <strong>Tin nhắn vắng mặt</strong> bên dưới{' '}
                                <strong>Hệ thống tự động hóa của bạn</strong> và
                                nhấp vào <strong>Chỉnh sửa</strong> ở bên cạnh.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Chọn <strong>Kênh</strong> cho hệ thống tự động hóa
                            này.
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
                            Bên dưới <strong>Khi điều này diễn ra</strong>, chọn
                            thời gian bạn vắng mặt.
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
                            Bên dưới <strong>Tin nhắn</strong>, nhập tin nhắn
                            khi vắng mặt của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Ở dưới cùng bên phải, nhấp vào{' '}
                            <strong>Lưu thay đổi</strong>.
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
    id: 'ban_page',
    title: 'Trang',
    title_helper: 'Cấm và kiểm duyệt',
    list_item: [
      {
        id: 'ban_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt cho bài viết và bình luận của khách truy cập',
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để chặn những từ nhất định để những từ này không xuất hiện trong bình luận trên Trang Emso của tôi?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu tham gia quản lý Trang Emso, bạn có thể chặn những
                        từ nhất định để những từ này không xuất hiện trong bình
                        luận trên Trang của bạn. Khi có người đăng bình luận
                        chứa từ bạn chặn, bình luận này sẽ bị hệ thống ẩn và
                        không xuất hiện trên Trang của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể chặn bình luận chứa từ ngữ tục tĩu. Tìm
                        hiểu cách{' '}
                        <strong>
                          bật và tắt bộ lọc từ ngữ tục tĩu cho Trang của bạn
                        </strong>
                        .
                      </Typography>
                    )
                  }
                ]
              },

              {
                id: '2',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là <strong>quản trị viên</strong> Trang, bạn có thể
                        chặn tối đa 1.000 từ khóa bằng bất kỳ ngôn ngữ nào (ví
                        dụ: từ, cụm từ hoặc biểu tượng cảm xúc) để những từ khóa
                        này không xuất hiện trong bình luận trên Trang của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Chúng tôi cũng sẽ tự động ẩn các biến thể của từ khóa mà
                        bạn muốn chặn để các biến thể đó không góp phần vào giới
                        hạn 1.000 từ khóa. Các biến thể bao gồm dạng số nhiều,
                        từ viết tắt, những cách đánh vần sai phổ biến và từ sử
                        dụng số hoặc ký hiệu.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Ví dụ: Nếu bạn chặn từ "cây", chúng tôi sẽ tự động chặn
                        các biến thể của từ đó như: CÂY, c.â.y., c^y, câyy và
                        #cây. Như vậy, bạn không phải thêm những biến thể này
                        vào danh sách từ khóa của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Cách chặn những từ nhất định để những từ này không xuất
                        hiện trên Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào <strong>Trang</strong> ở
                            menu bên trái.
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
                            Đi đến Trang của bạn, rồi nhấp vào{' '}
                            <strong>Cài đặt</strong> ở menu bên trái.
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
                            Trong phần Chung, nhấp vào{' '}
                            <strong>Kiểm duyệt nội dung</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Thêm từ khóa bạn muốn chặn:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                <strong>Cách thêm từ hoặc cụm từ</strong>: Nhập
                                từ hoặc cụm từ, phân tách bằng dấu phẩy, rồi
                                nhấp vào <strong>Thêm</strong>.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Cách thêm biểu tượng cảm xúc</strong>:
                                Nhấp vào{' '}
                                <i className="fa-regular fa-face-smile"></i>,
                                chọn biểu tượng cảm xúc bạn muốn chặn, rồi nhấp
                                vào <strong>Thêm</strong>.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                <strong>Cách thêm danh sách từ khóa</strong>:
                                Nhấp vào <strong>Tải lên từ file .CSV</strong>,
                                rồi làm theo hướng dẫn để tải file của bạn lên.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lưu thay đổi</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Để gỡ một từ khóa, nhấp vào [x] bên cạnh từ khóa đó. Bạn
                        cũng có thể nhấp vào <strong>Xóa tất cả</strong> để gỡ
                        tất cả các từ khóa của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Bạn có thể hiển thị lại các bình luận chứa những từ bị
                        chặn bằng cách đi đến bình luận và nhấp vào{' '}
                        <strong>Bỏ ẩn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <strong>
                        Tìm hiểu cách chặn những từ nhất định để những từ này
                        không xuất hiện trong bình luận trên trang cá nhân Emso
                        của bạn.
                      </strong>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Ý nghĩa của chế độ Phù hợp nhất trên bài viết trên Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn nhìn thấy <strong>Phù hợp nhất</strong> phía
                        trên bình luận về bài viết, nghĩa là bạn đang xem các
                        bình luận đã xếp hạng và nhiều khả năng nhìn thấy bình
                        luận chất lượng cao, phù hợp với mình. Điều đó nghĩa là
                        bạn có nhiều khả năng nhìn thấy những nội dung sau ở
                        trên cùng:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bình luận hoặc cảm xúc từ bạn bè.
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
                            Bình luận từ{' '}
                            <strong>trang cá nhân và Trang đã xác minh</strong>.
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
                            Bình luận có nhiều lượt thích và trả lời nhất.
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
                        Thứ tự riêng này chỉ có sẵn cho bình luận trong bài viết
                        trên Trang và trang cá nhân có số lượng người theo dõi
                        lớn. Nếu người quản lý Trang hoặc chủ sở hữu trang cá
                        nhân đã tắt tính năng xếp hạng bình luận thì theo mặc
                        định, Trang hoặc trang cá nhân đó sẽ hiển thị bình luận
                        về bài viết theo thứ tự thời gian. Tìm hiểu thêm về{' '}
                        <strong>cách Emso xếp hạng bình luận và bài viết</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thay đổi thứ tự bình luận về bài viết',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thay đổi thứ tự bình luận hiển thị trong bài
                        viết trên Trang với vai trò người quản lý Trang hoặc
                        khách truy cập, cũng như trên trang cá nhân với vai trò
                        người sáng tạo nội dung của Trang cá nhân đó. Điều này
                        chỉ ảnh hưởng đến cách mà các bình luận hiển thị với bạn
                        chứ không ảnh hưởng đến những người khác. Lưu ý rằng
                        Trang và một số trang cá nhân có thể có nhiều lựa chọn
                        sắp xếp thứ tự bình luận khác nhau. Việc thay đổi thứ tự
                        này chỉ mang tính tạm thời.
                      </Typography>
                    )
                  },
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để thay đổi thứ tự bình luận, hãy nhấp vào lựa chọn sắp
                        xếp bình luận hiện tại ở dưới cùng bên phải bài viết (ví
                        dụ: <strong>Bình luận mới nhất</strong>,{' '}
                        <strong>Tất cả bình luận</strong>,{' '}
                        <strong>Phù hợp nhất</strong>). Bạn có thể cần nhấp vào
                        Xem thêm bình luận trước. Tại đây, chọn 1 lựa chọn mới:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Bình luận mới nhất</strong> để hiển thị tất
                            cả bình luận, trong đó bình luận mới nhất xuất hiện
                            trước tiên.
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
                            <strong>Tất cả bình luận</strong> để hiển thị tất cả
                            bình luận, kể cả bình luận có khả năng là spam. Bình
                            luận liên quan nhất sẽ xuất hiện trước tiên.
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
                            <strong>Phù hợp nhất</strong> để hiển thị trước tiên
                            bình luận của bạn bè và bình luận có nhiều lượt
                            tương tác nhất.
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
        id: 'ban_page1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý bình luận',
        item_child: [
          {
            id: '8',
            title_child: 'Trả lời bình luận về bài viết trên Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể trả lời bình luận về bài viết trên Trang của
                        mình một cách công khai hoặc bằng tin nhắn riêng nếu:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn là{' '}
                            <strong>
                              quản trị viên, biên tập viên hoặc người kiểm duyệt
                            </strong>{' '}
                            của Trang truyền thống.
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
                            Bạn có quyền truy cập trên Emso hoặc quyền truy cập
                            vào công việc dành cho Trang mới.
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
                        Khi bạn trả lời bằng tin nhắn riêng, ai cũng thấy được
                        Trang của bạn đã trả lời riêng bên dưới bình luận.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách trả lời bình luận:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng tin, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang, rồi đi đến phần bình luận.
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
                            Nhấp vào <strong>Trả lời</strong> bên dưới bình
                            luận.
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
                            Nhập câu trả lời và nhấn phím Enter.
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
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách trả lời bình luận với quyền truy cập trên Emso dành
                        cho Trang mới:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào <strong>Xem tất cả trang cá nhân</strong>,
                            rồi chọn Trang mà bạn muốn chuyển sang.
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
                            Đi đến Trang, rồi đi đến phần bình luận.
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
                            Nhấp vào <strong>Trả lời</strong> bên dưới bình
                            luận.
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
                            Nhập câu trả lời và nhấn phím Enter.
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
                        Nếu có quyền truy cập vào công việc dành cho Trang mới,
                        bạn có thể{' '}
                        <strong>trả lời bình luận từ Meta Business Suite</strong>.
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
        id: 'ban_page2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cấm hoặc xóa ai đó',
        item_child: [
          {
            id: '9',
            title_child: 'Cấm hoặc chặn trang cá nhân trên Trang Emso của bạn',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn nên cấm những người liên tục đăng spam lên Trang của
                        mình. Bạn có thể bỏ cấm họ bất cứ lúc nào. Khi bạn cấm
                        ai đó trên Trang của mình, họ vẫn có thể chia sẻ nội
                        dung từ Trang của bạn đến các nơi khác trên Emso. Tuy
                        nhiên, họ không thể đăng lên Trang, thích hoặc bình luận
                        về bài viết trên Trang, cũng không thể nhắn tin cho
                        Trang hoặc thích Trang của bạn nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể{' '}
                        <strong>xóa ai đó thích Trang của mình</strong>. Khi bạn xóa
                        ai đó khỏi Trang của mình, họ sẽ không còn thích Trang
                        nữa. Đây là lựa chọn phù hợp nếu bạn không muốn ai đó
                        theo dõi bài viết của Trang trong Bảng feed của họ hoặc
                        Bảng feed của bạn bè họ. Tuy nhiên, Trang là không gian
                        công khai và những người mà bạn xóa có thể thích Trang
                        của bạn lần nữa.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Cấm ai đó
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Có một số cách để cấm một người hoặc một Trang khác trên
                        Trang của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>Đi đến phần cài đặt của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Trang của bạn, nhấp vào{' '}
                            <strong>Cài đặt</strong> ở menu bên trái.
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
                            Nhấp vào <strong>Mọi người và Trang khác</strong> ở
                            cột bên trái.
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
                            Tìm kiếm người đó hoặc nhấp để chọn ô bên cạnh tên
                            người mà bạn muốn cấm.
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
                            Nhấp vào <i className="fa-solid fa-gear"></i> và
                            chọn <strong>Cấm trên Trang</strong>.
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
                            Nhấp vào <strong>Xác nhận</strong>.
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
                      <Typography>
                        Từ bài viết trên Trang của bạn hoặc bài viết nhắc đến
                        Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Bài viết</strong> ở cột bên trái
                            của Trang.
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
                            <strong>Bài viết của khách truy cập</strong> ở bên
                            phải Trang.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải bài viết của người hoặc Trang bạn
                            muốn cấm.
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
                            Chọn <strong>Cấm trên Trang</strong> và nhấp vào
                            <strong> Xác nhận</strong>.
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
                      <Typography>Trong hộp thư của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Hộp thư</strong> ở đầu Trang.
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
                            Nhấp vào tin nhắn ở bên trái của người mà bạn muốn
                            cấm.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải bài viết của người hoặc Trang bạn
                            muốn cấm.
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
                            Chọn <strong>Cấm trên Trang</strong> và nhấp vào
                            <strong> Xác nhận</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Bỏ cấm ai đó
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography>
                        Có một số cách để bỏ cấm một người hoặc một Trang khác
                        trên Trang của bạn.
                      </Typography>
                    )
                  },

                  {
                    id: '10',
                    label_child: (
                      <Typography>Đi đến phần cài đặt của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Trang của bạn, nhấp vào{' '}
                            <i className="fa-solid fa-gear"></i>
                            <strong>Cài đặt</strong> ở menu bên trái.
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
                            Nhấp vào <strong>Mọi người và Trang khác</strong> ở
                            cột bên trái.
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
                            Nhấp vào{' '}
                            <strong>Những người thích Trang này</strong>, rồi
                            chọn <strong>Người và Trang bị cấm</strong>.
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
                            Nhấp để chọn ô bên cạnh tên người mà bạn muốn bỏ
                            cấm.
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
                            Nhấp vào <i className="fa-solid fa-gear"></i> và
                            chọn <strong>Bỏ cấm khỏi Trang</strong>.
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
                            Nhấp vào<strong> Xác nhận</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography>Đi đến hộp thư của Trang:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Hộp thư</strong> ở đầu Trang.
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
                            Nhấp vào tin nhắn ở bên trái của người mà bạn muốn
                            bỏ cấm.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải và chọn
                            <strong> Cho hoạt động lại trên Trang</strong>.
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
                            Nhấp vào <strong>Xác nhận</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography>
                        Bạn có thể báo cáo bình luận không tuân thủ{' '}
                        <strong>Tiêu chuẩn cộng đồng của Emso</strong> từ phần bình
                        luận. Nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i> bên cạnh
                        bình luận đó, rồi chọn{' '}
                        <strong>
                          Đóng góp ý kiến hoặc báo cáo bình luận này
                        </strong>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '12',
                    label_child: (
                      <Typography>
                        Bạn có thể <strong>cấm trang cá nhân hoặc Trang</strong> đã
                        viết bình luận đó bằng cách trực tiếp đi đến trang cá
                        nhân hoặc Trang đó.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu tham gia quản lý Trang trong trải nghiệm Trang mới,
                        để chặn một người nào đó trên Trang Emso, bạn phải có{' '}
                        <strong>quyền truy cập Emso</strong>. Nếu có{' '}
                        <strong>quyền truy cập vào công việc</strong> đối với nội
                        dung, tin nhắn hoặc hoạt động trong cộng đồng của Trang,
                        bạn có thể chặn mọi người khỏi các công cụ khác.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi bạn chặn một trang cá nhân trên Trang của mình trong
                        trải nghiệm Trang mới, họ không thể thực hiện những việc
                        sau đây khi đăng nhập với tư cách trang cá nhân đó:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xem nội dung bạn đăng trên Trang của bạn
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Gắn thẻ Trang của bạn</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Mời Trang của bạn tham gia sự kiện hoặc nhóm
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
                            Bắt đầu cuộc trò chuyện với Trang của bạn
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
                            Tìm Trang của bạn bằng cách sử dụng tính năng tìm
                            kiếm trên Emso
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
                        Nếu bạn chặn một trang cá nhân đang theo dõi Trang của
                        mình thì hệ thống sẽ xóa trang cá nhân này khỏi danh
                        sách người theo dõi.
                      </Typography>
                    )
                  },

                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Khi chặn một trang cá nhân hay Trang, bạn sẽ chỉ
                        chặn được trang đó khỏi Trang của mình. Phạm vi chặn
                        không bao gồm ứng dụng, trò chơi hoặc nhóm mà Trang của
                        bạn và Trang/trang cá nhân bị chặn đều tham gia.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '8',
            title_child: 'Xem những người bị cấm trên Trang Emso của bạn',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách xem những người bị cấm trên Trang của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng tin, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang của bạn rồi nhấp vào{' '}
                            <i className="fa-solid fa-gear"></i>
                            <strong>Cài đặt Trang</strong> ở dưới cùng bên trái.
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
                            Nhấp vào <strong>Người và Trang khác</strong> trong
                            menu bên trá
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
                            Nhấp vào <strong>Người thích Trang này</strong> ở
                            trên cùng và chọn{' '}
                            <strong>Người và Trang bị cấm</strong>.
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
            id: '9',
            title_child: 'Xóa ai đó thích Trang Emso của bạn',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn xóa ai đó thích Trang của mình, họ sẽ không còn
                        thích Trang nữa. Lưu ý rằng Trang là không gian công
                        khai và những người mà bạn xóa có thể chọn thích Trang
                        của bạn một lần nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể{' '}
                        <strong>cấm ai đó truy cập Trang của mình</strong>. Khi bạn
                        cấm ai đó vào Trang của mình, họ sẽ không còn thích
                        Trang nữa. Những người mà bạn cấm vẫn sẽ có thể chia sẻ
                        nội dung trên Trang của bạn đến nơi khác trên Emso. Tuy
                        nhiên, họ không thể đăng lên Trang của bạn, thích hoặc
                        bình luận về bài viết trên Trang, nhắn tin cho Trang
                        hoặc thích Trang của bạn nữa. Bạn nên cấm những người
                        liên tục đăng spam lên Trang của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>Để xóa ai đó thích Trang của bạn:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng tin, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> trong menu bên trái.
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
                            Đi đến Trang của bạn rồi nhấp vào{' '}
                            <i className="fa-solid fa-gear"></i>
                            <strong>Cài đặt Trang</strong> ở dưới cùng bên trái.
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
                            Nhấp vào <strong>Người và Trang khác</strong> trong
                            menu bên trá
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
                            Nhấp để chọn ô bên cạnh người mà bạn muốn xóa.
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
                            Nhấp vào <i className="fa-solid fa-gear"></i> và
                            chọn <strong>Xóa khỏi lượt thích Trang</strong>.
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
                            Nhấp vào <strong>Xác nhận</strong>.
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
    id: 'fix_page',
    title: 'Trang',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_page',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt cho bài viết và bình luận của khách truy cập',
        item_child: [
          {
            id: '1',
            title_child:
              ' Tôi nghĩ Trang Emso của mình bị ai đó chiếm hoặc hack.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn không thể truy cập Trang của mình thì trước
                        tiên, hãy kiểm tra xem có phải quản trị viên khác hoặc
                        người có quyền truy cập trên Emso với toàn quyền kiểm
                        soát Trang đã xóa bạn không. Cách tốt nhất bạn có thể
                        làm là liên hệ với quản trị viên Trang hoặc người có
                        quyền truy cập trên Emso với toàn quyền kiểm soát Trang
                        này và yêu cầu họ thêm lại bạn. Có{' '}
                        <strong>
                          các loại vai trò trên Trang và quyền truy cập Trang
                          khác nhau{' '}
                        </strong>
                        . Chỉ quản trị viên Trang hoặc người có quyền truy cập
                        trên Emso với toàn quyền kiểm soát Trang mới có thể thêm
                        hoặc xóa người khác.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Mọi người chỉ có thể truy cập Trang thông qua tài khoản
                        cá nhân thuộc về quản trị viên hoặc người có quyền truy
                        cập trên Emso đối với Trang. Nếu cho rằng Trang của mình
                        bị người khác chiếm, điều này có thể đồng nghĩa với việc
                        tài khoản cá nhân của bạn hoặc của ai đó làm việc trên
                        Trang này đã bị hack.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tài khoản của bạn có thể đã bị hack nếu bạn nhận thấy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Email hoặc mật khẩu của bạn đã bị thay đổi.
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
                            Tên hoặc ngày sinh của bạn đã bị thay đổi.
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
                            Lời mời kết bạn đã gửi đến những người mà bạn không
                            quen biết.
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
                            Tin nhắn không phải do bạn viết đã được gửi đi.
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
                            Những bài viết không phải do bạn tạo ra.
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
                        Nếu tài khoản cá nhân của mình bị hack, bạn có thể thực
                        hiện các bước <strong>bảo vệ tài khoản</strong>. Nếu bạn cho
                        rằng ai đó làm việc trên Trang của bạn bị hack, vui lòng
                        bảo họ đi đến phần <strong>Tài khoản bị hack</strong>{' '}
                        trong Trung tâm trợ giúp để được hỗ trợ ngay.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bạn cũng có thể mất quyền truy cập Trang của
                        mình nếu không phải là đại diện được ủy quyền cho nội
                        dung hay chủ đề của Trang hoặc Trang đó đã bị báo cáo và
                        bị gỡ do{' '}
                        <strong>vi phạm quyền sở hữu trí tuệ của người khác</strong>
                        .
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Khắc phục sự cố khi tạo Trang Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn gặp sự cố khi <strong>tạo Trang</strong>:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hãy nhớ đặt tên Trang theo <strong>nguyên tắc</strong>{' '}
                            của chúng tôi.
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
                            Lưu ý rằng chỉ những đại diện chính thức mới có thể
                            tạo Trang cho tổ chức, doanh nghiệp, thương hiệu
                            hoặc người của công chúng.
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
                            Nếu không phải là đại diện chính thức nhưng muốn tạo
                            không gian cho fan hâm mộ một chủ đề hoặc người nổi
                            tiếng nào đó, bạn có thể tạo{' '}
                            <strong>nhóm Emso</strong>.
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
                            Nếu đã có Trang, bạn có thể thay đổi{' '}
                            <strong>tên</strong> hoặc <strong>tên người dùng</strong>{' '}
                            của Trang.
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
                        Tìm hiểu điều nên làm nếu gặp{' '}
                        <strong>sự cố khi đăng ký tài khoản Emso cá nhân</strong>.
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
              'Tôi không nhìn thấy Trang của mình khi đã đăng xuất Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu Trang có giới hạn về độ tuổi hoặc quốc gia, bạn sẽ
                        không nhìn thấy Trang khi đã đăng xuất Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để thấy Trang của mình khi đã đăng xuất, bạn cần phải gỡ
                        tất cả giới hạn độ tuổi và quốc gia:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng feed, nhấp vào{' '}
                            <i className="fa-solid fa-flag"></i>{' '}
                            <strong>Trang</strong> ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Truy cập Trang của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <>
                            <Typography>
                              Nhấp vào <strong>Cài đặt</strong> ở menu bên trái
                              của Trang.
                            </Typography>
                          </>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp chọn phần <strong>Chung</strong>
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
                            Nhấp vào <strong>Giới hạn độ tuổi</strong>, chọn{' '}
                            <strong>Công khai</strong> và nhấp vào{' '}
                            <strong>Lưu thay đổi</strong>.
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
              'Làm cách nào để chặn những từ nhất định để những từ này không xuất hiện trong bình luận trên Trang Emso của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang cộng đồng là Trang về một tổ chức, người nổi tiếng
                        hoặc chủ đề mà Trang không chính thức đại diện. Trang
                        cộng đồng có nhãn bên dưới tên Trang để xác định đây là
                        Trang cộng đồng và liên kết đến Trang chính thức về chủ
                        đề đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu là người đại diện chính thức của Trang mình quản lý
                        hoặc nếu nếu chúng tôi liên kết Trang của bạn với Trang
                        không liên quan trên Emso, bạn có thể gỡ nhãn{' '}
                        <strong>Trang cộng đồng</strong> và thay đổi Trang liên
                        kết.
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
              'Khắc phục sự cố khi Trang không xuất hiện trong kết quả tìm kiếm trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhận thấy Trang của mình không xuất hiện trong
                        kết quả tìm kiếm trên Emso, hãy đảm bảo:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trang không hạn chế{' '}
                            <strong>độ tuổi hoặc quốc gia</strong>.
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
                            Trang đã <strong>đăng và đang hoạt động</strong>.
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
                            Trang của bạn có <strong>ảnh đại diện, ảnh bìa</strong>{' '}
                            và <strong>nút hành động</strong>.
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
                            Bạn đã thêm <strong>thông tin cơ bản</strong> vào phần{' '}
                            <strong>Giới thiệu</strong> của Trang.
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
                        Lưu ý rằng có thể mất vài ngày để một Trang mới tạo bắt
                        đầu xuất hiện trong kết quả tìm kiếm.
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
    id: 'join_group',
    title: 'Trang',
    title_helper: 'Tham gia và chọn cài đặt',
    list_item: [
      {
        id: 'join_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tham gia',
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để tham gia nhóm Emso?',
            box_child: (
              <Typography>
                Nếu bạn không thể tham gia nhóm với tư cách Trang Emso thì có
                thể là do quản trị viên nhóm đó không cho phép Trang tham gia.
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
                        Cách tham gia nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng tin, nhấp vào <strong>Nhóm</strong> trong
                            menu bên trái.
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
                            Trong thanh tìm kiếm ở trên cùng, nhập tên nhóm mà
                            bạn đang tìm.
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
                            Chọn nhóm rồi nhấp vào +{' '}
                            <strong>Tham gia nhóm</strong> bên dưới ảnh bìa.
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
                            Nhấp vào <strong>Tham gia nhóm</strong>.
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
                        Tùy theo cài đặt của nhóm, bạn có thể phải chờ quản trị
                        viên nhóm phê duyệt yêu cầu. <strong>Nhóm ẩn</strong> sẽ
                        không xuất hiện trong kết quả tìm kiếm nếu bạn không
                        phải là thành viên nhóm. Khi bạn tham gia một nhóm thì
                        thành viên của nhóm đó sẽ thấy bạn là thành viên. Những
                        người không phải là thành viên nhóm cũng có thể nhìn
                        thấy bạn đang là thành viên, tùy theo cấp độ{' '}
                        <strong>quyền riêng tư</strong> của nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Trang tham gia nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Có thể có nhiều người đang cùng quản lý Trang. Tùy
                            vào cài đặt của họ, một vài hoặc tất cả những người
                            quản lý Trang có thể xem, tương tác với bài viết và
                            thành viên của nhóm.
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
                            Quản trị viên nhóm có thể không cho phép{' '}
                            <strong>Trang tham gia</strong> nhóm của họ.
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
                            Trang không thể nhận được lời mời tham gia nhóm.
                            Trang chỉ có thể yêu cầu tham gia.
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
                            Nếu đã tham gia nhóm với tư cách trang cá nhân và
                            cũng muốn tham gia với tư cách Trang, bạn có thể{' '}
                            <strong>thay đổi tư cách tương tác</strong>.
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
                            Nếu Trang của bạn đã được cập nhật lên trải nghiệm
                            Trang mới, trước tiên bạn hãy{' '}
                            <strong>chuyển sang Trang</strong>.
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
                            Bạn chỉ có thể tham gia nhóm với tư cách Trang trên
                            máy tính hoặc ứng dụng Emso trên thiết bị di động.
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
            title_child: 'Nhận lời mời tham gia nhóm Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi ai đó mời bạn vào nhóm và lời mời đó được thành
                        viên,{' '}
                        <strong>
                          quản trị viên hoặc người kiểm duyệt phê duyệt
                        </strong>
                        , bạn sẽ nhận được thông báo cho biết mình đã được mời
                        vào nhóm. Bạn sẽ có thể xem trước nhóm và quyết định có
                        muốn tham gia hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Khi ở chế độ xem trước:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn không thể đăng hoặc bình luận về bài viết của
                            người khác trong nhóm.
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
                            Bạn không thể mời người khác tham gia nhóm.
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
                            Bạn có thể bày tỏ cảm xúc về bài viết trong nhóm
                            này.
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
                            Thành viên nhóm có thể thấy bạn đang xem trước nhóm
                            trong danh sách thành viên, nhưng người ngoài nhóm
                            sẽ không thấy bạn trong đó. Bạn sẽ không được tính
                            vào tổng số thành viên.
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
                        Bạn sẽ xem được danh sách thành viên và nội dung của
                        nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Sau khi quản trị viên hoặc người kiểm duyệt phê duyệt
                        lời mời, bạn có thể sử dụng chế độ xem trước trong 28
                        ngày. Nếu bạn tương tác với bài viết trong nhóm đã mời
                        bạn, lời mời sẽ gia hạn thêm 28 ngày. Nếu bạn không
                        tương tác với bài viết của nhóm trong vòng 28 ngày, chế
                        độ xem trước sẽ kết thúc.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn có thể <strong>rời khỏi nhóm</strong> bất cứ lúc nào.
                        Tìm hiểu thêm về cách <strong>tham gia nhóm</strong> hoặc{' '}
                        <strong>mời thành viên mới vào nhóm</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Làm cách nào để mời thêm thành viên vào nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có nhiều cách để mời thành viên mới tham gia nhóm Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong> Mời từ nhóm</strong>: Quản trị viên và
                            thành viên có thể mời bạn bè trên Emso tham gia nhóm
                            bằng cách chọn <strong>Mời</strong> từ nhóm.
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
                        Sau khi được mời tham gia nhóm, họ có thể{' '}
                        <strong>xem trước nhóm</strong> để quyết định có tham gia
                        nhóm hay không, trừ khi được mời tham gia nhóm qua email
                        hoặc được mời tham gia nhóm ẩn riêng tư bằng liên kết.
                        Nếu ai đó đang xem trước nhóm, họ sẽ không nằm trong
                        tổng số thành viên của nhóm này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Khi bạn mời mọi người vào nhóm, quản trị viên
                        nhóm có thể cần phê duyệt yêu cầu đó thì họ mới tham gia
                        được. Không thể mời Trang tham gia làm thành viên nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Số người mà quản trị viên và thành viên được phép mời
                        tham gia mỗi ngày bị giới hạn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Mời từ nhóm
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Quản trị viên và thành viên có thể mời bạn bè trên Emso
                        tham gia nhóm.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập <strong>emso.com/groups</strong> và chọn nhóm
                            của bạn.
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
                            Nhấp vào + <strong>Mời</strong> bên dưới ảnh bìa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Chọn người mà bạn muốn mời</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp gửi lời mời</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp vào<strong> Gửi lời mời.</strong>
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
            title_child: 'Tôi có thể tham gia bao nhiêu nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tham gia tối đa 6.000 nhóm. Sau khi đã đạt
                        giới hạn này, bạn cần rời khỏi một số nhóm trước khi
                        tham gia các nhóm mới.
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
              'Làm cách nào để tìm nhóm mới mà tôi có thể quan tâm trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách khám phá nhóm mới mà bạn có thể quan tâm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào <strong>Nhóm</strong> trong
                            menu bên trái.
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
                            Nhấp vào <strong>Khám phá</strong> để xem{' '}
                            <strong>
                              Gợi ý cho bạn, Nhóm của bạn bè, Hạng mục, Nhóm phổ
                              biến ở gần bạn
                            </strong>{' '}
                            hoặc <strong>Gợi ý khác</strong>.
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
                        Tìm hiểu cách <strong>tham gia nhóm</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Emso gợi ý nhóm cho tôi tham gia như thế nào?',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhóm gợi ý trên Emso là gì?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Emso đưa ra các đề xuất dành riêng nhằm hỗ trợ mọi người
                        khám phá nhóm và xây dựng cộng đồng. Emso có thể đề xuất
                        nhóm tương tự với nhóm mà bạn đã tham gia, nhóm mà bạn
                        bè bạn tham gia, nhóm phổ biến ở khu vực của bạn hoặc
                        nhóm liên quan đến chủ đề trên Emso mà bạn đã thể hiện
                        sự quan tâm. Emso không gợi ý{' '}
                        <strong>nhóm riêng tư bị ẩn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm hiểu thêm về nhóm bằng cách chọn gợi ý để
                        xem trước nhóm hoặc chọn <strong>Tham gia</strong> để
                        vào nhóm. Nếu cho rằng gợi ý không hữu ích, bạn có thể
                        gỡ gợi ý đó và xem ít gợi ý tương tự hơn (xem bên dưới).
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Emso gợi ý nhóm cho tôi tham gia như thế nào?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Emso sử dụng công nghệ trí tuệ nhân tạo (AI) nhằm đưa ra
                        các đề xuất dành riêng về loại nhóm mà một người có thể
                        muốn tham gia hoặc làm thành viên. Công nghệ này gợi ý
                        nhóm dựa trên thông tin mà ai đó chia sẻ trên Emso và
                        nhóm mà những người có chung mối quan tâm với họ đã tham
                        gia và làm thành viên. Ví dụ: nếu một người đặt
                        tỉnh/thành phố hiện tại của mình là Thành phố Hà Nội,
                        công nghệ AI có thể gợi ý nhóm về tham quan Thành phố Hà
                        Nội.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thông tin địa lý như tỉnh/thành phố hiện tại trong{' '}
                            <strong>phần Giới thiệu</strong> trên trang cá nhân Emso
                            để gợi ý nhóm có thành viên ở gần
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
                            Thông tin nhân khẩu học như{' '}
                            <strong>ngôn ngữ và độ tuổi</strong> để gợi ý nhóm có
                            thành viên tương đồng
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
                            Nhóm mà bạn bè bạn đã tham gia hoặc làm thành viên
                            và Trang mà họ đã theo dõi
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
                            Hoạt động của bạn trong nhóm hoặc Trang, chẳng hạn
                            như bạn đăng hay tương tác với các bài viết về ô tô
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
                            Hoạt động gần đây của bạn trên các tính năng khác
                            của Emso như Marketplace, Tìm kiếm, Watch và Sự kiện
                            (mặt hàng đã bán, video đã xem và sự kiện đã tham
                            dự)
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
                            Chủ đề thịnh hành hoặc phổ biến trong nhóm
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
                            Thông tin bạn đã thêm vào trang cá nhân, chẳng hạn
                            như sở thích của bạn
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
                text_bold:
                  'Tôi có thể tác động đến việc Emso gợi ý nhóm cho mình như thế nào?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi thường xuyên cập nhật công nghệ AI để cải
                        thiện gợi ý. Tuy nhiên, đôi khi chúng tôi có thể nhầm
                        lẫn và hiển thị nhóm mà bạn không muốn tham gia. Để thấy
                        nhiều gợi ý phù hợp hơn, bạn có thể thực hiện một số
                        việc sau đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Rời khỏi nhóm</strong> bạn không còn thấy phù
                            hợp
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
                            <strong>Cập nhật tỉnh/thành phố hiện tại</strong> nếu
                            thông tin đó đã cũ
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
                            <strong>Xóa bạn bè</strong> mà bạn không muốn giữ liên
                            lạc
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
                            Ẩn nhóm gợi ý mà bạn không quan tâm bằng cách nhấp
                            vào exit ở góc trên cùng bên phải của gợi ý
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
            id: '7',
            title_child: 'Cách xem thành viên của nhóm Emso',
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập <strong>emso.com/groups</strong> và chọn nhóm
                            của bạn.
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
                            Nhấp vào <strong>Thành viên</strong> (đối với nhóm
                            riêng tư) hoặc <strong>Mọi người</strong> (đối với
                            nhóm công khai) ở trên cùng của nhóm. Bạn có thể cần
                            chọn <strong>Xem thêm</strong> trước.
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
                        Danh sách thành viên sẽ tự động cập nhật khi có người và
                        Trang tham gia/rời khỏi nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bất kỳ ai trên Emso đều có thể xem ai là thành viên của{' '}
                        <strong>nhóm công khai</strong>. Đối với{' '}
                        <strong>nhóm riêng tư</strong>, bạn phải là thành viên thì
                        mới xem được các thành viên khác trong nhóm. Lưu ý rằng{' '}
                        <strong>Trang</strong> có thể tham gia nhóm riêng tư và bất
                        kỳ ai quản lý Trang đó cũng đều xem được thành viên
                        trong nhóm.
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
              'Sự khác biệt giữa thành viên, khách truy cập và người tham gia trong nhóm công khai là gì?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong nhóm công khai, bạn có thể tương tác với nhóm với
                        tư cách thành viên hoặc khách truy cập. Sau khi thành
                        viên hoặc khách truy cập đăng hoặc bình luận trong nhóm,
                        họ sẽ trở thành người tham gia.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thành viên: những người đã tham gia nhóm',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không cần quản trị viên phê duyệt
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
                            Có thể đăng bài, bình luận và tham gia
                            <strong> đoạn chat của cộng đồng</strong>
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        },
                        childItem: [
                          {
                            id: '1',
                            item: (
                              <Typography>
                                Trường hợp ngoại lệ có thể xảy ra: nếu quản trị
                                viên bật tính năng{' '}
                                <strong>phê duyệt người tham gia</strong>, thành
                                viên phải được phê duyệt làm người tham gia thì
                                mới có thể đăng, bình luận hoặc tham gia đoạn
                                chat của cộng đồng. Khi ai đó được phê duyệt làm
                                người tham gia, các bài viết của họ trong tương
                                lai vẫn cần <strong>quản trị viên phê duyệt</strong>
                                .
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Có thể xem nội dung của nhóm trong Bảng feed và các
                            vị trí khác trên Emso, đồng thời có thể đảm nhận vai
                            trò quản trị viên hoặc người kiểm duyệt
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
                id: '3',
                text_bold:
                  'Khách truy cập: những người không phải là thành viên nhóm',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không cần quản trị viên phê duyệt
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Có thể đăng và bình luận</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        },
                        childItem: [
                          {
                            id: '1',
                            item: (
                              <Typography>
                                Trường hợp ngoại lệ có thể xảy ra: nếu quản trị
                                viên bật tính năng{' '}
                                <strong>phê duyệt người tham gia</strong>, thành
                                viên phải được phê duyệt làm người tham gia thì
                                mới có thể đăng, bình luận hoặc tham gia đoạn
                                chat của cộng đồng. Khi ai đó được phê duyệt làm
                                người tham gia, các bài viết của họ trong tương
                                lai vẫn cần <strong>quản trị viên phê duyệt</strong>
                                .
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Không thể tham gia{' '}
                            <strong>đoạn chat của cộng đồng</strong>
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
                        Tìm hiểu cách <strong>quản lý bài viết</strong> nếu bạn là
                        quản trị viên nhóm công khai.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '9',
            title_child: 'Làm cách nào để rời khỏi nhóm Emso?',
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography>Cách rời khỏi nhóm:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập <strong>emso.com/groups</strong> và chọn nhóm
                            của bạn.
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
                            Nhấp vào <strong>Đã tham gia</strong> ở trên cùng
                            bên phải, rồi chọn <strong>Rời khỏi nhóm</strong>.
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
                            Nhấp vào <strong>Rời khỏi nhóm</strong> để xác nhận.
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
                      <Typography>Khi bạn rời khỏi nhóm:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thành viên sẽ không nhận được thông báo về việc bạn
                            rời khỏi nhóm.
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
                            Bạn sẽ không còn trong danh sách thành viên của nhóm
                            và nhóm đó sẽ bị gỡ khỏi danh sách nhóm của bạn.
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
                            Bạn sẽ không nhận được thông báo của nhóm, cũng
                            không thấy bài viết trong nhóm trên Bảng tin nữa.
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
                            Mọi người sẽ không còn biết bạn đã xem bài viết
                            trong nhóm hay chưa, ngay cả khi bạn xem bài viết đó
                            trước khi rời khỏi nhóm.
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
        id: 'join_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt của bạn',
        item_child: [
          {
            id: '12',
            title_child: 'Làm cách nào để sắp xếp bình luận trong nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách thay đổi thứ tự bạn xem bình luận đối với tất cả
                        các bài viết trong một nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập emso.com/groups và chọn nhóm của bạn.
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
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn <strong>Sắp xếp bình luận</strong>.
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
                            Chọn thứ tự bạn muốn xem bình luận đối với tất cả
                            các bài viết trong nhóm đó.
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
                        Cách thay đổi thứ tự bạn xem bình luận về một bài viết
                        cụ thể trong nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập emso.com/groups và chọn nhóm của bạn.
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
                            Nhấn vào <i className="fa-solid fa-caret-down"></i>{' '}
                            phía trên bên phải phần bình luận về bài viết đó.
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
                            Chọn thứ tự mà bạn muốn xem bình luận về bài viết
                            đó.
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
                        Nếu bạn là quản trị viên nhóm, tìm hiểu cách đặt{' '}
                        <strong>thứ tự hiển thị bình luận mặc định</strong> cho tất
                        cả các bài viết trong nhóm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '15',
            title_child: 'Làm cách nào để xem danh sách nhóm Emso của tôi?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách xem danh sách nhóm:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào <strong>Nhóm</strong> trong
                            menu bên trái. Nếu bạn không nhìn thấy mục Nhóm, hãy
                            nhấp vào <strong>Xem thêm</strong>.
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
                            Trong menu bên trái là{' '}
                            <strong>Nhóm bạn quản lý</strong> và{' '}
                            <strong>Nhóm bạn đã tham gia</strong>.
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
                            Nhấp vào <strong>Xem thêm</strong> để xem tất cả
                            nhóm bạn quản lý hoặc tham gia.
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
                        Tìm hiểu thêm về <strong>tham gia nhóm</strong>.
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
