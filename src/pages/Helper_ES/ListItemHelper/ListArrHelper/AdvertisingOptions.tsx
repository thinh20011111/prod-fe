import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const AdvertisingOptions = [
  {
    id: 'advertising_action',
    title: 'Tùy chọn quảng cáo',
    title_helper: 'Cách quảng cáo hoạt động trên Emso',
    list_item: [
      {
        id: 'adjust_setting',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Thông báo đẩy',
        item_child: [
          {
            id: '1',
            title_child:
              'Quảng cáo và cách quảng cáo được quản lý tại Liên minh châu Âu',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nội dung này chưa có ở vị trí của bạn.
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
              'Cải thiện quảng cáo và cho bạn nhiều quyền kiểm soát hơn trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi chúng tôi hỏi về quảng cáo, một trong những nội dung
                        hàng đầu mà mọi người cho biết là họ muốn xem quảng cáo
                        về điều mình quan tâm. Chúng tôi biết được điều này chủ
                        yếu từ hoạt động của bạn trên Emso, chẳng hạn như Trang
                        hoặc bài viết bạn thích và bài viết hoặc bình luận của
                        bạn. Chúng tôi cũng tìm hiểu về sở thích của bạn trên
                        một số trang web và ứng dụng bạn sử dụng. Chúng tôi gọi
                        đây là quảng cáo trực tuyến dựa trên sở thích và nhiều
                        công ty cũng thực hiện việc này.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Tính năng này hoạt động ra sao?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Giả sử bạn đang nghĩ đến việc sắm một chiếc TV mới. Bạn
                        bắt đầu nghiên cứu về TV trên web cũng như trong ứng
                        dụng di động. Dựa trên hoạt động này, chúng tôi có thể
                        hiển thị cho bạn quảng cáo về các chương trình khuyến
                        mãi TV để bạn có được giá tốt nhất hoặc có thêm thương
                        hiệu để cân nhắc. Đồng thời, vì nghĩ rằng bạn quan tâm
                        đến đồ điện tử, trong tương lai chúng tôi có thể hiển
                        thị quảng cáo về đồ điện tử khác như loa hoặc máy chơi
                        game để đi kèm với TV mới của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Meta tuân thủ chương trình do Liên minh Quảng cáo Kỹ
                        thuật số, Liên minh Quảng cáo Kỹ thuật số Tương tác châu
                        Âu và Liên minh Quảng cáo Kỹ thuật số của Canada thiết
                        lập. Đây là liên minh gồm các tổ chức xây dựng tiêu
                        chuẩn về quyền riêng tư cho quảng cáo online. Vì vậy,
                        nếu bạn không muốn chúng tôi dùng các trang web và ứng
                        dụng mà bạn sử dụng để hiển thị cho bạn quảng cáo phù
                        hợp hơn, chúng tôi sẽ không làm vậy. Nếu bạn không muốn
                        Meta sử dụng thông tin dựa vào hoạt động của bạn trên
                        các trang web hoặc ứng dụng ngoài Emso nhằm mục đích
                        hiển thị quảng cáo, bạn có thể vào phần cài đặt để bỏ
                        chọn. Bạn cũng có thể bỏ chọn tất cả các công ty tham
                        gia thông qua Liên minh quảng cáo kỹ thuật số tại Hoa
                        Kỳ, Liên minh quảng cáo kỹ thuật số của Canada tại
                        Canada, Liên minh quảng cáo kỹ thuật số tương tác châu
                        Âu tại châu Âu hoặc vào phần cài đặt của thiết bị di
                        động để bỏ chọn.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold:
                  'Làm cách nào để quản lý những quảng cáo tôi nhìn thấy?',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Mọi người cũng nói với chúng tôi rằng họ muốn kiểm soát
                        hơn nữa những quảng cáo họ nhìn thấy. Đó là lý do chúng
                        tôi có phần Tùy chọn quảng cáo. Với trang Tùy chọn quảng
                        cáo, bạn có thể quảng cáo trải nghiệm quảng cáo của mình
                        trên Emso. Ví dụ: Nếu không quan tâm đến thiết bị điện
                        tử, bạn có thể chọn "ẩn bớt" quảng cáo về thiết bị điện
                        tử ở mục cài đặt Chủ đề quảng cáo trong phần tùy chọn
                        quảng cáo của mình. Bạn cũng có thể kiểm soát thông tin
                        chúng tôi dùng để hiển thị quảng cáo cho bạn tại mục cài
                        đặt Thông tin về hoạt động do đối tác quảng cáo cung cấp
                        ở phần Cài đặt quảng cáo trong Tùy chọn quảng cáo của
                        mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể truy cập phần tùy chọn quảng cáo của
                        mình từ công cụ "Tại sao tôi nhìn thấy quảng cáo này?" ở
                        mọi quảng cáo trên Emso. Tìm hiểu thêm về lý do bạn nhìn
                        thấy quảng cáo tại đây.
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
              'Emso làm cách nào để chọn quảng cáo sẽ hiển thị cho tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Có một số yếu tố quyết định bạn nhìn thấy quảng cáo nào.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Làm theo các bước sau đây để tìm hiểu thêm chi tiết về
                        lý do hệ thống phân phối quảng cáo của chúng tôi hiển
                        thị cho bạn một quảng cáo cụ thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải quảng cáo.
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
                            Nhấp vào "Tại sao tôi nhìn thấy quảng cáo này?". Bạn
                            sẽ thấy một số yếu tố mà chúng tôi cho rằng có thể
                            đã ảnh hưởng đến lý do hệ thống phân phối quảng cáo
                            hiển thị cho bạn quảng cáo này. Ví dụ: Bạn từng truy
                            cập trang web của nhà quảng cáo hoặc xem chủ đề mà
                            hệ thống của chúng tôi có thể đã ưu tiên hiển thị
                            cho bạn dựa trên hoạt động của bạn.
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
                            Nhấp vào <i className="fa-solid fa-angle-right"></i>{' '}
                            bên cạnh lý do bạn nhìn thấy quảng cáo để xem thêm
                            thông tin (nếu có).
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
                        Cách công nghệ máy học hỗ trợ chúng tôi cung cấp thông
                        tin chi tiết về lý do bạn nhìn thấy một quảng cáo
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Chúng tôi sử dụng các mô hình máy học phản chiếu mô hình
                        phân phối quảng cáo của mình để cung cấp thông tin chi
                        tiết trong công cụ "Tại sao tôi nhìn thấy quảng cáo
                        này?". Các mô hình này tạo ra và cho biết cách một số
                        hoạt động cả trên và bên ngoài các công nghệ của Meta
                        góp phần vào việc Emso hiển thị cho bạn một quảng cáo cụ
                        thể.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Ví dụ: Thích bài viết, nhấp vào quảng cáo hoặc hoạt động
                        trên trang web, ứng dụng và sản phẩm mà nhà quảng cáo
                        gửi cho chúng tôi. Meta sử dụng Hoạt động của bạn bên
                        ngoài các công nghệ của Meta dựa trên phần cài đặt quảng
                        cáo của bạn. Dù chúng tôi còn sử dụng các yếu tố khác để
                        phân phối quảng cáo, nhưng những thông tin chi tiết này
                        vẫn hỗ trợ chúng tôi cung cấp cho bạn cái nhìn dễ hiểu
                        và đầy đủ thông tin về một số yếu tố góp phần quyết định
                        lý do bạn nhìn thấy một quảng cáo.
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
              'Meta hợp tác với các nhà cung cấp dữ liệu như thế nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang này từng chứa danh sách nhà cung cấp dữ liệu bên
                        thứ ba mà Meta hợp tác để cung cấp phân khúc nhắm mục
                        tiêu của họ ngay trên Emso, cùng với phần mô tả về
                        chương trình đó. Sau lần cập nhật Chính sách quyền riêng
                        tư gần đây nhất, chúng tôi đã dừng chương trình này.
                        Meta không còn hợp tác với nhà cung cấp dữ liệu bên thứ
                        ba để cung cấp phân khúc nhắm mục tiêu của họ ngay trên
                        Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Các doanh nghiệp có thể tiếp tục tự hợp tác với nhà cung
                        cấp dữ liệu. Ngày nay, nhiều doanh nghiệp hợp tác với
                        bên thứ ba để góp phần quản lý và hiểu rõ nỗ lực
                        marketing của mình. Ví dụ: đại lý ô tô có thể tùy chỉnh
                        ưu đãi để nhắm tới những người có khả năng sẽ quan tâm
                        đến việc mua một chiếc ô tô mới. Đại lý đó cũng có thể
                        gửi ưu đãi - chẳng hạn như giảm giá dịch vụ - đến khách
                        hàng đã mua ô tô từ họ. Để làm như vậy, đại lý ô tô sẽ
                        hợp tác với một công ty bên thứ ba để xác định và tiếp
                        cận những khách hàng đó với ưu đãi phù hợp.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Vì vậy, doanh nghiệp quảng cáo đến bạn có thể đang sử
                        dụng danh sách người dùng mà họ thu thập hoặc được cấp
                        quyền sử dụng từ bên thứ ba mà họ hợp tác để hỗ trợ nỗ
                        lực marketing. Doanh nghiệp quảng cáo trên Emso phải có
                        mọi quyền và giấy phép cần thiết để sử dụng thông tin
                        này, như chúng tôi đã nêu rõ trong Điều khoản về Đối
                        tượng tùy chỉnh mà doanh nghiệp phải đồng ý.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn có thể tìm hiểu thêm về những yếu tố ảnh hưởng đến
                        quảng cáo mình nhìn thấy, cũng như kiểm soát trải nghiệm
                        quảng cáo của bạn bằng cách truy cập phần Tùy chọn quảng
                        cáo. Bạn cũng có thể tìm hiểu thêm về lý do mình nhìn
                        thấy quảng cáo tại đây.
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
    id: 'control_advertising',
    title: 'Tùy chọn quảng cáo',
    title_helper: 'Kiểm soát quảng cáo bạn nhìn thấy',
    list_item: [
      {
        id: 'donations_page',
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
              'Tùy chọn quảng cáo và cách điều chỉnh tùy chọn quảng cáo trên Emso',
            box_child: (
              <Typography>
                Lưu ý rằng không có cách nào để ẩn tất cả quảng cáo. Tìm hiểu
                thêm về cách Emso quyết định hiển thị quảng cáo nào cho bạn và
                cách gửi phản hồi về quảng cáo bạn nhìn thấy.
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
                        Với trang Tùy chọn quảng cáo, bạn có thể điều chỉnh
                        quảng cáo mình nhìn thấy khi sử dụng Emso và cập nhật
                        phần Cài đặt quảng cáo nhằm kiểm soát thông tin mà chúng
                        tôi có thể dùng để hiển thị quảng cáo cho bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Xem và điều chỉnh Tùy chọn quảng cáo:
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
                            Nhấp vào Trung tâm tài khoản, rồi nhấp vào Tùy chọn
                            quảng cáo.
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
                        Lưu ý: Hiện tại, chỉ một số người mới truy cập được phần
                        cài đặt này trong Trung tâm tài khoản. Nếu các bước trên
                        không hiệu quả với bạn, hãy thử cách sau:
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
                            Nhấp vào Quảng cáo trên menu bên trái.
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
                        Tại đây, bạn thấy được nhà quảng cáo có quảng cáo mình
                        đã nhìn thấy gần đây nhất, cũng có thể chọn ẩn bớt quảng
                        cáo về chủ đề đã chọn. Bạn cũng có thể xem lại Cài đặt
                        quảng cáo và chọn xem chúng tôi có thể hiển thị cho bạn
                        quảng cáo được cá nhân hóa dựa trên Thông tin về hoạt
                        động của bạn do đối tác quảng cáo cung cấp không.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Nhà quảng cáo',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trong phần Nhà quảng cáo của Tùy chọn quảng cáo, bạn có
                        thể thấy các nhà quảng cáo có quảng cáo mà chúng tôi
                        hiển thị cho bạn gần đây nhất, cũng như những nhà quảng
                        cáo có quảng cáo mà bạn đã nhấp vào khi sử dụng Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Đây là những nhà quảng cáo mà chúng tôi cho rằng sẽ thú
                        vị và phù hợp nhất với bạn, dựa trên hoạt động của bạn
                        trên và ngoài Emso. Bạn có thể chọn ẩn quảng cáo từ
                        những nhà quảng cáo này và xem bạn đã ẩn những nhà quảng
                        cáo nào.
                      </Typography>
                    )
                  },

                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Ẩn quảng cáo của một nhà quảng cáo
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
                            Nhấp vào Trung tâm tài khoản, rồi nhấp vào Tùy chọn
                            quảng cáo.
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
                            Nhấp vào Nhà quảng cáo bạn đã nhìn thấy.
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
                            Bên dưới Nhà quảng cáo bạn đã thấy gần đây nhất, bạn
                            sẽ nhìn thấy danh sách các nhà quảng cáo. Nhấp vào
                            Ẩn quảng cáo đối với bất kỳ nhà quảng cáo nào nếu
                            bạn không muốn thấy quảng cáo của nhà quảng cáo đó.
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
            id: '2',
            title_child:
              'Điều chỉnh cách quảng cáo trên Emso hiển thị cho bạn dựa trên Thông tin về hoạt động của bạn do đối tác quảng cáo cung cấp',
            box_child: (
              <Typography>
                Bạn phải đăng nhập Emso để truy cập phần Cài đặt quảng cáo.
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
                        Để hiển thị cho bạn quảng cáo phù hợp hơn, chúng tôi
                        nhận và sử dụng thông tin mà các nhà quảng cáo cùng đối
                        tác khác cung cấp cho chúng tôi về hoạt động của bạn
                        trên các trang web và ứng dụng của họ, cũng như một số
                        lượt tương tác ngoại tuyến của bạn, chẳng hạn như mua
                        hàng. Ví dụ: Chúng tôi có thể hiển thị cho bạn quảng cáo
                        về áo sơ mi dựa trên lượt truy cập của bạn vào một trang
                        web quần áo.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể chọn có cho phép chúng tôi sử dụng thông tin
                        này để hiển thị cho bạn quảng cáo không bằng cách điều
                        chỉnh cài đặt Thông tin về hoạt động do đối tác quảng
                        cáo cung cấp trong phần Cài đặt quảng cáo.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Điều chỉnh quảng cáo nào sẽ hiển thị cho bạn dựa trên
                        Thông tin về hoạt động của bạn do đối tác quảng cáo cung
                        cấp
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Cách xem và điều chỉnh cài đặt này trong Trung tâm tài
                        khoản:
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
                            Nhấp vào Trung tâm tài khoản, rồi nhấp vào Tùy chọn
                            quảng cáo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Cài đặt quảng cáo.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Nhấp vào Thông tin về hoạt động do đối tác quảng cáo
                            cung cấp.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>Nhấp vào Xem lại cài đặt.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            Chọn xem chúng tôi có thể hiển thị quảng cáo cho bạn
                            dựa trên thông tin về hoạt động của bạn do đối tác
                            quảng cáo cung cấp không.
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
                        Lưu ý: Hiện tại, chỉ một số người mới truy cập được phần
                        cài đặt này trong Trung tâm tài khoản. Nếu các bước trên
                        không hiệu quả với bạn, hãy thử cách sau:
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
                            Cuộn xuống và nhấp vào Quảng cáo trong menu bên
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
                            Nhấp vào Cài đặt quảng cáo, rồi nhấp vào Thông tin
                            về hoạt động do đối tác quảng cáo cung cấp.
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
                            Chọn xem chúng tôi có thể sử dụng thông tin từ đối
                            tác quảng cáo để hiển thị quảng cáo cho bạn không.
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
                        Lưu ý: Bạn chỉ cần xác nhận lựa chọn của mình nếu thay
                        đổi cài đặt Thông tin về hoạt động do đối tác quảng cáo
                        cung cấp.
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
              'Tôi chặn hoặc ẩn không cho quảng cáo hiển thị trên tài khoản Emso của mình được không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tuy không thể từ chối hoặc chặn quảng cáo trên Emso
                        nhưng bạn có thể tác động đến những loại quảng cáo mình
                        nhìn thấy bằng cách gửi ý kiến đóng góp cho chúng tôi
                        hoặc ẩn các quảng cáo và nhà quảng cáo mà bạn không muốn
                        nhìn thấy.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ẩn quảng cáo
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải quảng cáo.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Chọn Ẩn quảng cáo.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Làm theo hướng dẫn trên màn hình.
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
                        Ẩn quảng cáo của một nhà quảng cáo
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào{' '}
                            <i className="fa-light fa-circle-ellipsis"></i> ở
                            trên cùng bên phải quảng cáo và chọn Tại sao tôi
                            nhìn thấy quảng cáo này?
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
                            Bên cạnh Ẩn tất cả quảng cáo của nhà quảng cáo này,
                            nhấp vào Ẩn.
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
                        Lưu ý: Khi bạn tham gia nhóm, phần cài đặt thông báo mặc
                        định của nhóm sẽ là Tin nổi bật.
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
    id: 'imfomation_advertising',
    title: 'Tùy chọn quảng cáo',
    title_helper: 'Thông tin và quảng cáo trên Emso',
    list_item: [
      {
        id: 'fix_login',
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
              'Nhà quảng cáo có quyền truy cập thông tin cá nhân của tôi trên Emso không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trừ khi bạn cho phép, Emso không chia sẻ thông tin nhận
                        dạng cá nhân của bạn với đối tác quảng cáo hoặc nhà
                        quảng cáo. Thông tin nhận dạng cá nhân là thông tin như
                        tên hoặc địa chỉ email có thể dùng để liên hệ với bạn
                        hoặc nhận dạng bạn. Chúng tôi cũng xác nhận những quảng
                        cáo nào trên Emso đã thúc đẩy bạn mua hàng hoặc thực
                        hiện hành động với nhà quảng cáo.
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
              'Tại sao ảnh đại diện hoặc tên tôi xuất hiện trong một số quảng cáo mà bạn bè nhìn thấy trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Thay đổi đối tượng có thể thấy hành động xã hội của bạn
                        với quảng cáo trên Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Truy cập phần Tùy chọn quảng cáo và nhấp vào Cài đặt
                            quảng cáo.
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
                            Nhấp vào Tương tác trên mạng xã hội.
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
                            Bên dưới Ai có thể nhìn thấy hoạt động tương tác của
                            bạn trên mạng xã hội cùng với quảng cáo?, bạn có thể
                            chọn Bạn bè hoặc Chỉ mình tôi.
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
                    label_child: <Typography>Lưu ý:</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cài đặt này áp dụng cho lượt thích, theo dõi, bình
                            luận, chia sẻ, dùng ứng dụng, check in, đề xuất và
                            sự kiện bạn đã tham gia xuất hiện cùng với quảng cáo
                            mà bạn bè của bạn nhìn thấy.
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
                            Chỉ những người có quyền xem lượt thích Trang của
                            bạn mới nhìn thấy tên và ảnh đại diện đó.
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
                            Nếu nhà quảng cáo sử dụng tên bạn trực tiếp trong
                            quảng cáo thì sẽ vi phạm chính sách quảng cáo của
                            chúng tôi. Nếu nhìn thấy quảng cáo mà bạn cho rằng
                            đang sử dụng tên mình không đúng cách, hãy báo cáo.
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
                            Nếu bạn chưa đủ 18 tuổi, hành động xã hội của bạn sẽ
                            không hiển thị cùng với quảng cáo. Việc thay đổi đối
                            tượng nhìn thấy hành động xã hội của bạn sẽ không có
                            hiệu lực cho đến khi bạn 18 tuổi.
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
                        Tìm hiểu thêm về quảng cáo và quyền riêng tư cũng như
                        cách quảng cáo hoạt động trên Emso.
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
              'Tôi nhận được thông báo qua email hoặc tin nhắn văn bản về tài khoản Emso không phải của mình.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn nhận được thông báo qua email hoặc tin nhắn văn
                        bản về tài khoản Emso không phải của mình, có thể ai đó
                        đã cố thêm email hoặc số điện thoại di động của bạn vào
                        tài khoản nào đó, cũng như tạo tài khoản mới bằng email
                        hoặc số di động đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu ai đó tạo tài khoản thành công bằng email của bạn,
                        hãy điền vào mẫu này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Để dừng nhận thông báo từ email, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Thêm email vào tài khoản của mình. Khi đó, email sẽ
                            được gỡ khỏi bất kỳ tài khoản nào khác đã liên kết.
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
                            Nhấp vào liên kết Hủy đăng ký ở cuối email bất kỳ.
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
                        Để dừng nhận thông báo trên điện thoại, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gỡ số điện thoại của bạn khỏi tài khoản Emso. Tìm
                            hiểu cách gỡ số điện thoại di động hoặc thêm số khác
                            vào tài khoản.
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
                            Soạn STOP để trực tiếp trả lời tin nhắn văn bản
                            (SMS). Bạn cũng có thể dừng nhận thông báo qua tin
                            nhắn văn bản cho tất cả tài khoản bằng cách gửi STOP
                            đến một trong các mã như liệt kê bên dưới.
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
              'Vì sao tôi nhìn thấy tên hoặc ảnh của bạn bè mình được ghép với quảng cáo trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi xem quảng cáo trên Emso về Trang, sự kiện và ứng
                        dụng, bạn có thể thấy tin về hành động của bạn bè (ví
                        dụ: thích Trang hoặc bài viết, bài viết và bình luận của
                        bạn) trên Emso được ghép với các quảng cáo này.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ví dụ: nếu đang xem quảng cáo về Trang nào đó thì bạn có
                        thể nhìn thấy tin về một người bạn đã thích Trang đó.
                        Tương tự, bạn bè có thể nhìn thấy tin về bạn liên quan
                        đến quảng cáo họ đang xem. Loại tin này chỉ hiển thị với
                        bạn bè và sẽ tuân theo cài đặt quyền riêng tư mà bạn đặt
                        cho tài khoản của mình.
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
