import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const ControlObject = [
  {
    id: 'control_object',
    title: 'Quyền riêng tư của bạn',
    title_helper:
      'Kiểm soát đối tượng có thể xem nội dung bạn chia sẻ trên Emso',
    list_item: [
      {
        id: 'post_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cài đặt quyền riêng tư và kiểm tra quyền riêng tư',
        item_child: [
          {
            id: '1',
            title_child: 'Điều chỉnh cài đặt quyền riêng tư trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể xem và điều chỉnh cài đặt quyền riêng tư bất
                        cứ lúc nào.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Điều chỉnh cài đặt quyền riêng tư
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
                            Nhấp vào Quyền riêng tư ở cột bên trái.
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
                        Đối với những nội dung khác mà bạn chia sẻ trên Emso,
                        bạn có thể chọn đối tượng trước khi chia sẻ. Tìm hiểu
                        thêm về công cụ và cài đặt quyền riêng tư cơ bản trên
                        Emso.
                      </Typography>
                    )
                  },

                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Xem lại và quản lý thông tin của bạn trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xem lại chính sách quyền riêng tư của Emso và quản
                            lý phần cài đặt quyền riêng tư của bạn tại Trung tâm
                            quyền riêng tư.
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
                            Cập nhật Tùy chọn Bảng feed để xem thêm nhiều nội
                            dung mà bạn quan tâm.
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
                            Tùy chỉnh Tùy chọn quảng cáo để xem quảng cáo phù
                            hợp với bạn hơn. Tại đây, bạn có thể cập nhật phần
                            cài đặt quảng cáo để kiểm soát những điều như chúng
                            tôi có hiển thị quảng cáo dựa trên việc bạn dùng ứng
                            dụng và trang web bên ngoài Emso hay không.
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
                            Bạn cũng có thể ẩn quảng cáo nào không hấp dẫn hay
                            không hữu ích với mình hoặc xem xét lý do bạn nhìn
                            thấy một quảng cáo nào đó.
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
                            Đi đến Kiểm tra quyền riêng tư để đảm bảo bạn chia
                            sẻ thông tin với đúng người mà mình muốn.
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
                            Xem lại chính sách quyền riêng tư của Emso và quản
                            lý phần cài đặt quyền riêng tư của bạn tại Trung tâm
                            quyền riêng tư.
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
                            Vào phần Truy cập thông tin của bạn để xem và quản
                            lý thông tin của mình trên Emso hoặc tải xuống thông
                            tin của bạn trên Emso để xem lại.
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
            title_child: 'Kiểm tra quyền riêng tư trên Emso',
            box_child: (
              <Typography>
                Bạn chỉ quản lý được một số tùy chọn cài đặt trong tính năng
                Kiểm tra quyền riêng tư trên trang cá nhân chính (trang cá nhân
                đầu tiên mà bạn tạo khi đăng ký Emso). Vui lòng chuyển sang
                trang cá nhân chính để sử dụng tính năng Kiểm tra quyền riêng
                tư.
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
                        Tính năng Kiểm tra quyền riêng tư hướng dẫn bạn một số
                        cài đặt quyền bảo mật và riêng tư. Theo đó, bạn có thể
                        xem lại lựa chọn của mình để đảm bảo chia sẻ với đúng
                        người mình muốn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách khác để quản lý quyền riêng tư
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chọn đối tượng cho bài viết của bạn.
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
                            Thay đổi đối tượng cho bài viết trước đây của bạn.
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
                            Chỉnh sửa thông tin cơ bản trên trang cá nhân của
                            bạn và chọn ai có thể xem thông tin này.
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
                    id: '2',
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
                    id: '3',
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
                    id: '4',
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
                  },
                  {
                    id: '5',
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
                            Hiển thị khi ai đó tìm kiếm trên Emso hoặc trên công
                            cụ tìm kiếm khác.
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
                            Được truy cập bởi các trò chơi, ứng dụng tích hợp
                            với Emso và các trang web mà bạn và bạn bè sử dụng.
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
                            Được truy cập bởi bất kỳ ai sử dụng API của chúng
                            tôi, như API Đồ thị.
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
        id: 'post_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Những ai có thể xem nội dung bạn đăng',
        item_child: [
          {
            id: '4',
            title_child:
              'Chọn những người có thể nhìn thấy bài viết của bạn trên Emso',
            box_child: (
              <Typography>
                Nếu bạn có trang cá nhân Emso bổ sung, đối tượng mà bạn chọn
                chia sẻ nội dung trên một trang cá nhân sẽ không ảnh hưởng đến
                các trang cá nhân khác.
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
                        Để chọn đối tượng xem được bài viết của bạn trên Emso,
                        hãy sử dụng bộ chọn đối tượng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm thấy bộ chọn đối tượng ở hầu hết những
                        nơi bạn chia sẻ nội dung trên Emso, chẳng hạn như bài
                        viết, ảnh và cho một số thông tin trên trang cá nhân.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chọn đối tượng bạn muốn chia sẻ nội dung:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Ở đầu Bảng feed hoặc trang cá nhân, nhấp vào ô văn
                            bản bên cạnh ảnh đại diện của bạn. Tại đây, bạn có
                            thể đăng trạng thái mới, ảnh, video hoặc check in sự
                            kiện.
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
                            Bên dưới tên bạn, nhấp vào công cụ chọn lọc đối
                            tượng (ví dụ: Bạn bè).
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
                            Nhấp vào đối tượng mà bạn muốn cho xem nội dung (ví
                            dụ: Bạn bè, Công khai hoặc Chỉ mình tôi). Tìm hiểu
                            thêm về đối tượng bạn có thể chọn trên Emso.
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
                        Công cụ chọn lọc đối tượng cũng xuất hiện cho những nội
                        dung bạn từng chia sẻ. Vì vậy, bạn có thể biết bạn đã
                        chia sẻ từng bài viết của mình với ai. Sau khi chia sẻ
                        bài viết, bạn có thể thay đổi người được chia sẻ.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Khi chia sẻ trên Emso, hãy lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu chọn đối tượng mới cho bài viết của mình, bạn sẽ
                            chỉ thay đổi đối tượng cho bài viết đó. Khi bạn đăng
                            nội dung tiếp theo, đối tượng sẽ trở về chế độ mặc
                            định mà bạn đã chọn trong cài đặt quyền riêng tư của
                            mình. Tìm hiểu cách đặt đối tượng mặc định.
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
                            Khi bạn thay đổi đối tượng trên một thiết bị, mọi
                            thiết bị đều sẽ cập nhật tương tự. Ví dụ: nếu bạn
                            thay đổi đối tượng xem bài viết trên máy tính, đối
                            tượng xem bài viết trên ứng dụng cũng sẽ thay đổi
                            theo.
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
                            Một số nội dung mà bạn chia sẻ trên Emso sẽ luôn ở
                            chế độ công khai. Ví dụ: khi bạn đăng hoặc bình luận
                            trong nhóm công khai, bài viết hoặc bình luận của
                            bạn cũng sẽ công khai và bất kỳ ai cũng có thể xem
                            được. Tìm hiểu thêm về thông tin công khai trên
                            Emso.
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
                            Khi bạn tạo thước phim hoặc thêm vào tin, các lựa
                            chọn đối tượng khác nhau sẽ được áp dụng. Tìm hiểu
                            thêm về cách thay đổi đối tượng của thước phim hoặc
                            quyền riêng tư riêng tư của tin.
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
                            Bài viết của bạn sẽ hiển thị trên Bảng feed, trang
                            cá nhân và trong kết quả tìm kiếm.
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
                            Khi bạn đăng lên trang cá nhân của người khác, người
                            đó sẽ có quyền kiểm soát ai được xem bài viết của
                            bạn.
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
                            Đối tượng xem bài viết của bạn cũng có thể thấy nội
                            dung trên Sản phẩm của Meta.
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
                            Nếu bạn gắn thẻ ai đó trong bài viết, bạn bè của họ
                            cũng có thể xem bài viết này.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Nếu khóa trang cá nhân, bạn sẽ có ít sự lựa chọn hơn
                            khi muốn chia sẻ.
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
                        Những cách khác để quản lý đối tượng xem nội dung của
                        bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xem lại và cập nhật cài đặt quyền riêng tư cho trang
                            cá nhân của bạn.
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
                            Giới hạn đối tượng có thể xem các bài viết cũ của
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
                            Đi đến Nhật ký hoạt động để xem lại bài viết và nội
                            dung bạn được gắn thẻ.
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
                            Đi đến phần Cài đặt trang cá nhân và gắn thẻ để quản
                            lý các tùy chọn như là những ai có thể xem nội dung
                            người khác đăng trên trang cá nhân của bạn, cũng như
                            xét duyệt ai có thể xem nội dung mà bạn được gắn
                            thẻ.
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
                            Chỉnh sửa thông tin cơ bản trên trang cá nhân Emso
                            và chọn những ai có thể xem thông tin này.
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
              'Ai có thể thích hoặc bình luận về nội dung tôi đăng trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi đăng nội dung nào đó lên Emso, bạn có thể sử dụng bộ
                        chọn đối tượng để chọn người có thể thích hoặc bình luận
                        về nội dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn tạo bài viết công khai, theo mặc định, mọi người
                        đều có thể thích hoặc bình luận, ngay cả những người
                        không theo dõi bạn. Tuy nhiên, bạn có thể vào phần cài
                        đặt người theo dõi để thay đổi ai có thể thích hoặc bình
                        luận về bài viết công khai của mình.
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
              'Những người có thể nhìn thấy bài viết của bạn trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi ai đó nhấp vào Chia sẻ bên dưới bài viết của bạn, họ
                        không thể chia sẻ ảnh, video hoặc nội dung cập nhật
                        trạng thái của bạn qua Emso với những người không có
                        trong danh sách đối tượng mà bạn ban đầu chọn chia sẻ.
                        Chỉ những người nhìn thấy các bài viết này khi bạn tạo
                        lần đầu mới có thể nhìn thấy bài viết khi ai đó nhấp vào
                        Chia sẻ. Sử dụng bộ chọn đối tượng để điều chỉnh đối
                        tượng mà bạn chia sẻ bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Khi một người bạn chia sẻ liên kết do bạn đăng,
                        họ có thể chia sẻ liên kết đó với đối tượng rộng hơn so
                        với đối tượng bạn chia sẻ ban đầu. Lưu ý rằng họ không
                        thể chia sẻ bất kỳ văn bản nào bạn thêm vào bài viết
                        này.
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
              'Ai có thể nhìn thấy bài viết của tôi khi tôi sử dụng hashtag?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn thêm hashtag vào bài viết của mình, những người
                        được bạn chia sẻ bài viết này cũng có thể xem bài viết
                        trong bảng tin của hashtag đó. Ví dụ: nếu bạn chia sẻ
                        một bài viết có hashtag với đối tượng Bạn bè, những
                        người mà bạn kết bạn có thể xem bài viết của bạn trong
                        bảng tin của hashtag đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn sử dụng hashtag trong bài viết mà bạn chia sẻ
                        với đối tượng Công khai, đồng thời cho phép mọi người
                        theo dõi bạn, bài viết này sẽ xuất hiện trên trang cá
                        nhân công khai của bạn và trong bảng tin của hashtag đó.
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
        id: 'post_group2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Dòng thời gian của bạn',
        item_child: [
          {
            id: '9',
            title_child: 'Những người xem trang cá nhân Emso của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Emso không hỗ trợ mọi người theo dõi xem ai đã xem trang
                        cá nhân của họ. Các ứng dụng bên thứ ba cũng không thể
                        cung cấp tính năng này. Nếu bạn gặp ứng dụng tự nhận là
                        có khả năng này, vui lòng báo cáo ứng dụng đó.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Mọi người có thể xem tin nhắn riêng tư trên dòng thời gian của tôi không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Không. Tin nhắn riêng tư chỉ xuất hiện trong Hộp thư
                        trên EMSO hoặc trên ứng dụng EMSO chat. Hãy tìm hiểu
                        thêm về nội dung mọi người có thể xem trên dòng thời
                        gian của bạn.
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
              'Chọn những người có thể xem bài viết trước của bạn trên Emso',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi chia sẻ nội dung lên trang cá nhân của mình, bạn có
                        thể sử dụng công cụ chọn lọc đối tượng để chọn chia sẻ
                        với những ai. Nếu muốn thay đổi đối tượng xem được nội
                        dung bạn đã đăng, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chọn đối tượng mới cho một trong các bài viết cũ của
                            bạn.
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
                            Cùng một lúc thay đổi đối tượng cho tất cả các bài
                            viết cũ thành Bạn bè bằng tính năng Giới hạn bài
                            viết cũ.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chọn đối tượng mới cho một trong các bài viết cũ của bạn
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
                            Cuộn xuống bài viết mà bạn muốn chỉnh sửa.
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
                            Nhấp vào bộ chọn đối tượng bên cạnh ngày hoặc giờ
                            trên bài viết. Biểu tượng này sẽ thay đổi tùy theo
                            cài đặt đối tượng hiện tại.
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
                            Chọn đối tượng có thể xem bài viết trong số các lựa
                            chọn hiển thị (ví dụ: Công khai, Bạn bè, Chỉ mình
                            tôi).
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
                text_bold:
                  'Thay đổi cùng lúc đối tượng xem được tất cả các bài viết cũ của bạn',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu muốn giới hạn đối tượng của tất cả các bài viết cũ
                        cùng một lúc, bạn có thể Giới hạn bài viết cũ trong phần
                        cài đặt tài khoản. Khi đó, tất cả các bài viết cũ đã
                        hiển thị với nhiều người chứ không chỉ bạn bè (ví dụ:
                        bài viết chia sẻ Công khai) sẽ chuyển sang chỉ hiển thị
                        với Bạn bè.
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
                            Ở cột bên trái, nhấp vào Quyền riêng tư.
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
                            Bên cạnh Giới hạn đối tượng cho các bài viết bạn đã
                            chia sẻ với bạn của bạn bè hoặc chia sẻ công khai?,
                            nhấp vào Giới hạn bài viết cũ.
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
                            Nhấp vào Giới hạn bài viết cũ, rồi nhấp vào Giới hạn
                            bài viết cũ để xác nhận.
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
                        Khi bạn Giới hạn bài viết cũ để thay đổi đối tượng của
                        tất cả các bài viết cũ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi Giới hạn bài viết cũ, bạn sẽ thay đổi đối tượng
                            của tất cả các bài viết cũ thành Bạn bè. Nếu muốn
                            đổi lại đối tượng như cũ cho các bài viết, bạn cần
                            thay đổi đối tượng của từng bài viết. Không thể đảo
                            ngược việc giới hạn đối tượng của các bài viết cũ
                            bằng một lần nhấp.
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
                            Nếu bạn đã chia sẻ bài viết cũ với đối tượng tùy
                            chỉnh như Bạn bè ngoại trừ người quen hoặc Bạn thân,
                            việc Giới hạn bài viết cũ sẽ không thay đổi đối
                            tượng cho những bài viết đó.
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
                            Nếu bạn gắn thẻ ai đó vào bài viết, đối tượng của
                            bài viết vẫn bao gồm người mà bạn gắn thẻ và những
                            người mà người được gắn thẻ đó thêm vào bài viết.
                            Tìm hiểu thêm về cách thay đổi đối tượng của bài
                            viết thành chỉ bạn bè khi bạn gắn thẻ ai đó. Bạn
                            cũng có thể gỡ thẻ.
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
                            Tính năng Giới hạn bài viết cũ chỉ kiểm soát đối
                            tượng của bài viết bạn đã chia sẻ. Nếu bạn được gắn
                            thẻ trong bài viết của người khác, họ sẽ kiểm soát
                            đối tượng cho bài viết của mình.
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
                            Khi bạn chia sẻ nội dung lên trang cá nhân của người
                            khác, họ sẽ kiểm soát đối tượng của bài viết đó.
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
            id: '12',
            title_child:
              'Kiểm soát đối tượng có thể xem bài viết trên dòng thời gian Emso của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chọn đối tượng cho nội dung do bạn bè chia sẻ lên trang
                        cá nhân của bạn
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
                            Nhấp vào Trang cá nhân và gắn thẻ ở cột bên trái.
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
                            Bên cạnh cài đặt Ai có thể xem nội dung mà người
                            khác đăng lên trang cá nhân của bạn?, nhấp vào Chỉnh
                            sửa ở bên phải.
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
                            Chọn đối tượng (ví dụ: Bạn bè) trong menu thả xuống.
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
                        Lưu ý: Bài viết trên trang cá nhân có thể hiển thị ở
                        những nơi khác trên Emso - như Bảng feed và phần Tìm
                        kiếm - với những người thuộc đối tượng mà bài viết đó
                        chia sẻ (ví dụ: bạn bè, công khai, tùy chỉnh).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Xem cài đặt Trang cá nhân và gắn thẻ của bạn.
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
    id: 'manage_content_share',
    title: 'Quyền riêng tư của bạn',
    title_helper: 'Quản lý nội dung bạn đã chia sẻ',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Nhật ký hoạt động cho phép bạn xem lại và quản lý nội dung bạn
                đã chia sẻ trên Emso. Theo mặc định, nhật ký này hiển thị hoạt
                động của bạn trong năm hiện tại, bắt đầu từ hoạt động gần đây
                nhất.
              </Typography>
            )
          },
          {
            id: '2',
            child_text: (
              <Typography>
                Lưu ý rằng chỉ bạn mới có thể xem nhật ký hoạt động của mình
                nhưng các tin trong nhật ký hoạt động có thể xuất hiện ở những
                nơi khác trên Emso, chẳng hạn như trên Dòng thời gian của bạn,
                trong phần tìm kiếm hoặc trong Bảng tin của bạn bè.
              </Typography>
            )
          },
          {
            id: '3',
            child_text: (
              <Typography>
                Tìm hiểu thêm về việc chia sẻ và quản lý bài viết trên Dòng thời
                gian của bạn.
              </Typography>
            )
          }
        ],
        title_item: 'Cách sử dụng nhật ký hoạt động',
        item_child: [
          {
            id: '1',
            title_child: 'Tìm nhật ký hoạt động trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Với nhật ký hoạt động, bạn có thể xem lại và quản lý
                        những gì mình chia sẻ trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem nhật ký hoạt động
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Nhật ký
                            hoạt động.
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
                            Từ đây, bạn có thể lọc theo Ngày hoặc xem lại Loại
                            hoạt động như:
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
                                Bài viết của bạn để xem lại ảnh, video, văn bản
                                và cập nhật trạng thái bạn đã chia sẻ trên Emso.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Hoạt động có gắn thẻ bạn để xem lại các nội dung
                                như bài viết, ảnh và bình luận có gắn thẻ bạn.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Lượt tương tác để xem lại các nội dung như lượt
                                thích, cảm xúc và bình luận.
                              </Typography>
                            )
                          },
                          {
                            id: '4',
                            listChildText: (
                              <Typography>
                                Nhóm và Sự kiện để xem lại hoạt động nhóm của
                                bạn và sự kiện bạn đã tạo.
                              </Typography>
                            )
                          },
                          {
                            id: '5',
                            listChildText: (
                              <Typography>
                                Thông tin trên trang cá nhân để xem lại các nội
                                dung như số điện thoại và địa chỉ email của bạn.
                              </Typography>
                            )
                          },
                          {
                            id: '6',
                            listChildText: (
                              <Typography>
                                Kết nối để xem lại bạn bè, lượt thích Trang và
                                các mối quan hệ.
                              </Typography>
                            )
                          },
                          {
                            id: '7',
                            listChildText: (
                              <Typography>
                                Hành động đã ghi lại và hoạt động khác để xem
                                lại thiết bị, thông tin đăng nhập và video bạn
                                đã xem.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Chỉ bạn mới xem được nhật ký hoạt động của mình.
                        Tuy nhiên, các bài viết và nội dung khác trong nhật ký
                        hoạt động của bạn có thể xuất hiện ở những nơi khác trên
                        Emso, chẳng hạn như trên trang cá nhân của bạn, trong
                        phần Tìm kiếm hoặc Bảng feed của bạn bè.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về cách sử dụng nhật ký hoạt động cho mục
                        đích quản lý những gì bạn chia sẻ.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Nhật ký hoạt động của tôi trên Emso có những nội dung gì?',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhật ký hoạt động là gì?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhật ký hoạt động là nơi bạn có thể quản lý và xem lại
                        hoạt động của mình trên Emso của mình. Bạn có thể cuộn
                        qua nội dung của mình hoặc lọc nội dung theo hạng mục để
                        xem lại những nội dung cụ thể như bài viết, bài viết bạn
                        được gắn thẻ, ảnh và video, lời mời kết bạn và sự kiện
                        của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Chỉ bạn mới xem được nhật ký hoạt động của mình.
                        Tuy nhiên, các bài viết và nội dung khác trong nhật ký
                        hoạt động có thể xuất hiện ở những nơi khác trên Emso,
                        chẳng hạn như trên dòng thời gian của bạn, trong phần
                        Tìm kiếm hoặc Bảng feed của bạn bè.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nhật ký hoạt động có những nội dung gì?
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Trong nhật ký hoạt động, bạn sẽ tìm thấy nhiều hạng mục
                        về hoạt động trên Emso của mình, được sắp xếp theo ngày
                        bạn thêm hoạt động vào Emso (bắt đầu với hoạt động gần
                        đây nhất). Lưu ý rằng điều này có nghĩa là khi bạn thêm
                        sự kiện trong đời vào trang cá nhân của mình, sự kiện đó
                        sẽ hiển thị trong nhật ký hoạt động vào ngày thêm thay
                        vì ngày diễn ra sự kiện.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Các hạng mục về thông tin của bạn trong nhật ký hoạt
                        động bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bài viết của bạn để xem lại ảnh, video, văn bản và
                            cập nhật trạng thái bạn đã chia sẻ trên Emso.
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
                            Hoạt động có gắn thẻ bạn để xem lại các nội dung như
                            bài viết, ảnh và bình luận có gắn thẻ bạn.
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
                            Tương tác để xem lại lượt thích, cảm xúc và bình
                            luận.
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
                            Nhóm và Sự kiện để xem lại hoạt động nhóm của bạn và
                            sự kiện bạn đã tạo.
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
                            Thông tin trên trang cá nhân để xem lại các nội dung
                            như số điện thoại và địa chỉ email của bạn.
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
                            Quan hệ kết nối để xem lại các nội dung như bạn bè,
                            lượt thích Trang và các mối quan hệ.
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
                            Hành động đã ghi lại và hoạt động khác để xem lại
                            các nội dung như thiết bị, thông tin đăng nhập và
                            video bạn đã xem.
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
                        Lưu ý: Danh sách này chưa đầy đủ. Bạn có thể truy cập
                        hầu hết nội dung mình đăng trên Emso bằng cách đăng nhập
                        vào tài khoản của bạn. Đồng thời, lưu ý rằng những loại
                        dữ liệu mà chúng tôi thu thập, nhận được và lưu trữ có
                        thể thay đổi theo thời gian. Xem Chính sách dữ liệu của
                        chúng tôi để tìm hiểu thêm về dữ liệu của bạn trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bạn có thể sử dụng nhật ký hoạt động để:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hoạt động cụ thể mà bạn đang tìm kiếm.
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
                            Xóa nội dung tìm kiếm khỏi lịch sử tìm kiếm.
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
                            Ẩn hoặc gỡ bài viết trên Emso.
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
                            Xem nội dung mà bạn đã ẩn trên dòng thời gian.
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
        id: 'creat_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cách quản lý nội dung',
        item_child: [
          {
            id: '4',
            title_child:
              'Cách sử dụng nhật ký hoạt động trên Emso để quản lý nội dung',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể sử dụng nhật ký hoạt động để ẩn hoặc xóa nội
                        dung cụ thể trên Emso hoặc chuyển một số vào Kho lưu trữ
                        hay Thùng rác. Sau đây là một số lựa chọn dành cho bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Xóa. Khi bạn xóa một nội dung khỏi nhật ký hoạt
                            động, nội dung này sẽ bị xóa khỏi Emso và không thể
                            khôi phục.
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
                            Chuyển vào kho lưu trữ. Khi bạn chuyển nội dung vào
                            Kho lưu trữ, chỉ bạn mới xem được nội dung này. Nếu
                            bạn khôi phục, đối tượng đã chọn trước thời điểm nội
                            dung chuyển vào Kho lưu trữ sẽ có thể xem được nội
                            dung này.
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
                            Chuyển vào thùng rác. Khi bạn chuyển nội dung vào
                            Thùng rác, nội dung đó sẽ ở đây đến khi tự động bị
                            xóa sau 30 ngày. Chỉ mình bạn thấy được nội dung nằm
                            trong Thùng rác.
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
                                Trong vòng 30 ngày, bạn có thể khôi phục nội
                                dung về lại nơi đăng ban đầu trên Emso, chuyển
                                đến Kho lưu trữ hoặc chọn nội dung để xóa trước
                                thời hạn này. Khi bạn khôi phục, nội dung sẽ
                                hiển thị với đối tượng đã chọn trước thời điểm
                                nội dung đó chuyển vào Thùng rác.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Sau 30 ngày, nội dung sẽ tự động bị xóa và không
                                thể khôi phục.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng không phải nội dung nào trong nhật ký hoạt
                        động cũng đều có thể chuyển được đến Kho lưu trữ hoặc
                        Thùng rác. Nếu chọn Quản lý hoạt động trong nhật ký hoạt
                        động, bạn sẽ chỉ thấy nội dung mà mình có thể chuyển
                        được. Tìm hiểu thêm về Quản lý hoạt động.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        xóa, lưu trữ hoặc chuyển vào thùng rác nội dung mà bạn
                        đã chia sẻ bằng nhật ký hoạt động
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấn vào Nhật ký
                            hoạt động.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Tại đây, bạn có thể lọc theo:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: <Typography>Ngày</Typography>
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Loại hoạt động (ví dụ: Bạn có thể chọn Bài viết
                                của bạn, rồi chọn Ảnh và video để xem ảnh và
                                video bạn đã đăng)
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Khi tìm thấy nội dung, hãy nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            bên phải nội dung đó. Tại đây, bạn sẽ có những lựa
                            chọn khác nhau bao gồm:
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '2',
                            listChildText: <Typography>Xóa</Typography>
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>Chuyển vào kho lưu trữ</Typography>
                            )
                          },
                          {
                            id: '4',
                            listChildText: (
                              <Typography>Chuyển vào thùng rác</Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tùy vào loại nội dung bạn xem lại mà sẽ có những lựa
                        chọn khác nhau. Ví dụ: bạn cũng có thể Chỉnh sửa quyền
                        riêng tư của nội dung khi muốn chọn đối tượng khác để
                        chia sẻ nội dung. Hoặc, đối với nội dung mà bạn bày tỏ
                        cảm xúc (ví dụ: nếu bạn yêu thích hoặc thích bài viết),
                        bạn sẽ có lựa chọn Gỡ cảm xúc hoặc Bỏ thích.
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
              'Làm cách nào để quản lý hoạt động mà tôi được gắn thẻ trên Emso trong cùng một nơi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể quản lý những nội dung mình được gắn thẻ trên
                        Emso, chẳng hạn như bài viết, ảnh và video tại cùng một
                        nơi trong nhật ký hoạt động của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Gỡ thẻ của bạn khỏi một nội dung
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải
                            Emso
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Nhật ký
                            hoạt động.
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
                            Ở menu bên trái, nhấp vào Hoạt động mà bạn được gắn
                            thẻ.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh bình luận mà bạn muốn bỏ gắn thẻ, rồi nhấp vào
                            Gỡ thẻ.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Gỡ.</Typography>,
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
                        Bạn cũng có thể gỡ thẻ khỏi bài viết cụ thể ngay trên
                        Bảng feed hoặc dòng thời gian của mình.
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
              'Xóa nội dung tìm kiếm khỏi nhật ký hoạt động trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhật ký hoạt động bao gồm danh sách những nội dung bạn
                        tìm kiếm trên Emso. Lưu ý: không ai khác có thể xem nhật
                        ký hoạt động của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xóa một nội dung tìm kiếm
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Nhật ký
                            hoạt động.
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
                            Nhấp vào Hành động đã ghi lại và hoạt động khác bên
                            dưới Nhật ký hoạt động
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Lịch sử tìm kiếm.</Typography>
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
                            cạnh nội dung tìm kiếm mà bạn muốn xóa, rồi nhấp vào
                            Xóa.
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
                        Xóa toàn bộ nội dung tìm kiếm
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
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Nhật ký
                            hoạt động.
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
                            Nhấp vào Hành động đã ghi lại và hoạt động khác bên
                            dưới Nhật ký hoạt động
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Lịch sử tìm kiếm.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Ở trên cùng bên phải, nhấp vào Xóa các tìm kiếm.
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
  },

  {
    id: 'control_find_you',
    title: 'Quyền riêng tư của bạn',
    title_helper: 'Kiểm soát những người có thể tìm thấy bạn',
    list_item: [
      {
        id: 'control_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Bạn cũng có thể kiểm soát người có thể kết bạn và theo dõi mình
                trên Emso.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Ai có thể tìm kiếm tôi trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Emso xem trọng những quan ngại về quyền riêng tư, kể cả
                        hoạt động tìm kiếm của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Những ai mà bạn không chặn đều có thể tìm kiếm bạn và
                        nhấp vào trang cá nhân của bạn. Tuy nhiên, việc họ xem
                        được những gì về bạn trong kết quả tìm kiếm phụ thuộc
                        vào nội dung đã chia sẻ với họ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Các kết quả tìm kiếm tôn trọng cài đặt quyền riêng tư
                        của bạn, cho dù đó là thông tin bạn chia sẻ hay bài viết
                        có gắn thẻ bạn mà người khác chia sẻ. Bạn có thể điều
                        chỉnh nội dung mà người khác có thể xem trên trang cá
                        nhân và dòng thời gian của bạn, cũng như điều chỉnh đối
                        tượng nào xem được nội dung bạn chia sẻ.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bài viết và ảnh mà bạn đã ẩn khỏi dòng thời
                        gian sẽ vẫn hiển thị với đối tượng được chia sẻ ở những
                        nơi khác trên Emso, chẳng hạn như Bảng feed và phần tìm
                        kiếm. Tìm hiểu thêm về cách kiểm soát những gì mọi người
                        sẽ thấy trên trang cá nhân và dòng thời gian của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Người khác có thể tìm kiếm và xem nội dung tôi đăng hoặc chia sẻ trên Emso được không?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Mọi người có thể nhìn thấy nội dung (ví dụ: trạng thái
                        mới, ảnh, lượt thích) trong các kết quả tìm kiếm nếu bạn
                        chọn chia sẻ nội dung đó với họ.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ví dụ: nội dung bạn đăng công khai có thể hiển thị trong
                        kết quả tìm kiếm của bất kỳ ai, nội dung bạn chia sẻ với
                        bạn bè có thể hiển thị trong kết quả tìm kiếm của bạn
                        bè, v.v. Lưu ý rằng nếu bạn chia sẻ số điện thoại hoặc
                        email của mình trong bài viết, mọi người có thể tìm kiếm
                        bài viết của bạn bằng email hoặc số điện thoại đó.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy sử dụng bộ chọn đối tượng để chọn ai có thể xem nội
                        dung bạn đăng. Để nhìn thấy và xem lại bài viết mà bạn
                        đã ẩn khỏi dòng thời gian, hãy đi đến nhật ký hoạt động
                        của bạn.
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
              'Làm cách nào để biết người khác có thể tìm kiếm những gì về tôi trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tính năng tìm kiếm trên Emso tôn trọng cài đặt quyền
                        riêng tư. Điều đó có nghĩa là mọi người chỉ tìm được
                        thông tin nào về bạn mà họ có thể thấy trên Emso theo
                        những gì đã chia sẻ với họ.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn chỉ tìm kiếm được nội dung không chia sẻ công khai
                        nếu kết nối trực tiếp với nội dung đó. Ví dụ: nếu ai đó
                        (không phải bạn bè của bạn) đăng hoặc chia sẻ chỉ với
                        bạn bè, bạn sẽ không nhìn thấy bài viết của họ trong kết
                        quả tìm kiếm trên Emso. Tìm hiểu thêm về cách xóa lịch
                        sử tìm kiếm trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Cách quản lý nội dung mà người khác xem được về bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sử dụng bộ chọn đối tượng để chọn những người có thể
                            xem nội dung bạn chia sẻ.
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
                            Vào phần Giới thiệu trên trang cá nhân của bạn để
                            xem và quản lý thông tin cơ bản về mình.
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
                        Lưu ý rằng phần lựa chọn quyền riêng tư sẽ quyết định
                        những gì bạn bè nhìn thấy khi họ tìm kiếm. Ví dụ: chỉ
                        bạn bè mới tìm thấy bài viết bạn chia sẻ với họ.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về những gì người khác có thể nhìn thấy
                        khi tìm kiếm bạn trong Trung tâm quyền riêng tư.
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
              'Những người không đăng nhập Emso có thấy thông tin của tôi không và tôi xem trước nội dung họ thấy được không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Những người không đăng nhập Emso vẫn có thể thấy nội
                        dung bạn chia sẻ với đối tượng đặt là Công khai, cũng
                        như thông tin công khai của bạn (ví dụ: tên, ảnh đại
                        diện và ảnh bìa).
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trong bản xem trước danh sách tìm kiếm công khai, bạn sẽ
                        thấy điều người khác nhìn thấy khi họ đăng xuất Emso và
                        nhấp vào liên kết đến trang cá nhân Emso của bạn từ kết
                        quả trên công cụ tìm kiếm như Google hoặc Bing. Lưu ý
                        rằng bạn phải đăng nhập Emso thì mới xem trước được danh
                        sách tìm kiếm công khai của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách kiểm soát việc có cho công cụ tìm kiếm
                        liên kết đến trang cá nhân của bạn hay không.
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
