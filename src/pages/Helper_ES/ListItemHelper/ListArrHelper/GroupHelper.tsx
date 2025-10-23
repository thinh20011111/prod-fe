import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const GroupHelper = [
  {
    id: 'post_group',
    title: 'Nhóm',
    title_helper: 'Đăng, tham gia và quyền riêng tư',
    list_item: [
      {
        id: 'post_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Đăng',
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để đăng lên nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Đăng lên nhóm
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
                            Nhấp vào ô bên cạnh ảnh đại diện của bạn ở gần đầu
                            trang.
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
                        Tại đây, bạn có thể viết bài, chia sẻ ảnh hoặc video,
                        đính kèm đoạn chat cộng đồng, đăng file GIF, check in,
                        gắn thẻ mọi người, sử dụng hashtag, tạo hoặc gắn thẻ sự
                        kiện, thêm file, soạn cột, thêm cuộc thăm dò ý kiến,
                        phát trực tiếp, tạo phòng họp mặt, gây quỹ cho tổ chức
                        phi lợi nhuận, tổ chức buổi H&Đ hoặc yêu cầu đề xuất.
                        Bạn có thể cần chọn three black vertical dots để tìm các
                        định dạng bài viết có thể sử dụng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu về cách viết <strong>bình luận</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Lưu ý:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn không nhìn thấy lựa chọn đăng trong nhóm, lý
                            do có thể là quản trị viên nhóm không cho phép loại
                            bài viết này trong nhóm. Nếu bạn là quản trị viên,
                            hãy tìm hiểu cách quản lý tính năng này trong nhóm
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
                            Trong nhóm công khai, bạn có thể cần quản trị viên
                            phê duyệt trước khi đăng hoặc bình luận lần đầu. Quy
                            trình phê duyệt có thể bao gồm bước trả lời câu hỏi
                            xét quyền tham gia và đồng ý với quy tắc nhóm. Chỉ
                            quản trị viên và người kiểm duyệt mới có thể xem câu
                            trả lời của bạn. Khi ai đó được phê duyệt làm người
                            tham gia, các bài viết trong tương lai của họ có thể
                            vẫn cần quản trị viên phê duyệt nếu quản trị viên đó
                            đã thiết lập cài đặt phê duyệt bài viết.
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
              'Làm cách nào để định dạng bài viết trong nhóm Emso của tôi?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhờ định dạng bài viết trong nhóm, với chữ in đậm, in
                        nghiêng, trích dẫn, tiêu đề cũng như danh sách được đánh
                        số và đánh dấu đầu dòng, bạn có thể dễ dàng xây dựng cấu
                        trúc và nêu bật nội dung của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách định dạng bài viết trong nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, nhấp vào <strong>Nhóm</strong> ở menu
                            bên trái rồi chọn nhóm của bạn.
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
                            Bắt đầu viết bài, rồi nêu bật văn bản mà bạn muốn
                            định dạng.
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
                            Nhấp vào lựa chọn định dạng bạn muốn dùng: tiêu đề,
                            danh sách có đánh số và dấu đầu dòng, trích dẫn, chữ
                            in đậm hoặc in nghiêng.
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
                            Khi bạn đã sẵn sàng đăng, hãy nhấp vào Đăng.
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
            title_child:
              'Làm cách nào để xóa bài viết và bình luận khỏi nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu muốn xóa bài viết và bình luận khỏi nhóm Emso, bạn
                        có thể chọn xóa:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từng bài viết của bạn khỏi nhóm.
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
                            Cùng một lúc tất cả bài viết, bình luận, ảnh và nội
                            dung khác đã chia sẻ trong nhóm.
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
                        Nếu bị nhóm này chặn hoặc ở trong một{' '}
                        <strong>nhóm ẩn</strong>, bạn có thể xóa cùng lúc tất cả bài
                        viết, bình luận, ảnh và nội dung khác. Tuy nhiên, bạn
                        không thể xóa từng bài viết.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách xóa từng bài viết, bình luận hoặc cảm xúc trong
                        nhóm:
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
                            Trên trang cá nhân của bạn, nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới tên bạn và chọn{' '}
                            <strong>Nhật ký hoạt động</strong>.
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
                            Bên cạnh <strong>Nhật ký hoạt động</strong> ở trên
                            cùng bên trái, nhấp vào <strong>Lọc</strong>.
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
                            Cuộn xuống và chọn <strong>Nhóm</strong> rồi nhấp
                            vào <strong>Lưu thay đổi</strong>.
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
                            Trong menu bên trái, cuộn đến nội dung bạn muốn xóa,
                            rồi nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn <strong>Xóa, Bỏ thích</strong> hoặc{' '}
                            <strong>Xóa cảm xúc</strong>.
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
                        Cách xóa tất cả bài viết, bình luận, ảnh và nội dung
                        khác mà bạn đã chia sẻ trong nhóm:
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
                            Trên trang cá nhân của bạn, nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới tên bạn và chọn{' '}
                            <strong>Nhật ký hoạt động</strong>.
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
                            Bên cạnh <strong>Nhật ký hoạt động</strong> ở trên
                            cùng bên trái, nhấp vào <strong>Lọc</strong>.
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
                            Cuộn xuống và chọn{' '}
                            <strong>Hoạt động của thành viên</strong> rồi nhấp{' '}
                            <strong>Lưu thay đổi</strong>.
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
                            Trong menu bên trái, cuộn đến nội dung bạn muốn xóa,
                            rồi nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn <strong>Xóa hoạt động của bạn.</strong>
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
                            Nhấp vào <strong>Xóa</strong> để xác nhận.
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
                        Điều này không bao gồm hoạt động như lời mời và hoạt
                        động trong sự kiện nhóm cũng như buổi họp mặt, cảm xúc,
                        tên album mà bạn tạo hoặc tài liệu do bạn tạo ra nhưng
                        người khác đã chỉnh sửa.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý: Trang đã tham gia các nhóm khác thì không thể xóa
                        bài viết và hoạt động khác khỏi nhóm Emso mà Trang không
                        còn tham gia nữa.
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
              'Làm cách nào để chia sẻ ảnh hoặc video lên nhóm Emso?',
            box_child: (
              <Typography>
                Để tải ảnh hoặc video có sẵn lên nhóm, hãy nhớ lưu ảnh hoặc
                video đó vào máy tính của bạn trước.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: 'Chia sẻ ảnh hoặc video với nhóm',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography></Typography>,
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
                            Nhấp vào Ảnh/Video ở đầu nhóm.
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
                            Chọn ảnh hoặc video từ máy tính của bạn, rồi nhấp
                            vào Đăng.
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
                        Trong nhóm công khai, mọi người thuộc đối tượng của nhóm
                        đều có thể xem được ảnh. Trong nhóm riêng tư, chỉ thành
                        viên khác mới xem được ảnh.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Trong nhóm công khai, bạn có thể cần quản trị
                        viên phê duyệt trước khi đăng hoặc bình luận lần đầu.
                        Quy trình phê duyệt có thể bao gồm bước trả lời câu hỏi
                        xét quyền tham gia và đồng ý với quy tắc nhóm. Chỉ quản
                        trị viên và người kiểm duyệt mới có thể xem câu trả lời
                        của bạn. Khi ai đó được phê duyệt làm người tham gia,
                        các bài viết trong tương lai của họ có thể vẫn cần quản
                        trị viên phê duyệt nếu quản trị viên đó đã thiết lập cài
                        đặt phê duyệt bài viết.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '12',
            title_child: 'Làm cách nào để tổ chức buổi H&Đ trong nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tổ chức buổi H&Đ dạng văn bản trong nhóm để
                        kết nối với cộng đồng theo thời gian thực,{' '}
                        <strong>nếu quản trị viên nhóm cho phép</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách tổ chức buổi H&Đ:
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
                            Nhấp để bắt đầu tạo bản nháp cho bài viết trong
                            nhóm, rồi nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i>.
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
                            Chọn <strong>Tổ chức buổi H&Đ</strong>.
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
                            Thêm chủ đề mà bạn muốn thành viên nhóm đặt câu hỏi.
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
                            Thêm phần mô tả (không bắt buộc) cho bài viết, rồi
                            nhấp vào <strong>Đăng</strong>.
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
                        Để kết thúc buổi H&Đ, nhấp vào{' '}
                        <i className="fa-light fa-circle-ellipsis"></i>, rồi
                        chọn <strong>Kết thúc buổi H&Đ.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn không nhìn thấy lựa chọn đăng trong nhóm, lý
                            do có thể là quản trị viên nhóm không cho phép loại
                            bài viết này trong nhóm. Nếu bạn là quản trị viên,
                            hãy tìm hiểu cách quản lý tính năng này trong nhóm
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
                            Trong nhóm công khai, bạn có thể cần quản trị viên
                            phê duyệt trước khi đăng hoặc bình luận lần đầu. Quy
                            trình phê duyệt có thể bao gồm bước trả lời câu hỏi
                            xét quyền tham gia và đồng ý với quy tắc nhóm. Chỉ
                            quản trị viên và người kiểm duyệt mới có thể xem câu
                            trả lời của bạn. Khi ai đó được phê duyệt làm người
                            tham gia, các bài viết trong tương lai của họ có thể
                            vẫn cần quản trị viên phê duyệt nếu quản trị viên đó
                            đã thiết lập cài đặt phê duyệt bài viết.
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
            id: '13',
            title_child: 'Làm cách nào để thêm hoặc xóa file trong nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm file vào nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, hãy nhấp vào <strong>Nhóm</strong> ở
                            menu bên trái và chọn nhóm của bạn. Nếu bạn không
                            nhìn thấy <strong>Nhóm</strong>, nhấp vào{' '}
                            <strong>Xem tất cả</strong>.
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
                            <strong>(Tên) ơi, Bạn đang nghĩ gì thế?</strong>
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
                            <i className="fa-light fa-circle-ellipsis"></i> rồi
                            chọn <strong>Thêm file</strong>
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
                            Nhấp vào <strong>Chọn file</strong> để chọn file
                            trong máy tính. Tiếp theo, bạn có thể chọn nói gì đó
                            về file và thêm vào bài viết.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xóa file nếu bạn là chủ sở hữu file đó hoặc quản trị
                        viên nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng tin, hãy nhấp vào <strong>Nhóm</strong> ở
                            menu bên trái và chọn nhóm của bạn. Nếu bạn không
                            nhìn thấy <strong>Nhóm</strong>, nhấp vào{' '}
                            <strong>Xem tất cả</strong>.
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
                            Nhấp vào <strong>File</strong>. Nếu bạn không thấy
                            File, nhấp vào <strong>Xem thêm</strong> và chọn{' '}
                            <strong>File</strong>.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh file bạn muốn xóa, rồi nhấp vào{' '}
                            <strong>Xem bài viết gốc</strong>.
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
                            cạnh bài viết và chọn <strong>Xóa bài viết</strong>,
                            rồi nhấp vào Xóa.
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
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Liên kết đến file trên Dropbox có thể được chia sẻ
                            bên ngoài nhóm.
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
                            Những người có thể xem, tải lên và tải xuống file
                            đều phụ thuộc vào phần cài đặt quyền riêng tư của
                            nhóm. Hãy xem lại Tiêu chuẩn cộng đồng của Emso để
                            tìm hiểu thêm về các loại hành vi và nội dung cụ thể
                            mà chúng tôi cho phép trên Emso.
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
                            Chỉ có chủ sở hữu file và quản trị viên nhóm mới có
                            thể xóa file.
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
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn không nhìn thấy lựa chọn đăng trong nhóm, lý
                            do có thể là quản trị viên nhóm không cho phép loại
                            bài viết này trong nhóm. Nếu bạn là quản trị viên,
                            hãy tìm hiểu cách quản lý tính năng này trong nhóm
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
                            Trong nhóm công khai, bạn có thể cần quản trị viên
                            phê duyệt trước khi đăng hoặc bình luận lần đầu. Quy
                            trình phê duyệt có thể bao gồm bước trả lời câu hỏi
                            xét quyền tham gia và đồng ý với quy tắc nhóm. Chỉ
                            quản trị viên và người kiểm duyệt mới có thể xem câu
                            trả lời của bạn. Khi ai đó được phê duyệt làm người
                            tham gia, các bài viết trong tương lai của họ có thể
                            vẫn cần quản trị viên phê duyệt nếu quản trị viên đó
                            đã thiết lập cài đặt phê duyệt bài viết.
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
            title_child: 'Làm cách nào để chia sẻ nhạc trong nhóm Emso?',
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
        title_item: 'Tham gia',
        item_child: [
          {
            id: '17',
            title_child:
              'Làm cách nào để bình luận về nội dung nào đó mà tôi nhìn thấy trên Emso?',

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
                            Nhấp vào Bình luận bên dưới bài viết hoặc trong ô
                            màu trắng có dòng chữ Viết bình luận.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhập bình luận hoặc:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Nhấp vào <i className="fa-solid fa-gif"></i> để
                                bình luận bằng file gif.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nhấp vào{' '}
                                <i className="fa-regular fa-face-smile"></i> để
                                bình luận bằng biểu tượng cảm xúc.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Nhấp vào <i className="fa-solid fa-camera"></i>
                                để đính kèm ảnh hoặc video.
                              </Typography>
                            )
                          },
                          {
                            id: '41',
                            listChildText: (
                              <Typography>
                                Nhấp vào <i className="fa-solid fa-gif"></i> để
                                đăng nhãn dán.
                              </Typography>
                            )
                          },
                          {
                            id: '5',
                            listChildText: (
                              <Typography>
                                Nhấp vào <i className="fa-solid fa-camera"></i>{' '}
                                để bình luận bằng nhãn dán avatar. Lựa chọn này
                                chỉ hiển thị khi bạn đã tạo avatar.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấn <strong>Enter</strong> hoặc{' '}
                            <strong>Return</strong> trên bàn phím để đăng.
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
                        Để tạo đoạn văn mới hoặc ngắt dòng trong bình luận, hãy
                        giữ phím <strong>Shift</strong> trên bàn phím rồi nhấn{' '}
                        <strong>Enter</strong> (trên PC) hoặc{' '}
                        <strong>Return</strong> (trên Mac).
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '21',
            title_child: 'Làm cách nào để tìm kiếm bài viết trong nhóm Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách tìm kiếm bài viết trong nhóm:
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
                            <i className="fa-regular fa-magnifying-glass"></i> ở
                            bên phải.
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
                            Nhập tên hoặc từ khóa xuất hiện trong bài viết hoặc
                            bình luận về bài viết mà bạn đang tìm kiếm.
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
                            Lọc kết quả tìm kiếm bằng cách chọn các mục ở bên
                            trái.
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
        id: 'post_group2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quyền riêng tư',
        item_child: [
          {
            id: '22',
            title_child: 'Nhóm Emso có những tùy chọn quyền riêng tư nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là thành viên nhóm, bạn có thể tìm hiểu thêm về cách
                        kiểm tra cấp độ quyền riêng tư của nhóm mình và xem nhóm
                        có hiển thị trong phần tìm kiếm cũng như những nơi khác
                        trên Emso hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể tìm hiểu thêm về
                        cách thay đổi cấp độ quyền riêng tư của nhóm mình và
                        quản lý việc người ngoài có thể tìm thấy nhóm trong phần
                        tìm kiếm cũng như những nơi khác trên Emso hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thành viên được mời là thành viên nhóm và có thể
                            thấy nhóm ở chế độ xem trước.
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
                            Khi Trang tham gia nhóm, Trang này có thể có nhiều
                            quản trị viên. Tất cả những người này đều có thể xem
                            và tương tác với bài viết và thành viên trong nhóm.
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
                            Nếu quản trị viên nhóm đã thêm ứng dụng của bên thứ
                            ba, ứng dụng đó sẽ có quyền truy cập bài viết và
                            bình luận trong nhóm. Ứng dụng của bên thứ ba không
                            truy cập được người viết bài và bình luận trừ khi
                            tác giả cho phép.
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
                            Một số chủ sở hữu bản quyền có thể tìm kiếm bài viết
                            của nhóm bán hàng, bao gồm các bài viết bán hàng
                            trong nhóm riêng tư, để ngăn chặn việc lạm dụng
                            quyền sở hữu trí tuệ trên Emso.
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
            id: '23',
            title_child:
              'Nhóm Emso công khai và riêng tư khác nhau như thế nào và làm cách nào để thay đổi phần cài đặt quyền riêng tư?',
            box_child: (
              <Typography>
                Chỉ quản trị viên mới thay đổi được quyền riêng tư của nhóm
                Emso.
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
                        Có 2 lựa chọn cài đặt quyền riêng tư cho nhóm Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Công khai: bất kỳ ai, dù có dùng Emso hay không, đều
                            thấy được thành viên trong nhóm và nội dung họ đăng.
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
                            Riêng tư: chỉ thành viên mới thấy được thành viên
                            trong nhóm và nội dung họ đăng.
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
                text_bold: 'Thay đổi quyền riêng tư của nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhóm công khai có thể đổi thành riêng tư. Khi quản trị
                        viên lên lịch thay đổi cài đặt quyền riêng tư, họ có 3
                        ngày để hủy nếu muốn. Khi nhóm thay đổi từ chế độ công
                        khai thành riêng tư thì thay đổi đó có hiệu lực vĩnh
                        viễn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tất cả quản trị viên đều sẽ nhận thông báo khi quyền
                            riêng tư được lên lịch thay đổi.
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
                            Mọi người trong nhóm sẽ nhận được thông báo khi
                            quyền riêng tư thay đổi.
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
                            Nếu hủy thay đổi, quản trị viên sẽ nhận được thông
                            báo và nhóm vẫn ở chế độ công khai.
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
                        Cách thay đổi quyền riêng tư của nhóm Emso công khai mà
                        bạn quản trị:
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
                            Nhấp vào Cài đặt nhóm ở menu bên trái.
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
                            Nhấp vào edit bên cạnh Quyền riêng tư.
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
                            Chọn Riêng tư, rồi nhấp vào Lưu.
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
            id: '25',
            title_child:
              'Làm cách nào để kiểm tra cấp độ quyền riêng tư của nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể xem bên dưới tên của một nhóm để biết nhóm đó
                        là riêng tư hay công khai.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Công khai: bất kỳ ai cũng đều thấy được thành viên
                            trong nhóm và nội dung họ đăng.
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
                            Riêng tư: chỉ thành viên mới thấy được thành viên
                            trong nhóm và nội dung họ đăng.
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
                        Cách để biết một nhóm là riêng tư hay công khai:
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
                            Bạn có thể tìm thấy quyền riêng tư của nhóm bên dưới
                            tên nhóm ở trên cùng bên trái.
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
                        Tìm hiểu thêm về sự khác biệt giữa nhóm công khai và
                        nhóm riêng tư.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '29',
            title_child: 'Làm cách nào để xem thông tin về Nhóm Emso của tôi?',
            box_child: (
              <Typography>
                Ứng dụng nhóm có thể xem bài viết và bình luận trong nhóm trong
                90 ngày qua nhưng không nhìn thấy tên, ảnh đại diện, cũng không
                biết được bình luận và bài viết nào do bạn đăng nếu bạn không
                cho phép truy cập. Ứng dụng cũng không thể đăng với tư cách là
                bạn trừ khi được bạn cho phép truy cập. Chỉ quản trị viên nhóm
                mới có thể thêm hoặc gỡ ứng dụng khỏi nhóm.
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
                        Với công cụ Truy cập thông tin của bạn, bạn có thể xem
                        dữ liệu trang cá nhân của mình trong cùng một nơi. Chúng
                        tôi cũng có nhiều công cụ và tài nguyên để bạn xem lại
                        và kiểm soát thông tin của mình trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu muốn tải bản sao thông tin của mình trên Emso
                        xuống, bạn có thể tìm hiểu thêm về công cụ Tải thông tin
                        của bạn xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Công cụ Truy cập thông tin của bạn trình bày tóm tắt
                        thông tin về trang cá nhân Emso của bạn để bạn có thể
                        xem bất cứ lúc nào trong cùng một nơi. Chúng tôi phân
                        loại những thông tin này trong phần Thông tin của bạn
                        như sau để bạn tìm được thông tin mình muốn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Hoạt động của bạn trên Emso</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Thông tin cá nhân</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Bạn bè và người theo dõi</Typography>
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
                        Chính sách quyền riêng tư còn có thêm thông tin về cách
                        chúng tôi thu thập, sử dụng, chia sẻ và thời gian chúng
                        tôi lưu giữ thông tin của bạn. Chính sách dữ liệu cũng
                        xác định quyền hạn của bạn, cách bạn thực hiện các quyền
                        của mình, cách chúng tôi sử dụng và chuyển thông tin của
                        bạn trong quá trình cung cấp dịch vụ toàn cầu.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn có thể xem lại thông tin của mình trên Emso (chẳng
                        hạn như hoạt động mới đây) trong phần Thông tin của bạn
                        trên Emso thuộc Cài đặt Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem thông tin của bạn trên Emso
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
                            Nhấp vào Thông tin của bạn trên Emso.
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
                    id: '7',
                    label_child: (
                      <Typography>
                        Các công cụ và tài nguyên này có sẵn trong Thông tin của
                        bạn trên Emso thuộc phần cài đặt:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập thông tin của bạn: Bất kỳ lúc nào bạn cũng
                            có thể truy cập bản tóm tắt thông tin của mình trên
                            Emso trong cùng một nơi. Chúng tôi phân loại thông
                            tin này để bạn tìm được điều mình cần.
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
                            Sao chép thông tin của bạn: Sao chép ảnh, video, bài
                            viết hoặc những thông tin khác của bạn sang dịch vụ
                            khác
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
                        Lưu ý: Bạn có thể tìm hiểu thêm về cách kiểm soát dữ
                        liệu và cài đặt quyền riêng tư trong Lối tắt quyền riêng
                        tư.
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
    id: 'creat_group',
    title: 'Nhóm',
    title_helper: 'Tạo, tương tác và quản lý cài đặt',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tạo',
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để tạo nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography>Cách tạo nhóm:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Nhóm trong menu bên trái.
                            Nếu bạn không nhìn thấy Nhóm, nhấp vào Xem thêm.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Nhấp vào Tạo nhóm mới.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhập các thông tin về nhóm của bạn theo yêu cầu của
                            Nền tảng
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
                            Nhấp vào Tạo nhóm để hoàn tất quá trình tạo nhóm
                            mới.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Thêm mọi người vào nhóm.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>Nhấp vào Tạo.</Typography>,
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
                        Sau khi tạo nhóm, bạn cá nhân hóa nhóm bằng cách tải ảnh
                        bìa lên và thêm phần mô tả.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý: Quản trị viên nhóm nên chia sẻ mọi mối quan hệ
                        thương mại hoặc kinh doanh trong nhóm, cũng như cập nhật
                        nhóm nếu các mối quan hệ thay đổi. Bạn có thể cập nhật
                        nhóm bằng cách thay đổi phần mô tả nhóm và đưa ra công
                        bố.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Nhóm Emso có những tùy chọn quyền riêng tư nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có 2 tùy chọn quyền riêng tư cho nhóm Emso: công khai và
                        riêng tư.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu là thành viên nhóm, bạn có thể tìm hiểu thêm về cách
                        kiểm tra cấp độ quyền riêng tư của nhóm mình và xem nhóm
                        có hiển thị trong phần tìm kiếm cũng như những nơi khác
                        trên Emso hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể tìm hiểu thêm về
                        cách thay đổi cấp độ quyền riêng tư của nhóm mình và
                        quản lý việc người ngoài có thể tìm thấy nhóm trong phần
                        tìm kiếm cũng như những nơi khác trên Emso hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thành viên được mời là thành viên nhóm và có thể
                            thấy nhóm ở chế độ xem trước.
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
                            Khi Trang tham gia nhóm, Trang này có thể có nhiều
                            quản trị viên. Tất cả những người này đều có thể xem
                            và tương tác với bài viết và thành viên trong nhóm.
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
                            Nếu quản trị viên nhóm đã thêm ứng dụng của bên thứ
                            ba, ứng dụng đó sẽ có quyền truy cập bài viết và
                            bình luận trong nhóm. Ứng dụng của bên thứ ba không
                            truy cập được người viết bài và bình luận trừ khi
                            tác giả cho phép.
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
                            Một số chủ sở hữu bản quyền có thể tìm kiếm bài viết
                            của nhóm bán hàng, bao gồm các bài viết bán hàng
                            trong nhóm riêng tư, để ngăn chặn việc lạm dụng
                            quyền sở hữu trí tuệ trên Emso.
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
                            Chúng tôi có thể xét duyệt nội dung nhóm (kể cả nhóm
                            riêng tư) để đảm bảo tính lành mạnh của sản phẩm,
                            giữ an toàn và bảo mật trong và ngoài sản phẩm, cải
                            thiện sản phẩm và dịch vụ cùng những quy định khác
                            đã nêu trong Chính sách quyền riêng tư.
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
              'Làm cách nào để chỉ định ai đó làm quản trị viên hoặc người kiểm duyệt nhóm Emso?',
            box_child: (
              <Typography>
                Quản trị viên nhóm hiện tại có thể chỉ định người khác làm quản
                trị viên hoặc người kiểm duyệt.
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
                        Cách chỉ định ai đó làm quản trị viên hoặc người kiểm
                        duyệt nhóm của bạn:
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
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào Thành viên bên dưới ảnh bìa của nhóm. Nếu
                            không thấy lựa chọn Thành viên, hãy nhấp vào Xem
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh người bạn muốn chỉ định làm quản trị viên hoặc
                            người kiểm duyệt.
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
                            Chọn Mời làm quản trị viên hoặc Mời làm người kiểm
                            duyệt, rồi nhấp vào Gửi lời mời.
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
                        Để hủy lời mời ai đó làm quản trị viên hoặc người kiểm
                        duyệt nhóm, hãy đi đến Quản trị viên & người kiểm duyệt
                        đã mời. Sau đó, nhấp vào bên cạnh tên của họ và chọn Hủy
                        lời mời làm quản trị viên hoặc Hủy lời mời làm người
                        kiểm duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Thành viên nhóm phải đang hoạt động trong nhóm để nhận
                        vai trò quản trị viên. Lưu ý rằng sau khi bạn chỉ định
                        một người làm quản trị viên, họ sẽ có thể xóa thành viên
                        hoặc quản trị viên khác, thêm quản trị viên mới, chỉnh
                        sửa cài đặt và mô tả nhóm. Tìm hiểu cách để chỉ định
                        Trang làm quản trị viên của nhóm.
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
                    label_child: <>Lưu ý:</>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi nhóm không có bất kỳ quản trị viên nào đang hoạt
                            động, Emso có thể xác định và mời (các) thành viên
                            nhóm đủ điều kiện làm quản trị viên. Chúng tôi xem
                            quản trị viên là không hoạt động nếu họ đã không
                            kiểm duyệt hoặc tương tác với nhóm trong khoảng thời
                            gian dài. Khi chọn thành viên đủ điều kiện để thêm
                            làm quản trị viên, chúng tôi cân nhắc đến các yếu tố
                            như mức độ tương tác của họ và việc họ từng vi phạm
                            Tiêu chuẩn cộng đồng hay không.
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
                            Nếu nhóm không có bất kỳ quản trị viên nào, thành
                            viên có thể nhận vai trò quản trị viên.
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
                            Trong một số trường hợp, tài khoản xám không thể làm
                            quản trị viên nhóm. Nếu có tài khoản xám và muốn trở
                            thành quản trị viên nhóm, bạn có thể tạo tài khoản
                            mới.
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
                            Bạn có thể chọn nêu bật một quản trị viên cụ thể
                            trên ảnh bìa của nhóm.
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
                        Tìm hiểu thêm về sự khác biệt giữa quản trị viên và
                        người kiểm duyệt.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Làm cách nào để tải ảnh bìa lên nhóm Emso của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chỉ quản trị viên mới được tải lên hoặc thay đổi ảnh bìa
                        cho nhóm của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách đặt lại vị trí hoặc tải ảnh bìa lên:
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
                            Nhấp vào Chỉnh sửa ở góc dưới cùng bên phải ảnh bìa
                            và chọn nơi bạn muốn lấy ảnh hoặc chọn Đặt lại vị
                            trí.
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
                            Chọn ảnh, kéo để đặt lại vị trí và nhấp vào Lưu thay
                            đổi.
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
                        Lưu ý rằng ảnh bìa nhóm nên có kích thước 1.640 pixel x
                        856 pixel (hoặc tỷ lệ 1,91:1). Sơ đồ dưới đây minh họa
                        kích thước của ảnh bìa. Bạn không nên đặt thông tin quan
                        trọng vào các vùng màu xám vì khách truy cập nhóm có thể
                        không nhìn thấy toàn bộ ảnh trên thiết bị di động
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
              'Làm cách nào để nêu bật một quản trị viên cụ thể trên ảnh bìa trong nhóm Emso của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Với phần cài đặt Bên liên kết với nhóm, bạn có thể chọn
                        một quản trị viên cụ thể để nêu bật trong nhóm Emso của
                        mình. Tên của quản trị viên đó sẽ xuất hiện ở cuối ảnh
                        bìa của nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách chỉnh sửa việc quản trị viên nào được giới thiệu
                        trên ảnh bìa của nhóm:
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
                            Ở menu bên trái, nhấp vào Quản lý, rồi cuộn xuống và
                            nhấp vào Cài đặt nhóm.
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
                            Trong phần Tùy chỉnh nhóm, nhấp vào{' '}
                            <i className="fa-regular fa-pen-to-square"></i> bên
                            cạnh Bên liên kết với nhóm.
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
                            Nếu đây là lần đầu bạn thiết lập Bên liên kết với
                            nhóm, hãy nhấp vào{' '}
                            <i className="fa-regular fa-toggle-on"></i>.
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
                            Nhấp vào quản trị viên mà bạn muốn giới thiệu trên
                            ảnh bìa của nhóm, rồi nhấp vào Lưu.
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
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Người hoặc Trang phải là quản trị viên của nhóm thì
                            mới được giới thiệu trên ảnh bìa của nhóm này. Lưu ý
                            đối với Trang chưa chuyển sang trải nghiệm Trang
                            mới: Trang phải được liên kết với nhóm thì mới có
                            thể trở thành quản trị viên.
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
                            Chỉ quản trị viên mới có thể chỉnh sửa phần cài đặt
                            Bên liên kết với nhóm.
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
                            Bạn chỉ có thể giới thiệu một quản trị viên trên ảnh
                            bìa của nhóm.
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
            title_child: 'Làm cách nào để thay đổi tên nhóm Emso?',
            box_child: (
              <Typography>
                Chỉ quản trị viên nhóm mới có thể thay đổi tên nhóm.
              </Typography>
            ),
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: <Typography>Cách đổi tên nhóm:</Typography>,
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
                            Nhấp vào Cài đặt nhóm ở menu bên trái.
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
                            Nhấp vào <i className="fa-solid fa-pen"></i> bên
                            cạnh Tên và mô tả.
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
                            Nhập tên và nhấp vào <strong>Lưu</strong>.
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
                        Sau khi bạn thay đổi tên nhóm của mình, tất cả thành
                        viên sẽ nhận được thông báo về điều này. Bạn chỉ có thể
                        thay đổi tên nhóm 28 ngày một lần.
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
        id: 'creat_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý cài đặt nhóm',
        item_child: [
          {
            id: '10',
            title_child:
              'Làm cách nào để quản lý thành viên nhóm Emso do tôi là quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong nhóm công khai, mọi người có thể trở thành thành
                        viên mà không cần quản trị viên phê duyệt, còn khách
                        truy cập (người không phải là thành viên) có thể đăng
                        bài và bình luận nếu quản trị viên cho phép.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có quyền chọn phê duyệt thành viên và khách truy cập
                        làm người tham gia trước khi họ đăng bài viết hoặc bình
                        luận lần đầu tiên. Sau khi người đó được phê duyệt làm
                        người tham gia, bạn có thể yêu cầu bài viết sau này của
                        họ vẫn phải cần quản trị viên phê duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách phê duyệt người tham gia và quản lý bài
                        viết trong nhóm công khai, cũng như về tính năng phê
                        duyệt trước thành viên.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Nhóm riêng tư',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm riêng tư, bạn có thể chọn bật
                        tính năng phê duyệt thành viên cho nhóm của mình. Điều
                        này nghĩa là quản trị viên hoặc người kiểm duyệt sẽ phải
                        phê duyệt yêu cầu làm thành viên trước khi ai đó tham
                        gia nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để phê duyệt thành viên dễ dàng hơn, bạn có thể sử dụng
                        tính năng Hỗ trợ quản trị để tự động phê duyệt hoặc từ
                        chối yêu cầu làm thành viên bằng cách thiết lập tiêu
                        chí, chẳng hạn như tự động phê duyệt những người đã trả
                        lời câu hỏi chọn thành viên hoặc tự động từ chối những
                        người mới tạo tài khoản.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên của một nhóm ẩn riêng tư, bạn có
                        thể chọn cho phép mọi người mời thành viên mới vào nhóm
                        bằng liên kết. Nếu cho phép lời mời tham gia nhóm bằng
                        liên kết, bạn có thể chọn đối tượng được quyền mời bằng
                        liên kết – bất kỳ ai trong nhóm, chỉ quản trị viên hoặc
                        quản trị viên và người kiểm duyệt – cũng như có thể vô
                        hiệu hóa các liên kết đang hoạt động.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách bật phê duyệt thành viên:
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
                            Nhấp vào Cài đặt nhóm ở menu bên trái.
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
                            Bên dưới Quản lý thành viên, nhấp vào{' '}
                            <i className="fa-solid fa-pen"></i> bên cạnh Ai có
                            thể phê duyệt yêu cầu làm thành viên.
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
                            Nhấp vào Chỉ quản trị viên và người kiểm duyệt rồi
                            nhấp vào Lưu.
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
                        Bạn có thể thiết lập câu hỏi chọn thành viên rồi sử dụng
                        để quyết định có phê duyệt một thành viên nào đó hay
                        không.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách thiết lập câu hỏi chọn thành viên:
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
                            Nhấp vào Câu hỏi chọn thành viên bên dưới Mọi người
                            trong menu bên trái.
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
                            Nhấp vào Thêm câu hỏi để thêm câu hỏi đầu tiên hoặc
                            Tạo để thêm câu hỏi mới.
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
                            Bên cạnh Quy tắc nhóm, nhấp vào{' '}
                            <i className="fa-solid fa-toggle-large-off"></i> để
                            yêu cầu thành viên đồng ý với Quy tắc nhóm.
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách phê duyệt hoặc từ chối thành viên:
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
                            Nhấp vào Yêu cầu làm thành viên bên dưới Mọi người
                            trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Sau đó, bạn có thể:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc Từ chối từng yêu cầu.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Phê duyệt tất cả hoặc Từ chối tất cả.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Để gửi ý kiến đóng góp cho người mà bạn từ chối,
                            nhấp vào more bên cạnh yêu cầu của họ, rồi chọn Từ
                            chối kèm theo ý kiến đóng góp. Khi bạn gửi ý kiến
                            đóng góp, hệ thống sẽ cho biết đây là ý kiến đóng
                            góp của "quản trị viên", nhưng sẽ không tiết lộ tên
                            của bạn.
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
            id: '11',
            title_child:
              'Làm cách nào để quản lý bài viết cho nhóm Emso mà tôi là quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong nhóm công khai, khách truy cập (những người không
                        phải thành viên) có thể đăng và bình luận nếu quản trị
                        viên cho phép. Đồng thời, mọi người có thể trở thành
                        thành viên mà không cần quản trị viên phê duyệt. Bạn vẫn
                        có thể xem xét và phê duyệt mọi người trước khi họ đăng
                        bài hoặc bình luận.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Có 2 công cụ chính để quản lý bài viết của khách truy
                        cập và thành viên:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phê duyệt người tham gia: bạn có thể phê duyệt thành
                            viên và khách truy cập để họ bắt đầu đăng bài hoặc
                            bình luận. Sau khi một người nào đó được phê duyệt
                            làm người tham gia, bạn vẫn có thể yêu cầu các bài
                            viết sau này của họ cần quản trị viên phê duyệt bằng
                            tính năng phê duyệt bài viết.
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
                            Phê duyệt bài viết: bạn có thể phê duyệt tất cả các
                            bài viết trước khi đăng, kể cả bài viết của thành
                            viên và khách truy cập đã được phê duyệt làm người
                            tham gia.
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
                        Bạn cũng phê duyệt được trước một số thành viên để họ
                        đăng bài và bình luận mà không cần quản trị viên phê
                        duyệt. Ngoài ra, bạn có thể cho phép người tham gia được
                        phê duyệt xem xét các yêu cầu tham gia từ bạn bè của họ
                        để góp phần tiết kiệm thời gian cho quản trị viên và
                        người kiểm duyệt. Nếu không muốn bật tính năng phê duyệt
                        bài viết nhưng lo ngại về spam, bạn có thể sử dụng thư
                        mục Có thể là spam.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về sự khác biệt giữa thành viên, khách
                        truy cập và người tham gia trong nhóm công khai.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách sử dụng tính năng Phê duyệt người tham gia
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Cách bật tính năng Phê duyệt người tham gia:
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
                            Nhấp vào Cài đặt ở menu bên trái.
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
                            Trong phần Quyền tham gia, hãy nhấp vào nút{' '}
                            <i className="fa-solid fa-pen"></i> bên cạnh Phê
                            duyệt người tham gia.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Bật.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
                text_bold: 'Nhóm riêng tư',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể yêu cầu gửi bài
                        viết của thành viên cho quản trị viên phê duyệt trước
                        khi bài xuất hiện trong nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>Cách yêu cầu phê duyệt bài viết:</Typography>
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
                            Nhấp vào Cài đặt ở menu bên trái.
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
                            Trong phần Quản lý cuộc thảo luận, nhấp vào{' '}
                            <i className="fa-solid fa-pen"></i> bên cạnh Cần phê
                            duyệt bài viết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Bật.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
                        Cách phê duyệt hoặc từ chối bài viết:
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
                            Nhấp vào Bài viết đang chờ trong phần Kiểm duyệt ở
                            menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Sau đó, bạn có thể:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc Từ chối từng bài viết đang chờ.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc từ chối nhiều bài viết đang chờ
                                bằng cách nhấp vào white box with gray outline ở
                                đầu trang, bỏ chọn các bài viết bạn không muốn
                                áp dụng hành động hàng loạt, rồi nhấp vào Phê
                                duyệt hoặc Từ chối.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Nhấp vào{' '}
                                <i className="fa-light fa-circle-ellipsis"></i>{' '}
                                để Từ chối bài viết và góp ý hoặc Sao chép liên
                                kết để chia sẻ với quản trị viên.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Bật.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
                        Bất kỳ quản trị viên nào trong nhóm đều có thể phê duyệt
                        bài viết. Bạn có thể phê duyệt trước một số thành viên
                        để họ đăng bài trong nhóm mà không cần quản trị viên phê
                        duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý: Emso có thể vô hiệu hóa nhóm nếu thành viên đăng
                        nội dung vi phạm nhưng quản trị viên hoặc người kiểm
                        duyệt vẫn phê duyệt.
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
              'Làm cách nào để sắp xếp bài viết trong nhóm Emso do tôi làm quản trị viên?',
            box_child: (
              <Typography>
                Bạn có thể chưa dùng được sản phẩm hoặc tính năng này.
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
                        Quản trị viên nhóm có thể đặt thứ tự mặc định dành cho
                        bài viết trong nhóm. Thành viên và khách truy cập vẫn có
                        thể thay đổi thứ tự họ thấy bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách đặt thứ tự mặc định cho tất cả các bài viết trong
                        nhóm do bạn làm quản trị viên:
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
                            Nhấp vào Cài đặt nhóm trong menu bên trái.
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
                            Bên dưới Quản lý cuộc thảo luận, chọn Sắp xếp bài
                            viết.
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
                            Chọn thứ tự mặc định cho tất cả các bài viết trong
                            nhóm.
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
            title_child:
              'Nhóm Emso công khai và riêng tư khác nhau như thế nào và làm cách nào để thay đổi phần cài đặt quyền riêng tư?',
            box_child: (
              <Typography>
                Chỉ quản trị viên mới thay đổi được quyền riêng tư của nhóm
                Emso.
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
                        Có 2 lựa chọn cài đặt quyền riêng tư cho nhóm Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Công khai: bất kỳ ai, dù có dùng Emso hay không, đều
                            thấy được thành viên trong nhóm và nội dung họ đăng.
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
                            Riêng tư: chỉ thành viên mới thấy được thành viên
                            trong nhóm và nội dung họ đăng.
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
                        Tìm hiểu thêm về sự khác biệt giữa nhóm công khai và
                        nhóm riêng tư.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Thay đổi quyền riêng tư của nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhóm công khai có thể đổi thành riêng tư. Khi quản trị
                        viên lên lịch thay đổi cài đặt quyền riêng tư, họ có 3
                        ngày để hủy nếu muốn. Khi nhóm thay đổi từ chế độ công
                        khai thành riêng tư thì thay đổi đó có hiệu lực vĩnh
                        viễn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tất cả quản trị viên đều sẽ nhận thông báo khi quyền
                            riêng tư được lên lịch thay đổi.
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
                            Mọi người trong nhóm sẽ nhận được thông báo khi
                            quyền riêng tư thay đổi.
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
                            Nếu hủy thay đổi, quản trị viên sẽ nhận được thông
                            báo và nhóm vẫn ở chế độ công khai.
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
                        Cách thay đổi quyền riêng tư của nhóm Emso công khai mà
                        bạn quản trị:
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
                            Nhấp vào Cài đặt nhóm ở menu bên trái.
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
                            Nhấp vào <i className="fa-solid fa-pen"></i> bên
                            cạnh Quyền riêng tư.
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
                            Chọn Riêng tư, rồi nhấp vào Lưu.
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
                        Thay đổi quyền riêng tư của nhóm riêng tư
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Để bảo vệ quyền riêng tư của thành viên nhóm, nhóm riêng
                        tư không thể đổi thành công khai. Tuy nhiên, quản trị
                        viên có thể hiển thị hoặc ẩn nhóm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '17',
            title_child:
              'Làm cách nào để tạo hoặc xóa quy tắc của nhóm Emso mà tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tạo quy tắc cho nhóm để đề ra tinh thần chung
                        và ngăn chặn xung đột giữa các thành viên. Bạn có thể
                        tạo lên đến 10 quy tắc.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách tạo quy tắc nhóm:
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
                            Nhấp vào Quy tắc nhóm ở menu bên trái.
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
                            Nhấp vào Bắt đầu rồi nhấp để thêm quy tắc mẫu hoặc
                            tự đặt ra quy tắc.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Tạo.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Để điều chỉnh thứ tự hiển thị quy tắc nhóm, hãy nhấp
                            vào rồi kéo và thả quy tắc theo thứ tự bạn muốn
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
                        Cách chỉnh sửa hoặc xóa quy tắc nhóm:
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
                            Nhấp vào Quy tắc nhóm ở menu bên trái.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            phải quy tắc và chọn Chỉnh sửa quy tắc hoặc Xóa quy
                            tắc.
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
                        Bạn có thể nhắc nhở thành viên về quy tắc nhóm bằng cách
                        gắn thẻ một hoặc nhiều quy tắc trong bình luận hoặc bài
                        viết.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách gỡ bài viết trong nhóm mà bạn làm quản trị
                        viên và chọn (các) quy tắc mà bài viết đó đã vi phạm.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách ghim quy tắc nhóm lên đầu nhóm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '18',
            title_child:
              'Làm cách nào để quản lý câu hỏi chọn thành viên hoặc câu hỏi xét quyền tham gia nhóm Emso mà tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể đặt lên đến 3 câu
                        hỏi cho người yêu cầu tham gia nhóm để quyết định có nên
                        phê duyệt họ không. Các câu hỏi này gọi là câu hỏi chọn
                        thành viên trong nhóm riêng tư và có tên là câu hỏi xét
                        quyền tham gia trong nhóm công khai. Câu hỏi có giới hạn
                        độ dài là 200 ký tự.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Mọi người không bắt buộc phải trả lời câu hỏi chọn thành
                        viên và câu hỏi xét quyền tham gia. Tuy nhiên, quản trị
                        viên có thể sử dụng công cụ Hỗ trợ quản trị để tự động
                        phê duyệt hoặc từ chối mọi người dựa trên việc họ có trả
                        lời câu hỏi hay không.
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
                        Thêm hoặc chỉnh sửa câu hỏi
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
                            Nhấp vào Quản lý ở menu bên trái.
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
                            Đối với nhóm riêng tư, nhấp vào Câu hỏi chọn thành
                            viên. Đối với nhóm công khai, nhấp vào Câu hỏi xét
                            quyền tham gia.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Tạo hoặc Chỉnh sửa.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Thêm hoặc chỉnh sửa câu hỏi.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Chọn loại câu hỏi: Ô để đánh dấu, Trắc nghiệm hoặc
                            Câu trả lời tự do.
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
                        Xem câu trả lời của người đã được phê duyệt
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
                            Nhấp vào Thành viên hoặc Mọi người ở đầu nhóm. Nếu
                            bạn không nhìn thấy phần Thành viên hoặc Mọi người,
                            nhấp vào Xem thêm.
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
                            Tìm người bạn muốn xem câu trả lời và nhấp vào tên
                            của người đó.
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
                            Cuộn xuống phần Câu hỏi chọn thành viên hoặc Câu hỏi
                            xét quyền tham gia và nhấp vào Xem câu trả lời.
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
                        Quản trị viên không thể xem câu trả lời được gửi trước
                        tháng 7/2021.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu thành viên tiềm năng thoát ra mà không trả lời
                            câu hỏi, yêu cầu tham gia của họ vẫn sẽ được gửi đi.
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
                            Nếu thành viên tiềm năng thoát ra mà không trả lời
                            câu hỏi, yêu cầu tham gia của họ vẫn sẽ được gửi đi.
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
                            Thành viên và người tham gia có thể chỉnh sửa câu
                            trả lời của mình.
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
        id: 'creat_group2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tương tác',
        item_child: [
          {
            id: '20',
            title_child:
              'Làm cách nào để ghim mục lên phần Đáng chú ý của nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Quản trị viên hoặc người kiểm duyệt có thể ghim bài
                        viết, quy tắc và tính năng của nhóm để hiển thị trong
                        phần Đáng chú ý ở đầu nhóm. Trong nhóm công khai, bất kỳ
                        ai ở trên hoặc bên ngoài Emso đều có thể xem các mục đã
                        ghim. Trong nhóm riêng tư, chỉ thành viên nhóm mới xem
                        được các mục này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi bạn ghim các mục, mục mới nhất sẽ hiển thị ở đầu
                        danh sách, nhưng bạn có thể thay đổi thứ tự của mục bất
                        kỳ. Các mục đã ghim sẽ hiển thị cho đến khi bạn gỡ đi.{' '}
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: <Typography>Ghim bài viết</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            bên phải bài viết mà bạn muốn ghim.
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
                            Chọn Ghim vào phần Đáng chú ý.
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
                    label_child: <Typography>Ghim quy tắc nhóm</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Thêm bên cạnh phần Đáng chú ý ở đầu nhóm.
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
                            <i className="fa-sharp fa-light fa-thumbtack"></i>{' '}
                            bên cạnh Quy tắc.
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
                      <Typography>Ghim tính năng của nhóm</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào Cài đặt nhóm trong menu bên trái.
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
                            Cuộn xuống đến Đã thêm vào nhóm ở trung tâm và nhấp
                            vào <i className="fa-solid fa-pen"></i> bên cạnh
                            tính năng bạn muốn ghim.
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
                            Bật/tắt Ghim vào phần Đáng chú ý. Lưu ý rằng tùy
                            chọn này chỉ sử dụng được cho một số tính năng.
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
                    label_child: <Typography>Gỡ mục</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            bên phải mục.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Chọn Bỏ ghim.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về cách quản lý nhóm trong vai trò quản
                        trị viên hay người kiểm duyệt.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '22',
            title_child:
              'Lên lịch đăng bài viết trong nhóm Emso do bạn quản lý',
            box_child: (
              <Typography>
                Chỉ quản trị viên và người kiểm duyệt mới có thể lên lịch đăng
                bài viết trong nhóm.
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
                        Quản trị viên hoặc người kiểm duyệt nhóm có thể lên lịch
                        đăng bài viết trong nhóm vào thời gian cụ thể.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Với bài viết đã lên lịch, quản trị viên và người kiểm
                        duyệt có thể tiết kiệm thời gian và tăng lượt tương tác.
                        Ví dụ: Quản trị viên xem được thời điểm nhóm hoạt động
                        tích cực nhất bằng công cụ Thông tin chi tiết. Sau đó,
                        họ có thể tạo bài viết vào thời điểm thuận tiện cho mình
                        và lên lịch đăng tự động vào thời gian có khả năng tiếp
                        cận nhiều người hơn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Lên lịch đăng bài viết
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
                            Nhấp vào (Tên) ơi, Bạn đang nghĩ gì thế? để bắt đầu
                            tạo bài viết. Bạn có thể phải nhấp vào Thảo luận ở
                            đầu nhóm trước.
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
                            Viết bài, rồi nhấp vào{' '}
                            <i className="fa-light fa-calendar-days"></i> bên
                            cạnh Đăng.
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
                            Chọn ngày và giờ bạn muốn đăng bài viết.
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
                            Nhấp vào <strong>Lên lịch</strong>.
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
                        Lưu ý: Tùy chọn này chỉ dành cho quản trị viên và người
                        kiểm duyệt, cũng như chỉ xuất hiện khi họ bắt đầu nhập
                        bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Chỉnh sửa, đổi lịch, hủy hoặc đăng bài viết đã lên lịch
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
                            Nhấp vào Bài viết đã lên lịch trong menu Công cụ
                            quản trị ở bên trái. Bạn có thể phải nhấn vào Quản
                            lý ở bên trái trước.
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
                            Chọn Đổi lịch đăng bài hay Đăng ngay hoặc nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn Chỉnh sửa bài viết hay Xóa bài viết.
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
                        Tìm hiểu thêm về bài viết đã lên lịch cho Trang Emso.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
        ]
      }
    ]
  },
  {
    id: 'control_group',
    title: 'Nhóm',
    title_helper: 'Quản lý mọi người và nội dung',
    list_item: [
      {
        id: 'control_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý thành viên',
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để quản lý thành viên nhóm Emso do tôi là quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Nhóm công khai
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trong nhóm công khai, mọi người có thể trở thành thành
                        viên mà không cần quản trị viên phê duyệt, còn khách
                        truy cập (người không phải là thành viên) có thể đăng
                        bài và bình luận nếu quản trị viên cho phép.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn có quyền chọn phê duyệt thành viên và khách truy cập
                        làm người tham gia trước khi họ đăng bài viết hoặc bình
                        luận lần đầu tiên. Sau khi người đó được phê duyệt làm
                        người tham gia, bạn có thể yêu cầu bài viết sau này của
                        họ vẫn phải cần quản trị viên phê duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách phê duyệt người tham gia và quản lý bài
                        viết trong nhóm công khai, cũng như về tính năng phê
                        duyệt trước thành viên.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Nhóm riêng tư
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm riêng tư, bạn có thể chọn bật
                        tính năng phê duyệt thành viên cho nhóm của mình. Điều
                        này nghĩa là quản trị viên hoặc người kiểm duyệt sẽ phải
                        phê duyệt yêu cầu làm thành viên trước khi ai đó tham
                        gia nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Để phê duyệt thành viên dễ dàng hơn, bạn có thể sử dụng
                        tính năng Hỗ trợ quản trị để tự động phê duyệt hoặc từ
                        chối yêu cầu làm thành viên bằng cách thiết lập tiêu
                        chí, chẳng hạn như tự động phê duyệt những người đã trả
                        lời câu hỏi chọn thành viên hoặc tự động từ chối những
                        người mới tạo tài khoản.
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên của một nhóm ẩn riêng tư, bạn có
                        thể chọn cho phép mọi người mời thành viên mới vào nhóm
                        bằng liên kết. Nếu cho phép lời mời tham gia nhóm bằng
                        liên kết, bạn có thể chọn đối tượng được quyền mời bằng
                        liên kết – bất kỳ ai trong nhóm, chỉ quản trị viên hoặc
                        quản trị viên và người kiểm duyệt – cũng như có thể vô
                        hiệu hóa các liên kết đang hoạt động.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách bật phê duyệt thành viên:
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
                            Nhấp vào Cài đặt nhóm ở menu bên trái.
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
                            Bên dưới Quản lý thành viên, nhấp vào{' '}
                            <i className="fa-solid fa-pen"></i> bên cạnh Ai có
                            thể phê duyệt yêu cầu làm thành viên.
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
                            Nhấp vào Chỉ quản trị viên và người kiểm duyệt rồi
                            nhấp vào Lưu.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography>
                        Bạn có thể thiết lập câu hỏi chọn thành viên rồi sử dụng
                        để quyết định có phê duyệt một thành viên nào đó hay
                        không.
                      </Typography>
                    )
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách thiết lập câu hỏi chọn thành viên:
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
                            Nhấp vào Câu hỏi chọn thành viên bên dưới Mọi người
                            trong menu bên trái.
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
                            Nhấp vào Thêm câu hỏi để thêm câu hỏi đầu tiên hoặc
                            Tạo để thêm câu hỏi mới.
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
                            Bên cạnh Quy tắc nhóm, nhấp vào{' '}
                            <i className="fa-regular fa-toggle-off"></i> để yêu
                            cầu thành viên đồng ý với Quy tắc nhóm.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '12',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách phê duyệt hoặc từ chối thành viên:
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
                            Nhấp vào Yêu cầu làm thành viên bên dưới Mọi người
                            trong menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Sau đó, bạn có thể:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc Từ chối từng yêu cầu.
                              </Typography>
                            )
                          },
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt tất cả hoặc Từ chối tất cả.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Để gửi ý kiến đóng góp cho người mà bạn từ chối,
                            nhấp vào more bên cạnh yêu cầu của họ, rồi chọn Từ
                            chối kèm theo ý kiến đóng góp. Khi bạn gửi ý kiến
                            đóng góp, hệ thống sẽ cho biết đây là ý kiến đóng
                            góp của "quản trị viên", nhưng sẽ không tiết lộ tên
                            của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '16',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách tắt liên kết đang hoạt động:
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
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn Chia sẻ.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Chọn Tắt liên kết, rồi chọn Tắt để xác nhận.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '17',
                    label_child: (
                      <Typography>
                        Tìm hiểu về tính năng phê duyệt trước thành viên.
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
              'Làm cách nào để lọc yêu cầu tham gia nhóm Emso mà tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách lọc yêu cầu tham gia nhóm mà bạn quản trị:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến nhóm của bạn và nhấp vào{' '}
                            <strong>Yêu cầu tham gia</strong> ở menu bên trái.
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
                            Ở đầu trang, chọn bộ lọc theo loại (ví dụ: Được mời,
                            Giới tính, Vị trí).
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
                            Sau khi áp dụng bộ lọc, bạn phê duyệt hoặc từ chối
                            yêu cầu bằng cách nhấp vào Phê duyệt hoặc Từ chối
                            bên cạnh tên của từng người. Để phê duyệt hoặc từ
                            chối tất cả các yêu cầu cùng một lúc, hãy nhấp vào
                            Phê duyệt tất cả hoặc Từ chối tất cả ở đầu trang.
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
              'Làm cách nào để quản lý câu hỏi chọn thành viên hoặc câu hỏi xét quyền tham gia nhóm Emso mà tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể đặt lên đến 3 câu
                        hỏi cho người yêu cầu tham gia nhóm để quyết định có nên
                        phê duyệt họ không. Các câu hỏi này gọi là câu hỏi chọn
                        thành viên trong nhóm riêng tư và có tên là câu hỏi xét
                        quyền tham gia trong nhóm công khai. Câu hỏi có giới hạn
                        độ dài là 200 ký tự.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Mọi người không bắt buộc phải trả lời câu hỏi chọn thành
                        viên và câu hỏi xét quyền tham gia. Tuy nhiên, quản trị
                        viên có thể sử dụng công cụ Hỗ trợ quản trị để tự động
                        phê duyệt hoặc từ chối mọi người dựa trên việc họ có trả
                        lời câu hỏi hay không.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thêm hoặc chỉnh sửa câu hỏi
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
                            Nhấp vào <strong>Quản lý</strong> ở menu bên trái.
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
                            Đối với nhóm riêng tư, nhấp vào Câu hỏi chọn thành
                            viên. Đối với nhóm công khai, nhấp vào Câu hỏi xét
                            quyền tham gia.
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
                            Nhấp vào <strong>Tạo</strong> hoặc{' '}
                            <strong>Chỉnh sửa</strong>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Thêm hoặc chỉnh sửa câu hỏi.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Chọn loại câu hỏi: <strong>Ô để đánh dấu</strong>,{' '}
                            <strong>Trắc nghiệm </strong>hoặc{' '}
                            <strong>Câu trả lời tự do</strong>.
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
                        Xem câu trả lời của người đã được phê duyệt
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
                            Nhấp vào <strong>Thành viên</strong> hoặc{' '}
                            <strong>Mọi người</strong> ở đầu nhóm. Nếu bạn không
                            nhìn thấy phần <strong>Thành viên</strong> hoặc{' '}
                            <strong>Mọi người</strong>, nhấp vào{' '}
                            <strong>Xem thêm</strong>.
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
                            Tìm người bạn muốn xem câu trả lời và nhấp vào tên
                            của người đó.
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
                            Cuộn xuống phần Câu hỏi chọn thành viên hoặc Câu hỏi
                            xét quyền tham gia và nhấp vào Xem câu trả lời.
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
                        Quản trị viên không thể xem câu trả lời được gửi trước
                        tháng 7/2021.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu thành viên tiềm năng thoát ra mà không trả lời
                            câu hỏi, yêu cầu tham gia của họ vẫn sẽ được gửi đi.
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
                            Nếu không trả lời câu hỏi, thành viên và người tham
                            gia tiềm năng sẽ nhận được 4 thông báo tự động (sau
                            3 giờ và 1, 2, 3 ngày). Sau 3 ngày sẽ không còn
                            thông báo nữa.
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
                            Thành viên và người tham gia có thể chỉnh sửa câu
                            trả lời của mình.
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
            id: '10',
            title_child: 'Cách xem thành viên của nhóm Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '4',
                    label_child: <Typography></Typography>,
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
                            Nhấp vào Thành viên (đối với nhóm riêng tư) hoặc Mọi
                            người (đối với nhóm công khai) ở trên cùng của nhóm.
                            Bạn có thể cần chọn Xem thêm trước.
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
                    id: '3',
                    label_child: (
                      <Typography>
                        Bất kỳ ai trên Emso đều có thể xem ai là thành viên của
                        nhóm công khai. Đối với nhóm riêng tư, bạn phải là thành
                        viên thì mới xem được các thành viên khác trong nhóm.
                        Lưu ý rằng Trang có thể tham gia nhóm riêng tư và bất kỳ
                        ai quản lý Trang đó cũng đều xem được thành viên trong
                        nhóm.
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
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thành viên: những người đã tham gia nhóm
                      </Typography>
                    ),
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
                            Có thể đăng bài, bình luận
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
                                Trường hợp ngoại lệ có thể xảy ra: nếu quản trị
                                viên bật tính năng phê duyệt người tham gia,
                                thành viên phải được phê duyệt làm người tham
                                gia thì mới có thể đăng, bình luận. Khi ai đó được phê
                                duyệt làm người tham gia, các bài viết của họ
                                trong tương lai vẫn cần quản trị viên phê duyệt.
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
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Khách truy cập: những người không phải là thành viên
                        nhóm
                      </Typography>
                    ),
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
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Trường hợp ngoại lệ có thể xảy ra: nếu quản trị
                                viên bật tính năng phê duyệt người tham gia,
                                khách truy cập sẽ phải được phê duyệt làm người
                                tham gia trước khi có thể đăng hoặc bình luận
                                lần đầu tiên. Khi ai đó được phê duyệt làm người
                                tham gia, các bài viết của họ trong tương lai
                                vẫn cần quản trị viên phê duyệt.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Không thể tham gia đoạn chat của cộng đồng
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
                        Người tham gia: thành viên hoặc khách truy cập đã đăng
                        hoặc bình luận trong nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cần phải có sự phê duyệt của quản trị viên nếu quản
                            trị viên bật tính năng phê duyệt người tham gia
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
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Lưu ý: khi có người được phê duyệt làm người
                                tham gia, các bài viết sau này của họ vẫn cần
                                được quản trị viên phê duyệt nếu quản trị viên
                                thiết lập tính năng phê duyệt bài viết
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Có thể tham gia đoạn chat của cộng đồng nếu người
                            tham gia là thành viên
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
                        Tìm hiểu cách quản lý bài viết nếu bạn là quản trị viên
                        nhóm công khai.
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
              'Tại sao nhóm Emso của tôi hiển thị tổng số thành viên khác với số lượng thành viên thực?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn thấy tổng số thành viên khác với số lượng thực
                        tế, khả năng là một số người trong nhóm hiện có tài
                        khoản không hoạt động.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Khi tài khoản của ai đó không hoạt động, bạn sẽ không
                        thể nhìn thấy hay tìm thấy người đó trên Emso. Dù vẫn
                        được tính là thành viên nhóm, họ không còn xuất hiện
                        trong nhóm nữa. Tài khoản có thể trở thành không hoạt
                        động nếu ai đó chọn bỏ kích hoạt hoặc Emso vô hiệu hóa
                        tài khoản đó.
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
        id: 'control_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '15',
            title_child:
              'Làm cách nào để quản lý bài viết cho nhóm Emso mà tôi là quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong nhóm công khai, khách truy cập (những người không
                        phải thành viên) có thể đăng và bình luận nếu quản trị
                        viên cho phép. Đồng thời, mọi người có thể trở thành
                        thành viên mà không cần quản trị viên phê duyệt. Bạn vẫn
                        có thể xem xét và phê duyệt mọi người trước khi họ đăng
                        bài hoặc bình luận.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Có 2 công cụ chính để quản lý bài viết của khách truy
                        cập và thành viên:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Phê duyệt người tham gia: bạn có thể phê duyệt thành
                            viên và khách truy cập để họ bắt đầu đăng bài hoặc
                            bình luận. Sau khi một người nào đó được phê duyệt
                            làm người tham gia, bạn vẫn có thể yêu cầu các bài
                            viết sau này của họ cần quản trị viên phê duyệt bằng
                            tính năng phê duyệt bài viết.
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
                            Phê duyệt người tham gia: bạn có thể phê duyệt thành
                            viên và khách truy cập để họ bắt đầu đăng bài hoặc
                            bình luận. Sau khi một người nào đó được phê duyệt
                            làm người tham gia, bạn vẫn có thể yêu cầu các bài
                            viết sau này của họ cần quản trị viên phê duyệt bằng
                            tính năng phê duyệt bài viết.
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
                        Bạn cũng phê duyệt được trước một số thành viên để họ
                        đăng bài và bình luận mà không cần quản trị viên phê
                        duyệt. Ngoài ra, bạn có thể cho phép người tham gia được
                        phê duyệt xem xét các yêu cầu tham gia từ bạn bè của họ
                        để góp phần tiết kiệm thời gian cho quản trị viên và
                        người kiểm duyệt. Nếu không muốn bật tính năng phê duyệt
                        bài viết nhưng lo ngại về spam, bạn có thể sử dụng thư
                        mục Có thể là spam.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về sự khác biệt giữa thành viên, khách
                        truy cập và người tham gia trong nhóm công khai.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Nhóm riêng tư',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể yêu cầu gửi bài
                        viết của thành viên cho quản trị viên phê duyệt trước
                        khi bài xuất hiện trong nhóm.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách yêu cầu phê duyệt bài viết:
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
                            Nhấp vào Cài đặt ở menu bên trái.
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
                            Trong phần Quản lý cuộc thảo luận, nhấp vào{' '}
                            <i className="fa-solid fa-pen"></i> bên cạnh Cần phê
                            duyệt bài viết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Bật.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Lưu.</Typography>,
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
                        Cách phê duyệt hoặc từ chối bài viết:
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
                            Nhấp vào Bài viết đang chờ trong phần Kiểm duyệt ở
                            menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Sau đó, bạn có thể:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc Từ chối từng bài viết đang chờ.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Phê duyệt hoặc từ chối nhiều bài viết đang chờ
                                bằng cách nhấp vào white box with gray outline ở
                                đầu trang, bỏ chọn các bài viết bạn không muốn
                                áp dụng hành động hàng loạt, rồi nhấp vào Phê
                                duyệt hoặc Từ chối.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Nhấp vào{' '}
                                <i className="fa-light fa-circle-ellipsis"></i>{' '}
                                để Từ chối bài viết và góp ý hoặc Sao chép liên
                                kết để chia sẻ với quản trị viên.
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
                        Bất kỳ quản trị viên nào trong nhóm đều có thể phê duyệt
                        bài viết. Bạn có thể phê duyệt trước một số thành viên
                        để họ đăng bài trong nhóm mà không cần quản trị viên phê
                        duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Emso có thể vô hiệu hóa nhóm nếu thành viên đăng
                        nội dung vi phạm nhưng quản trị viên hoặc người kiểm
                        duyệt vẫn phê duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Lưu ý rằng tính năng Hỗ trợ quản trị sẽ tự động từ chối
                        bài viết đang chờ nếu bài viết đó đáp ứng bất kỳ tiêu
                        chí nào.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>Cách tự động quản lý bình luận:</Typography>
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
                            Nhấp vào Hỗ trợ quản trị trong phần Kiểm duyệt ở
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
                          <Typography>
                            Trong phần Quản lý bình luận, nhấp vào Thêm bên cạnh
                            Từ chối bình luận nếu.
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
                            Chọn một bộ tiêu chí đặt sẵn và nhấp vào Áp dụng
                            tiêu chí, hoặc nhấp vào Xem thêm tùy chọn, rồi chọn
                            tiêu chí của bạn và nhấp vào Cập nhật.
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
                      <Typography>
                        Lưu ý rằng tính năng Hỗ trợ quản trị sẽ tự động từ chối
                        bình luận nếu bình luận đó khớp vào bất kỳ tiêu chí nào.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '20',
            title_child:
              'Tại sao có bài viết trống trong nhóm Emso mà tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bài viết trống có thể xuất hiện trong nhóm Emso của bạn
                        nếu ai đó tạo bài viết và sau đó lại chỉnh sửa hoặc gỡ
                        nội dung của bài viết đó. Với vai trò quản trị viên
                        nhóm, bạn có thể gỡ bài viết khỏi nhóm hoặc từ chối bài
                        viết ở hàng đợi bài viết đang chờ.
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
        id: 'control_group2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thực thi và kiểm duyệt',
        item_child: [
          {
            id: '21',
            title_child: 'Làm cách nào để xóa hoặc cấm ai đó khỏi nhóm Emso?',
            box_child: (
              <Typography>
                Quản trị viên nhóm và người kiểm duyệt có thể cấm hoặc xóa thành
                viên khỏi nhóm.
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
                      <Typography>Cách xóa hoặc cấm thành viên:</Typography>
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
                            Nhấp vào Thành viên bên dưới ảnh bìa.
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
                            Tìm thành viên bạn muốn xóa hoặc cấm.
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
                            cạnh tên của họ và chọn Xóa thành viên hoặc Cấm khỏi
                            nhóm.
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
                                Nhấp để chọn ô bên cạnh Xóa hoạt động gần đây
                                nếu bạn muốn xóa bài viết, bình luận, cảm xúc,
                                cuộc thăm dò ý kiến và lời mời tham gia đang chờ
                                phê duyệt trong 7 ngày qua của họ.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nếu bạn đang xóa thành viên và đồng thời cũng
                                muốn cấm họ, hãy nhấp vào Cấm [tên].
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Để ngăn thành viên bạn đã cấm tham gia lại bằng
                                trang cá nhân khác, hãy chọn Cấm các trang cá
                                nhân của [tên] trong tương lai. Lưu ý rằng Emso
                                có thể sẽ không thể phát hiện được tất cả tài
                                khoản mới.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Xác nhận.</Typography>,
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
            id: '22',
            title_child:
              'Làm cách nào để tạm thời đình chỉ thành viên trong nhóm Emso mà tôi làm quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể tạm thời không cho
                        ai đó đăng bài, bình luận, bày tỏ cảm xúc, tham gia đoạn
                        chat cộng đồng và tạo hoặc tham gia phòng họp mặt trong
                        nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cách tạm thời đình chỉ thành viên nhóm:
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
                            Nhấp vào Thành viên hoặc Mọi người ở đầu nhóm. Nếu
                            bạn không thấy mục Thành viên hoặc Mọi người, hãy
                            nhấp vào Xem thêm.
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
                            Tìm người mà bạn muốn đình chỉ và nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i>, rồi
                            chọn Đình chỉ trong nhóm.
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
                            Chọn khoảng thời gian bạn muốn ngăn người này đăng
                            hoặc bình luận trong nhóm.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Đình chỉ.</Typography>,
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
                        Cách tự động đình chỉ một người đã bị gỡ nhiều bài viết,
                        bình luận hoặc nội dung gửi vào đoạn chat cộng đồng
                        trong 24 giờ qua:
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
                          <Typography>Nhấp vào Quản lý ở trên cùng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Hỗ trợ quản trị ở menu bên trái.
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
                            Trong phần Quản lý mọi người, nhấp vào Thêm bên cạnh
                            mục Đình chỉ nếu.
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
                            Tiếp theo, bạn có thể chọn một trong hai hành động
                            sau:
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
                                Chọn nhóm các tiêu chí đặt sẵn và nhấp vào Áp
                                dụng tiêu chí. Nếu bạn muốn sửa đổi tiêu chí đặt
                                sẵn, hãy nhấp vào{' '}
                                <i className="fa-light fa-circle-ellipsis"></i>{' '}
                                rồi chọn Chỉnh sửa, sau đó thay đổi tiêu chí và
                                nhấp vào Cập nhật rồi nhấp vào Áp dụng tiêu chí.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nhấp vào Xem thêm lựa chọn, rồi chọn tiêu chí
                                bạn muốn và nhấp vào Cập nhật.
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
                        Tìm hiểu cách hoàn tác hành động mà công cụ Hỗ trợ quản
                        trị đã thực hiện hoàn tất. Tìm hiểu cách tự động đình
                        chỉ những người đã bị báo cáo trong phòng họp mặt nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi bạn đình chỉ thành viên nhóm thì lần tiếp theo
                            truy cập nhóm, họ sẽ thấy khả năng đăng bài, bình
                            luận, bày tỏ cảm xúc, tham gia đoạn chat cộng đồng
                            và tạo hoặc tham gia phòng họp mặt trong nhóm của họ
                            đã tạm thời bị tắt.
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
                            Nếu một thành viên nhóm có trang cá nhân bổ sung và
                            bạn đình chỉ bất kỳ trang cá nhân nào của người này:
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
                                Họ vẫn có thể tham gia nhóm bằng bất kỳ trang cá
                                nhân nào đã là thành viên nhóm
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Trước khi thời gian đình chỉ kết thúc, họ không
                                thể xem, tham gia hoặc gia nhập nhóm bằng bất kỳ
                                trang cá nhân nào chưa là thành viên nhóm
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
            id: '24',
            title_child:
              'Làm cách nào để gỡ bài viết trong nhóm Emso mà tôi quản trị?',
            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Quản trị viên và người kiểm duyệt có thể gỡ bài viết
                        khỏi nhóm và đưa ra phản hồi về lý do gỡ bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách gỡ bài viết khỏi nhóm của bạn:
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
                            Tìm bài viết muốn gỡ rồi nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải bài viết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Gỡ bài viết.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Chọn quy tắc mà bài viết đã vi phạm và thêm ghi chú
                            (không bắt buộc) của quản trị viên.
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
                            Nhấp vào bên cạnh Chia sẻ các quy tắc bị vi phạm và
                            ghi chú với [Name] để chia sẻ ý kiến đóng góp về lý
                            do gỡ bài viết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: <Typography>Nhấp vào Xác nhận.</Typography>,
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
                        Nếu bạn thêm ghi chú của quản trị viên, tác giả bài viết
                        sẽ nhận được thông báo rằng bài viết của họ đã bị gỡ.
                        Nếu nhấp vào thông báo, họ sẽ xem được quy tắc mà bài
                        viết của mình vi phạm và ghi chú từ quản trị viên trong
                        vòng 14 ngày.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bạn kèm theo ghi chú từ quản trị viên thì
                        quản trị viên sẽ ẩn danh, không nêu cá nhân cụ thể.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '26',
            title_child:
              'Làm cách nào để thiết lập thông báo kiểm duyệt cho nhóm Emso của tôi?',
            box_child: (
              <Typography>
                Chỉ quản trị viên và người kiểm duyệt mới có thể thiết lập thông
                báo kiểm duyệt trong nhóm.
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
                        Khi thiết lập thông báo kiểm duyệt trong nhóm Emso của
                        mình, bạn sẽ nhận được thông báo khi có các bài viết
                        hoặc bình luận cần lưu ý. Có 3 loại thông báo kiểm
                        duyệt:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thông báo về từ khóa: Thông báo cho bạn khi các
                            thành viên sử dụng một số từ hoặc cụm từ nào đó
                            trong nhóm.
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
                            Thông báo về loại tương tác: Thông báo cho bạn khi
                            các bài viết hoặc bình luận trong nhóm nhận được một
                            số bình luận, phản hồi hoặc cảm xúc nào đó dựa trên
                            tiêu chí bạn đặt ra.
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
                            Thông báo về xung đột: Thông báo cho bạn khi có thể
                            xảy ra xung đột trong các bình luận về bài viết.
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
                        Cách thiết lập thông báo kiểm duyệt:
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
                            Nhấp vào Thông báo kiểm duyệt trong menu bên trái,
                            rồi nhấp vào <i className="fa-solid fa-gear"></i>.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Thông báo về từ khóa:</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Cách thêm hoặc chỉnh sửa từ khóa: Nhấp vào Tạo
                                hoặc Chỉnh sửa bên cạnh Từ khóa, viết từ khóa,
                                rồi nhấp vào Thêm, rồi{' '}
                                <i className="fa-solid fa-left"></i>.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Cách xóa từ khóa: Nhấp vào X bên cạnh từ khóa
                                bạn muốn xóa, rồi nhấp vào{' '}
                                <i className="fa-solid fa-left"></i>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Truy cập emso.com/groups và chọn nhóm của bạn.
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
                                Cách thêm thông báo về hoạt động tương tác: Nhấp
                                vào Tạo bên cạnh Hoạt động tương tác, rồi chọn
                                loại nội dung, loại hoạt động tương tác và số
                                lượng, sau đó nhấp vào Lưu.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Cách xóa thông báo về loại tương tác: Nhấp vào{' '}
                                <i className="fa-light fa-circle-ellipsis"></i>,
                                rồi Xóa thông báo, sau đó Xóa để xác nhận.
                              </Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Cách chỉnh sửa thông báo về loại tương tác: Nhấp
                                vào{' '}
                                <i className="fa-light fa-circle-ellipsis"></i>,
                                rồi Chỉnh sửa thông báo, sau đó chỉnh sửa và
                                nhấp vào Cập nhật. Nhấp vào Cập nhật lần nữa để
                                xác nhận.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Thông báo về xung đột: Nút chuyển bên cạnh Xung đột
                            để bật/tắt thông báo về xung đột.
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
                        Cách xem lại thông báo kiểm duyệt:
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
                            Nhấp vào Thông báo kiểm duyệt trong menu bên trái.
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
                            Đối với thông báo về từ khóa và thông báo về loại
                            tương tác: nhấp vào Bỏ qua để bỏ qua thông báo hoặc
                            nhấp vào Gỡ để gỡ nội dung khỏi nhóm.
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
                            Đối với thông báo về xung đột: nhấp vào Bỏ qua để bỏ
                            qua thông báo hoặc nhấp vào Xem bài viết để xem xung
                            đột có thể có. Sau đó, bạn có thể kiểm duyệt nội
                            dung bằng cách thực hiện các hành động như: đình chỉ
                            ai đó, gắn thẻ quy tắc, giảm tần suất bình luận hoặc
                            tạm thời giới hạn hoạt động của ai đó trong nhóm.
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
                        Không giới hạn số lượng thông báo về từ khóa mà bạn có
                        thể thêm.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý: bạn chỉ nhận được thông báo về hoạt động tương
                        tác nếu tiêu chí được đáp ứng trong khoảng thời gian một
                        giờ. Ví dụ: nếu đặt thông báo về hoạt động tương tác cho
                        các bài viết nhận được 100 bình luận, bạn sẽ nhận được
                        thông báo nếu có bài viết nhận được 100 bình luận trong
                        khoảng thời gian 1 giờ. Bạn sẽ không nhận được thông báo
                        nếu mất hơn một giờ thì bài viết mới nhận được 100 bình
                        luận.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '28',
            title_child:
              'Làm cách nào để gắn thẻ một quy tắc trong nhóm Emso mà tôi làm quản trị viên?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên nhóm, bạn có thể nhắc nhở thành
                        viên về quy tắc nhóm bằng cách gắn thẻ một hoặc nhiều
                        quy tắc trong bình luận hoặc bài viết.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách gắn thẻ một quy tắc trong bình luận hoặc bài viết:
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
                            Nếu bạn muốn gắn thẻ một quy tắc trong bình luận,
                            nhấp vào Bình luận bên dưới bài viết bạn muốn bình
                            luận. Nếu bạn muốn gắn thẻ một quy tắc trong bài
                            viết, nhấp vào Bạn đang nghĩ gì? hoặc Tạo bài viết
                            công khai.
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
                            Nhập dấu @, rồi nhấp vào những quy tắc mà bạn muốn
                            gắn thẻ trong bình luận hoặc bài viết.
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
                        Tìm hiểu thêm về cách tạo và xóa quy tắc, cũng như cách
                        quản trị viên và người kiểm duyệt gỡ bài viết và chọn
                        quy tắc mà bài viết đó vi phạm.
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
        id: 'creat_group4',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Đội ngũ quản trị viên và người kiểm duyệt',
        item_child: [
          {
            id: '33',
            title_child:
              'Sự khác biệt giữa quản trị viên và người kiểm duyệt trong nhóm Emso là gì?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có 2 vai trò cho những người quản lý nhóm: quản trị viên
                        và người kiểm duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bảng bên dưới chỉ ra các vai trò và những việc mà các
                        vai trò này có thể làm:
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
                        show: false
                      },
                      {
                        id: '2',
                        text: 'Quản trị viên',
                        show: true
                      },
                      {
                        id: '3',
                        text: '	Người kiểm duyệt',
                        show: true
                      }
                    ],
                    tb: [
                      {
                        id: '1',
                        name: 'Chỉ định thành viên khác làm quản trị viên hoặc người kiểm duyệt',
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
                        name: 'Xóa quản trị viên hoặc người kiểm duyệt',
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
                        Huy hiệu có thể xuất hiện bên cạnh tên của quản trị viên
                        hoặc người kiểm duyệt trên bài viết và bình luận của họ
                        trong nhóm và trang cá nhân nhóm. Lưu ý rằng quản trị
                        viên và người kiểm duyệt có thể chọn không hiển thị huy
                        hiệu của họ.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '34',
            title_child:
              'Làm cách nào để chỉ định ai đó làm quản trị viên hoặc người kiểm duyệt nhóm Emso?',
            box_child: (
              <Typography>
                Quản trị viên nhóm hiện tại có thể chỉ định người khác làm quản
                trị viên hoặc người kiểm duyệt.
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
                        Cách chỉ định ai đó làm quản trị viên hoặc người kiểm
                        duyệt nhóm của bạn:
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
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào Thành viên bên dưới ảnh bìa của nhóm. Nếu
                            không thấy lựa chọn Thành viên, hãy nhấp vào Xem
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh người bạn muốn chỉ định làm quản trị viên hoặc
                            người kiểm duyệt.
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
                            Chọn Mời làm quản trị viên hoặc Mời làm người kiểm
                            duyệt, rồi nhấp vào Gửi lời mời.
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
                        Để hủy lời mời ai đó làm quản trị viên hoặc người kiểm
                        duyệt nhóm, hãy đi đến Quản trị viên & người kiểm duyệt
                        đã mời. Sau đó, nhấp vào bên cạnh tên của họ và chọn Hủy
                        lời mời làm quản trị viên hoặc Hủy lời mời làm người
                        kiểm duyệt.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Thành viên nhóm phải đang hoạt động trong nhóm để nhận
                        vai trò quản trị viên. Lưu ý rằng sau khi bạn chỉ định
                        một người làm quản trị viên, họ sẽ có thể xóa thành viên
                        hoặc quản trị viên khác, thêm quản trị viên mới, chỉnh
                        sửa cài đặt và mô tả nhóm. Tìm hiểu cách để chỉ định
                        Trang làm quản trị viên của nhóm.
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
                    label_child: <>Lưu ý:</>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi nhóm không có bất kỳ quản trị viên nào đang hoạt
                            động, Emso có thể xác định và mời (các) thành viên
                            nhóm đủ điều kiện làm quản trị viên. Chúng tôi xem
                            quản trị viên là không hoạt động nếu họ đã không
                            kiểm duyệt hoặc tương tác với nhóm trong khoảng thời
                            gian dài. Khi chọn thành viên đủ điều kiện để thêm
                            làm quản trị viên, chúng tôi cân nhắc đến các yếu tố
                            như mức độ tương tác của họ và việc họ từng vi phạm
                            Tiêu chuẩn cộng đồng hay không.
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
                            Nếu nhóm không có bất kỳ quản trị viên nào, thành
                            viên có thể nhận vai trò quản trị viên.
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
                            Trong một số trường hợp, tài khoản xám không thể làm
                            quản trị viên nhóm. Nếu có tài khoản xám và muốn trở
                            thành quản trị viên nhóm, bạn có thể tạo tài khoản
                            mới.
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
                            Bạn có thể chọn nêu bật một quản trị viên cụ thể
                            trên ảnh bìa của nhóm.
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
                        Tìm hiểu thêm về sự khác biệt giữa quản trị viên và
                        người kiểm duyệt.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '35',
            title_child:
              'Làm cách nào để gỡ vai trò quản trị viên hoặc người kiểm duyệt của ai đó trong nhóm Emso của tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chỉ quản trị viên mới có thể gỡ vai trò quản trị viên
                        hoặc người kiểm duyệt của một thành viên trong nhóm.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách gỡ vai trò quản trị viên hoặc người kiểm duyệt của
                        một thành viên nhóm:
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
                            Nhấp vào Thành viên bên dưới ảnh bìa của nhóm. Nếu
                            bạn không thấy mục Thành viên, hãy nhấp vào Xem
                            thêm.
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
                            Bên dưới Quản trị viên & người kiểm duyệt, nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh tên thành viên mà bạn muốn gỡ vai trò.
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
                            Chọn Gỡ vai trò quản trị viên hoặc Gỡ vai trò người
                            kiểm duyệt, rồi nhấp vào Xác nhận.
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
                        Lưu ý rằng sau khi bạn gỡ vai trò quản trị viên của
                        người nào đó, họ sẽ không thể xóa thành viên hoặc quản
                        trị viên, thêm quản trị viên mới hoặc chỉnh sửa phần cài
                        đặt và mô tả nhóm được nữa. Nếu người tạo nhóm đồng thời
                        là quản trị viên của nhóm, vai trò này sẽ không bị gỡ
                        trừ khi họ tự rời khỏi nhóm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '36',
            title_child:
              'Chat với quản trị viên và người kiểm duyệt khác trong nhóm Emso',
            box_child: (
              <Typography>
                Đoạn chat cộng đồng là đoạn chat dành riêng cho nhóm Emso. Lưu ý
                rằng một số người, nhóm hoặc quốc gia hiện chưa dùng được tính
                năng này.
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
                        Đoạn chat cộng đồng là đoạn chat dành riêng cho nhóm
                        Emso. Lưu ý rằng một số người, nhóm hiện
                        chưa dùng được tính năng này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Truy cập Đoạn chat với quản trị viên & người kiểm duyệt
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Từ emso.com trên máy tính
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
                            Chọn Quản trị viên & người kiểm duyệt ở bên trái.
                            Bạn có thể phải nhấp vào Lướt xem trước.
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
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Từ Emso chat.com trên máy tính
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chọn nhóm của bạn ở menu bên trái.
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
                            Chọn Quản trị viên & người kiểm duyệt ở bên trái.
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
                    label_child: <Typography>Lưu ý</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hiện tại, chỉ một số nhóm dùng được Đoạn chat với
                            quản trị viên & người kiểm duyệt.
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
                            Bạn chỉ có thể tạo Đoạn chat với quản trị viên &
                            người kiểm duyệt trên Emso nhưng có thể truy cập
                            đoạn chat này trên cả Emso chat lẫn Emso chat.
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
                            Bạn không thể chỉnh sửa tên, phần mô tả, ảnh hoặc
                            quyền riêng tư của Đoạn chat với quản trị viên &
                            người kiểm duyệt.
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
                    label_child: <Typography>Tìm hiểu cách</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Tìm hiểu cách</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Quản lý đoạn chat trong nhóm của bạn.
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
            id: '38',
            title_child:
              'Làm sao để có được huy hiệu quản trị viên hoặc người kiểm duyệt trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Huy hiệu quản trị viên và huy hiệu người kiểm duyệt phân
                        biệt quản trị viên và người kiểm duyệt nhóm với những
                        thành viên còn lại trong nhóm bằng cách làm cho họ trở
                        nên dễ nhận biết. Huy hiệu sẽ xuất hiện bên cạnh tên của
                        quản trị viên hoặc người kiểm duyệt.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Hiện tại, huy hiệu tự động hiển thị trong nhóm có từ 50
                        thành viên trở lên. Không thể ẩn huy hiệu.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },

          {
            id: '39',
            title_child:
              'Điều gì sẽ xảy ra khi nhóm Emso không có quản trị viên?',
            box_child: (
              <Typography>
                Tất cả các nhóm đều phải có quản trị viên.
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
                      <Typography>Cách nhận vai trò quản trị viên:</Typography>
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
                            Nhấp vào Khác bên dưới ảnh bìa của nhóm, rồi nhấp
                            vào Thành viên.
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
                            Nhấp vào Trở thành quản trị viên bên dưới Quản trị
                            viên & người kiểm duyệt.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Xác nhận.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chỉ có thể nhận một vị trí quản trị viên. Sau khi
                            người tạo rời khỏi nhóm, không thể cấp vai trò người
                            tạo cho quản trị viên hay người kiểm duyệt.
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
                            Nếu nhóm không có quản trị viên, Emso có thể gợi ý
                            một vài thành viên trở thành quản trị viên dựa vào
                            nhiều tín hiệu. Các tín hiệu này bao gồm cấp độ tham
                            gia hiện tại và liệu họ có phải là quản trị viên của
                            bất kỳ nhóm Emso nào khác không. Emso cũng có thể
                            lưu trữ nhóm nếu nhóm không có quản trị viên trong
                            một khoảng thời gian.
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
                            Trường hợp bạn không thể xác nhận vai trò quản trị
                            viên trong nhóm, có thể là do có người kiểm duyệt
                            hoặc người khác gần đây được mời làm quản trị viên.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Xác nhận.</Typography>,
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
    id: 'fix_group',
    title: 'Nhóm',
    title_helper: 'Khắc phục sự cố',
    list_item: [
      {
        id: 'fix_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quyền truy cập',
        item_child: [
          {
            id: '1',
            title_child:
              'Tại sao tôi không thể đăng, bình luận hoặc tham gia nhóm Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đã bị hạn chế khả năng đăng, bình luận hoặc tham
                        gia trong nhóm, nguyên nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Quản trị viên nhóm đã tạm thời vô hiệu hóa khả năng
                            đăng, bình luận hoặc tham gia của bạn trong nhóm. Có
                            thể họ đã tạm thời đình chỉ bạn, tạm thời giới hạn
                            tần suất bạn có thể đăng hay bình luận hoặc giảm tần
                            suất bình luận về bài viết.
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
                            Emso đã tạm thời vô hiệu hóa khả năng đăng, bình
                            luận hoặc tham gia của bạn trong nhóm. Emso cũng có
                            thể yêu cầu quản trị viên nhóm phê duyệt bài viết
                            của bạn trong nhóm. Những hạn chế này có thể do các
                            yếu tố như hành vi vi phạm Tiêu chuẩn cộng đồng của
                            Emso. Tìm hiểu thêm về biện pháp hạn chế và cảnh cáo
                            trên Emso.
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
                        Chúng tôi hiểu rằng tình trạng này có thể gây phiền
                        lòng. Bạn nên kiểm tra Hộp thư hỗ trợ để xem thông tin
                        khác (nếu có) về khả năng đăng, bình luận hoặc tham gia
                        của mình trong nhóm. Nếu Emso gỡ nội dung của bạn nhưng
                        bạn cho rằng nội dung đó không vi phạm Tiêu chuẩn cộng
                        đồng của chúng tôi thì thông thường, bạn có thể yêu cầu
                        xem xét lại quyết định mà mình không đồng ý. Tìm hiểu
                        cách yêu cầu xem xét lại.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng nếu bạn có trang cá nhân bổ sung và bất kỳ
                        trang cá nhân nào của bạn bị đình chỉ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn vẫn có thể tham gia nhóm bằng bất kỳ trang cá
                            nhân nào của mình mà đã là thành viên nhóm và không
                            bị đình chỉ hoặc bị cấm.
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
                            Cho đến khi thời gian đình chỉ kết thúc, bạn sẽ
                            không thể xem, tham gia hay gia nhập nhóm bằng bất
                            kỳ trang cá nhân nào của mình mà chưa là thành viên
                            nhóm.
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
              'Tại sao tôi mất quyền truy cập vào nhóm Emso của mình?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Nếu là người kiểm duyệt hoặc quản trị viên nhóm, bạn có
                        thể mất quyền truy cập nhóm của mình khi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Ai đó quản lý nhóm này thay đổi vai trò của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Tài khoản của bạn bị hack.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhóm của bạn bị gỡ.</Typography>,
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
                        Nếu là thành viên nhóm, bạn có thể mất quyền truy cập
                        nhóm khi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Nhóm bị gỡ.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Quản trị viên nhóm đã xóa hoặc cấm bạn khỏi nhóm.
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
            title_child:
              'Tại sao tôi không thể tìm thấy nhóm Emso của mình trong tìm kiếm?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu không tìm thấy nhóm của bạn trong kết quả tìm kiếm
                        trên Emso, đó có thể là do:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhóm của bạn đang ẩn khỏi kết quả tìm kiếm. Tìm hiểu
                            thêm về sự khác biệt giữa nhóm hiển thị và nhóm ẩn.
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
                            Có thể bạn đã sơ ý nhập sai tên nhóm trong phần tìm
                            kiếm.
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
                            Có thể nhóm đó đã bị xóa do vi phạm Tiêu chuẩn cộng
                            đồng của chúng tôi.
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
                            Có thể bạn đã bị chặn hoặc xóa khỏi nhóm.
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
                        Kết quả tìm kiếm của Emso dựa trên các yếu tố như hoạt
                        động trong cộng đồng Emso và hoạt động của bạn trên
                        Emso. Tìm hiểu thêm về những gì hiển thị trong kết quả
                        tìm kiếm trên Emso.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn là quản trị viên của một nhóm đã bị xóa, hãy tìm
                        hiểu cách kháng nghị quyết định của Emso về việc vô hiệu
                        hóa nhóm.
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
              'Khôi phục tài khoản nếu bạn cho rằng tài khoản Emso của mình bị hack hoặc nếu ai đó đang sử dụng trái phép tài khoản của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu cho rằng ai đó đã hack hoặc chiếm tài khoản của
                        mình, bạn nên truy cập trang này để bảo vệ tài khoản.
                        Chúng tôi sẽ yêu cầu bạn thay đổi mật khẩu và xem lại
                        hoạt động đăng nhập gần đây.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tài khoản của bạn có thể đã bị hack nếu bạn thấy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Email hoặc mật khẩu đã thay đổi.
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
                            Tên hoặc ngày sinh đã thay đổi.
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
                            Có lời mời kết bạn gửi đến những người mà bạn không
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
                            Tin nhắn gửi đi nhưng bạn không phải là người viết.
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
                            Có những bài viết hoặc quảng cáo được thực hiện
                            nhưng không phải do bạn tạo ra.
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
                        Bạn cũng có thể cân nhắc các công cụ và bí quyết này để
                        giữ an toàn cho tài khoản của mình. Bạn cũng có thể tìm
                        hiểu cách tự bảo vệ mình trước phần mềm độc hại có khả
                        năng ảnh hưởng đến tài khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu email liên kết với tài khoản Emso đã thay
                        đổi, bạn có thể hủy bỏ thay đổi này. Khi email thay đổi,
                        chúng tôi sẽ gửi tin nhắn đến tài khoản email trước cùng
                        với một liên kết đặc biệt. Bạn có thể nhấp vào liên kết
                        này để hủy bỏ việc thay đổi email và bảo vệ tài khoản.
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
        id: 'fix_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Khắc phục sự cố',
        item_child: [
          {
            id: '5',
            title_child:
              'Làm cách nào để khắc phục sự cố khi có tính năng nào đó trên Emso không hoạt động?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu có tính năng nào đó trên Emso không hoạt động bình
                        thường, ví dụ như không hiển thị nội dung hoặc không thể
                        tải dữ liệu, bạn có thể khắc phục sự cố theo một số cách
                        như sau:
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Máy tính
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Làm mới trang.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đóng trang và mở lại.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Xóa bộ nhớ đệm bằng cách đi tới cài đặt trình duyệt.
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
                            Thử lại bằng trình duyệt khác (ví dụ: nếu bạn đang
                            sử dụng Chrome, hãy thử chuyển sang Firefox).
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Khởi động lại máy tính.</Typography>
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
                        iPhone hoặc iPad
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cập nhật ứng dụng. Nếu bạn gặp sự cố khi tải ứng
                            dụng xuống, hãy kiểm tra kết nối Internet. Để có kết
                            quả tốt nhất, hãy kết nối với Wi-Fi trước khi tải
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
                            Đảm bảo rằng bạn đã kết nối với mạng Wi-Fi hoặc dữ
                            liệu đáng tin cậy.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Đóng ứng dụng và mở lại.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Khởi động lại thiết bị.</Typography>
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
                        Android
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cập nhật ứng dụng emso. Nếu bạn gặp sự cố khi tải
                            ứng dụng xuống, hãy kiểm tra kết nối Internet. Để có
                            kết quả tốt nhất, hãy kết nối với Wi-Fi trước khi
                            tải xuống.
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
                            Đảm bảo rằng bạn đã kết nối với mạng Wi-Fi hoặc dữ
                            liệu đáng tin cậy.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Đóng ứng dụng và mở lại.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Khởi động lại thiết bị.</Typography>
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
                        Trình duyệt di động
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Làm mới trang.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đóng trang và mở lại.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Xóa bộ nhớ đệm.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Thử lại bằng trình duyệt khác (ví dụ: nếu bạn đang
                            sử dụng Chrome, hãy thử chuyển sang Firefox).
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Khởi động lại thiết bị.</Typography>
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
                      <Typography>
                        Tính năng nào đó có thể không tải được bình thường do
                        cách cài đặt của bạn hoặc người khác. Thử tìm kiếm trong
                        Trung tâm trợ giúp sự cố mà bạn đang gặp phải. Bạn cũng
                        có thể gặp sự cố nếu chỉ có một số người mới sử dụng
                        được một tính năng nào đó hoặc nếu bạn đã bị chặn nên
                        không thể thực hiện một thao tác nào đó, chẳng hạn như
                        đăng, bình luận hay chia sẻ.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Báo cáo sự cố trên Emso.',
            box_child: (
              <Typography>
                Quy trình này dùng để báo cáo sự cố trên Emso, chẳng hạn như
                tính năng bị lỗi hoặc vấn đề về thanh toán. Bạn cũng có thể tìm
                hiểu cách báo cáo những nội dung khác trên Emso, chẳng hạn như
                Trang, trang cá nhân, bài viết hoặc quảng cáo.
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
                        Dựa trên báo cáo của người dùng Emso, chúng tôi có thể
                        xác định và khắc phục khi xảy ra lỗi. Nếu bạn cung cấp
                        chi tiết (ví dụ: thêm ảnh chụp màn hình và phần mô tả),
                        chúng tôi có thể tìm ra sự cố dễ dàng hơn. Báo cáo sự cố
                        khi sự cố đó xảy ra giúp cải thiện Emso và chúng tôi
                        đánh giá cao việc bạn đã dành thời gian cung cấp cho
                        chúng tôi thông tin này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo sự cố trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Đăng nhập Emso bằng máy tính.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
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
                        id: '3',
                        textChild: (
                          <Typography>
                            Chọn Trợ giúp & hỗ trợ, rồi chọn Báo cáo sự cố và
                            làm theo hướng dẫn trên màn hình.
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
                        Báo cáo vấn đề khác hoặc khắc phục sự cố khác
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Báo cáo nội dung lạm dụng hoặc spam.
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
                            Tìm hiểu cách báo cáo nội dung trên Emso, chẳng hạn
                            như trang cá nhân, bài viết, Trang, quảng cáo và hơn
                            thế nữa.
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
                            Tìm hiểu cách báo cáo nội dung trên Emso, chẳng hạn
                            như trang cá nhân, bài viết, Trang, quảng cáo và hơn
                            thế nữa.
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
            title_child:
              'Khôi phục tài khoản nếu bạn cho rằng tài khoản Emso của mình bị hack hoặc nếu ai đó đang sử dụng trái phép tài khoản của bạn',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu cho rằng ai đó đã hack hoặc chiếm tài khoản của
                        mình, bạn nên truy cập trang này để bảo vệ tài khoản.
                        Chúng tôi sẽ yêu cầu bạn thay đổi mật khẩu và xem lại
                        hoạt động đăng nhập gần đây.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tài khoản của bạn có thể đã bị hack nếu bạn thấy:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Email hoặc mật khẩu đã thay đổi.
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
                            Tên hoặc ngày sinh đã thay đổi.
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
                            Có lời mời kết bạn gửi đến những người mà bạn không
                            quen biết.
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
                            Tin nhắn gửi đi nhưng bạn không phải là người viết.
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
                            Có những bài viết hoặc quảng cáo được thực hiện
                            nhưng không phải do bạn tạo ra.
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
                        Bạn cũng có thể cân nhắc các công cụ và bí quyết này để
                        giữ an toàn cho tài khoản của mình. Bạn cũng có thể tìm
                        hiểu cách tự bảo vệ mình trước phần mềm độc hại có khả
                        năng ảnh hưởng đến tài khoản của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu email liên kết với tài khoản Emso đã thay
                        đổi, bạn có thể hủy bỏ thay đổi này. Khi email thay đổi,
                        chúng tôi sẽ gửi tin nhắn đến tài khoản email trước cùng
                        với một liên kết đặc biệt. Bạn có thể nhấp vào liên kết
                        này để hủy bỏ việc thay đổi email và bảo vệ tài khoản.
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
