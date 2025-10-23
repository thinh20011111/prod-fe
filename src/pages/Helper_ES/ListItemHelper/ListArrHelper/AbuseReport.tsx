import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AbuseReport = [
  {
    id: 'report_content',
    title: 'Báo cáo lạm dụng',
    title_helper: 'Báo cáo nội dung trên Emso',
    list_item: [
      {
        id: 'post_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Cách tốt nhất để báo cáo nội dung lạm dụng hoặc spam trên Emso
                là sử dụng liên kết Báo cáo ở gần nội dung đó. Dưới đây là một
                số ví dụ về cách báo cáo nội dung cho chúng tôi. Tìm hiểu thêm
                về cách báo cáo lạm dụng.
              </Typography>
            )
          },
          {
            id: '2',
            child_text: (
              <Typography>
                Nếu bạn không có tài khoản hoặc không thể xem nội dung mình muốn
                báo cáo (ví dụ: do ai đó chặn bạn), hãy tìm hiểu những điều bạn
                có thể làm .
              </Typography>
            )
          }
        ],
        title_item: 'Báo cáo nội dung',
        item_child: [
          {
            id: '1',
            title_child: 'Báo cáo trang cá nhân',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo trang cá nhân
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến trang cá nhân bạn muốn báo cáo bằng cách nhấp
                            vào tên của trang cá nhân đó trong Bảng tin hoặc tìm
                            kiếm trang cá nhân đó.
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
                            Nhấp vào more ở bên phải và chọn Tìm hỗ trợ hoặc báo
                            cáo.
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
                            Để đóng góp ý kiến, hãy nhấp vào lựa chọn mô tả
                            chính xác nhất cách trang cá nhân này vi phạm Tiêu
                            chuẩn cộng đồng của chúng tôi.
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
                            Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
                            cáo đến EMSO. Đối với một số loại nội dung, chúng
                            tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
                            ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
                            chúng tôi. Nhấp vào Xong.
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
                        Nếu ai đó làm phiền bạn trên Emso, bạn cũng có thể hủy
                        kết bạn hoặc chặn họ.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Bài viết',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo bài viết
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến bài viết bạn muốn báo cáo.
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
                            <i className="fa-light fa-circle-ellipsis-vertical"></i>{' '}
                            ở bên phải và chọn Tìm hỗ trợ hoặc báo cáo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Báo cáo bài viết.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Để gửi ý kiến đóng góp, nhấp vào lựa chọn nào mô tả
                            chính xác nhất vi phạm Tiêu chuẩn cộng đồng của bài
                            viết này. Nhấp vào Tiếp.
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
                            Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
                            cáo đến EMSO. Đối với một số loại nội dung, chúng
                            tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
                            ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
                            chúng tôi. Nhấp vào Xong.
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
            title_child: 'Bài viết trên dòng thời gian của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 20 }}
                      ></Typography>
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
                            Đi đến bài viết và nhấp vào{' '}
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
                        textChild: (
                          <Typography>
                            Nhấp vào Báo cáo bài viết, rồi nhấp vào lựa chọn mô
                            tả chính xác nhất cách bài viết này vi phạm Tiêu
                            chuẩn cộng đồng của chúng tôi.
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
                        Bạn cũng có thể chặn người đăng nội dung này lên dòng
                        thời gian của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Ảnh và video',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo ảnh hoặc video
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh hoặc video để phóng to. Nếu trang cá
                            nhân bị khóa và bạn không thể xem ảnh ở kích thước
                            đầy đủ, hãy nhấp vào Tìm hỗ trợ hoặc báo cáo ảnh.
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
                            bên phải ảnh hoặc video đó.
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
                            Nhấp vào Báo cáo ảnh đối với ảnh hoặc Báo cáo video
                            đối với video.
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
                            Chọn mục mô tả chính xác nhất về vấn đề và làm theo
                            hướng dẫn trên màn hình.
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
                        Nếu bạn gặp sự cố khi báo cáo nội dung nào đó, vui lòng
                        đăng nhập trên máy tính và sử dụng liên kết báo cáo.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          // {
          //   id: '5',
          //   title_child: 'Tin nhắn',

          //   item_textBold: [
          //     {
          //       id: '1',
          //       text_bold: '',
          //       text_child: [
          //         {
          //           id: '1',
          //           label_child: (
          //             <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
          //               Báo cáo tin nhắn vi phạm Tiêu chuẩn cộng đồng của chúng
          //               tôi
          //             </Typography>
          //           ),
          //           item_textChild: [
          //             {
          //               id: '1',
          //               textChild: (
          //                 <Typography>
          //                   Trên bất kỳ trang nào trên Emso, nhấp vào messenger
          //                   ở trên cùng bên phải.
          //                 </Typography>
          //               ),
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             },
          //             {
          //               id: '2',
          //               textChild: <Typography>Mở tin nhắn.</Typography>,
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             },
          //             {
          //               id: '3',
          //               textChild: (
          //                 <Typography>
          //                   Nếu bạn mở tin nhắn dưới dạng cửa sổ bật lên, hãy
          //                   nhấp vàosettings. Nếu bạn mở tin nhắn trong chế độ
          //                   xem Tin nhắn, hãy nhấp vào{' '}
          //                   <i className="fa-sharp fa-solid fa-circle-info"></i>
          //                   .
          //                 </Typography>
          //               ),
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             },
          //             {
          //               id: '4',
          //               textChild: (
          //                 <Typography>
          //                   Nhấp vào Báo cáo. Nếu bạn không nhìn thấy Báo cáo
          //                   trong chế độ xem Tin nhắn, hãy nhấp vào Quyền riêng
          //                   tư & hỗ trợ để mở menu thả xuống, rồi nhấp vào Báo
          //                   cáo.
          //                 </Typography>
          //               ),
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             },
          //             {
          //               id: '5',
          //               textChild: (
          //                 <Typography>
          //                   Để gửi phản hồi, nhấp vào tùy chọn mô tả chính xác
          //                   nhất cách tin nhắn này vi phạm Tiêu chuẩn cộng đồng
          //                   của chúng tôi.
          //                 </Typography>
          //               ),
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             },
          //             {
          //               id: '6',
          //               textChild: (
          //                 <Typography>
          //                   Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
          //                   cáo đến Meta. Đối với một số loại nội dung, chúng
          //                   tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
          //                   ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
          //                   chúng tôi.
          //                 </Typography>
          //               ),
          //               styleList: {
          //                 listStyleType: 'decimal'
          //               }
          //             }
          //           ]
          //         },
          //         {
          //           id: '7',
          //           label_child: (
          //             <Typography>
          //               Lưu ý: Nếu bạn muốn báo cáo cuộc trò chuyện bí mật, hãy
          //               làm theo những hướng dẫn riêng này.
          //             </Typography>
          //           )
          //         }
          //       ]
          //     }
          //   ]
          // },
          {
            id: '6',
            title_child: 'Trang',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography
                        sx={{ fontWeight: 700, fontSize: 20 }}
                      ></Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến Trang bạn muốn báo cáo bằng cách nhấp vào tên
                            Trang trong Bảng tin của bạn hoặc tìm kiếm Trang đó.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới ảnh bìa của Trang.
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
                            Chọn Tìm hỗ trợ hoặc báo cáo Trang.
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
                            Để gửi ý kiến đóng góp, nhấp vào lựa chọn mô tả
                            chính xác nhất vi phạm Tiêu chuẩn cộng đồng của
                            Trang này.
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
                            Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
                            cáo đến EMSO. Đối với một số loại nội dung, chúng
                            tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
                            ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
                            chúng tôi. Nhấp vào Xong.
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
                        Nếu bạn không truy cập được Trang mình muốn báo cáo, hãy
                        cân nhắc việc nhờ bạn bè báo cáo Trang đó.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Nhóm',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo nhóm mà bạn là thành viên
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến nhóm bạn muốn báo cáo bằng cách nhấp vào tên
                            nhóm trong Bảng tin của bạn hoặc tìm kiếm nhóm đó.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới ảnh bìa của nhóm.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn Báo cáo nhóm.</Typography>,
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
            title_child: 'Sự kiện',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo sự kiện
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
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn Báo cáo sự kiện.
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
                            Để đóng góp ý kiến, nhấp vào tùy chọn mô tả chính
                            xác nhất việc trang cá nhân này vi phạm Tiêu chuẩn
                            cộng đồng như thế nào.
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
                            Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
                            cáo đến EMSO. Đối với một số loại nội dung, chúng
                            tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
                            ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
                            chúng tôi. Nhấp vào Xong.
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
                        Nếu ai đó làm phiền bạn trên Emso, bạn cũng có thể hủy
                        kết bạn hoặc chặn họ.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '10',
            title_child: 'Bình luận',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo bình luận trên Trang của bạn hoặc trang cá
                        nhân/Trang của ai đó
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến bình luận mà bạn muốn báo cáo.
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
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            cạnh bình luận đó.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Nhấp vào Báo cáo bình luận.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Để gửi ý kiến đóng góp, nhấp vào lựa chọn nào mô tả
                            chính xác nhất vi phạm của bình luận này đối với
                            Tiêu chuẩn cộng đồng. Nếu không thấy lựa chọn nào
                            phù hợp, hãy nhấp vào Vấn đề khác để tìm thêm.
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
                            Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo
                            cáo đến EMSO. Đối với một số loại nội dung, chúng
                            tôi không yêu cầu bạn gửi báo cáo, nhưng sẽ sử dụng
                            ý kiến đóng góp của bạn để ghi nhận vào hệ thống của
                            chúng tôi. Nhấp vào Xong.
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
                        Hiện tại, bạn không thể báo cáo bình luận trên trang cá
                        nhân của mình, nhưng có thể ẩn hoặc xóa bình luận đó.
                        Bạn cũng có thể chặn không cho ai đó xem trang cá nhân
                        của bạn nếu họ đăng bình luận xúc phạm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '12',
            title_child: 'Hashtag',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo hashtag vi phạm Tiêu chuẩn cộng đồng của chúng
                        tôi
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mở Emso trên máy tính hoặc thiết bị di động.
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
                            Tìm kiếm hashtag bạn muốn báo cáo.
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
                            Nhấp hoặc nhấn vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> và
                            chọn Đóng góp ý kiến hoặc báo cáo chủ đề.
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
                            Chọn lựa chọn mô tả chính xác nhất cách hashtag này
                            vi phạm Tiêu chuẩn cộng đồng của chúng tôi.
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
                            Chọn Gửi sau khi bạn chọn chủ đề để báo cáo hashtag.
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
                        Tùy theo ý kiến đóng góp, khi đó bạn có thể gửi báo cáo
                        đến Meta. Đối với một số loại nội dung, chúng tôi không
                        yêu cầu bạn gửi báo cáo và sẽ sử dụng ý kiến đóng góp
                        của bạn để cải thiện hệ thống.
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
    id: 'you_not_account',
    title: 'Báo cáo lạm dụng',
    title_helper: 'Bạn chưa có tài khoản?',
    list_item: [
      {
        id: 'creat_group',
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
              'Làm cách nào để báo cáo nội dung nào đó trên Emso nếu tôi không có tài khoản hoặc không thể nhìn thấy nội dung này?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu muốn báo cáo nội dung nào đó vi phạm Tiêu chuẩn cộng
                        đồng nhưng không có tài khoản hoặc không xem được nội
                        dung đó nữa (ví dụ: ai đó đã chặn bạn), bạn hãy nhờ bạn
                        bè trợ giúp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nhờ bạn bè có tài khoản báo cáo nội dung đó bằng cách sử
                        dụng liên kết Tìm hỗ trợ hoặc báo cáo gần bài viết, ảnh
                        hoặc bình luận trên Emso. Lưu ý rằng chúng tôi sẽ không
                        thể thực hiện hành động theo báo cáo của bạn cho tới khi
                        tìm được nội dung bạn đang báo cáo. Trong báo cáo của
                        bạn, vui lòng cung cấp cho chúng tôi nhiều thông tin chi
                        tiết nhất có thể, bao gồm cả các liên kết và ảnh chụp
                        màn hình nội dung bạn đang báo cáo.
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
              'Cách báo cáo tài khoản hoặc Trang Emso mạo danh tôi hoặc người khác',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang cá nhân và Trang mạo danh người khác vi phạm Tiêu
                        chuẩn cộng đồng và không được phép tồn tại trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu nhìn thấy trang cá nhân hoặc Trang mạo danh bạn,
                        người bạn biết hoặc người của công chúng (ví dụ: người
                        nổi tiếng, chính trị gia), vui lòng cho chúng tôi biết.
                        Bạn vẫn có thể báo cáo cho chúng tôi những trang cá nhân
                        hoặc trang có khả năng mạo danh ngay cả khi bạn không có
                        tài khoản Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo trang cá nhân hoặc Trang
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đi đến trang cá nhân hoặc Trang mạo danh đó.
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
                                Nếu không tìm thấy, hãy tìm kiếm tên dùng trên
                                trang cá nhân/Trang đó hoặc nhờ bạn bè gửi cho
                                bạn liên kết đến trang đó.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> bên
                            dưới ảnh bìa.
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
                            Nếu bạn báo cáo Trang, hãy chọn Tìm hỗ trợ hoặc báo
                            cáo Trang. Nếu bạn báo cáo trang cá nhân, hãy chọn
                            Tìm hỗ trợ hoặc báo cáo trang cá nhân.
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
                            Làm theo hướng dẫn trên màn hình để gửi báo cáo về
                            vấn đề mạo danh.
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
