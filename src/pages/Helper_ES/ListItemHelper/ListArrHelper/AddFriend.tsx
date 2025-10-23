import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AddFriend = [
  {
    id: 'add_friend',
    title: 'Thêm bạn bè',
    title_helper: 'Thêm bạn bè',
    list_item: [
      {
        id: 'add_friend',
        title_item: 'Cách thêm bạn bè',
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
            title_child: 'Tìm và thêm bạn bè trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Tìm và thêm bạn bè trên máy tính:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào thanh tìm kiếm ở trên cùng bên trái trang Emso
                        bất kỳ.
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
                        Nhập tên bạn bè vào thanh tìm kiếm và nhấp vào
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
                        Để gửi lời mời kết bạn đến ai đó, nhấp vào{' '}
                        <strong> Thêm bạn bè </strong> ở đầu trang cá nhân người
                        đó.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Lưu ý: Trong một số trường hợp, có những người mà bạn không
                    thể thực hiện thao tác <strong> Thêm bạn bè </strong> do họ
                    đã cài đặt quyền riêng tư.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Tìm thêm bạn bè
                  </Typography>
                )
              },
              {
                id: 'item_4',
                text: (
                  <Typography>
                    Bạn có thể sử dụng tính năng Những người bạn có thể biết để
                    tìm bạn bè trên Emso. Tính năng Những người bạn có thể biết
                    gợi ý bạn bè dựa trên bạn chung, nhóm Emso chung hoặc mạng
                    lưới quan hệ chung.
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Để tìm và thêm nhiều bạn bè hơn, bạn có thể tải lên danh bạ
                    từ điện thoại di động hoặc tài khoản email của mình.
                  </Typography>
                )
              },
              {
                id: 'item_6',
                text: (
                  <Typography>
                    Nếu bạn gặp sự cố khi thêm bạn bè, hãy tìm hiểu thêm về lý
                    do không thể thêm ai đó làm bạn bè.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Làm cách nào để chấp nhận lời mời kết bạn Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách chấp nhận lời mời kết bạn:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập{' '}
                            <a href="https://emso.vn/friends/requests">
                              https://emso.vn/friends/requests
                            </a>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp chọn <strong> Chấp nhận </strong> bên cạnh yêu
                            cầu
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
            id: '3',
            title_child: 'Làm cách nào để xoá lời mời kết bạn Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn xóa lời mời kết bạn, người gửi lời mời này sẽ
                        không nhận được thông báo về việc này. Nếu bạn chặn một
                        người nào đó, họ sẽ không thể tiếp tục gửi lời mời kết
                        bạn đến bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách xóa lời mời kết bạn:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập{' '}
                            <a href="https://emso.vn/friends/requests">
                              https://emso.vn/friends/requests
                            </a>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong> Xoá </strong>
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
                        Tìm hiểu cách hủy lời mời kết bạn mà bạn đã gửi hoặc hủy
                        kết bạn với ai đó đã là bạn bè của bạn trên Emso.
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
              'Làm cách nào để huỷ lời mời kết bạn đã gửi cho ai đó trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách hủy lời mời kết bạn mà bạn đã gửi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến Lời mời kết bạn đã gửi hoặc tìm kiếm người mà
                            bạn gửi lời mời kết bạn trước đó.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào Lời mời kết bạn đã gửi ở trên cùng bên
                            trái.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Hủy lời mời.</Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Bạn không thể huỷ lời mời kết bạn khi người ta đã
                        chấp nhận
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tôi không thể tìm thấy bạn bè trên Emso',
            box_child: (
              <Typography>
                Nếu bạn đã chặn một người nào đó hoặc họ đã chặn bạn thì bạn sẽ
                không thể tìm kiếm họ trên Emso.
              </Typography>
            ),
            item_title: [
              {
                id: 'item_one',
                text: <Typography>Cách tìm kiếm bạn bè theo tên:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào Tìm kiếm trên Emso trên cung bên trái và nhập
                        tên người bạn muốn tìm, sau đó nhấn Enter.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào mọi người ở menu bên trái
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Bạn có thể chọn để lọc theo tỉnh/thành phố, học vấn,
                        công việc và bạn chung.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tùy thuộc vào bộ lọc đã chọn, bạn có thể phải nhập thêm
                    thông tin về người bạn này. Bạn muốn áp dụng bao nhiêu bộ
                    lọc để tìm kiếm cũng được.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Lưu ý: Khi bạn tìm kiếm bạn bè theo mạng của họ, một số
                    người có thể không hiển thị tùy theo phần cài đặt quyền
                    riêng tư cho phần Giới thiệu trên trang cá nhân của họ.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'push_phonebook1',
        title_item: 'Giới thiệu về bạn bè trên Emso',
        title_child: [
          {
            id: 'push_phonebook1',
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
            id: 'push_phonebook1',
            title_child: 'Tôi nên gửi lời mời kết bạn đến cho ai trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Bạn nên gửi lời mời kết bạn đến những người mà bạn quen biết
                    trong đời thực, chẳng hạn như:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Bạn bè.</Typography>,

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '2',
                    label: <Typography>Gia đình.</Typography>,
                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '3',
                    label: <Typography>Đồng nghiệp.</Typography>,
                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '4',
                    label: <Typography>Bạn cùng lớp.</Typography>,
                    styleList: {
                      listStyleType: 'disc'
                    }
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Nếu không gửi được lời mời kết bạn, có thể bạn đã đạt ngưỡng
                    5.000 bạn bè. Để Bảng feed hiển thị thông tin mới từ những
                    người mà bạn không quen biết (ví dụ: nhà báo, người nổi
                    tiếng, nhân vật chính trị), hãy thử theo dõi họ thay vì gửi
                    lời mời kết bạn.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Lưu ý: Bạn chỉ nên chấp nhận lời mời kết bạn từ những người
                    bạn quen biết. Nếu nhận được lời mời kết bạn không phù hợp
                    hoặc không mong muốn, bạn có thể báo cáo tài khoản hoặc chặn
                    họ.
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
    id: 'friend_suggest',
    title: 'Thêm bạn bè',
    title_helper: 'Những người bạn có thể biết',
    list_item: [
      {
        id: 'add_friend',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          },
          {
            id: '2',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '1',
            title_child: 'Những người bạn có thể biết trên Emso là gì',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Những người bạn có thể biết là danh sách những người mà có
                    thể bạn sẽ muốn kết bạn vì có điểm chung, chẳng hạn như
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Bạn có thể gửi lời mời kết bạn cho bất kỳ ai thuộc danh sách
                    Những người bạn có thể biết bằng cách chọn Thêm bạn bè. Nếu
                    cho rằng gợi ý nào đó không hữu ích, bạn có thể gỡ và giảm
                    tần suất thấy những gợi ý như vậy.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để quản lý các thông tin được sử dụng cho Những người bạn có thể biết?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có nhiều cách khác nhau để kiểm soát thông tin mà tính
                        năng Những người bạn có thể biết sử dụng.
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
                    id: '2',
                    label_child: <Typography>Bạn có thể:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Thay đổi cài đặt quyền riêng tư của danh sách bạn
                              bè.
                            </strong>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      }
                    ]
                  },
                ]
              }
            ]
          },
          {
            id: '3',
            title_child:
              'Tôi có thể xem Những người bạn có thể biết ở đâu trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể sử dụng tính năng Những người bạn có thể biết
                        để xem những người là bạn của bạn bè hoặc có cùng sở
                        thích với bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách xem Những người bạn có thể biết:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào <strong>Bạn bè</strong> ở menu
                            bên trái.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp chọn <strong> Gợi ý</strong>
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
                        Bạn có thể lựa chọn xem trang cá nhân của Những người
                        bạn có thể biết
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
              'Các yếu tố mà tính năng Những người bạn có thể biết trên Emso để đưa ra gợi ý',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    lable_child: (
                      <Typography>
                        Với tính năng Những người bạn có thể biết, bạn sẽ tìm
                        thấy những bạn bè khác trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Các gợi ý kết bạn dựa trên những yếu tố như:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Người có bạn bè chung với bạn
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Người gửi lời mời có thể đã Hủy lời mời kết bạn
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Có thể bạn đã từ chối lời mời kết bạn đó
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Người gửi lời mời có thể đã chặn bạn.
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
                        Để thêm ai đó làm bạn bè từ Những người bạn có thể biết,
                        bạn có thể <strong>gửi lời mời kết bạn</strong>. Bạn có thể
                        <strong> Gỡ gợi ý </strong> mà mình không thích.
                      </Typography>
                    )
                  },
                ]
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Emso sử dụng thông tin của tôi như thế nào để hiển thị gợi ý trong Những người bạn có thể biết',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    lable_child: (
                      <Typography>
                        Tính năng Những người bạn có thể biết hỗ trợ bạn và bạn
                        bè kết nối với những người khác trên Emso. Các gợi ý của
                        tính năng này có thể hiển thị những người mà bạn chưa
                        thấy trên Emso hoặc có thể mới dùng Emso, nhưng có thể
                        bạn muốn thêm họ làm bạn bè.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    lable_child: (
                      <Typography>
                        Tính năng Những người bạn có thể biết gợi ý về bạn của
                        bạn bè, những người có trong mạng lưới quan hệ của bạn
                        hoặc người có điểm chung với bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    lable_child: (
                      <Typography sx={{ fontSize: 25, fontWeight: 600 }}>
                        Emso sử dụng những thông tin nào để hiển thị gợi ý trong
                        Những người bạn có thể biết?
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        1. Những người bạn có thể biết gợi ý người mà bạn có thể
                        thêm làm bạn bè trên Emso. Các gợi ý kết bạn dựa trên
                        những yếu tố như:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Có bạn chung.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Mạng lưới quan hệ (ví dụ: trường học, công việc hoặc
                            tỉnh/thành phố hiện tại) và thông tin trên trang cá
                            nhân.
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
                            Hoạt động trên Emso (ví dụ: tham gia nhóm hoặc được
                            gắn thẻ trong cùng một ảnh hoặc bài viết).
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
                    lable_child: (
                      <Typography>
                        Nếu bạn tải lên danh bạ qua ứng dụng Emso, hãy{' '}
                        <Link>tìm hiểu cách quản lý việc tải danh bạ lên</Link>.
                        Nếu ai đó tải lên danh bạ có số điện thoại di động hoặc
                        địa chỉ email của bạn, hai bạn có thể được gợi ý kết bạn
                        với nhau.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    lable_child: (
                      <Typography>
                        Để biết thêm thông tin, vui lòng xem{' '}
                        <Link>lưu ý về việc tải danh bạ lên</Link> của chúng tôi
                        dành cho những cá nhân chưa phải là người dùng.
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
    id: 'control_friend',
    title: 'Thêm bạn bè',
    title_helper: 'Kiểm soát những người có thể kết bạn và theo dõi bạn',
    list_item: [
      {
        id: 'add_friend',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          },
          {
            id: '2',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để thay đổi việc ai có thể thêm tôi làm bạn bè trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Cách để bạn bè tìm thấy bạn dễ dàng hơn trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sử dụng họ tên mà bạn thường dùng hàng ngày.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nếu mọi người biết bạn bằng tên khác (ví dụ: biệt
                            danh, tên thời con gái), hãy{' '}
                            <Link>thêm tên khác vào tài khoản</Link>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Thêm <Link>thông tin cơ bản</Link> về bạn.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Ai có thể theo dõi tôi trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn trở thành bạn bè với ai đó trên Emso, họ sẽ tự
                        động theo dõi bạn. Bạn cũng có thể cho người không phải
                        là bạn bè theo dõi mình bằng cách chọn{' '}
                        <strong>Công khai</strong> bên cạnh phần cài đặt bài
                        viết.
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
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách quản lý việc ai có thể theo dõi bạn:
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
                            Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi
                            nhấp vào <strong>Cài đặt</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào <strong>Bài viết công khai</strong> ở bên
                            trái.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'auto' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Chọn <strong>Bạn bè</strong> hoặc{' '}
                            <strong>Công khai</strong> bên cạnh{' '}
                            <strong>Ai có thể theo dõi tôi</strong>.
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
                        Tìm hiểu thêm về{' '}
                        <Link>
                          thông tin chúng tôi thu thập và cách chúng tôi dùng
                          thông tin đó trong Chính sách quyền riêng tư
                        </Link>
                        .
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Cài đặt bổ sung
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Bình luận về bài viết công khai:</strong>{' '}
                            Cho phép bạn chọn ai có thể bình luận về bài viết
                            công khai của bạn. Tìm hiểu cách điều chỉnh việc ai
                            có thể thích hoặc bình luận về bài viết công khai
                            của bạn.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Thông báo về bài viết công khai:</strong>{' '}
                            Cho phép bạn chọn liệu bạn có muốn nhận thông báo
                            khi những người không phải là bạn bè bắt đầu theo
                            dõi bạn và chia sẻ, thích hoặc bình luận về bài viết
                            công khai của bạn hay không.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Thông tin cá nhân công khai:</strong> Bạn
                            chọn ai có thể thích hoặc bình luận về các thay đổi
                            trong phần <strong>Giới thiệu</strong> trên trang cá
                            nhân công khai của bạn. Điều này bao gồm thay đổi về
                            ảnh đại diện, video đại diện, ảnh bìa, ảnh đáng chú
                            ý và thông tin mới trên Bảng tin. Tìm hiểu cách điều
                            chỉnh việc ai có thể thích hoặc bình luận về 
                            <strong>thông tin cá nhân công khai của bạn</strong>.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Xem ai đang theo dõi bạn
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn đặt cài đặt quyền riêng tư cho trang cá nhân của
                        mình là Công khai, bạn sẽ thấy danh sách gồm những người
                        theo dõi không phải là bạn bè. Để tìm danh sách này, hãy
                        đi đến trang cá nhân của bạn và nhấp vào 
                        <strong>Bạn bè</strong> bên dưới ảnh bìa rồi nhấp vào
                        Người theo dõi. Nếu không có ai theo dõi, bạn sẽ không
                        thấy lựa chọn này. Bạn sẽ không thấy bạn bè nào trên
                        Emso theo dõi bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu bạn cho những người không phải là bạn bè theo
                        dõi mình, người nào gửi lời mời kết bạn mà bạn bỏ qua
                        hoặc xóa sẽ tự động bắt đầu theo dõi bạn. Nếu không muốn
                        ai đó theo dõi mình, bạn có thể <strong> Chặn</strong> họ bất
                        cứ lúc nào.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                        Theo dõi trên Marketplace
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bất kỳ ai trên Marketplace đều có thể theo
                        dõi bạn nếu bạn 
                        <strong>cho phép theo dõi trên Marketplace</strong>.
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
              'Tôi nhận được thông báo cho biết tôi có lời mời kết bạn, nhưng tôi không nhìn thấy lời mời đó trong tài khoản Emso của mình.',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    lable_child: (
                      <Typography sx={{ fontSize: 10 }}>
                        Tôi nhận được thông báo cho biết tôi có lời mời kết bạn,
                        nhưng tôi không nhìn thấy lời mời đó trong tài khoản
                        Emso của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn nhận được thông báo cho biết bạn có lời mời kết
                        bạn, nhưng bạn không nhìn thấy lời mời đó trong tài
                        khoản Emso của mình:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Có bạn chung</Typography>,
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Người gửi lời mời có thể đã Hủy lời mời kết bạn
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Có thể bạn đã từ chối lời mời kết bạn đó
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Người gửi lời mời có thể đã chặn bạn.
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
                        Để thêm ai đó làm bạn bè từ Những người bạn có thể biết,
                        bạn có thể <strong>gửi lời mời kết bạn</strong>. Bạn có thể{' '}
                        <strong>gỡ gợi ý </strong> mà mình không thích.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu tài khoản của người đó đang hoạt động, bạn có thể
                        hoặc đề nghị họ gửi cho bạn lời mời khác.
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
    id: 'unfriend',
    title: 'Thêm bạn bè',
    title_helper: 'Hủy kết bạn hoặc chặn ai đó',
    list_item: [
      {
        id: 'unfriend',
        title_item: 'Hủy kết bạn',

        item_child: [
          {
            id: '1',
            title_child:
              'Làm thế nào để hủy kết bạn hoặc xóa một người bạn trên Emso?',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách hủy kết bạn với trang cá nhân của một người nào đó:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến trang cá nhân đó bằng cách nhập tên trang cá nhân
                        của họ vào thanh tìm kiếm ở đầu Emso.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Nhấp vào ở đầu trang cá nhân đó.</Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Hủy kết bạn</strong>, rồi chọn{' '}
                        <strong>Xác nhận</strong>.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Lưu ý: Nếu bạn không tìm thấy trang cá nhân mà mình muốn hủy
                    kết bạn,{' '}
                    <Link>có thể trang cá nhân đó đã bị vô hiệu hóa.</Link>
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách hủy kết bạn với trang cá nhân đã bị vô hiệu hóa:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Cách hủy kết bạn với trang cá nhân đã bị vô hiệu hóa:
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bạn bè</strong>.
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
                        Tìm kiếm tên của trang cá nhân đó.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào more, rồi chọn <strong>Huỷ kết bạn</strong>.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  }
                ]
              },
              {
                id: 'item_4',
                text: (
                  <Typography>
                    Trang cá nhân mà bạn hủy kết bạn sẽ không nhận được thông
                    báo. Nếu không muốn một người nào đó xem trang cá nhân của
                    bạn, kết bạn hoặc gửi tin nhắn cho bạn thì bạn có thể{' '}
                    <Link>chặn trang cá nhân của họ</Link>.
                  </Typography>
                )
              },
              {
                id: 'item_5',
                text: (
                  <Typography>
                    Lưu ý: Nếu hủy kết bạn với trang cá nhân của một người nào
                    đó, bạn cũng sẽ bị xóa khỏi danh sách bạn bè của trang cá
                    nhân đó. Nếu muốn kết bạn trở lại với trang cá nhân đó, bạn
                    cần thêm họ làm bạn bè lần nữa.
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'block',
        title_item: 'Chặn',

        item_child: [
          {
            id: 'block',
            title_child: 'Cách chặn trang cá nhân của ai đó trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Khi bạn chặn trang cá nhân của một người nào đó trên Emso,
                    trang cá nhân đó sẽ không thể thực hiện một số thao tác nữa,
                    chẳng hạn như gắn thẻ trang cá nhân của bạn hoặc xem nội
                    dung bạn đăng lên trang cá nhân của bạn.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Nếu có nhiều <strong>trang cá nhân Emso</strong>, bạn cần quản
                    lý riêng việc chặn trên từng trang.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    Khi bạn chặn một trang cá nhân, trang cá nhân đó sẽ không
                    thể:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Xem bài viết từ trang cá nhân mà bạn sử dụng để chặn họ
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
                        Gắn thẻ trang cá nhân mà bạn sử dụng để chặn họ trong
                        bài viết, bình luận hoặc ảnh.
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
                        Mời trang cá nhân mà bạn sử dụng để chặn họ tham gia các
                        sự kiện hoặc nhóm.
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
                        Bắt đầu cuộc trò chuyện với trang cá nhân mà bạn sử dụng
                        để chặn họ.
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
                        Thêm trang cá nhân mà bạn sử dụng để chặn họ làm bạn bè.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  }
                ]
              },
              {
                id: 'item_4',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Chặn trang cá nhân
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Chuyển sang trang cá nhân mà bạn muốn sử dụng.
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
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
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
                        Chọn <strong>Cài đặt & quyền riêng tư</strong>, rồi nhấp
                        vào <strong>Cài đặt</strong>.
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
                        Nhấp vào <strong>Chặn</strong> ở menu bên trái.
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
                        Trong phần <strong>Chặn người dùng</strong>, nhập tên
                        của trang cá nhân mà bạn muốn chặn, rồi nhấp vào{' '}
                        <strong>Chặn</strong>.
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
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Lưu ý
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Khi bạn bỏ chặn trang cá nhân của ai đó, hai người sẽ
                        không tự động kết bạn trở lại. Nếu đã chặn một trang cá
                        nhân rồi bỏ chặn, bạn cần gửi lời mời kết bạn mới đến
                        trang đó.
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
                        Trang cá nhân sẽ không nhận được thông báo khi bạn chặn
                        họ.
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
            id: 'block1',
            title_child: 'Xem những người bạn đã chặn trên Emso',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Bạn có thể xem lại những trang cá nhân mình đã chặn trên
                    Emso trong phần cài đặt.
                  </Typography>
                )
              },

              {
                id: 'item_3',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Xem những trang cá nhân bạn đã chặn
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Chọn Cài đặt và quyền riêng tư</Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở bên trái màn hình, nhấp chọn Chặn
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
                        Trong phần Chặn người dùng, nhấp vào Chỉnh sửa rồi nhấp
                        vào Xem danh sách chặn của bạn để xem danh sách những
                        trang cá nhân mà bạn đã chặn trên Emso. Tại đây, bạn có
                        thể:
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    },
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            <strong>Bỏ chặn trang cá nhân.</strong> Nhấp vào
                            <strong>Bỏ chặn</strong> bên cạnh tên của trang cá
                            nhân bạn muốn bỏ chặn. Tìm hiểu thêm về
                            <strong>cách bỏ chặn trên Emso.</strong>
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            <strong>Chặn trang cá nhân.</strong> Nhập tên trang
                            cá nhân mà bạn muốn chặn, rồi nhấp vào 
                            <strong>Chặn</strong> và chọn
                            <strong>Chặn [tên]</strong> để xác nhận. Tìm hiểu
                            thêm về những việc sẽ xảy ra khi bạn
                            <strong> chặn một trang cá nhân trên Emso.</strong>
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
            id: 'block2',
            title_child:
              'Nội dung bạn có thể nhìn thấy từ trang cá nhân đã chặn',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <>
                    <Typography>
                      Khi sử dụng tính năng chặn, bạn sẽ không thể tìm kiếm hoặc
                      nhìn thấy những nội dung liên quan đến người mà bạn đã
                      chặn trên Nền tảng.
                    </Typography>
                    <Typography>
                      Trong trường hợp bạn muốn nhìn thấy những nội dung mà
                      người bạn đã chăn chia sẻ, bạn cần bỏ chặn người đó
                    </Typography>
                  </>
                )
              }
            ]
          },
          {
            id: 'block_4',
            title_child:
              'Làm thế nào để hủy kết bạn hoặc xóa một người bạn trên Emso?',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Chặn tin nhắn từ một trang cá nhân trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Ở trên cùng bên phải tài khoản Emso của bạn, nhấp vào{' '}
                        <i className="fa-regular fa-message-dots"></i>
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Mở cuộc trò chuyện với trang cá nhân mà bạn muốn chặn.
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
                        Ở đầu đoạn chat, nhấp vào{' '}
                        <i className="fa-regular fa-chevron-down"></i>
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp chọn <strong> Xác nhận </strong> nếu bạn muốn chặn
                        người đó. Nhấp chọn <strong> Hủy </strong> nếu bạn không
                        muốn chặn người đó.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  }
                ]
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Tìm hiểu thêm về những việc sẽ xảy ra khi bạn 
                    <strong> Chặn tin nhắn từ một trang cá nhân</strong> và
                    <strong> Cách bỏ chặn tin nhắn</strong> từ một trang cá nhân.
                  </Typography>
                )
              },
              {
                id: 'item_3',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Thao tác chặn tin nhắn từ trang cá
                    nhân của ai đó khác với hành động chặn họ trên Emso. Nếu
                    chặn tin nhắn từ một trang cá nhân nhưng không chặn trang cá
                    nhân đó trên Emso, bạn vẫn có thể xem trang cá nhân Emso đó.
                    Tùy theo cài đặt quyền riêng tư của họ, bạn cũng có thể xem
                    thông tin như nội dung trong phần cập nhật trạng thái, bình
                    luận, lượt thích và thẻ của họ trên Emso. Tìm hiểu thêm về
                    <strong> Cách chặn trang cá nhân trên Emso.</strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'block_5',
            title_child: 'Bỏ chặn ai đó trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Khi bạn bỏ chặn một trang cá nhân, trang cá nhân đó sẽ có
                    thể xem bài viết trên Emso mà bạn chia sẻ công khai. Trang
                    cá nhân đó sẽ không tự động trở thành bạn bè của bạn trên
                    Emso. Nếu muốn kết bạn với trang cá nhân mà mình đã bỏ chặn,
                    bạn cần<strong> Gửi lời mời kết bạn</strong> cho trang cá nhân
                    đó.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Nếu bỏ chặn một trang cá nhân, bạn
                    sẽ không thể chặn trang cá nhân đó lần nữa trong vòng vài
                    ngày.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Bỏ chặn ai đó trên Emso
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải Emso.
                      </Typography>
                    ),

                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>Chọn Cài đặt và quyền riêng tư</Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Ở cột bên trái màn hình, nhấp chọn{' '}
                        <strong> Chặn</strong>
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Chặn</strong>.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Trong phần <strong>Chặn người dùng</strong>, nhấp vào{' '}
                        <strong>Chỉnh sửa.</strong>
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '6',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Xem danh sách chặn của bạn</strong>.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  },
                  {
                    id: '7',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bỏ chặn</strong> bên cạnh trang cá nhân
                        mà bạn muốn bỏ chặn.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'auto'
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'block2',
        title_item: 'Giảm tương tác',

        item_child: [
          {
            id: 'block2_1',
            title_child:
              'Làm cách nào để giảm tương tác với trang cá nhân của một người nào đó trên Emso?',
            box_child: (
              <Typography>
                <strong> Giảm tương tác</strong> với một trang cá nhân trên Emso mà
                bạn muốn ẩn bớt.
              </Typography>
            ),
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể giảm tương tác với trang cá nhân của một
                        người nào đó trên Emso khi thay đổi tình trạng mối quan
                        hệ thành độc thân, đã ly hôn hoặc để trống. Bạn cũng có
                        thể
                        <strong>
                          Giảm tương tác với trang cá nhân của bạn bè trên Emso.
                        </strong>
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Khi giảm tương tác, bạn có thể:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Ẩn bớt nội dung từ trang cá nhân của một người nào
                              đó:
                            </strong>{' '}
                            Giới hạn nơi bạn thấy trang cá nhân của một người
                            nào đó trên Emso. Nếu bạn ẩn bớt nội dung của họ,
                            các bài viết của họ và các bài viết mà họ được gắn
                            thẻ sẽ không xuất hiện trong Bảng tin của bạn, đồng
                            thời bạn sẽ không thấy gợi ý nhắn tin cho họ hoặc
                            gắn thẻ họ trong ảnh nữa. Để thấy bài viết của họ
                            như trước, bạn có thể theo dõi họ.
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
                              Hạn chế khả năng của một trang cá nhân trong việc
                              xem bài viết của bạn và bài viết mà bạn được gắn
                              thẻ:
                            </strong>{' '}
                            Ẩn bài viết đối với trang cá nhân mà bạn muốn giảm
                            tương tác. Họ sẽ được thêm vào Danh sách hạn chế và
                            chỉ nhìn thấy bài viết mà bạn gắn thẻ họ hoặc chia
                            sẻ công khai.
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
                              Chỉnh sửa ai có thể xem bài viết trước đây:
                            </strong>
                            Giới hạn đối tượng xem bài viết gồm ảnh, trạng thái
                            mới, video và nội dung khác. Bạn có thể giới hạn các
                            bài viết mình được gắn thẻ hoặc bài viết bạn gắn thẻ
                            người khác bằng cách thay đổi cài đặt quyền riêng tư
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
                        Chỉ những trang cá nhân được gắn thẻ mới có thể xem các
                        bài viết này. Những bài viết này sẽ không xuất hiện trên
                        dòng thời gian của bạn nữa nhưng vẫn xuất hiện trên dòng
                        thời gian của trang cá nhân khác và kết quả tìm kiếm,
                        trừ khi trang cá nhân đăng bài viết gỡ nội dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn cũng sẽ bị gỡ vai trò người đóng góp trong mọi album
                        chung với trang cá nhân mà bạn muốn giảm tương tác.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Nếu muốn tìm cách khác để giảm tương tác với một người
                        nào đó, bạn có thể <strong>Thay đổi ảnh đại diện</strong>{' '}
                        hoặc <strong>lưu trữ chuỗi tin nhắn</strong> với trang cá
                        nhân đó.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bạn có thể <strong>Chặn</strong> hoặc
                        <strong> Hủy kết bạn</strong> với trang cá nhân của một người
                        nào đó trên Emso bất cứ lúc nào.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: 'block2_2',
            title_child:
              'Tôi có thể giới hạn những ai xem được bài viết trước đây của mình trên Emso không?',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Bạn có thể chỉnh sửa việc ai xem được bài viết trước đây của
                    mình khi bạn <strong>giảm tương tác với người nào đó.</strong>
                  </Typography>
                )
              },

              {
                id: 'item_2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Giới hạn bài viết mà ai đó có thể xem
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập<strong> Bạn bè</strong>.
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
                        Chọn người mà bạn muốn ẩn bớt nội dung về họ.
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
                        Bên dưới phần{' '}
                        <strong>Chỉnh sửa người có thể xem bài viết cũ</strong>,
                        chọn mục phù hợp với tùy chọn của bạn nhất.
                      </Typography>
                    ),
                    styleList: {
                      listStyleType: 'disc'
                    }
                  }
                ]
              }
            ],
            item_textBold: [
              {
                id: '2',
                text_bold: 'Giới hạn bài viết',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể chọn giữ nguyên tất cả bài viết, chỉnh sửa
                        từng bài viết hoặc chỉnh sửa tất cả bài viết của bạn và
                        bài viết mà bạn được gắn thẻ.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Giữ nguyên tất cả bài viết:</strong> Không
                            thay đổi bất kỳ bài viết nào. Bạn vẫn thấy người mà
                            bạn muốn ẩn bớt nội dung về họ trong bài viết trước
                            đây của bạn.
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
                            <strong>Chỉnh sửa từng bài viết:</strong> Chỉnh sửa
                            lần lượt từng bài viết trên 
                            Trang của mình. Bạn có thể bỏ
                            gắn thẻ chính mình trong bài viết của người khác và
                            thay đổi cài đặt quyền riêng tư cho bài viết của
                            bạn.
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
                              Chỉnh sửa tất cả bài viết của tôi và bài viết mà
                              tôi được gắn thẻ.
                            </strong>
                            Việc chọn chỉnh sửa tất cả bài viết sẽ tự động:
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
                                Thay đổi cài đặt quyền riêng tư cho bất kỳ bài
                                viết nào của bạn có gắn thẻ người mà bạn giảm
                                tương tác.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Gỡ thẻ về bạn khỏi bài viết bất kỳ mà người bạn
                                giảm tương tác đã gắn thẻ bạn.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Gỡ thẻ về bạn khỏi mọi bài viết do người khác
                                đăng và có gắn thẻ cả bạn và người mà bạn giảm
                                tương tác.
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
                        Lưu ý rằng nếu chọn chỉnh sửa tất cả bài viết và bài
                        viết mà bạn được gắn thẻ, có thể bạn sẽ khó tìm thấy các
                        bài viết đó sau này.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: 'block2_3',
            title_child:
              'Mối quan hệ tình cảm của tôi đã kết thúc. Tôi có thể làm gì trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu mối quan hệ tình cảm của bạn đã kết thúc, bạn có thể
                        thực hiện một số việc hữu ích cho chính mình trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Thay đổi lượng thông tin nhìn thấy từ người yêu
                              cũ.
                            </strong>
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
                            <strong>Thay đổi ảnh đại diện của bạn.</strong>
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
                            <strong>Lưu trữ chuỗi tin nhắn.</strong>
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
                            <strong>Tắt chia sẻ lưu bút</strong> với người yêu cũ.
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
                            <strong>Đổi mật khẩu.</strong>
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
                            <strong>Lưu trữ chuỗi tin nhắn.</strong>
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
                            <strong>Bật phê duyệt thẻ</strong> đối với bài viết và
                            ảnh mà bạn được gắn thẻ.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            <strong>Chặn</strong> hoặc <strong>hủy kết bạn</strong> với
                            người yêu cũ.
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
                        Quan tâm đến cảm xúc của bản thân là một phần quan trọng
                        để vượt qua đổ vỡ. Chúng tôi đã làm việc với các chuyên
                        gia về mối quan hệ và các nhà tâm lý học lâm sàng. Họ đã
                        đưa ra một số bí quyết:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Liên hệ với những người mà bạn tin tưởng để được
                              hỗ trợ.
                            </strong>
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
                            Chăm sóc bản thân, nhận ra điều mình thực sự cần và
                            nghỉ ngơi thật nhiều.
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
                            Luôn tích cực, cả về thể chất lẫn tinh thần.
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
                            Thử làm điều gì đó mà bạn luôn muốn làm hoặc đi chơi
                            cùng bạn bè.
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
                        Nếu bạn cảm thấy mình đang gặp nguy hiểm, hãy liên hệ
                        với chính quyền địa phương. Nếu ai đó quấy rối bạn trên
                        Emso, hãy <strong>báo cáo</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về
                        <strong>cách giữ an toàn trên Emso.</strong>
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: 'block2_4',
            title_child:
              'Ai có thể thấy khi tôi thay đổi tình trạng mối quan hệ của tôi trên Emso?',

            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Nếu bạn <strong>thay đổi tình trạng mối quan hệ</strong> thành{' '}
                    <strong>Độc thân, Đã ly hôn</strong> hoặc gỡ hoàn toàn mục
                    này thì dòng thời gian hoặc Bảng feed sẽ không hiển thị gì.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Khi bạn thay đổi tình trạng mối quan hệ thành{' '}
                    <strong>Đang hẹn hò</strong>, bất kỳ ai xem được tình trạng
                    mối quan hệ của bạn cũng có thể thấy nội dung này trên Bảng
                    feed và dòng thời gian của bạn. Bạn có thể thay đổi{' '}
                    <strong>cài đặt quyền riêng tư</strong> của mình để kiểm soát ai
                    có thể thấy tình trạng đó.
                  </Typography>
                )
              }
            ]
          },
          {
            id: 'block2_5',
            title_child:
              'Làm cách nào để ngăn ai đó liên hệ với tôi trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu ai đó làm phiền bạn trên Emso, tốt hơn hết là hãy
                        chặn họ. Tìm hiểu thêm về cách chặn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Những cách khác để giới hạn khả năng họ liên hệ với bạn
                        bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Hủy kết bạn với họ</strong>. Chỉ bạn bè mới có
                            thể đăng lên dòng thời gian của bạn. Bạn cũng có thể{' '}
                            <strong>thay đổi cài đặt</strong> để ngăn ai đó đăng lên
                            dòng thời gian của bạn.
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
                            <strong>Chặn tin nhắn của họ</strong>. Khi bạn chặn tin
                            nhắn của ai đó, họ sẽ không thể liên hệ với bạn (ví
                            dụ: gửi tin nhắn, gọi cho bạn) trong Emso Chat hoặc
                            chat trên Emso được nữa.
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
      }
    ]
  }
];
