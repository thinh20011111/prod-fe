import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const HomeHelper = [
  {
    id: 'action_home',
    title: 'Trang chủ của bạn',
    title_helper: 'Cách hoạt động của Bảng tin',
    list_item: [
      {
        id: 'add_friend',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: (
              <Typography>
                Bảng tin là danh sách tin liên tục cập nhật, nằm ở giữa trang
                chủ. Bảng tin bao gồm cập nhật trạng thái, ảnh, video, liên kết,
                hoạt động trong ứng dụng và lượt thích từ những người, Trang và
                nhóm mà bạn theo dõi trên Emso.
              </Typography>
            )
          }
        ],
        item_child: [
          {
            id: '1',
            title_child:
              'Tôi sẽ thấy những loại bài viết nào trong Bảng tin trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Những bài viết bạn nhìn thấy trong <strong>Bảng tin</strong>{' '}
                        có mục đích kết nối bạn với những người, những địa điểm
                        và những điều bạn quan tâm, trước tiên là bạn bè và gia
                        đình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Những bài viết bạn nhìn thấy ở vị trí cao hơn trong Bảng
                        tin chịu ảnh hưởng của các quan hệ kết nối và hoạt động
                        của bạn trên Emso. Số bình luận, lượt thích và cảm xúc
                        mà một bài viết nhận được cũng như loại bài viết (ví dụ:{' '}
                        <strong>ảnh, video, cập nhật trạng thái</strong>) cũng có
                        thể làm cho bài viết đó có nhiều khả năng sẽ hiển thị ở
                        vị trí cao hơn trên Bảng tin.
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
                        Những bài viết bạn có thể thấy ở vị trí cao hơn trong
                        Bảng tin bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>
                              Bạn bè hoặc thành viên gia đình bình luận hoặc
                              thích ảnh hay trạng thái mới của một người bạn
                              khác.
                            </strong>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ai đó bày tỏ cảm xúc về bài viết mà bạn bè chia sẻ
                            từ một người đăng nào đó.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhiều người trả lời bình luận của nhau về video họ
                            xem hoặc bài viết họ đọc trong Bảng tin.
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
                        Lưu ý rằng bạn cũng có thể sắp xếp Bảng tin của mình để
                        chỉ nhìn thấy các <strong>bài viết gần đây</strong> hoặc
                        <strong>bài viết trong mục Yêu thích</strong> nhưng sau đó,
                        Bảng tin sẽ trở về chế độ cài đặt mặc định. Nếu cảm thấy
                        mình bỏ lỡ bài viết muốn xem hoặc nhìn thấy bài viết
                        không mong muốn trong Bảng tin, bạn có thể
                        <strong>điều chỉnh phần cài đặt.</strong>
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
              'Tại sao Bảng tin của tôi trên Emso xuất hiện bài viết về những người không phải bạn bè hoặc nhóm mà tôi không tham gia?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bảng tin bao gồm các bài viết về hoạt động của bạn bè
                        trên Emso, kể cả khi họ bình luận về bài viết của những
                        người không phải là bạn bè của bạn. Bạn cũng có thể nhìn
                        thấy bài viết về bạn bè khi họ bình luận trong các nhóm
                        công khai mà bạn không phải là thành viên.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Điều chỉnh nội dung bạn thấy trong Bảng tin',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu không muốn thấy bài viết về hoạt động của bạn bè
                        trên Emso trong Bảng tin, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Bỏ theo dõi người bạn đó.</strong>
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Ẩn bài viết bạn không muốn thấy.</strong>{' '}
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Cập nhật tùy chọn Bảng tin.</strong>{' '}
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            <strong>
                              Kiểm soát nội dung bạn thấy trong Bảng tin.
                            </strong>{' '}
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
            id: '3',
            title_child:
              'Tại sao bài viết tôi đã xem vẫn hiển thị trong Bảng tin Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Đôi khi, bài viết mà bạn đã xem sẽ chuyển lên đầu Bảng
                        tin do nhiều bạn bè của bạn thích hoặc bình luận về bài
                        viết đó. Như vậy, bạn thấy được những cuộc trò chuyện và
                        bài viết phổ biến mà bạn bè tương tác nhiều nhất.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu cảm thấy mình bỏ lỡ bài viết muốn xem hoặc nhìn thấy
                        bài viết không mong muốn trong Bảng tin, bạn có thể điều
                        chỉnh phần cài đặt.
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
              'Ai có thể xem bài viết trong Bảng tin của họ về nội dung tôi chia sẻ trên Emso?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để điều chỉnh đối tượng có thể xem bài viết của bạn
                        trong bảng tin của họ, bạn có thể thay đổi bộ lọc đối
                        tượng những người có thể xem bài viết của bạn và bài
                        viết của bạn sẽ hiển thị ở Bảng tin của hoặc moment,
                        trang cá nhân và kết quả tìm kiếm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể lựa chọn đối tượng "Công khai”, “Bạn bè” hoặc
                        “Riêng tư”.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Tại sao Bảng tin Emso của tôi lại trống?',
            box_child: (
              <Typography>
                Tìm hiểu cách xem <strong>các bài viết gần đây nhất</strong> ở đầu
                Bảng tin và cách điều chỉnh <strong>tùy chọn Bảng tin</strong>.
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
                        Thông thường, Bảng tin chứa nhiều thông tin mới từ những
                        người và Trang bạn theo dõi. Nếu bảng tin của bạn trống,
                        hãy đóng và mở lại Emso để làm mới Bảng tin. Nếu không
                        được, hãy tìm hiểu cách báo cáo sự cố với Chúng tôi.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Bài viết cũ trên Emso bị lỗi khi tải trên Bảng feed.',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bảng feed bị lỗi có thể khiến bạn cảm thấy không hài lòng và
                    chúng tôi đang nỗ lực cải thiện trải nghiệm này.
                  </Typography>
                )
              },
            ]
          },
          {
            id: '7',
            title_child:
              'Bài viết của tôi không xuất hiện trong Bảng tin trên Emso.',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bài viết sẽ xuất hiện ngay trên Bảng tin cho đối tượng bạn
                    đã chọn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bài viết không xuất hiện, hãy{' '}
                    <strong>cho chúng tôi biết</strong>. Chúng tôi hiểu rằng điều
                    này có thể gây phiền lòng và ý kiến đóng góp của bạn hỗ trợ
                    chúng tôi cải thiện trải nghiệm
                  </Typography>
                )
              }
            ]
          },
          {
            id: '8',
            title_child:
              'Các yếu tố ảnh hưởng đến thứ tự bài viết trong Bảng feed Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Để kết nối mọi người với bài viết quan trọng nhất với họ,
                    chúng tôi sử dụng một quy trình gọi là xếp hạng. Quy trình
                    xếp hạng Bảng feed sẽ tạo luồng bài viết đa dạng và dành
                    riêng cho bạn dựa trên những người, những nguồn tin, doanh
                    nghiệp và cộng đồng mà bạn kết nối trên Emso.
                  </Typography>
                )
              }
            ],
            item_textBold: [
              {
                id: '1',
                text_bold: 'Điều gì ảnh hưởng đến quy trình xếp hạng',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Một số yếu tố sẽ ảnh hưởng đến xếp hạng nhiều hơn các
                        yếu tố khác và những yếu tố quan trọng nhất bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tần suất bạn tương tác với bài viết của bạn bè, nhóm
                            hoặc Trang (bạn bè và gia đình được ưu tiên).
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Bài viết có thuộc loại bạn thường tương tác hay
                            không (ví dụ: ảnh, video, liên kết).
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Số bình luận, lượt thích, cảm xúc và lượt chia sẻ mà
                            bài viết nhận được từ những người và Trang xem bài
                            viết. Lưu ý rằng những bài viết này được bạn bè,
                            nhóm hoặc Trang mà bạn theo dõi chia sẻ.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Thời điểm đăng nội dung gần đây.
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
                        Một số yếu tố khác cũng có ảnh hưởng nhỏ đến những nội
                        dung bạn xem. Chúng tôi có thể xem xét các tín hiệu như
                        tốc độ kết nối Internet hiện tại hoặc loại điện thoại
                        bạn đang sử dụng (vì điều này ảnh hưởng đến tốc độ tải
                        nội dung trên Bảng feed của bạn). Đây chỉ là một số
                        trong hàng nghìn tín hiệu có thể được xem xét khi xếp
                        hạng Bảng feed. 
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Lý do một số bạn bè và Trang được ưu tiên',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Một số bạn bè và Trang được ưu tiên trong Bảng feed dựa
                        trên hoạt động của bạn trên Emso hoặc việc bạn thêm họ
                        vào mục Yêu thích. Bài viết của họ hiển thị cao hơn
                        trong Bảng feed của bạn. Một số yếu tố có ảnh hưởng
                        nhiều hơn đối với những người được đưa vào diện ưu tiên,
                        ví dụ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Các tương tác trước đây của bạn trên các bài viết
                            của bạn bè hoặc Trang, như bày tỏ cảm xúc hoặc bình
                            luận về ảnh hoặc video.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Điểm chung giữa bạn và họ, như bạn chung hoặc nhóm
                            chung.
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
                        Nhiều yếu tố khác cũng ảnh hưởng đến ai được ưu tiên.
                        Bạn bè và Trang được ưu tiên trên Bảng feed có thể thay
                        đổi dựa trên hoạt động của bạn trên Emso.
                      </Typography>
                    )
                  },
                ]
              },
              {
                id: '3',
                text_bold: 'Quản lý nội dung bạn xem',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể kiểm soát nội dung mình nhìn thấy bằng cách
                        điều chỉnh <strong>tùy chọn Bảng feed</strong> hoặc kiểm tra{' '}
                        <strong>phần cài đặt quyền riêng tư</strong> của bạn. Một số
                        lựa chọn để quản lý những gì bạn thấy trong Bảng feed:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chọn người hoặc Trang để thêm vào mục Yêu thích.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Tạm ẩn</strong> một người, Trang hoặc nhóm.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>Ẩn</strong> hoặc <strong> Bỏ theo dõi</strong> bài
                            viết của người, Trang hoặc nhóm.
                          </Typography>
                        ),
                        styleList: { listStyleType: 'disc' }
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
    id: 'control_home',
    title: 'Trang chủ của bạn',
    title_helper: 'Kiểm soát nội dung bạn nhìn thấy trong Bảng tin',
    list_item: [
      {
        id: 'control_home',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '1',
            title_child: 'Xem và điều chỉnh tùy chọn dành cho Bảng feed Emso',
            box_child: (
              <Typography>
                Nếu chỉ muốn <strong> Xem bài viết gần đây</strong>, bạn có thể sắp
                xếp Bảng feed để xem bảng feed Gần đây.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Với tùy chọn Bảng feed, bạn có thể kiểm soát những nội dung
                    bạn nhìn thấy trên Bảng feed.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách xem và điều chỉnh tùy chọn Bảng feed:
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
                        Chọn <strong>Cài đặt và quyền riêng tư</strong>, rồi
                        nhấp vào <strong>Bảng feed.</strong>
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào bất kỳ lựa chọn nào sau đây để điều chỉnh tùy
                        chọn Bảng feed:
                      </Typography>
                    ),
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            <strong>Bỏ theo dõi</strong> để bỏ theo dõi một
                            người, Trang hoặc nhóm nào đó. Tìm hiểu cách
                            <strong>bỏ theo dõi</strong>.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            <strong>Kết nối lại</strong> để theo dõi một người,
                            Trang hoặc nhóm mà trước đó bạn đã bỏ theo dõi. Tìm
                            hiểu cách <strong> Kết nối lại</strong>.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>
                            <strong>Tạm ẩn</strong> để bắt đầu tạm ẩn trở lại,
                            dừng tạm ẩn hoặc kéo dài thời gian tạm ẩn. Tìm hiểu
                            cách <strong> Tạm ẩn.</strong>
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
            title_child:
              'Sự khác biệt giữa bài viết liên quan nhất và bài viết gần đây nhất trên Bảng tin Emso là gì?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có hai cách xem bài viết trên Bảng tin:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Bài viết liên quan nhất</strong> (Mặc định):
                            Hiển thị bài viết phổ biến nhất từ bạn bè, Trang và
                            nhóm ở đầu Bảng tin.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            <strong>Gần đây nhất:</strong> Hiển thị bài viết từ
                            bạn bè, Trang và nhóm theo thứ tự đăng. Tìm hiểu
                            cách{' '}
                            <strong>
                              xem bài viết gần đây nhất trong Bảng tin.
                            </strong>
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
            title_child:
              'Làm cách nào để xem các bài viết gần đây nhất trong Bảng feed trên Emso?',
            box_child: (
              <Typography>
                Bạn có thể sắp xếp Bảng feed để xem các bài viết gần đây nhưng
                sau đó, Bảng feed sẽ luôn trở về cách cài đặt mặc định.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể <strong>sử dụng Bảng feed</strong> để xem nội
                    dung gần đây nhất do những người mà mình theo dõi đăng tải.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Theo mặc định, Bảng feed sẽ sử dụng{' '}
                    <strong>quy trình xếp hạng</strong> để hiển thị cho bạn những
                    bài viết phù hợp với bạn. Để xem các bài viết gần đây trên
                    thiết bị iOS và Android, bạn có thể nhấn vào tab Bảng feed.
                    Tất cả nội dung bạn nhìn thấy ở tab này cũng như các bộ lọc
                    trong đó đều là các bài viết gần đây nhất từ những người,
                    mục Yêu thích, Trang và nhóm bạn theo dõi, nghĩa là bạn sẽ
                    thấy bài viết mới nhất trước.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Xem bài viết gần đây:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào <strong>Xem thêm</strong> ở
                        menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào<strong> Gần đây nhất.</strong>
                      </Typography>
                    )
                  }
                ]
              },
            ]
          },
          {
            id: '4',
            title_child:
              'Làm cách nào để ẩn bài viết xuất hiện trên Bảng tin Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách ẩn bài viết khỏi Bảng tin:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến bài viết mà bạn muốn ẩn trên Bảng tin.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-circle-ellipsis"></i>{' '}
                        ở trên cùng bên phải bài viết và chọn một trong các lựa
                        chọn sau:
                      </Typography>
                    ),
                    childrent: [
                      {
                        id: '1',
                        childrent_label: (
                          <Typography>
                            <strong>Ẩn bài viết</strong>: Ẩn một bài viết.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            <strong>Tạm ẩn [Tên] trong 30 ngày</strong>: Tạm
                            thời ẩn tất cả các bài viết của một người, Trang
                            hoặc nhóm cụ thể khỏi Bảng tin. Bạn sẽ tiếp tục là
                            bạn bè hoặc theo dõi người, Trang hoặc nhóm đó.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>
                            <strong>Bỏ theo dõi [Tên]</strong>: Ẩn tất cả các
                            bài viết của một người, Trang hoặc nhóm cụ thể khỏi
                            Bảng tin. Bạn sẽ tiếp tục là bạn bè hoặc theo dõi
                            người, Trang hoặc nhóm đó.
                          </Typography>
                        )
                      }
                    ]
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu cho rằng có bài viết không tuân thủ <strong>Tiêu chuẩn cộng đồng</strong> của chúng tôi, bạn
                    có thể báo cáo bài viết đó.
                    Nhấp vào <i className="fa-solid fa-circle-ellipsis"></i> ở
                    trên cùng bên phải bài viết, rồi chọn{' '}
                    <strong>Tìm hỗ trợ hoặc báo cáo bài viết.</strong>
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Khi bạn ẩn bài viết khỏi Bảng tin, Emso có thể tìm hiểu thêm
                    về nội dung bạn muốn xem trên Bảng tin. Tìm hiểu thêm về{' '}
                    <strong>
                      Những yếu tố ảnh hưởng đến nội dung bạn nhìn thấy trên
                      Bảng tin.
                    </strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Làm cách nào để kết nối lại với một người, Trang hoặc nhóm trên Emso mà tôi đã bỏ theo dõi?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể kết nối lại với một người, Trang hoặc nhóm mà bạn
                    đã bỏ theo dõi bằng cách theo dõi họ lần nữa. Khi bạn thực
                    hiện thao tác này, Người, Trang hoặc nhóm đó sẽ nhận được
                    thông báo về việc theo dõi này của bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tìm hiểu thêm về <strong>tùy chọn Bảng tin</strong>.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách kết nối lại trực tiếp với Trang hoặc nhóm:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Đi đến Trang hoặc nhóm đó.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Trong nhóm, nhấp vào <strong>Đã tham gia</strong> gần
                        ảnh bìa của nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Theo dõi</strong> (trên Trang) hoặc
                        nhấp vào <strong>Theo dõi nhóm</strong> (trong nhóm).
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách kết nối lại trực tiếp với một người:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến trang cá nhân của người đó, nhấp vào{' '}
                        <i className="fa-solid fa-user-check"></i>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Theo dõi</strong>.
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
              'Làm cách nào để theo dõi trang cá nhân hoặc Trang trên Emso?',

            item_title: [
              {
                id: '1',
                text: <Typography>Cách theo dõi trang cá nhân:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> ở
                        trên cùng bên trái của trang bất kỳ trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập tên người và chọn trong các kết quả.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Đi đến trang cá nhân mà bạn muốn theo dõi.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Theo dõi</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: <Typography>Cách theo dõi Trang:</Typography>,
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> ở
                        trên cùng bên trái của trang bất kỳ trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập tên Trang và chọn trong các kết quả.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Đi đến Trang mà bạn muốn theo dõi.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label: (
                      <Typography>
                        Nhấp vào <i className="fa-solid fa-circle-ellipsis"></i>
                        .
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Theo dõi</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Tìm hiểu cách
                    <strong> Bỏ theo dõi trang cá nhân hoặc Trang.</strong>
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Khi theo dõi trang cá nhân hoặc Trang, bạn có thể xem thông
                    tin mới từ người hoặc Trang đó trong Bảng tin của mình. Nếu
                    là bạn bè với ai đó, bạn sẽ tự động theo dõi họ. Nếu bạn gửi
                    cho ai đó lời mời kết bạn và người này cho phép mọi người
                    theo dõi, thì bạn sẽ tự động theo dõi bài viết của họ.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Xem bạn đang theo dõi ai
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <Typography>
                    Bạn có thể xem những người và Trang mình đang theo dõi bằng
                    cách nhấp vào <strong>Bạn bè</strong> bên dưới ảnh bìa, rồi
                    di chuột qua <strong>Khác</strong> trong phần Bạn bè và cuộn
                    xuống để chọn <strong>Đang theo dõi</strong>. Nếu không nhìn
                    thấy phần <strong>Đang theo dõi</strong>, điều đó nghĩa là
                    bạn chưa theo dõi bất kỳ ai.
                  </Typography>
                )
              },
              {
                id: '8',
                text: (
                  <Typography sx={{ fontWeight: 600 }}>
                    Theo dõi ai đó trên Marketplace
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography>
                    Bạn cũng có thể tìm hiểu cách 
                    <strong> theo dõi ai đó trên Marketplace</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '7',
            title_child:
              'Làm cách nào để chia sẻ bài viết tôi nhìn thấy trong Bảng tin trên Emso?',
            box_child: (
              <Typography>
                Tùy theo cài đặt quyền riêng tư của bài viết gốc (ví dụ: nếu ai
                đó chọn chia sẻ bài viết của họ với Bạn bè), bạn có thể không
                nhìn thấy lựa chọn chia sẻ bài viết đó.
              </Typography>
            ),
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Cách chia sẻ bài viết bạn nhìn thấy trên Bảng tin:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Bên dưới bài viết, nhấp vào <strong>Chia sẻ</strong> ở
                        dưới cùng bên phải.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Chọn nơi bạn muốn chia sẻ bài viết này. Tùy theo cài đặt
                        quyền riêng tư của bài viết, bạn có thể thấy các lựa
                        chọn sau:
                      </Typography>
                    ),
                    childrent: [
                      {
                        id: '1',
                        childrent_label: <Typography>Chia sẻ ngay</Typography>,
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bài viết sẽ được chia sẻ lên Bảng tin và dòng
                                thời gian của bạn theo phần cài đặt quyền riêng
                                tư hiện tại.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        childrent_label: (
                          <Typography>Chia sẻ lên Bảng tin</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bạn có thể điều chỉnh bài viết (ví dụ: thêm phần
                                mô tả) trước khi chia sẻ. Nếu bài viết chứa liên
                                kết, bạn có thể chỉ chia sẻ liên kết này hoặc
                                nhấp vào bên cạnh 
                                <strong>Bao gồm bài viết gốc</strong> để giữ lại
                                văn bản của bài viết gốc trên Bảng tin. Bạn có
                                thể nhấp vào
                                <strong>công cụ chọn lọc đối tượng</strong> để thay
                                đổi đối tượng, rồi nhấp vào
                                <strong>Bài viết</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        childrent_label: (
                          <Typography>
                            Chia sẻ lên tin của bạn (Tùy chỉnh)
                          </Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bài viết sẽ được chia sẻ lên tin theo cài đặt
                                hiện tại về quyền riêng tư của tin.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '4',
                        childrent_label: (
                          <Typography>Gửi trong Emso Chat</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Chọn bạn bè hoặc nhóm mà bạn muốn gửi tin nhắn
                                riêng, rồi nhấp vào <strong>Gửi</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '5',
                        childrent_label: (
                          <Typography>Chia sẻ lên nhóm</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Nhập tên nhóm và thêm phần mô tả, rồi nhấp vào{' '}
                                <strong>Đăng</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        childrent_label: (
                          <Typography>
                            Chia sẻ lên trang cá nhân của bạn bè
                          </Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Nhập tên bạn bè, rồi nhấp vào{' '}
                                <strong>Đăng</strong>.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '7',
                        childrent_label: (
                          <Typography>Chia sẻ lên Trang</Typography>
                        ),
                        list_childLabel: [
                          {
                            id: '1',
                            item_label: (
                              <Typography>
                                Bạn chỉ có thể chia sẻ lên Trang mình quản lý.
                                Nhấp vào menu thả xuống để chọn Trang, rồi nhấp
                                vào <strong>Chia sẻ.</strong>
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
                text: (
                  <Typography>
                    Lưu ý: Bạn không thể chia sẻ bài viết với những người không
                    thuộc đối tượng ban đầu (ví dụ: bài viết đã chia sẻ với "Bạn
                    bè" thì không thể chia sẻ với "Mọi người").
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
    id: 'like_post',
    title: 'Trang chủ của bạn',
    title_helper: 'Thích và bày tỏ cảm xúc về bài viết',
    list_item: [
      {
        id: 'like_post',
        title_item: '',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '1',
            title_child: '"Thích" nội dung nào đó trên Emso nghĩa là gì?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi nhấp vào Thích bên dưới một bài viết trên Emso, bạn
                        cho mọi người biết rằng bạn thích bài viết này mà không
                        cần bình luận. Giống như bình luận, bất kỳ ai có thể xem
                        bài viết đều có thể thấy rằng bạn đã thích bài viết này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ví dụ: nếu bạn nhấp vào <strong>Thích</strong> bên dưới
                        một video của bạn bè:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Những người có thể xem video đó có thể thấy rằng bạn
                            đã thích.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Người đăng sẽ nhận được thông báo rằng bạn đã thích
                            video đó.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Khi bạn thích một nội dung, thao tác này cho chúng tôi
                        biết nên hiển thị những nội dung nào khác mà có thể bạn
                        cũng thích xem.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Có cách nào để không thích nội dung nào đó không?
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Bạn có thể{' '}
                        <strong>bày tỏ cảm xúc hoặc bình luận về bài viết</strong>{' '}
                        để thể hiện một phản ứng cụ thể đối với nội dung nào đó.
                        Các cảm xúc bao gồm Thích, Yêu thích, Tự hào, Ha ha,
                        Wow, Phẫn nộ.
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Các bài viết nhận được nhiều cảm xúc Phẫn nộ thường là
                        một yếu tố mang lại trải nghiệm tiêu cực trên Emso.
                        Chúng tôi sử dụng cảm xúc Phẫn nộ để đánh giá và xếp
                        hạng nội dung trong Bảng tin, đồng thời hạn chế những
                        trải nghiệm tiêu cực như vậy. Ví dụ: nếu chúng tôi thấy
                        một bài viết nhận được nhiều cảm xúc Phẫn nộ, điều này
                        có thể ảnh hưởng đến việc có hiển thị bài viết đó với
                        người khác hay không.{' '}
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Những cách khác để không thích một nội dung nào đó
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Bạn có thể{' '}
                        <strong>ẩn, tạm ẩn hoặc bỏ theo dõi bài viết</strong> hay
                        báo cáo nội dung mình không thích. Nhờ vậy, chúng tôi
                        biết rằng bạn không muốn xem những bài viết tương tự
                        nữa.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Làm cách nào để bỏ thích nội dung nào đó trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn chỉ có thể bỏ thích bài viết, ảnh, bình luận và Trang mà
                    trước đó bạn đã thích.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách bỏ thích bài viết hoặc ảnh:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Đi đến bài viết hoặc ảnh.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thích</strong> để bỏ thích.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách bỏ thích bình luận:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: <Typography>Đi đến bình luận.</Typography>
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thích</strong> để bỏ thích.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách bỏ thích Trang:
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
                        Nhấp vào <strong>Thích</strong> để bỏ thích.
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
              'Làm cách nào để bày tỏ cảm xúc về bài viết hoặc bình luận trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Hành động thích sẽ cho bạn bè biết bạn thích bài viết hoặc
                    bình luận của họ, còn hành động bày tỏ cảm xúc là để chỉ rõ
                    phản ứng của bạn. Bạn chỉ có thể bày tỏ một cảm xúc cho mỗi
                    bài viết hoặc bình luận.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách bày tỏ cảm xúc về bài viết hoặc bình luận:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến bài viết hoặc bình luận mà bạn muốn bày tỏ cảm
                        xúc.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Di chuột qua <strong>Thích</strong> và chọn một cảm xúc.
                        Các cảm xúc phổ biến nhất xuất hiện bên dưới bài viết
                        hoặc bình luận dưới dạng biểu tượng (ví dụ:{' '}
                        <i className="fa-solid fa-thumbs-up"></i>
                        <i className="fa-solid fa-circle-heart"></i>
                        <i className="fa-regular fa-face-hushed"></i>).
                      </Typography>
                    )
                  }
                ]
              },
            ]
          },
          {
            id: '4',
            title_child:
              'Xem ai đã bày tỏ cảm xúc về bài viết hoặc bình luận của bạn trên Emso',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Cách xem ai đã bày tỏ cảm xúc về bài viết hoặc bình luận của
                    bạn:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Đi đến bài viết hoặc bình luận của bạn trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào biểu tượng (ví dụ:{' '}
                        <i className="fa-solid fa-thumbs-up"></i>
                        <i className="fa-solid fa-circle-heart"></i>
                        <i className="fa-regular fa-face-hushed"></i>) ngay bên
                        dưới bài viết hoặc bình luận này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn biểu tượng ở trên cùng để xem ai chọn cảm xúc đó.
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
              'Làm cách nào để gỡ hoặc thay đổi cảm xúc của tôi về một bài viết hoặc bình luận trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Thay đổi cảm xúc
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Để thay đổi <strong>cảm xúc về một bài viết</strong> hoặc bình
                    luận, hãy di chuột qua cảm xúc hiện tại (bên cạnh{' '}
                    <strong>Bình luận</strong> và <strong>Chia sẻ</strong>), rồi
                    chọn cảm xúc mới.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Gỡ cảm xúc
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Để gỡ cảm xúc về một bài viết hoặc bình luận, hãy nhấp vào
                    cảm xúc hiện tại.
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
    id: 'search',
    title: 'Trang chủ của bạn',
    title_helper: 'Tìm kiếm',
    list_item: [
      {
        id: 'search',
        title_item: 'Cách tính năng tìm kiếm hoạt động',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '1',
            title_child: 'Làm cách nào để tìm kiếm điều gì đó trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Tìm kiếm nội dung
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> ở
                        trên cùng bên trái của trang bất kỳ trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhập nội dung bạn muốn tìm và chọn trong các kết quả.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Khi nhập nội dung, bạn có thể thấy các dự đoán cho điều mình
                    đang tìm. Nếu nhìn thấy dự đoán có nội dung mình đang tìm,
                    hãy nhấp vào dự đoán đó để tiết kiệm thời gian tìm kiếm.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Lọc kết quả tìm kiếm
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào{' '}
                        <i className="fa-regular fa-magnifying-glass"></i> ở
                        phía trên cùng bên trái trang bất kỳ trên Emso, rồi nhập
                        nội dung vào thanh tìm kiếm hoặc chọn dự đoán tìm kiếm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào bộ lọc ở cột bên trái (ví dụ:{' '}
                        <strong>Mọi người, Ảnh</strong>) để thu hẹp phạm vi tìm
                        kiếm.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700 }}>
                    Tìm kiếm bằng từ khóa
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Tính năng tìm kiếm hỗ trợ tìm kiếm bằng từ khóa để tìm nội
                    dung trên Emso dễ dàng hơn. Khi bắt đầu tìm kiếm bằng từ
                    khóa (ví dụ: "Đội Việt Nam tuyên truyền giải phòng quân,
                    Ngày Quốc khánh Việt Nam, Các chiến sĩ trên đảo Hoàng
                    Sa,…"), bạn sẽ thấy các kết quả mà mình có thể lọc.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Cách khác là chọn một trong các kết quả tìm kiếm dự đoán để
                    xem toàn bộ danh sách các lựa chọn tìm kiếm về dự đoán đó.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child: 'Tôi có thể tìm kiếm những gì trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Kết quả tìm kiếm trên Emso sẽ dựa vào hoạt động của bạn
                        trên Emso. Kết quả tìm kiếm trên Emso không chịu ảnh
                        hưởng từ hoạt động bên ngoài Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trên Emso, bạn có thể tìm kiếm người, bài viết, ảnh,
                        video, địa điểm, Trang, nhóm, ứng dụng, liên kết, sự
                        kiện, v.v. Bắt đầu tìm kiếm bằng <strong>từ khóa</strong>{' '}
                        (ví dụ: Lễ ra mắt dự án mạng xã hội Emso) và bạn sẽ thấy
                        danh sách kết quả mà mình có thể lọc. Nếu cần một vài ý
                        tưởng, bạn có thể thử tìm kiếm theo một số nội dung sau
                        đây:.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Chiến sĩ giúp đỡ bà con đối phó với thiên tai
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Giáo viên trẻ tình nguyện lên vùng cao
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Cán bộ vùng cao giúp ổn định đời sống nhân dân
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể kết hợp các cụm từ với nhau hoặc thêm
                        một số nội dung như vị trí, thời gian, lượt thích và sở
                        thích để nhận được kết quả cụ thể hơn (ví dụ: Người lính
                        trên đảo Hoàng Sa).
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Lưu ý rằng kết quả tìm kiếm trên Emso được xếp hạng dựa
                        trên sự kết hợp giữa hoạt động của bạn trên Emso và hoạt
                        động của cộng đồng Emso nói chung. Những gì hiển thị
                        trong kết quả tìm kiếm chính là các nội dung đã
                        <strong> đăng trực tiếp lên Emso.</strong>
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
              'Nội dung nào sẽ hiển thị trong kết quả tìm kiếm trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm kiếm người, bài viết, ảnh, video, địa
                        điểm, Trang, nhóm, ứng dụng, liên kết, sự kiện và 
                        <strong> nhiều thứ khác trên Emso</strong>. Kết quả tìm kiếm
                        trên Emso sẽ căn cứ vào hoạt động của bạn trên Emso. Kết
                        quả tìm kiếm trên Emso không chịu ảnh hưởng từ hoạt động
                        ngoài Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Kết quả tìm kiếm duy nhất trên Emso dựa vào hoạt động
                        trên Emso như:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nội dung bạn nhìn thấy được trên Emso, bao gồm nội
                            dung bạn bè chia sẻ với bạn.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: <Typography>Bài viết của bạn bè.</Typography>
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Địa điểm bạn được gắn thẻ hoặc những nơi tương tự.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nội dung bạn thích (ví dụ: Trang bạn theo dõi hoặc
                            sở thích ghi trên trang cá nhân của bạn).
                          </Typography>
                        )
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Nhóm bạn đã tham gia.</Typography>
                        )
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Sự kiện bạn thích hoặc quan tâm.
                          </Typography>
                        )
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>Các tìm kiếm trước kia.</Typography>
                        )
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Nội dung bạn tương tác trong Bảng tin.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Kết quả tìm kiếm trên Emso cũng dựa vào hoạt động cộng
                        đồng trên Emso, bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Độ phổ biến của nội dung dành cho thuật ngữ tìm kiếm
                            nhất định.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Thời điểm đăng nội dung gần đây.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể thấy kết quả từ những người không phải là bạn
                        bè vì bạn thuộc diện đối tượng xem bài viết đó. Lưu ý
                        rằng bất kỳ ai cũng có thể thấy{' '}
                        <strong>bài viết công khai</strong>, kể cả những người bên
                        ngoài Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700 }}>
                        Sorry, something went wrong.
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
              'Lịch sử tìm kiếm của tôi có xuất hiện khi tôi nhập nội dung nào đó vào thanh tìm kiếm của Emso không?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Không, danh sách xuất hiện khi bạn nhập nội dung nào đó vào
                    thanh tìm kiếm không phải lịch sử tìm kiếm của bạn. Đó là
                    danh sách dựa trên các tìm kiếm phổ biến trên Emso để đưa ra
                    kết quả dự đoán liên quan đến truy vấn tìm kiếm của bạn,
                    thường gọi là các dự đoán nội dung tìm kiếm.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Tuy nhiên, nếu nhấp vào thanh tìm kiếm mà không nhập nội
                    dung gì, bạn sẽ nhìn thấy danh sách kết quả tìm kiếm trước
                    đây của mình. Bạn có thể xem tất cả truy vấn tìm kiếm trước
                    đây của mình trong <strong>nhật ký hoạt động</strong>. Bạn cũng
                    có thể <strong>xóa kết quả tìm kiếm gần đây</strong>.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '5',
            title_child:
              'Tính năng tìm kiếm hoạt động như thế nào đối với trẻ vị thành niên trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Giống như người lớn, trẻ vị thành niên có thể xuất hiện
                    trong kết quả tìm kiếm. Chúng tôi bảo vệ để thông tin nhạy
                    cảm như thông tin liên hệ, trường học và ngày sinh không
                    xuất hiện trong kết quả tìm kiếm của đối tượng công khai.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '6',
            title_child:
              'Tính năng dự đoán tìm kiếm hoạt động như thế nào trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Với dự đoán tìm kiếm, bạn có thể tìm thông tin phù hợp với
                    mình nhất. Dự đoán hiển thị với bạn dựa trên nhiều yếu tố,
                    như kết nối và hoạt động của bạn trên Emso, mức độ phổ biến
                    của cụm từ tìm kiếm.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>
                      Tìm hiểu thêm về những nội dung bạn có thể tìm kiếm trên
                      Emso.
                    </strong>
                  </Typography>
                )
              }
            ]
          }
        ]
      },
      {
        id: 'search1',
        title_item: 'Cài đặt tìm kiếm',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '7',
            title_child: 'Ai có thể tìm kiếm tôi trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Emso xem trọng những quan ngại về quyền riêng tư, kể cả hoạt
                    động tìm kiếm của bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Những ai mà bạn không chặn đều có thể tìm kiếm bạn và nhấp
                    vào trang cá nhân của bạn. Tuy nhiên, việc họ xem được những
                    gì về bạn trong kết quả tìm kiếm phụ thuộc vào nội dung đã
                    chia sẻ với họ.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Các kết quả tìm kiếm tôn trọng cài đặt quyền riêng tư của
                    bạn, cho dù đó là thông tin bạn chia sẻ hay bài viết có gắn
                    thẻ bạn mà người khác chia sẻ. Bạn có thể điều chỉnh nội
                    dung mà người khác có thể{' '}
                    <strong>
                      xem trên trang cá nhân và dòng thời gian của bạn
                    </strong>
                    , cũng như điều chỉnh đối tượng nào xem được
                    <strong>nội dung bạn chia sẻ.</strong>
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Lưu ý rằng bài viết và ảnh mà bạn đã ẩn khỏi dòng thời gian
                    sẽ vẫn hiển thị với đối tượng được chia sẻ ở những nơi khác
                    trên Emso, chẳng hạn như Bảng feed và phần tìm kiếm.{' '}
                    <strong>Tìm hiểu thêm</strong> về cách kiểm soát những gì mọi
                    người sẽ thấy trên trang cá nhân và dòng thời gian của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '8',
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
                        quả tìm kiếm trên Emso. Tìm hiểu thêm về cách xóa
                        <strong>lịch sử tìm kiếm</strong> trên Emso.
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
                            Sử dụng <strong>bộ chọn đối tượng</strong> để chọn những
                            người có thể xem nội dung bạn chia sẻ.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Vào <strong>phần Giới thiệu</strong> trên trang cá nhân
                            của bạn để xem và quản lý thông tin cơ bản về mình.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng phần <strong>lựa chọn quyền riêng tư</strong> sẽ
                        quyết định những gì bạn bè nhìn thấy khi họ tìm kiếm. Ví
                        dụ: chỉ bạn bè mới tìm thấy bài viết bạn chia sẻ với họ.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về những gì người khác có thể nhìn thấy
                        khi tìm kiếm bạn trong 
                        <strong>Trung tâm quyền riêng tư</strong>.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '9',
            title_child: 'Xóa nội dung bạn tìm kiếm gần đây trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách xóa nội dung bạn tìm kiếm gần đây trong Trang cá nhân
                    của bạn:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào ảnh đại diện của bạn ở trên cùng bên phải để
                        truy cập vào Trang cá nhân của bạn
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp chọn biểu tượng{' '}
                        <i className="fa-solid fa-gear"></i>
                        <strong>Cài đặt </strong>ở dưới ảnh bìa.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: <Typography>Chọn Nhật ký hoạt động</Typography>
                  },
                  {
                    id: '4',
                    label: <Typography>Nhấp chọn “Lịch sử tìm kiếm”</Typography>
                  },
                  {
                    id: '5',
                    label: (
                      <Typography>
                        Thao tác chọn xóa các tìm kiếm bằng cách nhấp chọn biểu
                        tượng (x) ở bên phải nội dung tìm kiếm bạn muốn xóa. Bạn
                        cũng có thể xóa toàn bộ lịch sử tìm kiếm bằng cách nhấp
                        chọn “Xóa tất cả lịch sử”.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Lưu ý: Hiện tại, chỉ một số người mới truy cập được phần cài
                    đặt này trong Trung tâm tài khoản.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Cách xóa nội dung bạn tìm kiếm gần đây khỏi thanh tìm kiếm:
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Nhấp vào thanh tìm kiếm ở trên cùng bên trái trang Emso
                        bất kỳ để xem nội dung bạn tìm kiếm gần đây.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Thao tác chọn xóa các tìm kiếm bằng cách nhấp chọn biểu
                        tượng (x) ở bên phải nội dung tìm kiếm bạn muốn xóa.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Bên cạnh <strong>Lịch sử tìm kiếm</strong>, nhấp vào{' '}
                        <strong>Xóa các tìm kiếm</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text: (
                  <Box
                    sx={{
                      backgroundColor: '#cccccc2e !important',
                      borderRadius: '6px',
                      margin: '15px 10px',
                      padding: '10px'
                    }}
                  >
                    Lưu ý: Nếu nội dung bạn tìm kiếm vẫn hiển thị sau khi thực
                    hiện các bước trên, hãy đăng xuất Emso. Khi đăng nhập lại,
                    lịch sử tìm kiếm của bạn sẽ bị xóa.
                  </Box>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Khi bạn <strong>tìm kiếm điều gì đó</strong> trên Emso, chúng
                    tôi sử dụng lịch sử tìm kiếm của bạn để hiển thị kết quả tốt
                    hơn. Hãy nhớ rằng chỉ bạn mới xem được những gì mình tìm
                    kiếm.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '10',
            title_child:
              'Người khác có thể tìm kiếm và xem nội dung tôi đăng hoặc chia sẻ trên Emso được không?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Mọi người có thể nhìn thấy nội dung (ví dụ: trạng thái mới,
                    ảnh, lượt thích) trong các kết quả tìm kiếm nếu bạn chọn
                    chia sẻ nội dung đó với họ.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Ví dụ: nội dung bạn đăng công khai có thể hiển thị trong kết
                    quả tìm kiếm của bất kỳ ai, nội dung bạn chia sẻ với bạn bè
                    có thể hiển thị trong kết quả tìm kiếm của bạn bè, v.v. Lưu
                    ý rằng nếu bạn chia sẻ số điện thoại hoặc email của mình
                    trong bài viết, mọi người có thể tìm kiếm bài viết của bạn
                    bằng email hoặc số điện thoại đó.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Hãy sử dụng <strong>bộ chọn đối tượng</strong> để chọn ai có thể
                    xem nội dung bạn đăng. Để nhìn thấy và xem lại bài viết mà
                    bạn đã ẩn khỏi dòng thời gian, hãy đi đến{' '}
                    <strong>nhật ký hoạt động</strong> của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '11',
            title_child:
              'Ai có thể xem ảnh của tôi và ảnh mà tôi được gắn thẻ trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ảnh của bạn và ảnh mà bạn được gắn thẻ sẽ hiển thị với:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            <strong>Đối tượng được chia sẻ.</strong>
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Những người được gắn thẻ trong ảnh.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            <strong>
                              Bạn bè mà người được gắn thẻ chọn để thêm
                            </strong>
                            vào đối tượng.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Để điều chỉnh ai có thể xem ảnh bạn tải lên, hãy thay
                        đổi đối tượng hoặc xóa họ. Nếu bị gắn thẻ trong ảnh mình
                        không thích, bạn có thể <strong>gỡ thẻ</strong> hoặc yêu cầu
                        người đó gỡ ảnh xuống.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý rằng ảnh và bài viết đã ẩn khỏi dòng thời gian của
                        bạn vẫn hiển thị với những người này ở các nơi khác trên
                        Emso, chẳng hạn như trên Bảng feed và trong phần tìm
                        kiếm. Để xem và xem lại bài viết bạn đã ẩn khỏi dòng
                        thời gian của mình, hãy truy cập
                        <strong>nhật ký hoạt động</strong>.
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
        id: 'search2',
        title_item: 'Khắc phục sự cố',
        title_child: [
          {
            id: '1',
            text_child: <Typography></Typography>
          }
        ],
        item_child: [
          {
            id: '12',
            title_child:
              'Tôi không tìm thấy ai đó bằng tính năng tìm kiếm trên Emso.',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Nếu bạn không tìm thấy ai đó bằng tính năng tìm kiếm
                        trên Emso, nguyên nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nội dung tìm kiếm của bạn chưa đủ cụ thể. Ví dụ: có
                            thể có hàng trăm người tên là "My" trên Emso. Hãy
                            thử tìm kiếm theo tên và vị trí để cụ thể hơn nữa.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Họ đã <strong>chặn bạn</strong>.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Người mà bạn đang tìm kiếm có thể đã giới hạn cài
                            đặt quyền riêng tư của họ hoặc đã{' '}
                            <strong>chặn bạn</strong>. Đôi khi mọi người quên rằng
                            họ đã giới hạn cài đặt của chính mình. Nếu bạn vẫn
                            không thể tìm thấy một người bạn nào đó, hãy đề nghị
                            họ xem xét phần cài đặt quyền riêng tư của họ.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Nếu ai đó không tìm được bạn bằng tính năng tìm kiếm
                        trên Emso, nguyên nhân có thể là:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn đã <strong>chặn họ</strong>. Nếu bạn chặn ai đó, họ
                            sẽ không thể tìm thấy bạn trong phần tìm kiếm. Nếu
                            bạn muốn người đó tìm thấy mình, bạn có thể
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Bạn đã <Link>chặn họ</Link>.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Người mà bạn đang tìm kiếm có thể đã giới hạn cài
                            đặt quyền riêng tư của họ hoặc đã
                            <strong>chặn bạn</strong>. Đôi khi mọi người quên rằng
                            họ đã giới hạn cài đặt của chính mình. Nếu bạn vẫn
                            không thể tìm thấy một người bạn nào đó, hãy đề nghị
                            họ xem xét phần cài đặt quyền riêng tư của họ.
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn vẫn không tìm thấy ai đó bằng tính năng tìm
                        kiếm, hãy <strong>cho chúng tôi biết</strong>.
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
    id: 'celebrate',
    title: 'Trang chủ của bạn',
    title_helper: 'Kỷ niệm',
    list_item: [
      {
        id: 'celebrate',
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
              'Những nội dung nào xuất hiện trong Kỷ niệm trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn sẽ thấy những nội dung như bài viết của bạn trên Emso,
                    bài viết bạn được gắn thẻ và ngày kỷ niệm trong phần Kỷ
                    niệm. Bạn không thể tắt tính năng Kỷ niệm nhưng có thể
                    <strong> kiểm soát những gì bạn xem trong phần Kỷ niệm.</strong>
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Xem phần Kỷ niệm
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Trên Bảng feed, nhấp vào <strong>Kỷ niệm</strong> ở menu bên
                    trái.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography>
                    Nếu không thấy bất kỳ kỷ niệm nào, đó có thể là do chúng tôi
                    không có nội dung nào để hiển thị cho ngày cụ thể đó. Bạn có
                    thể kiểm tra lại phần Kỷ niệm của mình vào ngày hôm sau.
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Bạn cũng có thể <strong>bật thông báo</strong> về Kỷ niệm để
                    biết khi đến thời điểm hồi tưởng kỷ niệm của mình.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '2',
            title_child:
              'Làm cách nào để kiểm soát việc mình nhìn thấy những gì trong phần Kỷ niệm?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể kiểm soát
                    <strong> nội dung nào sẽ hiển thị trong phần Kỷ niệm</strong>
                    bằng cách ẩn những người hoặc ngày tháng mà bạn không muốn
                    nhắc lại.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Nếu bạn chọn "Tất cả kỷ niệm", chúng tôi sẽ gửi cho bạn một
                    thông báo trên Emso vào mỗi ngày mà bạn có kỷ niệm. Bạn có
                    thể chọn "Nổi bật" để chỉ nhận một số loại kỷ niệm, như
                    video chúc mừng.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>Ẩn kỷ niệm với một số người nhất định</Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập <Link>https://emso.vn/celebrate/home</Link>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Ẩn mọi người</strong> bên dưới phần{' '}
                        <strong>Cài đặt</strong>.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Bắt đầu nhập tên...</strong> và nhập
                        tên người mà bạn không muốn thấy kỷ niệm với họ.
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
                id: '4',
                text: (
                  <Typography>
                    Khi bạn ẩn kỷ niệm về một người, ảnh hoặc bài viết có gắn
                    thẻ người đó cũng sẽ ẩn trong mục Kỷ niệm.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Tùy vào cài đặt quyền riêng tư, bạn
                    có thể không chia sẻ được một số kỷ niệm với người khác trên
                    Emso. Bạn không thể tắt tất cả kỷ niệm trên Emso.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '3',
            title_child: 'Làm cách nào để chia sẻ kỷ niệm trên Emso?',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                    Chia sẻ kỷ niệm
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Trên Bảng feed, nhấp vào <strong>Kỷ niệm</strong> ở menu
                        bên trái..
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào<strong> Chia sẻ</strong> ở cuối kỷ niệm bạn
                        muốn chia sẻ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Thêm thông tin mới (không bắt buộc) và nhấp vào{' '}
                        <strong>Đăng</strong>.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text: (
                  <Typography>
                    Bạn có thể không chia sẻ được kỷ niệm nếu chưa bật tính năng
                    chia sẻ cho nội dung gốc hoặc kỷ niệm đó thuộc dạng không
                    chia sẻ được (ví dụ: bài viết của người khác trên dòng thời
                    gian của bạn). Tìm hiểu xem{' '}
                    <strong>
                      bạn có thể chọn đối tượng nào khi chia sẻ nội dung.
                    </strong>
                  </Typography>
                )
              }
            ]
          },
          {
            id: '4',
            title_child:
              'Làm cách nào để bật hoặc tắt thông báo về kỷ niệm trên Emso?',

            item_title: [
              {
                id: '1',
                text: (
                  <Typography>
                    Bạn có thể chọn nhận hay không nhận thông báo về kỷ niệm của
                    mình trên Emso. Bạn vẫn có thể thấy một số kỷ niệm trên Bảng
                    feed. Tìm hiểu <strong>cách kiểm soát kỷ niệm</strong> nào sẽ
                    hiển thị với bạn.
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography sx={{ fontSize: 20, fontWeight: 600 }}>
                    Bật hoặc tắt thông báo về kỷ niệm
                  </Typography>
                ),
                info_child: [
                  {
                    id: '1',
                    label: (
                      <Typography>
                        Truy cập <Link>https://emso.vn/celebrate/home</Link>.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label: (
                      <Typography>
                        Nhấp vào <strong>Thông báo</strong> trong menu bên trái.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label: (
                      <Typography>
                        Chọn <strong>Không</strong> để tắt tất cả thông báo hoặc{' '}
                        <strong>Nổi bật</strong> để nhận ít thông báo hơn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text: (
                  <Typography>
                    <strong>Lưu ý:</strong> Nếu chọn{' '}
                    <strong>Bài viết nổi bật</strong>, bạn sẽ chỉ nhận được
                    thông báo về một số loại kỷ niệm nhất định, chẳng hạn như
                    video chúc mừng.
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
