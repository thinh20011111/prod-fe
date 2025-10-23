import { Typography } from '@mui/material';
import React from 'react';

export const RemoveAccount = [
  {
    id: 'remove_account',
    title: 'Quản lý tài khoản',
    title_helper: 'Vô hiệu hóa hoặc xóa tài khoản của bạn',
    list_item: [
      {
        id: 'adjust_setting',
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
              'Sự khác biệt giữa vô hiệu hóa và xóa tài khoản là gì?',
            box_child: (
              <>
                Nếu bạn xóa hoặc vô hiệu hóa tài khoản Emso khi có trang cá nhân
                Emso khác, thao tác này cũng xóa hoặc vô hiệu hóa tất cả các
                trang cá nhân trong tài khoản của bạn. Tìm hiểu cách xóa hoặc vô
                hiệu hóa trang cá nhân riêng lẻ.
              </>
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
                        Nếu bạn vô hiệu hóa tài khoản của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn có thể kích hoạt lại bất cứ khi nào bạn muốn.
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
                            Mọi người sẽ không nhìn thấy dòng thời gian của bạn
                            cũng như không thể tìm kiếm bạn.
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
                            Một số thông tin có thể vẫn hiển thị với người khác
                            (ví dụ: tin nhắn bạn đã gửi).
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
                      <Typography>Nếu bạn xóa tài khoản của mình:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn không thể lấy lại quyền truy cập sau khi xóa tài
                            khoản.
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
                            Chúng tôi sẽ trì hoãn việc xóa tài khoản vài ngày
                            sau khi bạn yêu cầu. Yêu cầu xóa sẽ bị hủy nếu bạn
                            đăng nhập lại tài khoản Emso của mình trong thời
                            gian này.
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
                            Một số thông tin, chẳng hạn như lịch sử nhắn tin,
                            không được lưu trữ trong tài khoản của bạn. Điều này
                            có nghĩa là sau khi bạn xóa tài khoản, bạn bè có thể
                            vẫn xem được tin nhắn bạn đã gửi.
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
                            Bản sao của một số tài liệu (ví dụ: bản ghi nhật ký)
                            có thể vẫn còn trong cơ sở dữ liệu của chúng tôi,
                            nhưng không liên kết với thông tin nhận dạng cá
                            nhân.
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
            title_child: 'Tạm thời vô hiệu hóa tài khoản Emso',
            box_child: (
              <>
                Chúng tôi hiện đang cập nhật cài đặt Emso. Tùy vào từng người
                dùng, không phải cài đặt Emso nào trông cũng giống nhau.
              </>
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
                        Vô hiệu hóa tài khoản Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Nhấp vào tài khoản ở trên cùng bên phải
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
                            Nếu Trung tâm tài khoản nằm ở trên cùng bên trái
                            menu Cài đặt, bạn có thể vô hiệu hóa tài khoản của
                            mình thông qua Trung tâm tài khoản. Nếu Trung tâm
                            tài khoản nằm ở dưới cùng bên trái menu Cài đặt, bạn
                            có thể vô hiệu hóa tài khoản của mình thông qua Cài
                            đặt Emso.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Vô hiệu hóa tài khoản Emso thông qua Trung tâm tài khoản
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
                            Chọn Cài đặt & quyền riêng tư, sau đó nhấp vào Cài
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
                            Nhấp vào Trung tâm tài khoản ở trên cùng bên trái
                            màn hình.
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
                            Nhấp vào Thông tin cá nhân bên dưới Cài đặt tài
                            khoản.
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
                            Nhấp vào Quyền sở hữu và kiểm soát tài khoản.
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
                            Nhấp vào Vô hiệu hóa hoặc xóa.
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
                            Chọn tài khoản hoặc trang cá nhân mà bạn muốn vô
                            hiệu hóa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>Chọn Vô hiệu hóa tài khoản.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Nhấp vào Tiếp tục, rồi làm theo hướng dẫn để xác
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
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn có thể tạm thời vô hiệu hóa tài khoản của mình và
                        quay lại khi nào bạn muốn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Vô hiệu hóa tài khoản của bạn thông qua phần Cài đặt
                        Emso nếu bạn không dùng được trải nghiệm Trang mới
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
                            Chọn Cài đặt & quyền riêng tư, sau đó nhấp vào Cài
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
                            Nhấp vào Quyền riêng tư, rồi nhấp vào Thông tin của
                            bạn trên Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Vô hiệu hóa và xóa.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Chọn Vô hiệu hóa tài khoản, rồi nhấp vào Tiếp tục vô
                            hiệu hóa tài khoản và làm theo hướng dẫn để xác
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
                    id: '6',
                    label_child: (
                      <Typography>
                        Bạn có thể tạm thời vô hiệu hóa tài khoản của mình và
                        quay lại khi nào bạn muốn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách sử dụng phần Chat khi đang vô hiệu hóa tài khoản
                        Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn vẫn có thể chat với bạn bè trên Chat.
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
                            Chọn Cài đặt & quyền riêng tư, sau đó nhấp vào Cài
                            đặt.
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
                            Ảnh đại diện trên Emso vẫn hiển thị trong các cuộc
                            trò chuyện của bạn trên Chat.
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
                            Người khác có thể tìm kiếm bạn để gửi tin nhắn.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kích hoạt lại tài khoản
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Nếu muốn quay trở lại Emso sau khi vô hiệu hóa tài
                        khoản, bạn có thể kích hoạt lại tài khoản của mình bất
                        kỳ lúc nào. Bạn có thể kích hoạt lại tài khoản Emso
                        chính hoặc trang cá nhân bổ sung của mình.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Kích hoạt lại tài khoản Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể kích hoạt lại tài khoản Emso bất cứ lúc nào
                        bằng cách đăng nhập lại Emso hoặc sử dụng tài khoản Emso
                        để đăng nhập những nơi khác.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Hãy nhớ rằng bạn cần có quyền truy cập email hoặc số di
                        động mình dùng để đăng nhập. Nếu không nhớ mật khẩu, bạn
                        có thể yêu cầu mật khẩu mới. Nếu không truy cập được
                        email liên kết với tài khoản của mình, hãy tìm hiểu cách
                        kích hoạt lại tài khoản.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Xóa vĩnh viễn tài khoản Emso',
            box_child: (
              <Typography>
                Nếu có trang cá nhân Emso bổ sung, bạn cũng có thể xóa hoặc vô
                hiệu hóa tất cả trang cá nhân trong tài khoản của mình. Tìm hiểu
                cách xóa hoặc vô hiệu hóa từng trang cá nhân.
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
                        Điều gì sẽ xảy ra nếu tôi xóa vĩnh viễn tài khoản Emso
                        của mình?
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn sẽ không thể kích hoạt lại tài khoản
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
                            Trang cá nhân, ảnh, bài viết, video và tất cả nội
                            dung khác bạn đã thêm đều bị xóa vĩnh viễn. Bạn sẽ
                            không thể lấy lại bất kỳ nội dung nào mà mình đã
                            thêm.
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
                            Bạn sẽ không sử dụng Emso Chat được nữa.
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
                            Bạn sẽ không dùng được tính năng Đăng nhập bằng Emso
                            cho những ứng dụng khác mà mình đã đăng ký bằng tài
                            khoản Emso, như Spotify hoặc Pinterest.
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
                            Một số thông tin, như tin nhắn bạn đã gửi cho bạn
                            bè, vẫn có thể hiển thị với họ sau khi bạn xóa tài
                            khoản của mình. Bản sao tin nhắn bạn đã gửi được lưu
                            trữ trong hộp thư của bạn bè.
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
                            Nếu bạn sử dụng tài khoản Emso để đăng nhập thì khi
                            xóa tài khoản Emso của mình, thông tin của bạn trên
                            cũng sẽ bị xóa. Thông tin này bao gồm cả thành tích
                            và các giao dịch mua ứng dụng.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nếu tôi không muốn xóa tất cả nội dung mà chỉ muốn tạm
                        ngưng sử dụng Emso thì sao?
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Bạn có thể ngừng sử dụng Emso và tạm thời vô hiệu hóa
                        tài khoản của mình. Khi bạn tạm thời vô hiệu hóa tài
                        khoản của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mọi người sẽ không thể xem hoặc truy cập trang cá
                            nhân Emso của bạn.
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
                            Ảnh, bài viết và video sẽ không bị xóa.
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
                            Bạn vẫn có thể sử dụng Emso Chat. Ảnh đại diện của
                            bạn vẫn sẽ hiển thị trong các cuộc trò chuyện. Mọi
                            người vẫn có thể tìm kiếm bạn theo tên để nhắn tin
                            cho bạn. Bạn sẽ tiếp tục hiển thị với bạn bè trên
                            Emso ở những nơi mà họ có thể nhắn tin cho bạn.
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
                            Bạn có thể quay lại bất cứ khi nào mình muốn.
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
                        Cách xóa vĩnh viễn tài khoản Emso của bạn:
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
                            Chọn Cài đặt & quyền riêng tư, sau đó nhấp vào Cài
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
                            Nếu Trung tâm tài khoản nằm ở trên cùng bên trái
                            menu Cài đặt, bạn có thể xóa tài khoản của mình
                            thông qua Trung tâm tài khoản. Nếu Trung tâm tài
                            khoản nằm ở dưới cùng bên trái menu Cài đặt, bạn có
                            thể xóa tài khoản của mình thông qua Cài đặt Emso.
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
  }
];
