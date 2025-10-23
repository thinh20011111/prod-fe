import React from 'react';import { Box, Link, Typography } from '@mui/material';
import { buttonColor } from 'src/constants/styles';

export const ChatHelper = [
  {
    id: 'send_message',
    title: 'Nhắn tin',
    title_helper: 'Gửi tin nhắn',
    list_item: [
      {
        id: 'send_message',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Gửi tin nhắn',
        item_child: [
          {
            id: '1',
            title_child: 'Gửi tin nhắn trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Gửi tin nhắn trực tiếp trên Emso bằng máy tính
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào{' '}
                        <i className="fa-brands fa-facebook-messenger"></i> ở
                        trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-regular fa-pen-to-square"></i>{' '}
                        để gửi tin nhắn mới.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Bắt đầu nhập tên của người liên hệ vào trường thông tin
                        <strong> Người nhận</strong>. Tên và tên người dùng của
                        bạn bè sẽ xuất hiện.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn người hoặc những người mà bạn muốn gửi tin nhắn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhập tin nhắn, rồi nhấn enter hoặc{' '}
                        <i className="fa-solid fa-paper-plane-top"></i> để gửi.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Bạn cũng có thể nhấp vào <strong>Nhắn tin</strong> ở đầu
                    trang cá nhân của ai đó để nhắn tin cho họ.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tôi có thể gửi tin nhắn đến ai trên Emso?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập <strong>Emso Chat</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể gửi tin nhắn cho bất kỳ ai trên Emso. Tin nhắn bạn gửi cho những người không phải là
                    bạn bè có thể nằm trong thư mục tin nhắn đang chờ của họ
                    hoặc hoàn toàn không gửi nếu họ cài đặt không nhận tin nhắn
                    đang chờ.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tin nhắn của bạn cũng sẽ không tiếp cận được những người có
                    thể đã chặn bạn trên chat trên Emso
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child: 'Cách tin nhắn trên Emso hoạt động',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: <></>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi bạn gửi tin nhắn cho người mà mình kết bạn trên
                            Emso, tin nhắn đó sẽ được gửi vào hộp thư tin nhắn
                            Emso của họ.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nếu người đó sử dụng Emso Chat, tin nhắn cũng sẽ
                            được gửi đến ứng dụng Emso Chat của họ.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Tin nhắn bạn gửi cho người mà mình chưa kết bạn trên
                            Emso có thể được chuyển đến phần{' '}
                            <strong>tin nhắn đang chờ</strong> của họ.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Sau khi người đó xem tin nhắn của bạn, tin nhắn sẽ
                            được đánh dấu là đã xem.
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
            id: '4',
            title_child:
              'Làm cách nào để biết bạn bè đã xem tin nhắn tôi gửi trên Emso hay chưa?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn nhắn tin cho ai đó trên Emso, ảnh đại diện của họ sẽ
                    xuất hiện bên cạnh tin nhắn (ở bên phải) nếu họ đã xem.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '5',
            title_child: 'Thêm file vào tin nhắn trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Thêm file vào tin nhắn trên Emso từ máy tính
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Mở cuộc trò chuyện mà bạn muốn thêm file.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-image"></i> ở cuối
                        cửa sổ chat.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn file và nhấp vào <strong>Mở</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấn <strong>Enter</strong> để gửi.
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
              'Gửi ảnh, biểu tượng cảm xúc hoặc nhãn dán cho người khác trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Gửi biểu tượng cảm xúc, ảnh hoặc nhãn dán trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Mở cuộc trò chuyện mà bạn muốn thêm biểu tượng cảm xúc.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-light fa-face-smile"></i> để
                        gửi biểu tượng cảm xúc,{' '}
                        <i className="fa-solid fa-image"></i> để gửi ảnh hoặc{' '}
                        <i className="fa-regular fa-file-medical"></i> để gửi
                        nhãn dán.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Chọn file và nhấp vào <strong>Mở</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấn <strong>Enter</strong> để gửi.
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
        id: 'send_message1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Xóa',
        item_child: [
          {
            id: '7',
            title_child:
              'Làm cách nào để xóa gói nhãn dán cho tin nhắn của tôi trên Emso?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Xóa gói nhãn dán
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i class="fa-brands fa-facebook-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: <Typography>Mở cuộc trò chuyện.</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-regular fa-file-medical"></i>{' '}
                        rồi nhấp vào{' '}
                        <i className="fa-regular fa-circle-plus"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Cuộn đến gói nhãn dán mà bạn muốn gỡ rồi nhấp vào{' '}
                        <strong>Gỡ</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '8',
            title_child: 'Tôi có thể lấy lại tin nhắn đã xóa trên Emso không?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Không. Khi xóa một tin nhắn, tin nhắn đó sẽ bị gỡ vĩnh viễn
                    khỏi Danh sách chat của bạn. Thay vào đó, bạn có thể{' '}
                    <strong>lưu trữ tin nhắn</strong> để ẩn tin nhắn đó trong danh
                    sách Chat của mình.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'send_message2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cuộc trò chuyện nhóm',
        item_child: [
          {
            id: '9',
            title_child:
              'Trên Emso, tôi có thể nhắn tin cho bao nhiêu người cùng một lúc?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể nhắn tin cho tối đa 150 người trong cùng một lúc.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu muốn gửi tin nhắn đến một nhóm cụ thể mà mình là thành
                    viên, bạn có thể đăng trong nhóm đó. Tất cả các thành viên
                    trong nhóm sẽ có thể xem bài viết của bạn. Thành viên nào
                    cho phép thông báo nhóm cũng sẽ nhận được thông báo về bài
                    viết này.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Làm cách nào để chat cùng lúc với nhiều bạn bè trên Emso?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: <></>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-regular fa-pen-to-square"></i>{' '}
                        để tạo tin nhắn mới.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Trong phần <strong>Đến:</strong>, chọn hoặc nhập tên của
                        người bạn muốn thêm vào cuộc trò chuyện.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhập tin nhắn, rồi nhấp vào{' '}
                        <i className="fa-solid fa-paper-plane-top"></i>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '11',
            title_child: 'Rời khỏi nhóm chat trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Rời khỏi cuộc trò chuyện nhóm
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-facebook-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: <Typography>Đi đến cuộc trò chuyện đó.</Typography>
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào tên đoạn chat ở trên cùng.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Rời khỏi nhóm</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Những người còn lại trong cuộc trò chuyện sẽ được thông báo
                    rằng bạn đã rời khỏi và bạn sẽ không nhận được tin nhắn từ
                    cuộc trò chuyện đó nữa.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Lưu ý rằng bạn có thể rời khỏi cuộc trò chuyện nhóm nhưng
                    không thể rời khỏi cuộc trò chuyện 1:1. Để ngăn ai đó bắt
                    đầu cuộc trò chuyện với mình, bạn có thể{' '}
                    <strong>hủy kết bạn</strong> hoặc <strong>chặn</strong> họ. Bạn cũng
                    có thể <strong>báo cáo tin nhắn lạm dụng</strong>.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'send_message3',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Nhắn tin cho Trang, sự kiện và nhóm',
        item_child: [
          {
            id: '12',
            title_child:
              'Gửi tin nhắn cho danh sách khách mời của sự kiện trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Sự kiện riêng tư
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu là người tổ chức sự kiện riêng tư, bạn có thể gửi tin
                    nhắn đến danh sách khách mời tham gia sự kiện của mình.
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào{' '}
                        <i className="fa-regular fa-calendar"></i>
                        <strong>Sự kiện</strong> ở menu bên trái. Bạn có thể
                        phải nhấp vào <strong>Xem thêm</strong> trước.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Sự kiện của bạn</strong>, rồi nhấp vào{' '}
                        <strong>Tổ chức</strong> trong menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Chọn sự kiện của bạn.</Typography>
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Cuộn xuống phần <strong>Danh sách khách mời</strong>,
                        rồi nhấp vào <strong>Nhắn tin</strong> bên cạnh tên
                        khách mời mà bạn muốn gửi tin nhắn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhập tin nhắn, rồi nhấp vào{' '}
                        <i className="fa-solid fa-paper-plane-top"></i>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Sự kiện công khai
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Nếu là người tổ chức <strong>sự kiện công khai</strong>, có thể
                    bạn không gửi được tin nhắn đến danh sách khách mời nếu sự
                    kiện lớn hơn quy mô nhất định.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Đăng trong phần thảo luận về sự kiện để liên lạc với những
                    người mà bạn đã mời tham gia.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '13',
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
                        <i className="fa-brands fa-emso-messenger"></i> bên dưới
                        ảnh bìa của Trang.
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
                    trải nghiệm chat trên nền tảng Emso Chat.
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
    id: 'control_message',
    title: 'Nhắn tin',
    title_helper: 'Xem và quản lý tin nhắn',
    list_item: [
      {
        id: 'control_message',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Xem tin nhắn',
        item_child: [
          {
            id: '1',
            title_child: 'Tin nhắn bạn sẽ nhận được trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn sẽ nhận được tin nhắn trong danh sách Chat từ bạn bè
                    trên Emso, các doanh nghiệp mà bạn kết nối và những người
                    trên Marketplace.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Những người không phải là bạn bè của bạn hoặc chưa từng chat
                    với bạn chỉ có thể gửi tin nhắn đang chờ. Bạn có thể{' '}
                    <strong>
                      kiểm soát ai gửi tin nhắn và tin nhắn đang chờ trên Emso
                    </strong>{' '}
                    trong phần cài đặt Gửi tin nhắn.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    <strong>Lưu ý</strong>: Tin nhắn spam sẽ bị lọc ra khỏi các
                    tin nhắn đang chờ của bạn. Tính năng lọc spam này sẽ không
                    ảnh hưởng đến các tin nhắn bạn nhận được từ bạn bè trên
                    Emso, nhưng có thể áp dụng cho các tin nhắn khác mà bạn nhận
                    qua Emso Chat.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tin nhắn đang chờ là gì?',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Tin nhắn đang chờ sẽ cho bạn biết khi có một người nào đó
                    không phải bạn bè trên Emso đã gửi tin nhắn cho bạn. Tìm
                    hiểu cách <strong>kiểm tra tin nhắn đang chờ</strong>.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tin nhắn mà chúng tôi cho là spam sẽ bị lọc khỏi tin nhắn
                    đang chờ của bạn. Tìm hiểu thêm về{' '}
                    <strong>tin nhắn bạn sẽ nhận được trong danh sách chat</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Khi trả lời tin nhắn đang chờ, bạn sẽ kết nối với người gửi
                    tin nhắn đó và xem được mọi nội dung trong file phương tiện
                    mà họ gửi. Sau đó, tin nhắn đang chờ sẽ hiển thị trong danh
                    sách chat cùng với tất cả các cuộc trò chuyện khác của bạn.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Tại sao ảnh hoặc video gửi cho tôi trong tin nhắn đang chờ
                    chỉ hiển thị sau khi tôi trả lời tin nhắn?
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Chúng tôi ẩn nội dung file phương tiện gửi từ những người mà
                    bạn không kết nối trên Emso, nhằm bảo vệ bạn khỏi nhìn thấy
                    hình ảnh hoặc nhấp vào liên kết từ người mà bạn có thể không
                    muốn kết nối, chẳng hạn như người spam. Khi trả lời tin nhắn
                    đang chờ, bạn sẽ kết nối với người gửi tin nhắn đó và xem
                    được mọi nội dung trong file phương tiện mà họ gửi.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child: 'Kiểm tra tin nhắn đang chờ trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Nếu ai đó gửi tin nhắn dù chưa kết nối với bạn trên Emso,
                    bạn sẽ nhận được tin nhắn đang chờ.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Xem tin nhắn đang chờ trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Bên cạnh <strong>Chat</strong>, nhấp vào{' '}
                        <i className="fa-regular fa-circle-ellipsis"></i> ở trên
                        cùng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Tin nhắn đang chờ</strong>.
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
                      <Typography>
                        Từ đây, bạn hãy nhấp vào tên của người gửi tin nhắn đang
                        chờ và chọn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trả lời bằng tin nhắn để bắt đầu cuộc trò chuyện.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <strong>
                              Tôi không muốn nhận tin nhắn của [Name].
                            </strong>
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu xóa tin nhắn đang chờ, bạn sẽ không xem
                        được tin nhắn đó nữa. Nếu muốn, bạn có thể gửi tin nhắn
                        cho người gửi lời mời mà mình đã xóa. Tin nhắn của bạn
                        sẽ chuyển vào phần tin nhắn đang chờ của họ.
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
        id: 'control_message1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Xóa và lưu trữ tin nhắn',
        item_child: [
          {
            id: '4',
            title_child: 'Xóa đoạn chat trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Xóa cuộc trò chuyện khỏi Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào cuộc trò chuyện mà bạn muốn xóa.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở đầu đoạn chat, nhấp vào{' '}
                        <i className="fa-light fa-chevron-down"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xóa đoạn chat</strong> rồi nhấp vào{' '}
                        <strong>Xóa đoạn chat</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Khi bạn xóa tin nhắn hoặc cuộc trò
                    chuyện khỏi danh sách Chat của mình, nội dung đó vẫn còn
                    trong danh sách Chat của bạn bè. Không thể xóa tin nhắn đã
                    gửi hoặc đã nhận khỏi danh sách Chat của bạn bè.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tìm hiểu cách{' '}
                    <strong>
                      xóa cuộc trò chuyện trên ứng dụng Emso Chat hoặc
                      messenger.com
                    </strong>
                    .
                  </Typography>
                )
              }
            ]
          },
          {
            id: '5',
            title_child: 'Ẩn hoặc lưu trữ đoạn chat trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn lưu trữ cuộc trò chuyện, cuộc trò chuyện đó sẽ ẩn
                    khỏi danh sách Chat của bạn cho đến lần tiếp theo bạn chat
                    với người kia.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Lưu trữ cuộc trò chuyện
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ <i className="fa-solid fa-house"></i>, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i> ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Ở bên trái, dưới <strong>Chat</strong>, đặt con trỏ của
                        bạn lên đầu cuộc trò chuyện.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-circle-ellipsis"></i> khi
                        thấy nó.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Lưu trữ đoạn chat</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Sau khi thực hiện thao tác này, lịch sử của cuộc trò chuyện
                    sẽ được giữ lại và bạn vẫn có thể{' '}
                    <strong>tìm cuộc trò chuyện đã lưu trữ sau</strong>. Nếu người
                    kia gửi cho bạn tin nhắn mới, cuộc trò chuyện đã lưu trữ sẽ
                    xuất hiện lại trong danh sách Chat của bạn và tin nhắn mới
                    sẽ được thêm vào đó.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Bạn cũng có thể <strong>xóa tin nhắn</strong>, nhưng không thể
                    hoàn tác sau khi xóa. Khi bạn xóa cuộc trò chuyện, lịch sử
                    tin nhắn sẽ bị gỡ vĩnh viễn khỏi danh sách Chat của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tìm kiếm đoạn chat hoặc tin nhắn trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat</strong>.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể tìm kiếm cuộc trò chuyện trên Emso hoặc tìm kiếm
                    tin nhắn cụ thể trong đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Tìm kiếm cuộc trò chuyện trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ <i className="fa-solid fa-house"></i>, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i> ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Bên dưới <strong>Đoạn chat</strong>, nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i>{' '}
                        <strong>Tìm kiếm trên Emso Chat</strong> ở trên cùng bên
                        phải.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label: (
                      <Typography>
                        Tìm kiếm tên người liên hệ, tên cuộc trò chuyện hoặc từ
                        khóa. Nếu tìm kiếm từ khóa, hãy nhấp vào{' '}
                        <strong>Tìm kiếm trên Emso Chat</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Tìm kiếm tin nhắn cụ thể trong cuộc trò chuyện trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Từ <i className="fa-solid fa-house"></i>, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i> ở menu
                        bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Mở cuộc trò chuyện mà bạn muốn tìm kiếm.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-sharp fa-light fa-circle-info"></i> ở
                        trên cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i>{' '}
                        <strong>Tìm kiếm</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Tìm kiếm từ khóa trong thanh tìm kiếm xuất hiện ở đầu
                        cuộc trò chuyện.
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
    id: 'report_message',
    title: 'Nhắn tin',
    title_helper: 'Báo cáo tin nhắn',
    list_item: [
      {
        id: 'report_message',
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
              'Những gì bạn có thể làm nếu bị ai đó làm phiền trong tin nhắn trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu một trang cá nhân gửi cho bạn tin nhắn trên Emso
                        khiến bạn cảm thấy không thoải mái, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Chặn tin nhắn từ trang cá nhân đó</strong>.
                            Trang cá nhân đó sẽ không thể liên hệ với bạn (ví
                            dụ: gửi tin nhắn hoặc gọi cho bạn) trong Emso Chat
                            hoặc nhắn tin cho bạn bằng tính năng chat trên Emso.
                            Tìm hiểu thêm về{' '}
                            <strong>
                              những việc sẽ xảy ra khi bạn chặn tin nhắn từ một
                              trang cá nhân
                            </strong>
                            .
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Báo cáo tin nhắn đe dọa</strong>. Lưu ý: Bạn có
                            thể làm theo các{' '}
                            <strong>
                              hướng dẫn riêng biệt này để báo cuộc trò chuyện
                              được mã hóa đầu cuối
                            </strong>
                            .
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Xóa cuộc trò chuyện</strong>. Lưu ý rằng thao
                            tác này không xóa cuộc trò chuyện khỏi danh sách
                            Chat của trang cá nhân kia. Nếu bạn muốn báo cáo
                            cuộc trò chuyện, hãy <strong>chụp ảnh màn hình</strong>{' '}
                            trước khi xóa cuộc trò chuyện đó.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>Chặn trang cá nhân đó trên Emso</strong>. Tìm
                            hiểu thêm về{' '}
                            <strong>
                              những việc sẽ xảy ra khi bạn chặn trang cá nhân
                              của một người nào đó trên Emso
                            </strong>
                            .
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        <strong>Lưu ý</strong>: Bạn cũng có thể báo cáo trang cá
                        nhân Emso của họ nếu cho rằng họ đang sử dụng{' '}
                        <strong>trang cá nhân giả mạo</strong> hoặc{' '}
                        <strong>mạo danh bạn</strong> hay người khác.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Chặn tin nhắn từ một trang cá nhân trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                    Chặn tin nhắn từ một trang cá nhân trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-brands fa-emso-messenger"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Mở cuộc trò chuyện với trang cá nhân mà bạn muốn chặn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở đầu đoạn chat, nhấp vào{' '}
                        <i className="fa-light fa-chevron-down"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chặn tin nhắn và cuộc gọi</strong>, rồi
                        nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tìm hiểu thêm về những việc sẽ xảy ra khi bạn{' '}
                    <strong>chặn tin nhắn từ một trang cá nhân</strong> và{' '}
                    <strong>cách bỏ chặn tin nhắn từ một trang cá nhân</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    <strong>Lưu ý</strong>: Thao tác chặn tin nhắn từ trang cá
                    nhân của ai đó khác với hành động chặn họ trên Emso. Nếu
                    chặn tin nhắn từ một trang cá nhân nhưng không chặn trang cá
                    nhân đó trên Emso, bạn vẫn có thể xem trang cá nhân Emso đó.
                    Tùy theo cài đặt quyền riêng tư của họ, bạn cũng có thể xem
                    thông tin như nội dung trong phần cập nhật trạng thái, bình
                    luận, lượt thích và thẻ của họ trên Emso. Tìm hiểu thêm về{' '}
                    <strong>cách chặn trang cá nhân trên Emso</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child:
              'Tôi nên làm gì nếu bị ai đó bắt nạt, quấy rối hoặc tấn công trên Emso?',
            box_child: (
              <Typography>
                Nếu bạn cảm thấy đang gặp nguy hiểm, hãy liên hệ với chính quyền
                địa phương để được hỗ trợ.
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
                        Chúng tôi rất tiếc nếu bạn có trải nghiệm không tốt trên
                        Emso, và chúng tôi muốn hỗ trợ bạn. Tùy theo mức độ
                        nghiêm trọng của tình huống, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Hủy kết bạn</strong> với trang cá nhân của người
                            này.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Chặn</strong> trang cá nhân này. Hành động này
                            sẽ ngăn trang cá nhân đó thêm bạn làm bạn bè và xem
                            những nội dung bạn chia sẻ trên dòng thời gian.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Báo cáo</strong> người đó hoặc bất kỳ nội dung
                            lạm dụng nào do họ đăng. Nếu nội dung được đăng trên
                            Emso vi phạm <strong>Tiêu chuẩn cộng đồng</strong>,
                            chúng tôi sẽ gỡ nội dung đó.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu ai đó nhắn tin làm phiền bạn trên Emso,{' '}
                        <strong>
                          hãy tìm hiểu thêm về những hành động bạn có thể làm
                        </strong>
                        .
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Phương pháp khác',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách tốt nhất để tránh bị bắt nạt là tìm hiểu và nhận
                        biết cách chấm dứt tình trạng bị bắt nạt. Dưới đây là
                        một số phương pháp:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không tìm mọi cách trả thù đối phương
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Không giữ bí mật về việc bị bắt nạt với người thân,
                            bạn bè. Hãy liên hệ với những người thân, thành viên
                            trong gia đình, cố vấn học tập, bạn bè, những người
                            có thể giúp đỡ bạn để nhận được sự sẻ chia và hỗ
                            trợ.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Thu thập và lưu trữ tài liệu chứng cứ về việc bị bắt
                            nạt. Khi bị bắt nạt, đe dọa bởi bất kì ai, bạn có
                            thể thu thập chứng cứ bằng cách chụp màn hình, lưu
                            trữ các hình ảnh, tin nhắn đe dọa, bắt nạt.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Liên hệ cơ quan chức năng khi tình hình trở nên không
                        thể kiểm soát được.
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
    id: 'fix_message',
    title: 'Nhắn tin',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_message',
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
            title_child: 'Tôi không thể gửi tin nhắn đến bạn bè trên Emso.',
            box_child: (
              <>
                <Typography>
                  Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được
                  trợ giúp về ứng dụng Emso Chat , hãy truy cập{' '}
                  <strong>Trung tâm trợ giúp Emso Chat.</strong>
                </Typography>
                <Typography>
                  Chúng tôi vẫn đang dần triển khai tính năng này nên có thể bạn
                  chưa sử dụng được.
                </Typography>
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
                        Nếu thấy thông báo{' '}
                        <i className="fa-solid fa-triangle-exclamation"></i>{' '}
                        <strong>Không gửi được tin nhắn này</strong> hoặc{' '}
                        <strong>Không thể kết nối với Emso</strong> khi cố gửi
                        tin nhắn, bạn có thể thử các cách sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-solid fa-triangle-exclamation"></i>{' '}
                            bên cạnh tin nhắn không gửi được.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Kiểm tra kết nối Internet. Kiểm tra xem các trang
                            web khác có hoạt động không.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Cập nhật trình duyệt. Bạn nên sử dụng phiên bản mới
                            nhất của một trong số{' '}
                            <strong>những trình duyệt web này</strong>.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn cũng sẽ thấy lỗi trong cuộc trò chuyện nếu bạn{' '}
                        <strong>bị chặn gửi tin nhắn</strong>. Nếu bạn đã hoàn tất
                        các bước nêu trên nhưng vẫn không thể gửi đoạn chat, hãy{' '}
                        <strong>báo cáo sự cố</strong> để chúng tôi biết thêm thông
                        tin về sự cố.Hãy báo cáo sự cố với Chúng tôi để biết
                        thêm thông tin về sự cố và được hỗ trợ khắc phục.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Giới hạn tin nhắn gửi đi trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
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
                        Emso ban hành các giới hạn nhằm ngăn chặn hành vi khiến
                        người khác thấy bị làm phiền hoặc lạm dụng. Những giới
                        hạn này hạn chế tốc độ bạn sử dụng một số tính năng nhất
                        định trên trang. Nếu bị cảnh cáo do gửi tin nhắn với tần
                        suất quá nhanh, bạn cần tạm thời dừng hoạt động này để
                        tránh bị chặn gửi tin nhắn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>Hãy lưu ý những điểm sau:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Hãy lưu ý những điểm sau:</Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Emso tự hào vì đã nỗ lực bảo vệ người dùng khỏi
                            spam, đồng thời không cho phép gửi tin nhắn quảng bá
                            hay quảng cáo sản phẩm, dịch vụ hoặc cơ hội.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Không được phép gửi tin nhắn không mong muốn dưới
                            mọi hình thức.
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
            title_child: 'Bị chặn gửi tin nhắn trên Emso',
            box_child: (
              <Typography>
                Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ
                giúp về ứng dụng Emso Chat, hãy truy cập{' '}
                <strong>Trung tâm trợ giúp Emso Chat.</strong>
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
                        Nếu bạn không thể gửi tin nhắn trên Emso, nguyên nhân có
                        thể là vì:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gần đây, bạn gửi quá nhiều tin nhắn.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Tin nhắn của bạn vi phạm{' '}
                            <strong>Tiêu chuẩn cộng đồng của Emso</strong>.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: <Typography>Lưu ý rằng:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Lệnh chặn này là tạm thời.</Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Bạn cũng có thể tạm thời{' '}
                            <strong>bị chặn gửi lời mời kết bạn</strong>.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Cách đảm bảo bạn có thể gửi tin nhắn trong tương lai:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sau khi lệnh chặn này kết thúc, vui lòng chỉ gửi tin
                            nhắn cho những người và doanh nghiệp mà bạn biết.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Hãy nhớ sử dụng tên gọi thường ngày để người nhận
                            tin nhắn biết là bạn.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Tìm hiểu thêm về chính sách của chúng tôi bằng cách
                            xem lại <strong>Tiêu chuẩn cộng đồng của Emso</strong>.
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
];
