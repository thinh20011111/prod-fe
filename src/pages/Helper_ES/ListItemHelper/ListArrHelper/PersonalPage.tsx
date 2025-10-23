import React from 'react';
import { Box, Link, Typography } from '@mui/material';

export const PersonalPage = [
  {
    id: 'add',
    title: 'Trang cá nhân của bạn',
    title_helper: 'Thêm và chỉnh sửa thông tin trên trang cá nhân của bạn',
    list_item: [
      {
        id: 'info',
        title_item: 'Thông tin cơ bản về trang cá nhân',
        item_child: [
          {
            id: '1',
            title_child: 'Cách đổi tên trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    <strong>Đổi tên của bạn trên Emso</strong>
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Xem lại các tiêu chuẩn đặt tên của chúng
                        tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tên.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhập tên bạn và nhấp vào{' '}
                        <strong>Xem lại thay đổi.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhập mật khẩu của bạn, rồi nhấp vào{' '}
                        <strong>Lưu thay đổi.</strong>
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Nếu bạn gặp sự cố khi đổi tên, hãy kiểm tra xem có vi phạm tiêu chuẩn về cách đặt tên hay không
                    <strong> Bạn chỉ có thể đổi tên 60 ngày một
                    lần.</strong> 
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để thêm hoặc chỉnh sửa phần giới thiệu trên trang cá nhân Emso của tôi?',
            box_child: (
              <Typography>
                Phần <strong>Giới thiệu</strong> tách biệt với phần thông tin cơ
                bản trên trang cá nhân của bạn. Tìm hiểu cách <strong>Cập nhật thông tin cơ bản</strong> 
                như địa chỉ email và số điện thoại.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Một số thông tin trên trang cá nhân Emso sẽ luôn hiển thị
                    công khai. Ví dụ: ảnh đại diện, ảnh bìa và tên sẽ luôn hiển
                    thị công khai để mọi người dễ nhận ra bạn nếu họ muốn gửi
                    lời mời kết bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Thông tin trong phần <strong>Giới thiệu</strong> của trang
                    cá nhân luôn hiển thị công khai, nhưng bạn có thể chọn thông
                    tin mà mình muốn thêm vào phần <strong>Giới thiệu.</strong>
                  </Typography>
                )
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold:
                  'Cách thêm hoặc chỉnh sửa phần Giới thiệu trên trang cá nhân:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        1.Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                        Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        2.Trong phần Giới thiệu bên dưới ảnh đại diện của bạn,
                        nhấp vào nút lựa chọn ở bên phải màn hình, sau đó chọn{' '}
                        <strong>Chỉnh sửa thông tin</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        3.Nhập các thông tin bạn cần thay đổi hoặc chỉnh sửa và
                        nhấp chọn <strong>Xong </strong>sau khi hoàn tất.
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
              'Chỉnh sửa thông tin trên trang cá nhân Emso và chọn đối tượng xem được thông tin này',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Bạn có thể chỉnh sửa thông tin cá nhân cơ bản (ví dụ: giới
                    tính, thông tin liên hệ, mối quan hệ, công việc, học vấn).
                    Cách chỉnh sửa thông tin:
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
                        Nhấp vào <strong>Giới thiệu</strong> rồi nhấp vào{' '}
                        <strong>Thông tin liên hệ và cơ bản</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-regular fa-circle-plus"></i>{' '}
                        hoặc chọn <i className="fa-light fa-pen"></i> để thêm
                        thông tin.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Thêm hoặc thay đổi thông tin mà bạn muốn chỉnh sửa
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Thay đổi quyền riêng tư của thông tin bằng cách chọn cài
                        đặt quyền riêng tư hiện tại (ví dụ: Công khai, Bạn bè
                        hoặc Chỉ mình tôi).
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào
                        <strong>Lưu.</strong>
                      </Typography>
                    )
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        <strong>Lưu ý:</strong>
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Một số thông tin trên Emso luôn hiển thị công khai.
                            Tìm hiểu thêm về{' '}
                            <Link>thông tin công khai trên Emso.</Link>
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
                            Nếu bạn đặt giới tính là <strong>Tùy chỉnh</strong>{' '}
                            và chọn một hoặc nhiều giới tính, bạn cũng có thể
                            chọn đối tượng xem được giới tính tùy chỉnh của
                            mình.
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
                            Email của bạn có các phần cài đặt bổ sung. Tìm hiểu
                            thêm về{' '}
                            <Link>
                              cách kiểm soát việc ai có thể thấy email của bạn
                            </Link>
                            .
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
                    label_child: <Typography>Bạn cũng có thể:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                             <strong>Chỉnh sửa tên của bạn.</strong>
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
                            <strong>Thêm hoặc chỉnh sửa email.</strong>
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
                            <strong>Thêm số điện thoại di động.</strong>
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
                        Bạn cũng có thể chỉnh sửa một số thông tin cá nhân (ví
                        dụ: thông tin liên hệ và ngày sinh) trên các tài khoản
                        của mình trong Trung tâm tài khoản:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải,
                            rồi nhấp vào{' '}
                            <strong>Cài đặt và quyền riêng tư</strong>.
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
                            Nhấp vào <i className="fa-solid fa-gear"></i>{' '}
                            <strong>Cài đặt</strong>.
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
                            Nhấp vào <strong>Trung tâm tài khoản</strong>, rồi
                            nhấp vào <strong>Thông tin cá nhân</strong>.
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
                            Nhấp vào <strong>Thông tin liên hệ</strong> hoặc{' '}
                            <strong>Sinh nhật</strong> để cập nhật thông tin này
                            cho các tài khoản của bạn.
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
                        Tìm hiểu thêm về
                          cài đặt mà bạn có thể quản lý trên các Tài khoản của
                          mình trong
                          <strong>Trung tâm tài khoản.</strong> 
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
              'Cập nhật ảnh và tin phần Đáng chú ý trên trang cá nhân Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Đáng chú ý là một phần thuộc trang cá nhân của bạn. Tại đây,
                    bạn có thể chọn ảnh và tin rồi nêu bật để mọi người biết về
                    bạn nhiều hơn. Khi chọn tin và ảnh Đáng chú ý, bạn có thể
                    kết hợp nhiều ảnh và tin vào bộ sưu tập.
                  </Typography>
                )
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    <strong>Thêm ảnh và tin vào phần Đáng chú ý</strong>
                  </Typography>
                )
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Khi bạn thêm ảnh và tin vào phần <strong>Đáng chú ý</strong>
                    :
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Hành động này sẽ tạo bản sao của ảnh hoặc tin gốc. Điều
                        này có nghĩa là lượt thích và bình luận từ ảnh hoặc tin
                        gốc sẽ không xuất hiện trên ảnh/tin đáng chú ý.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Ảnh hoặc tin gốc vẫn ở nơi bạn tải lên lúc đầu (ví dụ:
                        tin sẽ ở kho lưu trữ tin của bạn).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Trong phần Đáng chú ý, ảnh và tin ở chế độ Công khai.
                        Như vậy, mọi người cả trên và ngoài Emso đều có thể xem
                        được các ảnh và tin này.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Cách thêm ảnh hoặc tin vào phần <strong>Đáng chú ý</strong>:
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
                        Trong phần Giới thiệu, nhấp vào Chỉnh sửa phần Đáng chú
                        ý.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Nhấp vào Thêm mới.</Typography>
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn ảnh bạn muốn thêm, rồi nhấp vào Tiếp.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: <Typography>Nhấp vào Lưu.</Typography>
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '2',
                text_bold: 'Cập nhật ảnh và tin vào phần Đáng chú ý',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể xóa bộ sưu tập khỏi phần Đáng chú ý hoặc gỡ
                        ảnh/tin khỏi bộ sưu tập. Khi bạn gỡ ảnh và tin khỏi phần
                        Đáng chú ý, ảnh/tin gốc sẽ không bị xóa:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Ảnh sẽ ở nơi bạn chọn ảnh ban đầu và hiển thị cho
                            đối tượng mà từ đầu bạn đã chọn cho ảnh đó.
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
                            Tin sẽ nằm trong kho lưu trữ tin và chỉ hiển thị với
                            bạn.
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
        ]
      },
      {
        id: 'info_2',
        title_item: 'Phần Giới thiệu trên trang cá nhân của bạn',
        item_child: [
          {
            id: 'info_2_1',
            title_child: 'Cập nhật phần Giới thiệu trên trang cá nhân Emso',
            item_title: [
              {
                id: 'item_one',
                text: <Typography>Cách cập nhật phần Giới thiệu:</Typography>,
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
                        Nhấp vào <strong>Giới thiệu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-pen"></i> hoặc{' '}
                        <i className="fa-solid fa-circle-plus"></i> bên cạnh
                        thông tin mà bạn muốn cập nhật.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn đối tượng và nhấp vào <strong>Lưu</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: 'info_2_2',
            title_child: 'Quản lý phần giới thiệu trên trang cá nhân Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nhờ phần Giới thiệu trên trang cá nhân, bạn có thể chia sẻ
                    với người khác điều mình quan tâm, chẳng hạn như bộ phim
                    hoặc cuốn sách bạn đã thêm, tin từ ứng dụng và trò chơi mà
                    bạn sử dụng cũng như những thứ bạn thích. Tìm hiểu cách cập
                    nhật phần Giới thiệu trên trang cá nhân của bạn.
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
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold:
                  'Thêm thông tin vào phần Giới thiệu trên trang cá nhân',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thích một Trang về âm nhạc, sách, chương
                        trình TV, phim ảnh, ứng dụng và trò chơi hoặc trò chơi
                        điện tử để thêm vào phần Giới thiệu trên trang cá nhân
                        của mình. Để xóa nội dung đã thích khỏi phần Giới thiệu,
                        bạn có thể bỏ thích Trang đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Một số ứng dụng có thể thêm nội dung vào phần Giới thiệu
                        của bạn dựa trên hoạt động mà bạn thực hiện trong ứng
                        dụng (ví dụ: một số ứng dụng phát nhạc).
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold:
                  'Cách hiển thị hoặc ẩn phần Giới thiệu trên trang cá nhân của bạn:',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        1.Trên Bảng feed, nhấp vào{' '}
                        <strong>[tên của bạn]</strong> ở đầu menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        2. Kéo xuống dưới Trang cá nhân của bạn, tìm kiếm phần{' '}
                        <strong> Giới thiệu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        3.Nhấp chọn <strong>Chỉnh sửa chi tiết</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        4.Nhấp vào nút thao tác bật tắt ở các phần bạn muốn hiển
                        thị hoặc ẩn
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        5. Nhấp chọn
                        <strong> Lưu </strong>.để hoàn thành quá trình thay đổi
                        chỉnh sửa chi tiết đối với các mục.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Khi bạn ẩn một phần, nội dung bạn đã thích vẫn hiển thị
                        với đối tượng được bạn chia sẻ phần đó ở nơi khác trên
                        Emso, chẳng hạn như trong Bảng feed và phần tìm kiếm.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về{' '}
                        <strong>cách chỉnh sửa hoặc gỡ thông tin cơ bản</strong>{' '}
                        trên trang cá nhân của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: 'info_2_3',
            title_child:
              'Thay đổi tình trạng mối quan hệ trên trang cá nhân Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Cách thêm hoặc chỉnh sửa tình trạng mối quan hệ:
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
                        Nhấp vào <strong>Giới thiệu</strong>, rồi nhấp vào{' '}
                        <strong> Gia đình và các mối quan hệ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm tình trạng mối quan hệ</strong>{' '}
                        hoặc nhấp vào bên cạnh mối quan hệ của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn tình trạng mối quan hệ trong menu thả xuống. Tùy
                        vào tình trạng của mình, bạn có thể chọn tên người mình
                        đang hẹn hò và ngày kỷ niệm của hai bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Sử dụng <Link>công cụ chọn lọc đối tượng</Link> để chọn
                        người mà bạn muốn chia sẻ thông tin này.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào
                        <strong>Lưu.</strong>
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Ngoài ra, bạn có thể thêm tình trạng mối quan hệ như là{' '}
                    <Link>sự kiện trong đời</Link> trên trang cá nhân của mình.
                  </Typography>
                )
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Lưu ý: Bạn chỉ có thể thiết lập tình trạng mối quan hệ với
                    người mà bạn đã kết bạn trên Emso. Người đó cũng cần xác
                    nhận là cả hai đang hẹn hò thì bạn mới thiết lập tình trạng
                    mối quan hệ với họ được.
                  </Typography>
                )
              },
              {
                id: 'item_four',
                text: (
                  <Typography>
                    Tìm hiểu thêm về việc{' '}
                    <Link>
                      ai có thể nhìn thấy khi bạn thay đổi tình trạng mối quan
                      hệ
                    </Link>
                    .
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'info_2_4',
            title_child:
              'Làm cách nào để ẩn tình trạng mối quan hệ của tôi trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Bạn không bắt buộc phải chia sẻ tình trạng mối quan hệ của
                    mình trên Emso. Bạn chọn ai xem được tình trạng mối quan hệ
                    của mình trên trang cá nhân bằng cách sử dụng{' '}
                    <Link>công cụ chọn lọc đối tượng</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Cách điều chỉnh ai xem được tình trạng mối quan hệ của bạn:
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
                        Nhấp vào <strong>Giới thiệu</strong>, rồi nhấp vào{' '}
                        <strong> Gia đình và các mối quan hệ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Trong phần <strong>Mối quan hệ</strong>, nhấp vào cài
                        đặt quyền riêng tư bên cạnh mối quan hệ của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chỉnh phần cài đặt quyền riêng tư thành{' '}
                        <strong>Riêng tư</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Người yêu của bạn có thể muốn chia sẻ trên trang cá nhân của
                    họ là đang hẹn hò với bạn. Mỗi người đều kiểm soát ai xem
                    được tình trạng mối quan hệ trên trang cá nhân của mình. Nếu
                    bạn xác nhận đang hẹn hò với người yêu khi họ
                    <Link>cập nhật tình trạng mối quan hệ</Link>, mối quan hệ đó
                    có thể xuất hiện trên trang cá nhân của họ, tùy theo phần
                    cài đặt đối tượng của trang này.
                  </Typography>
                )
              },
              {
                id: 'item_four',
                text: (
                  <Typography>
                    Nếu chưa thêm tình trạng mối quan hệ vào trang cá nhân, bạn
                    vẫn có thể thấy phần cài đặt quyền riêng tư của mình bằng
                    cách chọn <strong>Thêm tình trạng mối quan hệ</strong> và
                    chọn theo mong muốn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'info_2_5',
            title_child:
              'Làm cách nào để thêm thành viên gia đình và trang Giới thiệu trên Emso',
            item_title: [
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Cách thêm thành viên gia đình vào trang Giới thiệu:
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
                        Nhấp vào <strong>Giới thiệu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Gia đình và các mối quan hệ</strong>,
                        rồi nhấp vào{' '}
                        <strong>Thêm một thành viên gia đình</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        <Link> Chọn đối tượng</Link> cho bài viết rồi nhấp vào{' '}
                        <strong>Lưu</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_three',
                text: (
                  <Typography>
                    Để thêm nửa kia của mình vào trang Giới thiệu, bạn có thể{' '}
                    <Link>thay đổi tình trạng mối quan hệ</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_four',
                text: (
                  <Typography>
                    Lưu ý: Nếu bạn liệt kê bạn bè trên Emso là thành viên gia
                    đình, người đó sẽ được yêu cầu xác nhận mối quan hệ.
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'info_2_6',
            title_child:
              'Thay đổi sinh nhật trên Emso và chọn đối tượng xem được thông tin này',

            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Tìm hiểu cách thay đổi sinh nhật và đối tượng có thể nhìn
                    thấy thông tin này trên Emso.
                  </Typography>
                )
              },
              {
                id: 'item_two  ',
                text: (
                  <Typography>
                    Lưu ý: Số lần thay đổi sinh nhật là có giới hạn. Nếu gần đây
                    bạn đã thay đổi sinh nhật mình, bạn có thể cần chờ một thời
                    gian thì mới thay đổi được lần nữa.
                  </Typography>
                )
              },
              {
                id: 'item_three',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 25 }}>
                    Thay đổi sinh nhật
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
                        Nhấp vào <strong>Cài đặt và quyền riêng tư</strong>, rồi
                        nhấp vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Trung tâm tài khoản</strong>, rồi nhấp
                        vào <strong>Thông tin cá nhân</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Sinh nhật</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chỉnh sửa</strong>, rồi thay đổi sinh
                        nhật của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu</strong> để xác nhận thay đổi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_four',
                text: (
                  <Typography>
                    Bạn cần chọn đối tượng cho cả năm lẫn ngày và tháng nếu muốn
                    thay đổi đối tượng có thể nhìn thấy sinh nhật mình
                  </Typography>
                )
              },
              {
                id: 'item_five',
                text: (
                  <Typography>
                    Lưu ý: Nếu bạn chọn không chia sẻ ngày và tháng với bạn bè
                    của mình, chúng tôi sẽ không gửi thông báo cho họ khi sắp
                    tới sinh nhật bạn.
                  </Typography>
                )
              },
              {
                id: 'item_six',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 25 }}>
                    Thay đổi đối tượng có thể thấy sinh nhật bạn
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Nhấp vào trang cá nhân của bạn</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp chọn phần Giới thiệu ở dưới ảnh đại diện
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm phần Thông tin cơ bản ở cột chọn bên trái
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Ở phần , nhấp vào nút thao tác ở bên phải màn hình và
                        chọn Chỉnh sửa
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: <Typography>Chỉnh sửa ngày sinh của bạn</Typography>
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Chọn <strong> Xong </strong> để hoàn tất quá trình thay
                        đổi sinh nhật
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_seven',
                text: (
                  <Typography>
                    Tất cả tài khoản trong cùng Trung tâm tài khoản phải có cùng
                    sinh nhật. Nếu bạn có trang cá nhân Emso khác, sinh nhật
                    trên trang cá nhân chính của bạn sẽ chuyển sang trang cá
                    nhân khác đó. Bạn không thể thay đổi sinh nhật của mình trên
                    các trang cá nhân Emso khác, nhưng có thể thay đổi đối tượng
                    có thể xem sinh nhật của bạn trên từng trang cá nhân này.
                  </Typography>
                )
              },
              {
                id: 'item',
                text: (
                  <Typography>
                    Tìm hiểu thêm{' '}
                    <Link>
                      về các cài đặt bạn có thể quản lý trong Trung tâm tài
                      khoản
                    </Link>
                    .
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
    id: 'img',
    title: 'Ảnh đại diện và ảnh bìa của bạn',
    title_helper: 'Ảnh đại diện và ảnh bìa của bạn',
    list_item: [
      {
        id: 'info',
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Thêm hoặc thay đổi ảnh đại diện trêm Emso',
            item_title: [
              {
                id: 'item_one',
                text: <></>,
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
                        Nhấp vào <i className="fa-solid fa-camera"></i> ở dưới
                        cùng bên phải ảnh đại diện.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Tại đây, bạn có thể:</Typography>,
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            Thay ảnh đại diện bằng cách nhấp chọn vào ảnh đang
                            hiển thị ở phần Ảnh
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            Tải ảnh đại diện mới từ thiết bị bằng cách nhấp vào
                            phần Tải ảnh lên{' '}
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>
                            Thêm khung cho ảnh đại diện bằng cách nhấp vào phần
                            Thêm khung
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Làm theo hướng dẫn trên màn hình để lưu thay đổi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Tìm hiểu cách <Link>chỉnh sửa ảnh trước khi đăng</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_three',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 700 }}>
                    {' '}
                    Cách thêm hoặc thay đổi ảnh đại diện trên Emso trong Trung
                    tâm tài khoản{' '}
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải, rồi
                        nhấp vào <strong>Cài đặt và quyền riêng tư</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào
                        <strong> Xem thêm trong Trung tâm tài khoả</strong>n,
                        rồi nhấp vào <strong>Trang cá nhân</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào trang cá nhân mà bạn muốn thêm hoặc thay đổi
                        ảnh đại diện.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ảnh đại diện</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tải ảnh mới lên</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Tại đây, bạn có thể tải ảnh mới lên.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label: (
                      <Typography>
                        Làm theo hướng dẫn trên màn hình để lưu thay đổi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_four',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 700 }}>
                    Những gì bạn có thể làm nếu không thể thay đổi ảnh đại diện
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Để có chất lượng tốt nhất, ảnh đại diện nên có chiều
                        rộng và chiều cao tối thiểu là 320 pixel. Nếu bạn gặp sự
                        cố khi thay đổi ảnh đại diện, bạn có thể báo cáo sự cố
                        hoặc, <strong> Đóng góp ý kiến </strong> cho chúng tôi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_five',
                text: (
                  <Typography>
                    Lưu ý: Ảnh đại diện hiện tại của bạn luôn{' '}
                    <Link>công khai</Link>. Tìm hiểu thêm về{' '}
                    <Link>
                      đối tượng có thể xem ảnh đại diện và ảnh bìa của bạn
                    </Link>{' '}
                    hoặc <Link>cách xóa ảnh đại diện</Link>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Thêm hoặc thay đổi ảnh bìa trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Ảnh bìa là ảnh lớn ở đầu trang cá nhân, phía trên ảnh đại
                    diện của bạn. Giống như ảnh đại diện, ảnh bìa ở chế độ công
                    khai, nghĩa là bất kỳ ai truy cập trang cá nhân của bạn cũng
                    đều nhìn thấy ảnh đó
                  </Typography>
                )
              }
            ],
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách thêm hoặc thay đổi ảnh bìa:</Typography>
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-camera"></i>{' '}
                            <strong>Chỉnh sửa ảnh bìa</strong> ở dưới cùng bên
                            phải ảnh bìa của bạn.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Chọn ảnh</strong>. Nếu bạn chưa có
                            ảnh bìa, hãy nhấp vào <strong>Tải ảnh lên</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Tải ảnh lên</strong> để tải ảnh mới
                            lên từ thiết bị của bạn hoặc{' '}
                            <strong>Chọn ảnh</strong> để chọn ảnh từ một trong
                            các album trên Emso.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Sau khi chọn ảnh, bạn có thể điều chỉnh vị trí bằng
                            cách nhấp vào ảnh và kéo lên xuống.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lưu thay đổi</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Ảnh bìa của bạn phải rộng tối thiểu 720 pixel.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Xoá ảnh đại diện trên Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Cách xóa ảnh đại diện trên Emso:</Typography>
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Ảnh</strong>, rồi nhấp vào{' '}
                            <strong>Album</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Chọn album <strong>Ảnh đại diện</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-pen"></i> ở trên
                            cùng bên phải ảnh mà bạn muốn xóa và chọn{' '}
                            <strong>Xóa ảnh</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Xóa</strong> để xác nhận.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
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
              'Làm cách nào để chỉnh sửa hình thu nhỏ ảnh đại diện của tôi trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Hình thu nhỏ của ảnh đại diện là phiên bản nhỏ hơn mà
                        mọi người nhìn thấy bên cạnh tên bạn. Nếu bạn muốn thay
                        đổi ảnh đại diện, tìm hiểu thêm về cách thêm ảnh đại
                        diện mới.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách đặt lại vị trí hình thu nhỏ ảnh đại diện:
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhấp vào ảnh đại diện.</Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Chọn <strong>Cập nhật ảnh đại diện</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-pen"></i> phía
                            trên cùng bên phải.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Sử dụng thước tỷ lệ ở dưới cùng để phóng to và thu
                            nhỏ, kéo ảnh để di chuyển xung quanh. Khi hoàn tất,
                            nhấp vào <strong>Lưu</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng kích thước tối thiểu của ảnh đại diện là
                        180px x 60px.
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
              'Làm cách nào để xem ảnh đại diện hoặc ảnh bìa cũ của tôi trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách xem album ảnh đại diện hoặc ảnh bìa trước đây:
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Ảnh</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <Typography>
                              Nhấp vào <strong>Album</strong>.
                            </Typography>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Ảnh đại diện</strong> hoặc{' '}
                            <strong>Ảnh bìa</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Ảnh bìa và ảnh đại diện hiện tại đều hiển thị{' '}
                        <Link>công khai</Link>. Bạn có thể chỉnh sửa quyền riêng
                        tư của ảnh bìa hoặc ảnh đại diện trước đây bằng{' '}
                        <Link>bộ chọn đối tượng</Link>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Làm cách nào để xem video đại diện cũ Emso?',
            box_child: (
              <Typography>
                Bạn không tải video đại diện mới lên được nữa nhưng vẫn có thể
                xem video đại diện cũ của mình.
              </Typography>
            ),
            item_title: [
              {
                id: 'item_one',
                text: <Typography>Cách xem video đại diện của bạn:</Typography>,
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
                        Nhấp vào <strong>Video</strong> ở đầu trang cá nhân. Nếu
                        không thấy, hãy nhấp vào <strong>Xem thêm</strong> . Sau
                        đó, nhấp vào <strong>Quản lý các phần</strong>, chọn{' '}
                        <strong>Video</strong> và nhấp vào <strong>Lưu</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Video của bạn</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Bạn có thể chọn video và nhấp vào ở trên cùng bên phải để
                    tải xuống hoặc xóa video. Bạn cũng có thể chỉnh sửa chế độ
                    riêng tư của video đại diện cũ bằng{' '}
                    <Link>bộ chọn đối tượng</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Video đại diện ở chế độ <Link>công khai</Link> và ai
                    cũng xem được.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '7',
            title_child:
              'Làm cách nào để thêm khung ảnh hoặc gỡ khung trên Emso?',

            item_title: [
              {
                id: 'item_1',
                text: (
                  <Typography>
                    Bạn có thể thêm khung cho ảnh đại diện để thể hiện sự ủng hộ
                    cho các mục đích xã hội, sự kiện có khung mà bạn được đánh
                    dấu là tham dự, dịp lễ yêu thích của bạn, v.v. Khi thêm
                    khung vào ảnh đại diện, bạn sẽ có ảnh mới với khung này và
                    ảnh đại diện cũ.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>Cách thêm khung cho ảnh đại diện:</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi tới Trang cá nhân - Cập nhật Ảnh đại diện - Thêm khung
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn khung trong menu hoặc tìm kiếm khung bạn muốn sử
                        dụng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>Sử dụng làm ảnh đại diện để lưu</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Bạn cũng có thể điều chỉnh ảnh và video mà mình{' '}
                    <Link>chụp/quay bằng camera Emso</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_4',
                text: <Typography>Cách gỡ khung khỏi ảnh đại diện:</Typography>,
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
                        Nhấp vào <i className="fa-solid fa-camera"></i> ở dưới
                        cùng bên phải ảnh đại diện.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xác nhận</strong>.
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
    id: 'share',
    title: 'Trang cá nhân của bạn',
    title_helper: 'Chia sẻ và quản lý bài viết trên trang cá nhân',
    list_item: [
      {
        id: 'info',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: (
              <Typography>
                Bạn có thể <Link>kiểm soát đối tượng</Link> có thể thấy bài viết
                trên trang cá nhân của mình. Khi gắn thẻ ai đó vào bài viết, bạn
                sẽ tạo một liên kết đến trang cá nhân của họ. Bài viết mà bạn
                gắn thẻ người đó cũng có thể được thêm vào trang cá nhân của họ.
                Tìm hiểu thêm về <Link>việc gắn thẻ</Link>.
              </Typography>
            )
          },
          {
            id: '2',
            text_child: (
              <Typography>
                Bạn cũng có thể <Link>sử dụng nhật ký hoạt động</Link> để xem
                lại và quản lý nội dung mình chia sẻ trên Emso (ví dụ: ảnh, lượt
                thích).
              </Typography>
            )
          }
        ],
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để chia sẻ nội dung trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: <Typography>Cách chia sẻ nội dung trên Emso:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở đầu Bảng feed, nhấp vào{' '}
                        <strong>[tên] ơi, bạn đang nghĩ gì?</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Thêm cập nhật văn bản hoặc nhấp vào loại bài viết mà bạn
                        muốn chia sẻ (ví dụ:{' '}
                        <strong>Ảnh/Video, Cảm xúc/Hoạt động</strong>).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Bạn cũng có thể:</Typography>,
                    childrent: [
                      {
                        id: '1',
                        childrent_label: <Typography>Gắn thẻ bạn bè</Typography>
                      },
                      {
                        id: '2',
                        childrent_label: <Typography>Phát trực tiếp</Typography>
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>Gắn thẻ người dùng khác</Typography>
                        )
                      },
                      {
                        id: '4',
                        childrent_label: (
                          <Typography>Tổ chức buổi H&Đ</Typography>
                        )
                      },
                      {
                        id: '5',
                        childrent_label: (
                          <Typography>Công bố mục tiêu</Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào công cụ chọn lọc đối tượng ở trên cùng để chọn
                        người có thể thấy bài viết của bạn (Ví dụ: Công khai,
                        Bạn bè, Riêng tư)
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_two',
                text: (
                  <Typography>
                    Lưu ý: Bạn chỉ có thể thêm Sự kiện trong đời trên dòng thời
                    gian của mình.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để chia sẻ cảm xúc hoặc việc tôi đang làm trong phần cập nhật trạng thái trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ cảm xúc hoặc việc bạn đang làm trong phần
                        cập nhật trạng thái:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Bạn đang nghĩ gì, [Tên]?</strong> ở
                            đầu Bảng tin. Nhấp vào{' '}
                            <strong>Thêm bài viết</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-solid fa-circle-ellipsis"></i> rồi
                            chọn <strong>Cảm xúc/Hoạt động</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Cảm xúc</strong> hoặc{' '}
                            <strong>Hoạt động</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Chọn cảm xúc hoặc mô tả việc bạn đang làm (ví dụ:{' '}
                            <strong>Đang đi tới</strong>...) bằng cách nhấp vào
                            một trong các gợi ý hoặc nhập một từ để xem thêm lựa
                            chọn. Nếu không có nội dung cần tìm, bạn có thể tự
                            điền rồi nhấp vào nội dung đó trong menu thả xuống.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Để chỉnh sửa cảm xúc hoặc việc bạn đang làm, hãy
                            nhấp vào <strong>Cảm xúc/Hoạt động</strong> và thực
                            hiện thay đổi hoặc nhấp vào X để gỡ nội dung đó khỏi
                            phần cập nhật. Để thay đổi biểu tượng, hãy nhấp vào
                            biểu tượng trong phần cập nhật trạng thái và chọn
                            biểu tượng mới trong menu thả xuống.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Sau khi thêm cảm xúc hoặc hoạt động của bạn, hãy
                            điền vào phần cập nhật trạng thái và nhấp vào{' '}
                            <strong>Đăng</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn chọn hoạt động như xem chương trình TV hoặc đọc
                        sách, chương trình TV hoặc sách đó cũng sẽ xuất hiện
                        trong các phần liên quan trên trang Giới thiệu của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Mỗi lần cập nhật trạng thái, bạn chỉ có thể thêm
                        một cảm xúc hoặc hoạt động.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Chỉnh sửa bài viết trên Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể thực hiện thay đổi đối với nội dung mình đã
                        chia sẻ trên Emso bằng cách chỉnh sửa bài viết.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                        Chỉnh sửa bài viết bạn đã chia sẻ trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Đi đến bài viết của bạn.</Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ở trên cùng bên phải bài viết, nhấp vào{' '}
                            <i className="fa-solid fa-circle-ellipsis"></i>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-pen"></i>{' '}
                            <strong>Chỉnh sửa bài viết</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Thực hiện thay đổi.</Typography>,
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lưu</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },

                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                        Thêm ảnh hoặc video vào bài viết
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bài viết của bạn không có bất kỳ ảnh hay video
                            nào, hãy nhấp vào Thêm vào bài viết để thêm
                            ảnh/video.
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
                            Nếu bài viết của bạn đã có ảnh/video và bạn muốn
                            thêm ảnh/video khác, trong khi chỉnh sửa bài viết,
                            hãy di chuột qua ảnh đó và nhấp vào Thêm ảnh/video.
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
                      <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                        Gỡ ảnh hoặc video khỏi bài viết
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Trong hầu hết các trường hợp, bạn có thể gỡ ảnh mà không
                        cần xóa toàn bộ bài viết. Nếu đã chia sẻ bài viết từ ứng
                        dụng bên thứ ba (ví dụ: Spotify, trang web tin tức) hoặc
                        từ album ảnh, bạn không thể xóa ảnh khỏi bài viết của
                        mình.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Để gỡ toàn bộ ảnh, hãy di chuột qua các ảnh và nhấp
                            vào <i className="fa-solid fa-circle-xmark"></i> ở
                            trên cùng bên phải.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Để gỡ một ảnh trong nhóm ảnh, hãy di chuột qua các
                            ảnh đó và nhấp vào <strong>Chỉnh sửa tất cả</strong>
                            . Di chuột qua ảnh bạn muốn xóa và nhấp vào{' '}
                            <i className="fa-solid fa-circle-xmark"></i>.
                          </Typography>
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
                        Lưu ý: Nếu bạn gặp khó khăn khi tìm bài viết mình muốn
                        chỉnh sửa, hãy tìm hiểu cách{' '}
                        <Link>sử dụng nhật ký hoạt động</Link> để tìm.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về cách{' '}
                        <Link>thay đổi đối tượng của bài viết trên Emso</Link>.
                        Bạn cũng có thể tìm hiểu cách{' '}
                        <Link>xóa ảnh hoặc video khỏi tin trên Emso</Link>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Gỡ hoặc ẩn nội dung đăng lên trang cá nhân Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể gỡ bài viết do mình đăng và ẩn bài viết của
                        bạn bè trên dòng thời gian của bạn. Cách gỡ hoặc ẩn bài
                        viết khỏi dòng thời gian của bạn:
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Tìm bài viết và nhấp vào{' '}
                            <i className="fa-solid fa-circle-ellipsis"></i> ở
                            trên cùng bên phải.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Trong menu thả xuống, chọn{' '}
                            <strong>Xóa bài viết</strong> trên bài viết do bạn
                            đăng hoặc <strong>Ẩn khỏi trang cá nhân</strong>{' '}
                            trên bài viết của bạn bè.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>Xóa bài viết:</strong> Gỡ hoàn toàn bài viết
                            khỏi Emso. Lưu ý rằng bạn chỉ có thể xóa bài viết mà
                            mình đăng.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            <strong>Ẩn khỏi trang cá nhân:</strong> Gỡ bài viết
                            khỏi dòng thời gian của bạn nhưng không gỡ khỏi
                            Emso.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu không muốn nội dung mà mình được gắn thẻ xuất hiện
                        trên dòng thời gian của mình, bạn cần gỡ thẻ. Khi gỡ
                        thẻ, bài viết đó không còn hiển thị trên dòng thời gian
                        của bạn nữa. Tuy nhiên, bài viết này vẫn sẽ hiển thị với
                        đối tượng được chia sẻ ở nơi khác trên Emso, như Bảng
                        feed và phần tìm kiếm.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu về <Link>cách xóa ảnh bạn đã đăng</Link>.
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
              'Làm cách nào thay đổi ngày của một bài viết trên dòng thời gian Emso của tôi?',
            box_child: (
              <Typography>
                Bạn chỉ có thể thay đổi ngày của nội dung mà mình đăng.
              </Typography>
            ),
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    lable_child: (
                      <Typography>
                        Bạn có thể thay đổi ngày của bài viết trên dòng thời
                        gian của mình, bao gồm sự kiện trong đời cùng ảnh và
                        video bất kỳ mà bạn đăng hoặc được gắn thẻ. Thao tác này
                        sẽ chuyển bài viết sang thời điểm mới trên dòng thời
                        gian của bạn. Bạn chỉ có thể thay đổi ngày sang ngày
                        trước đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách thay đổi ngày của bài viết:</Typography>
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-solid fa-circle-ellipsis"></i> ở
                            trên cùng bên phải bài viết.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <Typography>
                              Chọn <strong>Chỉnh sửa ngày</strong>.
                            </Typography>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhập ngày mới và nhấp vào <strong>Lưu</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu bạn gắn thẻ bạn bè vào ảnh, bài viết hoặc
                        hoạt động trong ứng dụng, họ cũng sẽ có lựa chọn thay
                        đổi ngày của bài viết này khi xem trên dòng thời gian
                        của họ. Bạn có thể chọn thay đổi lại ngày này.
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
              'Làm cách nào để thêm vị trí của tôi vào bài biết hiện có trên Emso?',

            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Cách thêm vị trí vào bài viết hiện có trên Emso bằng máy
                    tính:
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
                        Cuộn xuống đến bài viết và nhấp vào{' '}
                        <i className="fa-solid fa-circle-ellipsis"></i> ở trên
                        cùng bên phải bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chỉnh sửa bài viết</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Check in</strong>. Bạn có thể phải nhấp
                        vào <i className="fa-solid fa-circle-ellipsis"></i> ở
                        dưới cùng bên phải trước tiên.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bạn đang ở đâu?</strong> để tìm kiếm vị
                        trí hoặc chọn vị trí trong danh sách bên dưới.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu</strong>.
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
              'Bật tính năng Xem lại dòng thời gian để xem bài viết có gắn thẻ bạn',

            item_title: [
              {
                id: 'item_1',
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
                id: 'item_2',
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
                id: 'item_3',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Bật tính năng Xem lại dòng thời gian hoặc xem lại phần cài
                    đặt cho tính năng này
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Trang cá nhân và gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm phần cài đặt{' '}
                        <strong>
                          Xét duyệt bài viết có gắn thẻ bạn trước khi bài viết
                          đó xuất hiện trên trang cá nhân của bạn
                        </strong>{' '}
                        ở phần Xem lại và tích chọn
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
                id: 'item_2',
                text: (
                  <Typography>
                    <strong> Lưu ý:</strong> Tính năng Xem lại dòng thời gian
                    chỉ kiểm soát nội dung được phép xuất hiện trên trang cá
                    nhân của bạn. Bài viết mà bạn được gắn thẻ vẫn có thể xuất
                    hiện trong phần Tìm kiếm, Bảng feed và những nơi khác trên
                    Emso.
                  </Typography>
                )
              },
              {
                id: 'item_4',
                text: (
                  <Typography>
                    Bạn cũng có thể thêm người liên hệ thừa kế vào tài khoản của
                    mình để họ quản lý khi tài khoản được tưởng nhớ. Người liên
                    hệ thừa kế có thể tắt tính năng Xem lại dòng thời gian để
                    những bài viết được gắn thẻ xuất hiện trong phần Tưởng nhớ.
                    Tìm hiểu thêm về những việc mà người liên hệ thừa kế có thể
                    làm.
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Bạn cũng có thể thêm người liên hệ thừa kế vào tài khoản của
                    mình để họ quản lý khi tài khoản được tưởng nhớ. Người liên
                    hệ thừa kế có thể tắt tính năng Xem lại dòng thời gian để
                    những bài viết được gắn thẻ xuất hiện trong phần Tưởng nhớ.
                    Tìm hiểu thêm về những việc mà người liên hệ thừa kế có thể
                    làm.
                  </Typography>
                )
              }
            ]
          },

          {
            id: '8',
            title_child:
              'Xem lại bài viết trước khi thêm vào trang cá nhân Emso',

            item_title: [
              {
                id: 'item_1',
                text: (
                  <Typography>
                    Nếu bật <Link>Xem lại dòng thời gian</Link>, bạn cần xem lại
                    và phê duyệt tất cả bài viết mà mình được gắn thẻ trước khi
                    những bài viết này xuất hiện trên trang cá nhân của bạn.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Lưu ý: nếu ai đó không phải là bạn bè gắn thẻ bạn trong một
                    bài viết, bạn sẽ được nhắc xét duyệt trước khi bài viết đó
                    xuất hiện trên trang cá nhân của mình, ngay cả khi bạn chưa
                    bật tính năng Xem lại dòng thời gian.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Truy cập tính năng Xem lại dòng thời gian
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Xem lại dòng thời gian, ảnh và thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>Xem lại bài viết có gắn thẻ bạn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm vào trang cá nhân</strong> bên
                        cạnh từng bài viết để phê duyệt hoặc nhấp vào{' '}
                        <strong>Ẩn</strong> để bỏ qua.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    <strong> Lưu ý:</strong> Tính năng Xem lại dòng thời gian
                    chỉ kiểm soát nội dung được phép xuất hiện trên trang cá
                    nhân của bạn. Bài viết mà bạn được gắn thẻ vẫn có thể xuất
                    hiện trong phần Tìm kiếm, Bảng feed và những nơi khác trên
                    Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Kiểm soát những người có thể đăng lên trang cá nhân Emso của bạn',

            item_title: [
              {
                id: 'item_1',
                text: (
                  <Typography>
                    Chỉ bạn và bạn bè mới có thể đăng lên trang cá nhân của bạn.
                  </Typography>
                )
              },

              {
                id: 'item_2',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Thay đổi cài đặt những người có thể đăng lên trang cá nhân
                    của bạn:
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
                      <Typography>Chọn Cài đặt và quyền riêng tư</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở cột Cài đặt bên trái, nhấp chọn Trang cá nhân và gắn
                        thẻ
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm mục cài đặt Ai có thể đăng lên trang cá nhân của
                        bạn, ở bên phải của mục, nhấp chọn bộ lọc.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Lựa chọn đối tượng có thể đăng lên trang cá nhân của
                        bạn: Bạn bè của Riêng tư
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Bạn bè vẫn có thể bình luận về bài viết mà họ nhìn
                    thấy (ví dụ: ảnh bạn chia sẻ trên dòng thời gian của mình và
                    họ là đối tượng xem ảnh đó).
                  </Typography>
                )
              },
              {
                id: 'item_4',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Một số cách khác để quản lý trang cá nhân
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>

                        Cập nhật <strong>ai có thể xem bài viết</strong> của bạn
                        trong phần cài đặt.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Sử dụng <strong>bộ chọn đối tượng</strong> để chọn đối tượng
                        cho từng bài viết.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Dùng tính năng  <strong>Xem lại dòng thời gian</strong> để
                        xem lại bài viết trước khi hiển thị trên dòng thời gian.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        <strong> Chặn trang cá nhân của một người nào đó</strong> để
                        không cho trang cá nhân đó thực hiện một số thao tác như
                        xem hoặc bình luận về bài viết của bạn.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  }
                ]
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Xem cài đặt <strong> Trang cá nhân và gắn thẻ</strong> của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Làm cách nào để đăng nội dung lên dòng thời gian Emso của người khác?',

            item_title: [
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Cách đăng nội dung lên dòng thời gian của bạn bè:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập trang cá nhân của bạn bè và nhấp vào ô chữ (Tên
                        bạn) ơi, bạn đang nghĩ gì thế?
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập tin nhắn hoặc thêm nội dung nào đó vào bài viết của
                        bạn:
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        <strong>Ảnh/video:</strong> Bạn có thể chọn ảnh hoặc
                        video để thêm vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },

                  {
                    id: '5',
                    label: (
                      <Typography>
                        <strong> Cảm xúc/hoạt động :</strong> Thêm cảm xúc hoặc
                        hoạt động vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        <strong>Check in:</strong> Thêm vị trí vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        <strong>Gắn thẻ người khác:</strong> Bạn có thể gắn thẻ
                        bạn bè vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '8',
                    label: (
                      <Typography>
                        Một lựa chọn khác như file GIF hoặc màu phông nền.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '9',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Lưu ý rằng khi bạn đăng lên dòng thời gian của bạn bè
                        thì đối tượng của bài viết là do họ chọn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Bạn bè vẫn có thể bình luận về bài viết mà họ nhìn
                    thấy (ví dụ: ảnh bạn chia sẻ trên dòng thời gian của mình và
                    họ là đối tượng xem ảnh đó).
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Xem cài đặt <Link>Trang cá nhân và gắn thẻ</Link> của bạn.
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
    id: 'fix',
    title: 'Trang cá nhân của bạn',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix',
        title_item: 'Khắc phục sự cố',
        title_child: [
          {
            id: '1',
            text_child: (
              <Typography>
                Bạn có thể <Link>kiểm soát đối tượng</Link> có thể thấy bài viết
                trên trang cá nhân của mình. Khi gắn thẻ ai đó vào bài viết, bạn
                sẽ tạo một liên kết đến trang cá nhân của họ. Bài viết mà bạn
                gắn thẻ người đó cũng có thể được thêm vào trang cá nhân của họ.
                Tìm hiểu thêm về <Link>việc gắn thẻ</Link>.
              </Typography>
            )
          },
          {
            id: '2',
            text_child: (
              <Typography>
                Bạn cũng có thể <Link>sử dụng nhật ký hoạt động</Link> để xem
                lại và quản lý nội dung mình chia sẻ trên Emso (ví dụ: ảnh, lượt
                thích).
              </Typography>
            )
          }
        ],
        item_child: [
          {
            id: '1',
            title_child:
              'Tôi không thay đổi được cài đặt quyền riêng tư trên một bài viết cụ thể trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Khi đăng nội dung nào đó trên Emso, bạn có thể lựa chọn ai
                    có thể được thấy bài viết của bạn bằng cách sử dụng bộ chọn
                    đối tượng (Công khai, Bạn bè, Riêng tư). Nếu bạn không thay
                    đổi được cài đặt này, vui lòng báo cáo tới Chúng tôi để được
                    hỗ trợ khắc phục sự cố này.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Thêm hoặc thay đổi ảnh bìa trên Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ảnh bìa là ảnh lớn ở đầu trang cá nhân, phía trên ảnh
                        đại diện của bạn. Giống như ảnh đại diện, ảnh bìa ở chế
                        độ công khai, nghĩa là bất kỳ ai truy cập trang cá nhân
                        của bạn cũng đều nhìn thấy ảnh đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách thêm hoặc thay đổi ảnh bìa:</Typography>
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ở phần ảnh bìa, nhấp vào{' '}
                            <strong> Chỉnh sửa </strong> ở cuối cùng bên phải
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Lựa chọn các thao tác
                            <strong> Tải lên từ thiết bị </strong>. để tải ảnh
                            mới lên từ thiết bị của bạn.{' '}
                            <strong> Đặt lại vị trí </strong>.để chỉnh sửa ảnh
                            của bạn<strong> Chọn từ ảnh của bạn </strong>để chọn
                            ảnh từ một trong các ảnh bạn đã đăng tải trên Nền
                            tảng.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Sau khi chọn, bạn có thể điều chỉnh vị trí bằng cách
                            nhấp vào ảnh và kéo lên xuống.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp chọn<strong> Cập nhật </strong>để hoàn tất quá
                            trình thay đổi ảnh bìa hoặc<strong> Hủy </strong> để
                            thoát.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Lưu thay đổi</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Ảnh bìa của bạn phải rộng tối thiểu 720 pixel.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Dòng thời gian Emso của tôi không tải.',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu toàn bộ dòng thời gian của bạn bị trống hoặc chỉ tải
                        ảnh bìa, hãy báo cáo tới Chúng tôi để được hỗ trợ khắc
                        phục.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Gỡ hoặc ẩn nội dung đăng lên trang cá nhân Emso',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể gỡ bài viết do mình đăng và ẩn bài viết của
                        bạn bè trên dòng thời gian của bạn. Cách gỡ hoặc ẩn bài
                        viết khỏi dòng thời gian của bạn:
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
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Tìm bài viết và nhấp vào{' '}
                            <i className="fa-solid fa-circle-ellipsis"></i> ở
                            trên cùng bên phải.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Trong menu thả xuống, chọn{' '}
                            <strong>Xóa bài viết</strong> trên bài viết do bạn
                            đăng hoặc <strong>Ẩn khỏi trang cá nhân</strong>{' '}
                            trên bài viết của bạn bè.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>Xóa bài viết:</strong> Gỡ hoàn toàn bài viết
                            khỏi Emso. Lưu ý rằng bạn chỉ có thể xóa bài viết mà
                            mình đăng.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            <strong>Ẩn khỏi trang cá nhân:</strong> Gỡ bài viết
                            khỏi dòng thời gian của bạn nhưng không gỡ khỏi
                            Emso.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu không muốn nội dung mà mình được gắn thẻ xuất hiện
                        trên dòng thời gian của mình, bạn cần gỡ thẻ. Khi gỡ
                        thẻ, bài viết đó không còn hiển thị trên dòng thời gian
                        của bạn nữa. Tuy nhiên, bài viết này vẫn sẽ hiển thị với
                        đối tượng được chia sẻ ở nơi khác trên Emso, như Bảng
                        feed và phần tìm kiếm.
                      </Typography>
                    )
                  },
                ]
              }
            ]
          },
          {
            id: '6',
            title_child:
              'Tôi không tìm thấy thông tin mình cần trong nhật ký hoạt động Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể sử dụng bộ lọc trong nhật ký hoạt động để{' '}
                    <Link>tìm nội dung cụ thể trên Emso</Link> như bài viết, ảnh
                    và video của bạn, nội dung có gắn thẻ bạn và nội dung bạn đã
                    ẩn khỏi dòng thời gian. Tìm hiểu thêm về{' '}
                    <Link>cách sử dụng nhật ký hoạt động</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Nếu bạn vẫn không tìm thấy thông tin cần tìm trong nhật ký
                    hoạt động, điều này có thể là do:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Thông tin này không có trong hạng mục hoặc ngày bạn đang
                        xem lại.
                      </Typography>
                    ),
                    listChild: [
                      {
                        id: '1',
                        listChildText: (
                          <Typography>
                            Ví dụ: bạn sẽ không thấy bất kỳ hoạt động nào về sự
                            kiện trong năm 2005 do chưa có Sự kiện trên Emso vào
                            năm đó.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Không thể truy cập thông tin đó thông qua nhật ký hoạt
                        động. Bạn cũng có thể tìm thông tin của mình bằng cách:
                      </Typography>
                    ),
                    listChild: [
                      {
                        id: '1',
                        listChildText: (
                          <Typography>
                            <strong>Truy cập thông tin của bạn</strong>. Phần{' '}
                            <Link>Truy cập thông tin</Link> của bạn hiển thị tóm
                            tắt các thông tin của bạn trên Emso mà bạn có thể
                            truy cập bất kỳ lúc nào và chỉ ở một nơi. Chúng tôi
                            phân loại thông tin này để bạn tìm được điều mình
                            cần. Tìm hiểu thêm về{' '}
                            <Link>
                              cách truy cập thông tin của bạn trên Emso
                            </Link>
                            .
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        listChildText: (
                          <Typography>
                            <strong>Tải xuống thông tin của bạn</strong>. Sử
                            dụng <Link>Tải thông tin của bạn xuống</Link> để tải
                            xuống bản sao thông tin của bạn trên Emso. Bạn có
                            thể chọn tải xuống toàn bộ bản sao thông tin của
                            mình hoặc chọn hạng mục cụ thể và khoảng ngày bạn
                            muốn. Tìm hiểu thêm về{' '}
                            <Link>
                              cách tải xuống thông tin của bạn trên Emso.
                            </Link>
                            .
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        listChildText: (
                          <Typography>
                            Xem lại{' '}
                            <Link>
                              các hạng mục dữ liệu hiện có đối với bạn
                            </Link>
                            .
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>Thông tin đã bị xóa khỏi Emso.</Typography>
                    ),
                    listChild: [
                      {
                        id: '1',
                        listChildText: (
                          <Typography>
                            Bạn sẽ không tìm thấy thông tin hoặc nội dung bạn đã
                            xóa vì chúng tôi đã xóa nội dung đó khỏi Emso.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        listChildText: (
                          <Typography>
                            Có thể chúng tôi không còn lưu trữ dữ liệu đó nữa.
                            Để biết thêm thông tin về thời hạn lưu trữ dữ liệu,
                            vui lòng truy cập{' '}
                            <Link>Chính sách quyền riêng tư</Link>.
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
            id: '7',
            title_child:
              'Bật tính năng Xem lại dòng thời gian để xem bài viết có gắn thẻ bạn',

            item_title: [
              {
                id: 'item_1',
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
                id: 'item_2',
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
                id: 'item_3',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Bật tính năng Xem lại dòng thời gian hoặc xem lại phần cài
                    đặt cho tính năng này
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Trang cá nhân và gắn thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm phần cài đặt{' '}
                        <strong>
                          Xét duyệt bài viết có gắn thẻ bạn trước khi bài viết
                          đó xuất hiện trên trang cá nhân của bạn
                        </strong>{' '}
                        ở phần Xem lại và tích chọn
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
                id: 'item_2',
                text: (
                  <Typography>
                    <strong> Lưu ý:</strong> Tính năng Xem lại dòng thời gian
                    chỉ kiểm soát nội dung được phép xuất hiện trên trang cá
                    nhân của bạn. Bài viết mà bạn được gắn thẻ vẫn có thể xuất
                    hiện trong phần Tìm kiếm, Bảng feed và những nơi khác trên
                    Emso.
                  </Typography>
                )
              },
              {
                id: 'item_4',
                text: (
                  <Typography>
                    Bạn cũng có thể thêm người liên hệ thừa kế vào tài khoản của
                    mình để họ quản lý khi tài khoản được tưởng nhớ. Người liên
                    hệ thừa kế có thể tắt tính năng Xem lại dòng thời gian để
                    những bài viết được gắn thẻ xuất hiện trong phần Tưởng nhớ.
                    Tìm hiểu thêm về những việc mà người liên hệ thừa kế có thể
                    làm.
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Bạn cũng có thể thêm người liên hệ thừa kế vào tài khoản của
                    mình để họ quản lý khi tài khoản được tưởng nhớ. Người liên
                    hệ thừa kế có thể tắt tính năng Xem lại dòng thời gian để
                    những bài viết được gắn thẻ xuất hiện trong phần Tưởng nhớ.
                    Tìm hiểu thêm về những việc mà người liên hệ thừa kế có thể
                    làm.
                  </Typography>
                )
              }
            ]
          },

          {
            id: '8',
            title_child:
              'Xem lại bài viết trước khi thêm vào trang cá nhân Emso',

            item_title: [
              {
                id: 'item_1',
                text: (
                  <Typography>
                    Nếu bật <Link>Xem lại dòng thời gian</Link>, bạn cần xem lại
                    và phê duyệt tất cả bài viết mà mình được gắn thẻ trước khi
                    những bài viết này xuất hiện trên trang cá nhân của bạn.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Lưu ý: nếu ai đó không phải là bạn bè gắn thẻ bạn trong một
                    bài viết, bạn sẽ được nhắc xét duyệt trước khi bài viết đó
                    xuất hiện trên trang cá nhân của mình, ngay cả khi bạn chưa
                    bật tính năng Xem lại dòng thời gian.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Truy cập tính năng Xem lại dòng thời gian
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
                        Ở cột bên trái, nhấp vào{' '}
                        <strong>Xem lại dòng thời gian, ảnh và thẻ</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <strong>Xem lại bài viết có gắn thẻ bạn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thêm vào trang cá nhân</strong> bên
                        cạnh từng bài viết để phê duyệt hoặc nhấp vào{' '}
                        <strong>Ẩn</strong> để bỏ qua.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    <strong> Lưu ý:</strong> Tính năng Xem lại dòng thời gian
                    chỉ kiểm soát nội dung được phép xuất hiện trên trang cá
                    nhân của bạn. Bài viết mà bạn được gắn thẻ vẫn có thể xuất
                    hiện trong phần Tìm kiếm, Bảng feed và những nơi khác trên
                    Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Kiểm soát những người có thể đăng lên trang cá nhân Emso của bạn',

            item_title: [
              {
                id: 'item_1',
                text: (
                  <Typography>
                    Chỉ bạn và bạn bè mới có thể đăng lên trang cá nhân của bạn.
                  </Typography>
                )
              },

              {
                id: 'item_2',
                text: (
                  <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                    Thay đổi cài đặt những người có thể đăng lên trang cá nhân
                    của bạn:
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
                      <Typography>Chọn Cài đặt và quyền riêng tư</Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở cột Cài đặt bên trái, nhấp chọn Trang cá nhân và gắn
                        thẻ
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Tìm mục cài đặt Ai có thể đăng lên trang cá nhân của
                        bạn, ở bên phải của mục, nhấp chọn bộ lọc.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Lựa chọn đối tượng có thể đăng lên trang cá nhân của
                        bạn: Bạn bè của Riêng tư
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Bạn bè vẫn có thể bình luận về bài viết mà họ nhìn
                    thấy (ví dụ: ảnh bạn chia sẻ trên dòng thời gian của mình và
                    họ là đối tượng xem ảnh đó).
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Xem cài đặt <Link>Trang cá nhân và gắn thẻ</Link> của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Làm cách nào để đăng nội dung lên dòng thời gian Emso của người khác?',

            item_title: [
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Cách đăng nội dung lên dòng thời gian của bạn bè:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập trang cá nhân của bạn bè rồi nhấp vào ô có chữ
                        <strong> Viết gì đó cho [Tên]</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập tin nhắn hoặc thêm nội dung nào đó vào bài viết của
                        bạn:
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        <strong>Ảnh/video:</strong> Bạn có thể chọn ảnh hoặc
                        video để thêm vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },

                  {
                    id: '5',
                    label: (
                      <Typography>
                        <strong> Cảm xúc/hoạt động :</strong> Thêm cảm xúc hoặc
                        hoạt động vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        <strong>Check in:</strong> Thêm vị trí vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        <strong>Gắn thẻ người khác:</strong> Bạn có thể gắn thẻ
                        bạn bè vào bài viết.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '8',
                    label: (
                      <Typography>
                        Một lựa chọn khác như file GIF hoặc màu phông nền.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '9',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Đăng</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Lưu ý rằng khi bạn đăng lên dòng thời gian của bạn bè
                        thì đối tượng của bài viết là do họ chọn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Bạn bè vẫn có thể bình luận về bài viết mà họ nhìn
                    thấy (ví dụ: ảnh bạn chia sẻ trên dòng thời gian của mình và
                    họ là đối tượng xem ảnh đó).
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Xem cài đặt <Link>Trang cá nhân và gắn thẻ</Link> của bạn.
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
