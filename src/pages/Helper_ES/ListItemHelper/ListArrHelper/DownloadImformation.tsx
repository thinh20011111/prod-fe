import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const DownloadImformation = [
  {
    id: 'advertising_action',
    title: 'Quản lý tài khoản',
    title_helper: 'Truy cập & Tải thông tin xuống',
    list_item: [
      {
        id: 'adjust_setting',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Công cụ & Tài nguyên',
        item_child: [
          {
            id: '1',
            title_child: 'Xem thông tin của bạn trên Emso',
            box_child: (
              <>
                <Typography>
                  Nếu có trang cá nhân Emso khác, bạn có thể tải bản sao thông
                  tin trên Emso xuống cho từng trang cá nhân bằng công cụ Tải
                  thông tin của bạn xuống.
                </Typography>
                <Typography>
                  Lưu ý rằng bạn chỉ truy cập được một số thông tin thu thập từ
                  trang cá nhân khác của mình - bao gồm dữ liệu quảng cáo - bằng
                  cách tải xuống thông tin của bạn trên Emso cho trang cá nhân
                  chính (trang cá nhân đầu tiên mà bạn tạo khi đăng ký Emso).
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
                        Với công cụ Truy cập thông tin của bạn, bạn có thể xem
                        dữ liệu cho từng trang cá nhân Emso. Chúng tôi cũng có
                        nhiều công cụ và tài nguyên để bạn xem lại và kiểm soát
                        thông tin của mình trên Emso. Tìm hiểu về sự khác biệt
                        giữa trang cá nhân chính và trang cá nhân Emso bổ sung.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu muốn tải xuống bản sao thông tin của mình
                        trên Emso, bạn có thể tìm hiểu thêm về công cụ Tải thông
                        tin của bạn xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn có thể xem lại thông tin của mình trên Emso (chẳng
                        hạn như hoạt động mới đây) trong phần Thông tin của bạn
                        trên Emso thuộc Cài đặt Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>Xem thông tin của bạn trên Emso</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chuyển sang trang cá nhân mà bạn muốn xem, rồi nhấp
                            vào ảnh đại diện ở trên cùng bên phải Emso.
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
                            Trên menu bên trái, nhấp vào Quyền riêng tư, rồi
                            nhấp vào Thông tin của bạn trên Emso.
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
                            Đi đến thông tin mà bạn muốn xem lại và nhấp vào
                            Xem.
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
                        Các công cụ và nguồn lực này có trong phần Thông tin của
                        bạn trên Emso ở mục cài đặt trang cá nhân.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập thông tin trên trang cá nhân: Bất cứ lúc
                            nào bạn cũng có thể truy cập tóm tắt thông tin trên
                            Emso của mình trong cùng một nơi. Chúng tôi phân
                            loại thông tin này để bạn tìm được điều mình cần.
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
                            Chuyển bản sao thông tin của bạn: Sao chép ảnh,
                            video, bài viết hoặc những thông tin khác của bạn
                            sang dịch vụ khác.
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
                            Tải thông tin của bạn xuống: Tải xuống bản sao thông
                            tin trên Emso của bạn. Bạn có thể tải xuống tất cả
                            các hạng mục thông tin cùng một lúc hoặc chọn hạng
                            mục và khoảng ngày cụ thể mà mình muốn. Tìm hiểu
                            thêm về cách tải xuống thông tin của bạn trên Emso.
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
                            Nhật ký hoạt động: Trong trang cá nhân, nhật ký hoạt
                            động là quá trình hoạt động của trang cá nhân trên
                            Emso. Xem lại và quản lý những nội dung mà bạn chia
                            sẻ, từ bài viết bạn đã bình luận hoặc thích đến ứng
                            dụng đã sử dụng hay mọi nội dung tìm kiếm của bạn.
                            Tìm hiểu thêm về nhật ký hoạt động.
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
                            Hoạt động bên ngoài Emso: Xem hoặc xóa hoạt động
                            khỏi các doanh nghiệp và tổ chức bạn truy cập bên
                            ngoài Emso. Bạn chỉ có thể xem thông tin này khi
                            chuyển sang trang cá nhân chính.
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
                            Quản lý thông tin của bạn: Tìm hiểu cách quản lý
                            thông tin của bạn trên Emso và tìm câu trả lời cho
                            các câu hỏi thường gặp.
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
                            Vô hiệu hóa và xóa: Tạm thời vô hiệu hóa hoặc xóa
                            vĩnh viễn trang cá nhân.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      }
                    ]
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Lưu ý: Bạn có thể tìm hiểu thêm về cách kiểm soát dữ
                        liệu và cài đặt quyền riêng tư trong Lối tắt quyền riêng
                        tư.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tải xuống bản sao thông tin của bạn trên Emso',
            box_child: (
              <>
                <Typography>
                  Nếu có trang cá nhân Emso khác, bạn có thể tải bản sao thông
                  tin trên Emso xuống cho từng trang cá nhân bằng công cụ Tải
                  thông tin của bạn xuống.
                </Typography>
                <Typography>
                  Lưu ý rằng bạn chỉ truy cập được một số thông tin thu thập từ
                  trang cá nhân khác của mình - bao gồm dữ liệu quảng cáo - bằng
                  cách tải xuống thông tin của bạn trên Emso cho trang cá nhân
                  chính (trang cá nhân đầu tiên mà bạn tạo khi đăng ký Emso).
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
                        Tải xuống bản sao dữ liệu của bạn trên Emso đối với
                        trang cá nhân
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
                            Trong cột bên trái, nhấp vào Quyền riêng tư, rồi
                            nhấp vào Thông tin của bạn trên Emso.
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
                            Bên cạnh Tải xuống thông tin trên trang cá nhân,
                            nhấp vào Xem.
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
                            Để thêm hoặc gỡ hạng mục dữ liệu khỏi yêu cầu của
                            bạn, hãy nhấp vào các ô bên phải Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Chọn các mục khác, bao gồm:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Định dạng bản sao mà bạn yêu cầu tải xuống.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Chất lượng ảnh, video và các file phương tiện
                                khác.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Khoảng ngày cụ thể của thông tin. Nếu không chọn
                                khoảng ngày, bạn sẽ yêu cầu tất cả thông tin
                                thuộc các hạng mục mình đã chọn.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            Nhấp vào Yêu cầu tải xuống để xác nhận yêu cầu tải
                            xuống.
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
                        Sau khi bạn tạo yêu cầu tải xuống, yêu cầu này sẽ xuất
                        hiện dưới dạng Đang chờ trong phần Bản sao hiện có của
                        công cụ Tải xuống thông tin của bạn. Chúng tôi có thể
                        mất vài ngày để hoàn tất quá trình chuẩn bị yêu cầu tải
                        xuống của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Sau khi xong, chúng tôi sẽ thông báo cho bạn biết dữ
                        liệu đã sẵn sàng.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tải xuống bản sao dữ liệu bạn đã yêu cầu
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Vào phần Bản sao hiện có trong công cụ Tải thông tin
                            của bạn xuống.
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
                            Nhấp vào Tải xuống và nhập mật khẩu.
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
                        Bạn cũng có thể nhấp vào Hiển thị thêm để xem thông tin
                        về yêu cầu tải xuống của mình, chẳng hạn như định dạng
                        và thời điểm hết hạn.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý: Bạn luôn có thể xem Lối tắt quyền riêng tư để tìm
                        hiểu cách kiểm soát dữ liệu và quyền riêng tư của mình
                        trên Emso. Nếu muốn xem lại hoạt động gần đây trên trang
                        cá nhân Emso hoặc muốn xem lại thông tin trang cá nhân
                        Emso của bạn, hãy sử dụng công cụ Truy cập thông tin của
                        bạn.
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
        id: 'advertising_action1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tôi có câu hỏi khác về dữ liệu của mình',
        item_child: [
          {
            id: '3',
            title_child: 'Thông tin công khai trên Emso là gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bất kỳ ai cũng đều xem được nội dung công khai. Bất kỳ
                        ai tức là bao gồm những người không phải bạn bè của bạn,
                        những người bên ngoài Emso và những người sử dụng file
                        phương tiện khác như bản in, bản phát sóng (ví dụ:
                        truyền hình) và các nền tảng khác trên Internet. Ví dụ:
                        nếu bạn sử dụng các dịch vụ của chúng tôi để đăng bình
                        luận công khai theo thời gian thực lên một chương trình
                        truyền hình, bình luận đó có thể xuất hiện trong chương
                        trình hoặc bất kỳ nơi nào khác trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thông tin nào là công khai?
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Thông tin bạn chia sẻ luôn công khai: Một số thông tin
                        bạn cung cấp cho chúng tôi khi điền vào trang cá nhân sẽ
                        hiển thị công khai, chẳng hạn như độ tuổi, ngôn ngữ và
                        quốc gia. Chúng tôi cũng sử dụng một phần trang cá nhân
                        của bạn - gọi là Trang cá nhân công khai - để kết nối
                        bạn với gia đình và bạn bè. Trang cá nhân công khai bao
                        gồm tên, giới tính, tên người dùng và ID người dùng (số
                        tài khoản), ảnh đại diện và ảnh bìa. Thông tin này cũng
                        công khai. Nhờ đó, chúng tôi kết nối bạn theo một số
                        cách như sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mọi người sẽ nhận ra bạn qua tên, ảnh đại diện và
                            ảnh bìa.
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
                            Chúng tôi mô tả bạn dựa vào giới tính (ví dụ: "Thêm
                            cô ấy làm bạn bè").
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
                            Người khác tìm thấy bạn dễ dàng hơn nhờ mạng lưới
                            quan hệ của bạn (ví dụ: trường học, nơi làm việc).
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
                            Tên người dùng và ID người dùng (ví dụ: số tài
                            khoản) đều có trong URL của trang cá nhân bạn.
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
                            Bạn nhận được nội dung phù hợp với độ tuổi của mình.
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
                            Dựa vào ngôn ngữ và quốc gia, chúng tôi mang đến nội
                            dung và trải nghiệm phù hợp.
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
                        Thông tin bạn chia sẻ công khai: Khi bạn chọn chia sẻ
                        Công khai (ví dụ: khi bạn chọn Công khai trong công cụ
                        chọn lọc đối tượng), nội dung chia sẻ đó sẽ được xem là
                        thông tin công khai. Nếu bạn chia sẻ nội dung nào đó
                        nhưng không thấy bộ chọn đối tượng hoặc phần cài đặt
                        quyền riêng tư khác, thông tin đó cũng công khai. Tìm
                        hiểu thêm về cách chỉnh sửa đối tượng có thể xem thông
                        tin cơ bản trên trang cá nhân Emso của bạn và cách sử
                        dụng bộ chọn đối tượng để kiểm soát việc bạn sẽ chia sẻ
                        với đối tượng nào khi đăng bài lên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Nội dung người khác chia sẻ: Nếu người khác chia sẻ
                        thông tin về bạn, ngay cả khi đó là thông tin bạn chia
                        sẻ với họ nhưng không công khai, họ có thể chọn công
                        khai thông tin đó. Đồng thời, khi bạn bình luận về bài
                        viết công khai của người khác, bình luận của bạn cũng
                        hiển thị công khai.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Bài viết trên Trang Emso hoặc nhóm công khai: Trang Emso
                        và nhóm công khai đều là không gian công khai. Bất kỳ ai
                        thấy được Trang hoặc nhóm này đều có thể thấy bài viết
                        hoặc bình luận của bạn. Nhìn chung, khi bạn đăng nội
                        dung hoặc bình luận lên Trang hoặc nhóm công khai, tin
                        có thể xuất hiện trong Bảng tin cũng như những nơi khác
                        trên hoặc ngoài Emso.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '9',
                label_child: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Lưu ý rằng thông tin công khai có thể:
                  </Typography>
                ),
                item_textChild: [
                  {
                    id: '1',
                    textChild: (
                      <Typography>
                        Liên kết với bạn, ngay cả bên ngoài Emso.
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
                        Hiển thị khi ai đó tìm kiếm trên Emso hoặc trên công cụ
                        tìm kiếm khác.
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
                        Được truy cập bởi các trò chơi, ứng dụng tích hợp với
                        Emso và các trang web mà bạn và bạn bè sử dụng.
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
                        Được truy cập bởi bất kỳ ai sử dụng API của chúng tôi,
                        như API Đồ thị.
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
            title_child:
              'Điều gì sẽ xảy ra với nội dung (bài viết, hình ảnh) mà tôi xóa khỏi Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn chọn xóa nội dung nào đó mình đã chia sẻ trên
                        Emso, bạn sẽ xóa nội dung đó khỏi trang web. Một số nội
                        dung này sẽ bị xóa vĩnh viễn khỏi các máy chủ của chúng
                        tôi; tuy nhiên, một số nội dung chỉ có thể bị xóa khi
                        bạn xóa vĩnh viễn tài khoản của mình.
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
