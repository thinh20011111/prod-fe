import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const EventHelper = [
  {
    id: 'create_event',
    title: 'Sự kiện',
    title_helper: 'Tạo và tùy chỉnh sự kiện',
    list_item: [
      {
        id: 'create_event',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tạo sự kiện',
        item_child: [
          {
            id: '1',
            title_child: 'Tạo sự kiện riêng tư trên Emso',
            box_child: (
              <Typography>
                Sau khi tạo sự kiện, bạn không thể thay đổi cài đặt quyền riêng
                tư của sự kiện đó. Ví dụ: Bạn không thể thay đổi sự kiện công
                khai thành sự kiện riêng tư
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
                        Sự kiện riêng tư chỉ hiển thị với những người được mời.
                        Họ có thể xem phần mô tả sự kiện, ảnh, bài viết và
                        video.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể cho phép khách mời mời bạn bè của họ. Nghĩa
                        là họ có thể mời người khác tham gia sự kiện, bao gồm
                        những người bạn có thể không biết hoặc không phải là
                        người dùng Emso hay Emso chat. Tìm hiểu thêm về cài đặt
                        quyền riêng tư của sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tạo sự kiện riêng tư
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào eventsSự kiện ở menu bên
                            trái.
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
                            Nhấp vào + Tạo sự kiện mới, rồi chọn Trực tiếp hoặc
                            Online.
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
                            Thêm chi tiết sự kiện ở bên trái. Nếu đây là sự kiện
                            lặp lại, hãy nhấp vào Sự kiện lặp lại. Thêm chi
                            tiết, rồi nhấp vào Lưu.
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
                            Nhấp vào Quyền riêng tư, rồi chọn Riêng tư. Lưu ý
                            rằng bạn không thể thay đổi cài đặt này sau khi tạo
                            sự kiện.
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
                            Làm theo lời nhắc để hoàn tất quá trình tạo sự kiện.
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
                        Tìm hiểu cách mời mọi người tham gia sự kiện.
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
              'Bật cài đặt phê duyệt bài viết cho sự kiện công khai trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là người tổ chức sự kiện công khai, bạn có thể phê
                        duyệt các bài viết trước khi chúng xuất hiện trong sự
                        kiện của mình. Chỉ người tổ chức sự kiện mới được phê
                        duyệt bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bật cài đặt phê duyệt bài viết cho sự kiện công khai
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào eventsSự kiện ở menu bên
                            trái. Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi nhấp vào Tổ chức trong
                            menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Chọn sự kiện của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào Chỉnh sửa ở bên phải.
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
                            Nhấp vào Tiếp ở dưới cùng bên phải cho đến khi bạn
                            tới phần Chi tiết bổ sung.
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
                            Nhấp vào Cài đặt sự kiện, rồi nhấp vào nút bật/tắt
                            bên cạnh Bài viết phải được người tổ chức phê duyệt
                            để bật cài đặt này.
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
                            Nhấp vào Lưu, rồi nhấp vào Cập nhật.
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
                        Phê duyệt bài viết
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến sự kiện rồi nhấp vào Thảo luận.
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
                            Nhấp vào nơi thông báo bạn có bài viết cần phê duyệt
                            (ví dụ: 1 bài viết cần phê duyệt).
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấp vào:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt để phê duyệt bài viết.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>Từ chối để xóa bài viết.</Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                <i className="fa-light fa-circle-ellipsis"></i>{' '}
                                để xóa bài viết và xóa người viết bài đó khỏi sự
                                kiện.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>Tìm hiểu cách chia sẻ sự kiện.</Typography>
                    )
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'create_event1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tùy chỉnh sự kiện',
        item_child: [
          {
            id: '6',
            title_child: 'Chỉnh sửa sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn chỉ có thể chỉnh sửa một số thông tin về sự kiện
                        trên Emso. Nếu cần chỉnh sửa thông tin không thay đổi
                        được, bạn sẽ phải hủy sự kiện và tạo lại.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thông tin bạn có thể chỉnh sửa
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Tên sự kiện</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ngày và giờ. Bạn có thể thay đổi các thông tin này
                            cho đến một vài ngày trước khi sự kiện diễn ra.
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
                            Định dạng sự kiện online (Emso Live, Phòng họp mặt
                            trên Emso chat, Liên kết bên ngoài hoặc vấn đề khác)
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
                            Loại sự kiện (online hoặc trực tiếp)
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Vị trí sự kiện</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>Phần mô tả sự kiện</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '7',
                        textChild: <Typography>Ảnh bìa của sự kiện</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Chế độ hiển thị danh sách khách mời
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '9',
                        textChild: <Typography>Người đồng tổ chức</Typography>,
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
                        Thông tin bạn không thể chỉnh sửa
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Quyền riêng tư của sự kiện</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Cài đặt Khách mời có thể mời bạn bè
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
                            Giá vé. Chỉ tài khoản Trang mới có thể tổ chức sự
                            kiện trả phí.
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
                        Chỉnh sửa sự kiện trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào eventsSự kiện ở menu bên
                            trái. Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi nhấp vào Tổ chức.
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
                            Nhấp vào sự kiện bạn muốn cập nhật, rồi nhấp vào
                            Chỉnh sửa.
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
                            Thay đổi như ý muốn rồi nhấp vào Cập nhật.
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
            title_child: 'Thay đổi tên sự kiện trên Emso',
            box_child: (
              <Typography>
                Hãy nhớ rằng thay đổi tên sự kiện khác với thay đổi tên của bạn
                trên Emso.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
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
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn ở bên trái.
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
                            Chọn sự kiện và nhấp vào Chỉnh sửa.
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
                            Bên dưới Chi tiết sự kiện ở bên trái, nhập tên mới
                            cho sự kiện.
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
                            Nhấp vào Tiếp, rồi nhấp vào Cập nhật.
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
                        Lưu ý: Nếu sự kiện có hơn 2.500 khách mời, bạn có thể
                        thay đổi địa điểm và ngày tổ chức sự kiện tối đa ba lần.
                        Sau đó, bạn sẽ không thể thay đổi chi tiết về sự kiện
                        được nữa.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Kiểm soát đối tượng có thể xem hoặc tham gia sự kiện của bạn trên Emso',
            box_child: (
              <Typography>
                Người đồng tổ chức tài khoản cá nhân của sự kiện trên Trang
                không thể xem phản hồi sự kiện.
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
                        Khi tạo sự kiện, bạn có thể chọn cài đặt quyền riêng tư
                        cho sự kiện đó. Sau khi tạo sự kiện, bạn không thể thay
                        đổi cài đặt quyền riêng tư của sự kiện đó. Ví dụ: Bạn
                        không thể thay đổi sự kiện công khai thành sự kiện riêng
                        tư.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cài đặt quyền riêng tư
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Riêng tư</strong>: Chỉ hiển thị với người
                            được mời. Bạn có thể cho phép khách tham gia mời bạn
                            bè của họ. Người được mời có thể xem phần mô tả sự
                            kiện, ảnh, bài viết và video.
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
                            <strong>Công khai</strong>: Hiển thị với bất kỳ ai
                            trên hoặc ngoài Emso. Bất kỳ ai cũng xem được nội
                            dung như phần mô tả sự kiện, ảnh, bài viết và video.
                            Tất cả các sự kiện do Trang Emso tổ chức đều công
                            khai.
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
                            <strong>Bạn bè</strong>: Chỉ hiển thị với bạn bè của
                            bạn trên Emso. Bạn bè có thể xem phần mô tả sự kiện,
                            ảnh, bài viết và video.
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
                            <strong>Nhóm</strong>: Cài đặt quyền riêng tư của
                            nhóm sẽ xác định ai có thể xem sự kiện.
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
                                <strong>Nhóm công khai</strong>: Hiển thị với
                                bất kỳ ai trên hoặc ngoài Emso. Mọi người đều có
                                thể xem những nội dung như phần mô tả sự kiện,
                                ảnh, cuộc thảo luận và video về sự kiện.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Nhóm riêng tư</strong>: Chỉ hiển thị với
                                thành viên của nhóm. Thành viên nhóm có thể xem
                                phần mô tả sự kiện, ảnh, bài viết và video.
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
                text_bold: 'Cài đặt sự kiện',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cài đặt sự kiện phụ thuộc vào cài đặt quyền riêng tư mà
                        bạn chọn cho sự kiện đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Riêng tư và Bạn bè
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Người đồng tổ chức</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Hiển thị danh sách khách mời</Typography>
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
                        Công khai
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Người đồng tổ chức</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Hiển thị danh sách khách mời</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },

                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Chỉ có người tổ chức mới được đăng bài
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
                            Bài viết phải được người tổ chức phê duyệt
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
                        Nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Người đồng tổ chức</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>Tìm hiểu cách chỉnh sửa sự kiện.</Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Đối tượng có thể xem bài viết về sự kiện của bạn trên Emso',
            box_child: (
              <Typography>
                Hãy nhớ rằng thay đổi tên sự kiện khác với thay đổi tên của bạn
                trên Emso.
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
                        Khách mời và những người có trong cài đặt quyền riêng tư
                        của sự kiện có thể thấy bài viết về sự kiện đó trong
                        Bảng feed.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn tạo sự kiện và đặt ở chế độ Công khai, bạn bè có
                        thể thấy sự kiện đó trong Bảng feed. Bất kỳ ai - kể cả
                        những người bên ngoài Emso - đều có thể thấy sự kiện
                        Công khai.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '11',
            title_child: 'Thêm hoặc gỡ ảnh/video trong sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Người tổ chức có thể thêm hoặc gỡ ảnh/video trong sự
                        kiện của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ảnh và video của sự kiện công khai có thể hiển thị với
                        bất kỳ ai xem sự kiện đó. Trong khi đó, sự kiện riêng tư
                        chỉ hiển thị ảnh/video cho những người nào được mời. Tìm
                        hiểu cách kiểm soát đối tượng nhìn thấy sự kiện của bạn
                        trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm ảnh/video vào sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn ở bên trái, rồi nhấp vào Tổ
                            chức.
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
                            Chọn sự kiện bạn muốn cập nhật.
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
                            Nhấp vào Thêm bài viết, rồi nhấp vào{' '}
                            <i className="fa-regular fa-image"></i>.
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
                            Chọn ảnh hoặc video để tải lên.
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
                            Nhấp vào Lưu để chia sẻ ảnh/video lên dòng thời gian
                            của sự kiện.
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
                        Nếu bạn là người tổ chức sự kiện, hãy tìm hiểu cách thêm
                        ảnh bìa vào sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Gỡ ảnh/video khỏi sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến sự kiện bạn muốn cập nhật.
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
                            trên cùng bên phải ảnh/video bạn muốn gỡ.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Tại đây, bạn có thể:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Nhấp vào <strong>Chỉnh sửa bài viết</strong>,
                                rồi nhấp vào x ở góc trên cùng bên phải để gỡ
                                ảnh/video.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nhấp vào Xóa bài viết để gỡ bài viết.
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
            id: '12',
            title_child: 'Thêm ảnh bìa vào sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là người tổ chức sự kiện, bạn có thể thêm hoặc gỡ
                        ảnh bìa cho sự kiện của mình. Bạn không thể chỉnh sửa
                        kích thước ảnh bìa sau khi đã thêm ảnh vào sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm ảnh bìa vào sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn ở bên trái, rồi nhấp vào Tổ
                            chức.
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
                            Nhấp vào sự kiện của bạn, rồi nhấp vào Chỉnh sửa.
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
                            Nhấp vào Tiếp bên dưới Chi tiết sự kiện cho đến phần
                            Chi tiết khác.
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
                            Nhấp vào Tải ảnh bìa lên để chọn ảnh của riêng bạn
                            hoặc nhấp vào Chọn hình minh họa để chọn hình ảnh
                            gợi ý. Để có kết quả tốt nhất, hãy chọn ảnh có kích
                            thước 400x150 pixel.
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
                            Đặt lại vị trí ảnh nếu bạn muốn, rồi nhấp vào Cập
                            nhật.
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
                        Tìm hiểu cách đăng ảnh hoặc video lên một sự kiện.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '13',
            title_child: 'Thêm người tổ chức khác vào sự kiện trên Emso',
            box_child: (
              <Typography>
                Bạn chỉ có thể thêm bạn bè trên Emso làm người đồng tổ chức.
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
                        Khi <strong>tạo một sự kiện</strong>, bạn sẽ tự động có
                        trong danh sách người tổ chức. Người tổ chức và người
                        đồng tổ chức sự kiện có thể mời mọi người tham gia sự
                        kiện, thêm người đồng tổ chức, cũng như chỉnh sửa chi
                        tiết sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm người đồng tổ chức vào sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn ở bên trái, rồi chọn sự
                            kiện bạn muốn thêm người tổ chức.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấp vào Chỉnh sửa.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Bên dưới Chi tiết sự kiện ở bên trái, nhấp vào Tiếp.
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
                            Tiếp tục nhấp vào Tiếp cho đến khi bạn đến phần Chi
                            tiết bổ sung, rồi nhấp vào Cài đặt sự kiện.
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
                            Nhập tên của một người bạn vào ô và chọn người đó.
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
                            Nhấp vào Lưu, rồi nhấp vào Cập nhật.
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
                        Lưu ý: Khi bạn thêm một người bạn làm người đồng tổ
                        chức, họ sẽ không nhận được lời mời thứ hai. Thay vào
                        đó, họ sẽ tự động trở thành quản trị viên của sự kiện
                        nếu trả lời là Quan tâm hoặc Sẽ tham gia.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thêm Trang làm người đồng tổ chức',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chỉ có Trang mới có thể thêm Trang khác làm người đồng
                        tổ chức. Tìm hiểu thêm về{' '}
                        <strong>cách tạo và chỉnh sửa sự kiện cho Trang</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '14',
            title_child: 'Thêm hoặc chỉnh sửa vị trí sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thêm hoặc chỉnh sửa vị trí sự kiện gặp mặt
                        trực tiếp trên Emso. Người tổ chức sự kiện có thể thêm
                        hoặc chỉnh sửa địa chỉ cho đến thời gian bắt đầu sự
                        kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm hoặc chỉnh sửa vị trí
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi nhấp vào Đang tổ chức.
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
                            Chọn sự kiện bạn muốn cập nhật.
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
                            Nhấp vào Chỉnh sửa bên dưới ảnh bìa.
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
                            Bên dưới Chi tiết sự kiện, nhấp vào Tiếp.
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
                            Tìm kiếm hoặc nhập vị trí hay địa chỉ, rồi nhấp vào
                            Tiếp.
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
                            Nhấp vào Tiếp, rồi nhấp vào Cập nhật.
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
                        Tìm hiểu cách gửi tin nhắn đến danh sách khách mời.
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
        id: 'create_event2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Xóa sự kiện',
        item_child: [
          {
            id: '15',
            title_child: 'Xóa hoặc hủy sự kiện trên Emso',
            box_child: (
              <Typography>
                Nếu vô tình xóa sự kiện, bạn phải tạo sự kiện mới.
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
                        Bạn sẽ không thể khôi phục sau khi xóa sự kiện. Mọi nội
                        dung đều sẽ bị xóa và không ai có thể đăng trong sự kiện
                        đó. Tất cả những ai được mời cũng như những người chưa
                        từ chối hoặc chưa xóa chính mình khỏi lời mời sẽ đều
                        nhận được thông báo.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi hủy sự kiện, bạn sẽ không thể thực hiện thay đổi đối
                        với sự kiện đó nữa nhưng mọi người vẫn đăng được trong
                        đó.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xóa hoặc hủy sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Hãy đi đến trang sự kiện của bạn.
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn Hủy sự kiện.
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
                            Chọn Hủy sự kiện hoặc Xóa sự kiện.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Xác nhận.</Typography>,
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
                        Tìm hiểu cách <strong>chỉnh sửa sự kiện</strong>.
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
    id: 'control_event',
    title: 'Sự kiện',
    title_helper: 'Quản lý lời mời tham dự sự kiện',
    list_item: [
      {
        id: 'control_event',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Mời mọi người tham dự sự kiện',
        item_child: [
          {
            id: '1',
            title_child: 'Mời mọi người tham gia sự kiện của bạn trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là người tổ chức sự kiện, bạn có thể mời bạn bè tham
                        gia. Là người tổ chức, bạn có thể chọn cài đặt quyền
                        riêng tư khác nhau về việc ai có thể xem, tham gia hoặc
                        mời khách đến sự kiện của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể mời cả những người không dùng Emso hoặc không
                        có tài khoản Emso. Bạn có thể gửi lời mời cho họ qua
                        email hoặc tin nhắn văn bản (SMS).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về cách lời mời tham gia sự kiện hoạt động
                        với những người không có tài khoản Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Mời mọi người tham gia sự kiện riêng tư hoặc công khai
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Sự kiện ở bên trái trang chủ. Bạn có thể
                            cần nhấp vào Xem thêm.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Đi đến sự kiện.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Mời bên dưới ảnh bìa. Bạn có thể tìm kiếm
                            mọi người theo tên, địa chỉ email hoặc số điện
                            thoại.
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
                            Nhấp vào tên của bạn bè để mời từng người. Bạn cũng
                            có thể lọc theo nhóm, vị trí và sự kiện đã qua trong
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
                          <Typography>Nhấp vào Gửi lời mời.</Typography>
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Mời người không có tài khoản Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Sự kiện ở bên trái trang chủ. Bạn có thể
                            phải nhấp vào Xem thêm trước.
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
                            Chọn sự kiện bạn muốn mời mọi người tham gia.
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
                            Nhấp vào Mời bên dưới ảnh bìa.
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
                            Chọn Mời qua email hoặc Mời qua SMS.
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
                            Nhập email hoặc số điện thoại của người bạn muốn
                            mời.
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
                                Để mời cùng lúc nhiều người, hãy nhập các email
                                hoặc số điện thoại phân tách bằng dấu phẩy, dấu
                                cách hoặc dòng mới, rồi nhấp vào Thêm.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Nhấp vào Gửi lời mời.</Typography>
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
                        Tìm hiểu cách xem ai đã phản hồi sự kiện của bạn.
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
              'Tôi có thể mời bao nhiêu người tham gia sự kiện trên Emso?',
            box_child: (
              <Typography>
                Mỗi người có thể gửi lên đến 500 lời mời cho mỗi sự kiện.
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
                        Chúng tôi giới hạn số lượng lời mời mà mỗi người có thể
                        gửi là 500 cho mỗi sự kiện vì những sự kiện có danh sách
                        khách mời lớn có thể bị báo cáo là spam.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn gửi số lượng lớn lời mời mà mọi người không phản
                        hồi, chúng tôi có thể giới hạn số lượng lời mời trong
                        một thời gian ngắn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy nhớ rằng bạn có thể{' '}
                        <strong>mời những người không có tài khoản Emso</strong>.
                        Tìm hiểu cách lời mời hoạt động với những người không
                        dùng Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Lời mời tham gia sự kiện trong nhóm trên Emso
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Khi tạo sự kiện nhóm, bạn có thể chọn mời tất cả thành
                        viên trong nhóm. Bạn sẽ không dùng được lựa chọn này sau
                        khi tạo sự kiện. Tìm hiểu thêm về{' '}
                        <strong>cách tạo sự kiện cho nhóm Emso</strong>.
                      </Typography>
                    )
                  },

                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách giới thiệu sự kiện của bạn với mọi người
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Sự kiện riêng tư</strong>: Bạn có thể thêm
                            người đồng tổ chức. Người này có thể mời thêm khách
                            mời. Bạn cũng có thể bật tính năng Khách mời có thể
                            mời bạn bè khi tạo sự kiện. Bạn không thể thay đổi
                            cài đặt này sau đó.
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
                            <strong>Sự kiện công khai</strong>: Chia sẻ sự kiện
                            của bạn hoặc tạo quảng cáo.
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
            title_child: 'Mời thành viên nhóm tham gia sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Thành viên nhóm có thể tạo sự kiện trong nhóm và mời các
                        thành viên nhóm khác tham gia. Khi bạn tạo sự kiện nhóm,
                        sự kiện này sẽ xuất hiện trong cuộc thảo luận của nhóm
                        và các thành viên có thể tham gia.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu ai đó tự xóa mình khỏi sự kiện trong nhóm, bạn không
                        thể thêm họ vào lại.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Mời thành viên nhóm tham gia sự kiện trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên bảng feed, nhấp vào Nhóm. Bạn có thể cần nhấp
                            vào Xem thêm trước.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Chọn nhóm của bạn.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Lướt xem, rồi nhấp vào Sự kiện ở menu bên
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
                            Đi đến sự kiện bạn muốn mời mọi người tham gia, rồi
                            chọn thành viên nhóm mà bạn muốn mời.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Nhấp vào Gửi lời mời.</Typography>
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
                        Tìm hiểu thêm về số người bạn có thể mời tham gia sự
                        kiện.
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
        title_item: 'Quản lý lời mời',
        item_child: [
          {
            id: '5',
            title_child: 'Xóa ai đó khỏi sự kiện trên Emso',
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
                        Nếu là người tổ chức sự kiện, bạn có thể xóa bất kỳ ai
                        đã được mời trừ người tạo sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Mọi người sẽ không nhận được thông báo khi bị xóa. Họ sẽ
                        không nhận được tin nhắn hoặc thông báo trong tương lai
                        từ sự kiện, cũng không nhìn thấy chúng trong sự kiện của
                        mình nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xóa ai đó khỏi sự kiện của bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi nhấp vào Tổ chức.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Chọn sự kiện của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Cuộn xuống phần Danh sách khách mời, rồi nhấp vào
                            Xem tất cả.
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
                            cạnh tên của người bạn muốn xóa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>Nhấp vào Gỡ.</Typography>,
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
                        Tìm hiểu cách gửi tin nhắn đến danh sách khách mời của
                        sự kiện.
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
              'Xem ai đã phản hồi lời mời tham gia sự kiện của bạn trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau khi <strong>tạo sự kiện</strong>, bạn có thể xem ai đã
                        phản hồi lời mời của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem ai đã phản hồi sự kiện công khai của bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi chọn sự kiện.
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
                            Cuộn xuống đến Khách mời, rồi nhấp vào Xem tất cả.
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
                            Để xem ai đã trả lời, hãy nhấp vào Sẽ tham gia hoặc
                            Quan tâm.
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
                        Khách mời có thể chọn ẩn câu trả lời của họ với những
                        khách mời khác.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem ai đã phản hồi sự kiện riêng tư của bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi chọn sự kiện.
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
                            Cuộn xuống đến Khách mời, rồi nhấp vào Xem tất cả.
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
                            Để xem ai đã phản hồi, hãy nhấp vào Sẽ tham gia, Có
                            thể tham gia hoặc Không tham gia.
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
                        Đối với sự kiện riêng tư và công khai, bạn có thể bật
                        tính năng Hiển thị danh sách khách mời từ phần Cài đặt
                        sự kiện khi tạo hoặc chỉnh sửa sự kiện.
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
              'Gửi tin nhắn cho danh sách khách mời của sự kiện trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Sự kiện riêng tư',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là người tổ chức sự kiện riêng tư, bạn có thể gửi
                        tin nhắn đến danh sách khách mời tham gia sự kiện của
                        mình.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn, rồi nhấp vào Tổ chức trong
                            menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Chọn sự kiện của bạn.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Cuộn xuống phần Danh sách khách mời, rồi nhấp vào
                            Nhắn tin bên cạnh tên khách mời mà bạn muốn gửi tin
                            nhắn.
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
                            Nhập tin nhắn, rồi nhấp vào{' '}
                            <i className="fa-solid fa-paper-plane-top"></i>.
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
                text_bold: 'Sự kiện công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là người tổ chức <strong>sự kiện công khai</strong>, có
                        thể bạn không gửi được tin nhắn đến danh sách khách mời
                        nếu sự kiện lớn hơn quy mô nhất định.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Đăng trong phần thảo luận về sự kiện để liên lạc với
                        những người mà bạn đã mời tham gia.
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
    id: 'join_event',
    title: 'Sự kiện',
    title_helper: 'Tìm và tham gia sự kiện',
    list_item: [
      {
        id: 'join_event',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tìm sự kiện',
        item_child: [
          {
            id: '1',
            title_child:
              'Xem sự kiện sắp tới và lời mời tham dự sự kiện trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem sự kiện sắp tới và lời mời tham dự sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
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
                            Trong menu bên trái, nhấp vào Sự kiện.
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
                        Bạn có thể xem sự kiện của mình trong các phần được sắp
                        xếp theo loại. Nếu chỉ muốn xem một loại sự kiện, bạn có
                        thể nhấp vào loại đó ở menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>Các loại sự kiện bao gồm:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Sẽ tham gia</strong>: Sự kiện bạn sẽ tham
                            gia.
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
                            <strong>Lời mời</strong>: Lời mời tham dự sự kiện
                            bạn chưa phản hồi.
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
                            <strong>Quan tâm</strong>: Sự kiện bạn đã đánh dấu
                            là quan tâm.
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
                            <strong>Tổ chức</strong>: Sự kiện bạn đang tổ chức.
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
                            <strong>Sự kiện đã qua</strong>: Sự kiện bạn từng
                            tham dự hoặc tổ chức.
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
                            <strong>Sinh nhật</strong>: Sinh nhật sắp tới của
                            bạn bè trên Emso.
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
                        Tìm hiểu cách thay đổi phản hồi về sự kiện.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Xem sự kiện đã qua trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể xem các sự kiện trên Emso mà mình từng tham
                        dự.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem sự kiện đã qua trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Sự kiện đã qua.</Typography>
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
                        Tìm hiểu cách tìm sự kiện mà bạn có thể quan tâm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Xem sự kiện trên Emso mà bạn bè sẽ tham gia',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể đi tới trang cá nhân của bạn bè để xem sự
                        kiện trên Emso mà họ sẽ tham gia. Chỉ khi cũng được mời,
                        bạn mới nhìn thấy sự kiện riêng tư mà bạn bè sẽ tham dự.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem sự kiện trên Emso mà bạn bè sẽ tham gia
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến trang cá nhân của người bạn đó, rồi nhấp vào
                            Xem thêm bên dưới ảnh bìa của họ.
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
                            Nhấp vào Sự kiện để xem danh sách sự kiện họ sẽ tham
                            gia.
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
                        Tìm hiểu cách tìm sự kiện mà bạn có thể quan tâm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Tìm sự kiện trên Emso mà bạn có thể sẽ quan tâm',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tùy theo cài đặt quyền riêng tư của sự kiện, mọi người
                        có thể thấy bạn quan tâm hoặc sẽ tham gia sự kiện trong
                        bài viết trên Bảng feed, thông báo hoặc trên chính sự
                        kiện hay trong phần sự kiện trên trang cá nhân của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tìm sự kiện trên bạn có thể sẽ quan tâm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Tìm sự kiện theo các cách sau:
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
                                Bên dưới Khám phá sự kiện, bạn có thể lướt xem
                                các sự kiện mà mình có thể sẽ quan tâm.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Bên dưới Hạng mục ở menu bên trái, bạn có thể
                                lọc sự kiện theo các hạng mục như Nghệ thuật,
                                Thể hình hoặc Làm vườn.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Bạn có thể tìm kiếm sự kiện trong thanh tìm kiếm
                                ở menu bên trái.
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
                      <Typography>
                        Tìm hiểu cách xem sự kiện sắp tới và lời mời.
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
              'Chặn lời mời tham gia sự kiện trên Emso từ trang cá nhân của ai đó',
            box_child: (
              <Typography>
                Sử dụng Emso trên máy tính để xem thêm các lựa chọn chặn. Tìm
                phần cài đặt chặn.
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
                        Khi chặn lời mời tham gia sự kiện từ trang cá nhân của
                        ai đó, bạn tự động bỏ qua lời mời tham gia sự kiện trong
                        tương lai từ trang cá nhân đó và sẽ không nhận được
                        thông báo.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chặn lời mời tham gia sự kiện từ trang cá nhân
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
                            Nhấp vào Quyền riêng tư, rồi nhấp vào Chặn ở menu
                            bên trái.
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
                            Nhấp vào Chỉnh sửa bên cạnh Chặn lời mời tham gia sự
                            kiện.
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
                            Nhấp vào Thêm vào danh sách chặn, rồi nhập tên của
                            trang cá nhân bạn muốn chặn lời mời hoặc nhấp vào
                            Chặn bên cạnh trang cá nhân đã liệt kê.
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
                        Bỏ chặn lời mời tham gia sự kiện từ trang cá nhân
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
                            Nhấp vào Quyền riêng tư, rồi nhấp vào Chặn ở menu
                            bên trái.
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
                            Nhấp vào Chỉnh sửa bên cạnh Chặn lời mời tham gia sự
                            kiện.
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
                            Nhấp vào Xem danh sách chặn của bạn, rồi nhấp vào Bỏ
                            chặn bên cạnh trang cá nhân bạn muốn bỏ chặn.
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
                        Tìm hiểu cách tắt thông báo về sự kiện bạn đã phản hồi.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Chia sẻ sự kiện trên Emso',
            box_child: (
              <Typography>
                Bạn chỉ có thể chia sẻ sự kiện công khai sắp diễn ra.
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
                        Bạn có thể chia sẻ sự kiện trên Emso. Bạn cũng có thể
                        sao chép và dán URL sự kiện vào bài viết hoặc tin nhắn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chia sẻ sự kiện
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Đi tới sự kiện bạn muốn chia sẻ, rồi nhấp vào Chia
                            sẻ.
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
                            Chọn cách bạn muốn chia sẻ sự kiện:
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>Chia sẻ lên Bảng tin</Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>Chia sẻ lên Trang</Typography>
                            )
                          },
                          {
                            id: '4',
                            listChildText: (
                              <Typography>Chia sẻ lên nhóm</Typography>
                            )
                          },
                          {
                            id: '5',
                            listChildText: (
                              <Typography>Chia sẻ lên nhóm</Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách chia sẻ sự kiện lên tin trên Emso.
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
        id: 'join_event1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Phản hồi và tham gia sự kiện',
        item_child: [
          {
            id: '8',
            title_child: 'Phản hồi sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có một số cách để phản hồi sự kiện trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn có thể <strong>đăng nhập Emso</strong> và phản hồi
                            từ tài khoản của mình.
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
                            Nếu nhận được lời mời qua email hoặc tin nhắn văn
                            bản (SMS), bạn có thể dùng liên kết trong tin nhắn
                            đó để phản hồi sự kiện. Bạn không cần dùng Emso hoặc
                            có tài khoản để phản hồi bằng email hoặc số điện
                            thoại. Tìm hiểu thêm về{' '}
                            <strong>
                              cách lời mời hoạt động với những người không dùng
                              Emso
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Phản hồi sự kiện từ tài khoản của bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái và
                            chọn sự kiện đó.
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
                            Thực hiện bước dưới đây tùy theo loại sự kiện:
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
                                <strong>Sự kiện công khai</strong>: Nhấp vào
                                Quan tâm hoặc Sẽ tham gia.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Sự kiện riêng tư</strong>: Nhấp vào Sẽ
                                tham gia, Có thể tham gia hoặc Không thể tham
                                gia.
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
                      <Typography>
                        Khi chọn Quan tâm hoặc Sẽ tham gia, bạn sẽ nhận được
                        thông tin cập nhật từ sự kiện đó. Bạn cũng có thể thay
                        đổi phản hồi sau.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tùy theo cài đặt quyền riêng tư của sự kiện, mọi người
                        có thể nhìn thấy liệu bạn Quan tâm hoặc Sẽ tham gia
                        thông qua tin trong Bảng feed, thông báo, trên chính sự
                        kiện đó hoặc trong phần Sự kiện trên trang cá nhân của
                        bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Phản hồi lời mời qua email hoặc tin nhắn văn bản
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến email hoặc tin nhắn văn bản bạn nhận được từ
                            người tổ chức.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Phản hồi tin nhắn:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                <strong>Từ email</strong>: Nhấp vào Phản hồi,
                                rồi chọn Sẽ tham gia, Có thể hoặc Không tham
                                gia.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Từ tin nhắn văn bản</strong>: Nhấn vào
                                lời mời tham gia sự kiện, rồi nhấn vào Sẽ tham
                                gia, Có thể hoặc Không tham gia.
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
            id: '9',
            title_child: 'Thay đổi phản hồi của bạn về sự kiện trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thay đổi câu trả lời của mình về sự kiện trên
                        Emso bằng một số cách:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn có thể đăng nhập Emso và thay đổi câu trả lời từ
                            tài khoản của mình.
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
                            Nếu đã nhận được lời mời qua email hoặc tin nhắn văn
                            bản (SMS), bạn có thể dùng liên kết trong tin nhắn
                            đó để thay đổi câu trả lời của mình. Tìm hiểu thêm
                            về{' '}
                            <strong>
                              cách lời mời hoạt động với những người không dùng
                              Emso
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thay đổi câu trả lời từ tài khoản Emso của bạn
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào Sự kiện của bạn rồi chọn sự kiện.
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
                            Nhấp vào phản hồi ban đầu (ví dụ: Có thể tham gia,
                            Sẽ tham gia).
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
                            Chọn phản hồi mới trong menu thả xuống.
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
                        Thay đổi câu trả lời từ lời mời trong email hoặc tin
                        nhắn văn bản
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến email hoặc tin nhắn văn bản bạn nhận được từ
                            người tổ chức.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Phản hồi tin nhắn:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                <strong>Từ email</strong>: Nhấp vào Phản hồi,
                                rồi chọn câu trả lời mới.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                <strong>Từ tin nhắn văn bản</strong>: Nhấn vào
                                lời mời tham gia sự kiện, rồi chọn câu trả lời
                                mới.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Hãy nhớ rằng nếu không có tài khoản, bạn có thể tạo tài
                        khoản.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách{' '}
                        <strong>xem sự kiện sắp tới và lời mời trên Emso</strong>.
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
              'Gắn thẻ sự kiện công khai làm vị trí trong bài viết hoặc ảnh trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tính năng này không được hỗ trợ trên Trợ giúp trên máy
                        tính, nhưng có trong các thiết bị này. Hãy chọn một
                        thiết bị để tìm hiểu thêm về tính năng này.
                      </Typography>
                    ),
                    box: [
                      {
                        id: '1',
                        boxChild: (
                          <Typography>Trợ giúp về ứng dụng Android</Typography>
                        )
                      },
                      {
                        id: '2',
                        boxChild: (
                          <Typography>Trợ giúp ứng dụng trên iPhone</Typography>
                        )
                      },
                      {
                        id: '3',
                        boxChild: (
                          <Typography>Trợ giúp ứng dụng trên iPad</Typography>
                        )
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '13',
            title_child:
              'Cách mọi người nhìn thấy sự kiện trên Emso mà bạn quan tâm hoặc sẽ tham gia',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tùy theo chế độ cài đặt quyền riêng tư của sự kiện,
                        người khác có thể thấy bạn quan tâm hoặc sẽ tham gia sự
                        kiện đó. Bạn cũng có thể lưu sự kiện để giữ kín về việc
                        mình quan tâm đến sự kiện.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Sự kiện công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu đó là <strong>sự kiện công khai</strong>, chỉ bạn bè và
                        người tổ chức mới có thể thấy bạn quan tâm hay sẽ tham
                        gia. Họ có thể thấy trạng thái của bạn trong bài viết
                        trên Bảng feed, thông báo, trên chính trang Sự kiện đó
                        hoặc trong phần Sự kiện của trang cá nhân. Bạn có thể
                        kiểm soát chế độ hiển thị phản hồi của mình trên trang
                        Sự kiện.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Sự kiện riêng tư',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu đó là <strong>sự kiện riêng tư</strong>, chỉ những người
                        được mời tham gia mới biết bạn có tham gia hay không.
                        Người không được mời không thể xem những ai tham gia,
                        nội dung mô tả, phần thảo luận, ảnh và video của sự
                        kiện.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text_bold: 'Lưu sự kiện',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu muốn giữ kín về việc mình quan tâm đến sự kiện, bạn
                        có thể lưu sự kiện đó:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Nhấp vào sự kiện, rồi nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới tiêu đề của sự kiện.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn Lưu.</Typography>,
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
                        Danh sách sự kiện bạn đã lưu hiển thị bên dưới sự kiện
                        sắp tới.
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
        id: 'join_event2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Khắc phục sự cố',
        item_child: [
          {
            id: '14',
            title_child: 'Đăng bài viết trong sự kiện trên Emso',
            box_child: (
              <Typography>
                Bạn cần đăng sự kiện thì mới đăng được bài viết trong đó. Tìm
                hiểu cách tạo sự kiện.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Có một vài nguyên nhân khiến bạn không đăng được bài
                        trong sự kiện:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đối với một số sự kiện, chỉ người tổ chức mới có thể
                            đăng bài trong sự kiện.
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
                            Đối với một số sự kiện, người tổ chức phải phê duyệt
                            thì bài viết mới xuất hiện. Nếu người tổ chức phê
                            duyệt, bài viết sẽ xuất hiện trong phần thảo luận về
                            sự kiện.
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
                        Nếu tiếp tục gặp sự cố khi đăng bài viết trong sự kiện,
                        bạn có thể báo cáo sự cố.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '15',
            title_child: 'Báo cáo sự kiện với Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu cho rằng một sự kiện không tuân thủ Tiêu chuẩn cộng
                        đồng của chúng tôi, bạn có thể báo cáo sự kiện đó.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo sự kiện với Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Sự kiện ở menu bên trái.
                            Bạn có thể phải nhấp vào Xem thêm trước.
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
                            Đi đến sự kiện mà bạn muốn báo cáo.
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
                            Nhấp vào nút thao tác trên cùng bên phải và chọn Báo
                            cáo sự kiện.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Chọn vấn đề và nhấp vào Tiếp.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Xong.</Typography>,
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
