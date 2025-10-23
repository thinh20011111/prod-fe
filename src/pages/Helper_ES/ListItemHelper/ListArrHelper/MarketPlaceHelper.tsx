import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const MarketPlaceHelper = [
  {
    id: 'by_market',
    title: 'Marketplace',
    title_helper: 'Bán hàng trên Không gian thương mại',
    list_item: [
      {
        id: 'nonprofit',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tạo và quản lý bài niêm yết',
        item_child: [
          {
            id: '1',
            title_child: 'Bán hàng trên Emso Không gian thương mại',
            box_child: (
              <>
                <Typography>
                  Bạn nên làm theo hướng dẫn của cơ quan y tế địa phương và Tổ
                  chức Y tế Thế giới (WHO) để biết cách giữ gìn sức khỏe và góp
                  phần ngăn chặn virus corona (COVID-19) lây lan khi mua bán.
                  Hãy kiểm tra và tuân thủ luật pháp cũng như chỉ thị có thể áp
                  dụng tại địa phương trong thời gian này.
                </Typography>
                <Typography>
                  Nếu muốn gặp trực tiếp ai đó, bạn nên sắp xếp gặp ở nơi công
                  cộng, sáng sủa hoặc đồn cảnh sát. Hãy cho người khác biết bạn
                  sắp đi đâu. Đọc bí quyết của chúng tôi về cách mua bán có
                  trách nhiệm trên Không gian thương mại và cách gặp mặt trực
                  tiếp ai đó mà bạn liên hệ trên Không gian thương mại.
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
                        Khi bán hàng trên Không gian thương mại, bạn tạo bài
                        niêm yết công khai mà bất kỳ ai cũng có thể thấy trên
                        Không gian thương mại và trong Bảng tin, kết quả tìm
                        kiếm và những nơi khác trên hoặc ngoài Emso. Tất cả bài
                        niêm yết trên Không gian thương mại cũng như các nhóm
                        mua và bán đều phải tuân thủ Chính sách thương mại của
                        chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bán hàng trên Không gian thương mại
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Không gian thương mại ở
                            menu bên trái.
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
                            Nhấp vào + Tạo bài niêm yết mới, rồi nhấp vào Mặt
                            hàng cần bán.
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
                            Nhấp vào Thêm ảnh để tải ảnh mặt hàng lên từ máy
                            tính.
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
                            Nhập thông tin về mặt hàng. Để đánh dấu mặt hàng là
                            Miễn phí, hãy nhập giá bằng 0.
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
                            Nhấp vào Tiếp. Nếu mục Tiếp có màu xám, hãy đảm bảo
                            bạn đã nhập thông tin theo yêu cầu.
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
                            Nhấp vào Đăng để đăng bài niêm yết trên Không gian
                            thương mại.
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
                        Tìm hiểu cách chỉnh sửa bài niêm yết hoặc đánh dấu mặt
                        hàng là đã bán.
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
              'Mặt hàng không được niêm yết để bán trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sản phẩm niêm yết trên Emso Không gian thương mại phải
                        tuân thủ Chính sách thương mại của Meta và Tiêu chuẩn
                        cộng đồng của Emso. Người bán và người mua cũng có trách
                        nhiệm tuân thủ mọi luật và quy định hiện hành.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ví dụ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không có mặt hàng nào để bán: Không được niêm yết
                            bất kỳ thứ gì không phải là sản phẩm hữu hình để bán
                            trên Không gian thương mại. Ví dụ: Chúng tôi không
                            cho phép hiển thị bài viết "tìm kiếm", bài viết tìm
                            đồ thất lạc, trò đùa và tin tức.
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
                            Dịch vụ: Không được phép bán dịch vụ (ví dụ: dọn dẹp
                            nhà cửa) trên Không gian thương mại.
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
                            Động vật: Không được phép bán động vật hoặc sản phẩm
                            từ động vật trên Không gian thương mại. Trong đó bao
                            gồm bài viết về động vật nhằm mục đích nhận nuôi,
                            ngoại trừ bài niêm yết của dịch vụ kết nối và nhận
                            nuôi thú cưng đã qua thẩm định.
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
                            Sản phẩm chăm sóc sức khỏe: Không được phép bán các
                            sản phẩm liên quan đến y tế và chăm sóc sức khỏe
                            trên Không gian thương mại (ví dụ: nhiệt kế, bộ dụng
                            cụ sơ cứu).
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
                            Sản phẩm bị thu hồi: Nếu bạn không chắc mặt hàng
                            mình đang mua hoặc bán có bị thu hồi hay không, hãy
                            xem trên trang web của nhà sản xuất mặt hàng đó hoặc
                            cơ quan chính phủ có liên quan. Ví dụ: Ủy ban An
                            toàn Sản phẩm Tiêu dùng Hoa Kỳ hoặc Hệ thống Cảnh
                            báo Nhanh của Liên minh châu Âu về Sản phẩm Nguy
                            hiểm Không phải thực phẩm.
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
                        Nếu bạn bị mất quyền truy cập Không gian thương mại do
                        vi phạm Chính sách thương mại, hãy tìm hiểu xem bạn có
                        thể làm gì.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy tìm hiểu cách báo cáo bài niêm yết trên Không gian
                        thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Thông tin bên trên tóm tắt các phần trong Chính
                        sách thương mại để bạn tiện theo dõi. Tuy nhiên, bạn nên
                        tham khảo chính sách cụ thể nhằm tìm hiểu thông tin đầy
                        đủ và mới nhất.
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
              'Đánh dấu mặt hàng là đã bán trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể đánh dấu bài niêm yết của mình trên Không
                        gian thương mại là
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Đã giao hàng</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Đã bán.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Đang chờ</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Có hàng</Typography>,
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
                        Đánh dấu là đã bán
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn có thể đánh dấu bài niêm yết là đã bán khi giao dịch
                        bán hàng hoàn tất.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Sau khi bạn đánh dấu bài niêm yết là đã bán:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Sẽ không còn ai khác trên Không gian thương mại thấy
                            bài niêm yết đó.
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
                            Tất cả những người mua đã nhắn tin cho bạn về mặt
                            hàng đó đều sẽ nhận được tin nhắn báo rằng mặt hàng
                            đã bán.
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
                            Bạn sẽ nhận được tin nhắn hỏi bạn có muốn lưu trữ
                            cuộc trò chuyện về bài niêm yết hay không.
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách đánh dấu là đã bán
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Cách đánh dấu bài niêm yết là đã bán:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào marketplace ở menu bên
                            trái.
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
                            Nhấp vào Bán hàng ở menu bên trái, rồi nhấp vào Bài
                            niêm yết của bạn.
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
                            Trong phần Bài niêm yết của bạn, nhấp vào Đánh dấu
                            là đã bán bên cạnh bài niêm yết đã bán.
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
                        Lưu ý: Sau khi bạn đánh dấu mặt hàng là đã bán, người
                        mua mặt hàng đó sẽ nhận được thông báo yêu cầu xếp hạng
                        người bán.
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
              'Chỉnh sửa bài niêm yết trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể quản lý bài niêm yết trên Không gian thương
                        mại bằng cách:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chỉnh sửa chi tiết bài niêm yết.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Xóa bài niêm yết.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Đánh dấu bài niêm yết là đã bán hoặc đang chờ.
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
                        Chỉnh sửa bài niêm yết trên Emso Không gian thương mại
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Không gian thương mại.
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
                            Nhấp vào Bán hàng ở menu bên trái.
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
                            Nhấp vào Bài niêm yết của bạn.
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
                            <i className="fa-light fa-circle-ellipsis"></i> trên
                            bài niêm yết bạn muốn chỉnh sửa.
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
                            Nhấp vào Chỉnh sửa bài niêm yết.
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
                            Chỉnh sửa chi tiết mặt hàng rồi nhấp vào Cập nhật.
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
                        Lưu ý: Để hiển thị số mặt hàng còn lại trong bài niêm
                        yết đa dạng, bạn không cần chỉnh sửa bài niêm yết. Nếu
                        còn từ 10 mặt hàng trở xuống, bài niêm yết đa dạng sẽ tự
                        động hiển thị cho người mua số mặt hàng còn lại.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu bài niêm yết chỉ chứa 1 mặt hàng để bán, người dùng
                        sẽ thấy dòng chữ "Chỉ 1 sản phẩm" trên bài niêm yết.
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
              'Lý do bài niêm yết trên Emso Không gian thương mại có thể không được phê duyệt',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bài niêm yết thường không được phê duyệt do sản phẩm
                        hoặc bài niêm yết đó không tuân thủ các chính sách của
                        chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bài niêm yết không tuân thủ các chính sách của chúng tôi
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn thấy bên cạnh bài niêm yết có dòng chữ Có vấn đề
                        với sản phẩm của bạn, nghĩa là bài niêm yết này không
                        được phê duyệt do không tuân thủ Chính sách thương mại
                        của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Những người khác trên Không gian thương mại không thể
                        nhìn thấy bài niêm yết này.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Tìm hiểu xem bài niêm yết của bạn vi phạm chính sách nào
                      </Typography>
                    )
                  },

                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Nếu không biết được lý do cụ thể khiến bài niêm yết của
                        mình bị gỡ, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu về các lý do phổ biến nhất khiến bài niêm
                            yết trên Không gian thương mại không được phê duyệt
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
                            Đọc toàn bộ Chính sách thương mại của chúng tôi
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
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kháng nghị hoặc xóa bài niêm yết
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Lưu ý: Để bạn tiện xem, thông tin này tóm tắt các phần
                        trong Chính sách thương mại. Nội dung nói trên không
                        nhằm thay đổi Chính sách thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '9',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Kháng nghị hoặc xóa bài niêm yết không được phê duyệt
                      </Typography>
                    )
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography>
                        Hãy xem lại Chính sách thương mại của chúng tôi để biết
                        mặt hàng này có được phép bán trên Không gian thương mại
                        không. Bạn có thể xóa bài niêm yết nếu bài đó vi phạm
                        Chính sách thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography>
                        Nếu bạn cho rằng có sự nhầm lẫn, hãy điền vào mẫu này để
                        yêu cầu chúng tôi xem xét lại.
                      </Typography>
                    )
                  },
                  {
                    id: '12',
                    label_child: (
                      <Typography>
                        Hãy nhớ nhấp hoặc nhấn vào ô bên cạnh mặt hàng mà bạn
                        muốn kháng nghị.
                      </Typography>
                    )
                  },
                  {
                    id: '13',
                    label_child: (
                      <Typography>
                        Để biết đơn kháng nghị có được phê duyệt hay không, hãy
                        kiểm tra lại bài niêm yết sau khoảng 24 giờ.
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
        id: 'by_market1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Bí quyết và cách làm tốt nhất',
        item_child: [
          {
            id: '6',
            title_child:
              'Mua bán có trách nhiệm trên Emso Không gian thương mại',
            box_child: (
              <Typography>
                Khi mua sắm trên Emso, hãy đảm bảo rằng bạn đăng nhập vào trang
                web Emso thật.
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
                        Nếu bạn nhận thấy dấu hiệu hoạt động đáng ngờ, hãy lập
                        tức hủy giao dịch, báo cáo bài niêm yết hoặc người bán
                        và gọi cho chính quyền địa phương nếu cần.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để đảm bảo an toàn cho bản thân, bạn nên tham khảo các
                        bí quyết mua bán có trách nhiệm sau, ngoài việc phán
                        đoán thận trọng:
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Gặp mặt trực tiếp
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn nên theo dõi hướng dẫn của cơ quan y tế địa
                            phương và Tổ chức Y tế Thế giới (WHO) để biết cách
                            giữ gìn sức khỏe và ngăn chặn virus corona
                            (COVID-19) lây lan khi mua bán.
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
                            Khi mua bán trong thời gian này, hãy tuân thủ các
                            nguyên tắc tại địa phương về việc ở nhà và giữ
                            khoảng cách.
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
                            Nếu muốn gặp trực tiếp một người nào đó, bạn nên hẹn
                            gặp ở nơi công cộng, đầy đủ ánh sáng. Tạo và chia sẻ
                            kế hoạch gặp mặt với một thành viên gia đình hoặc
                            một người bạn đáng tin cậy thông qua Emso chat.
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
                            Tìm hiểu thêm bí quyết gặp trực tiếp một người nào
                            đó từ Không gian thương mại.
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
            title_child: 'Nhận huy hiệu người bán trên Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Dựa trên huy hiệu người bán, chúng tôi và cộng đồng có
                        thể nhận ra người bán có lịch sử bán hàng đáng tin cậy
                        trên Emso. Bạn có thể tìm thấy huy hiệu người bán tại
                        trang cá nhân của mình trên Không gian thương mại. Chỉ
                        những người trên Không gian thương mại mới thấy được huy
                        hiệu.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Người bán năng nổ tại địa phương
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Rất nhiệt tình
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Có xếp hạng cao
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Người bán hăng hái
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Dịch vụ vận chuyển uy tín nhất
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Đọc thêm về mẹo dành cho người bán trên Không gian
                        thương mại.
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
    id: 'by_and_ship',
    title: 'Marketplace',
    title_helper: 'Bán hàng kèm dịch vụ vận chuyển trên Không gian thương mại',
    list_item: [
      {
        id: 'by_and_ship',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Hiện tại, vị trí của bạn chưa sử dụng được hình thức bán hàng
                kèm dịch vụ vận chuyển trên Không gian thương mại. Tìm hiểu cách
                bán hàng tại địa phương trên Không gian thương mại.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Cần trợ giúp về Emso Không gian thương mại',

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
      }
    ]
  },
  {
    id: 'use_pay',
    title: 'Marketplace',
    title_helper: 'Sử dụng tính năng Thanh toán trên Emso',
    list_item: [
      {
        id: 'use_pay',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Hiện tại, khu vực của bạn chưa dùng được hình thức thanh toán có
                giao hàng trên Không gian thương mại.
              </Typography>
            )
          }
        ],
        title_item: '',
        item_child: [
          {
            id: '1',
            title_child: 'Mua hàng trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để mua hàng trên Không gian thương mại, bạn có thể nhắn
                        tin cho người bán để sắp xếp giao dịch:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Không gian thương mại ở
                            menu bên trái.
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
                            Nhấp vào mặt hàng bạn muốn mua.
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
                            Bạn có thể nhắn tin cho người bán bằng 2 cách:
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
                                Nhấp vào Nhắn tin rồi tự soạn tin nhắn để gửi
                                cho người bán.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Nhấp vào Gửi để gửi tin nhắn "Mặt hàng này còn
                                chứ?"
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
                        Để xem mặt hàng bạn muốn mua và cuộc trò chuyện với
                        người bán, nhấp vào Tài khoản của bạn, rồi nhấp vào Bài
                        niêm yết của bạn. Bạn cũng có thể xem phần Mua hàng trên
                        Không gian thương mại tại đây.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn nên làm theo hướng dẫn của cơ quan y tế địa phương
                        và Tổ chức Y tế Thế giới (WHO) để biết cách giữ gìn sức
                        khỏe và góp phần ngăn chặn virus corona (COVID-19) lây
                        lan khi mua bán. Hãy kiểm tra và tuân thủ luật pháp cũng
                        như chỉ thị có thể áp dụng tại địa phương trong thời
                        gian này.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu muốn gặp trực tiếp ai đó, bạn nên sắp xếp gặp ở nơi
                        công cộng, sáng sủa hoặc đồn cảnh sát. Hãy cho người
                        khác biết bạn sắp đi đâu. Đọc bí quyết của chúng tôi về
                        cách mua bán có trách nhiệm trên Không gian thương mại
                        và cách gặp mặt trực tiếp ai đó mà bạn liên hệ trên
                        Không gian thương mại.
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
    id: 'group_by_pay',
    title: 'Marketplace',
    title_helper: 'Nhóm mua và bán',
    list_item: [
      {
        id: 'nonprofit',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Giới thiệu về nhóm mua và bán',
        item_child: [
          {
            id: '1',
            title_child:
              'Nhóm mua và bán trên Emso khác với nhóm thông thường như thế nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Những tính năng không có trong nhóm thương mại',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Để đảm bảo việc tuân thủ chính sách thương mại cũng như
                        giữ an toàn cho nhóm, các nhóm tập trung vào hoạt động
                        mua bán, quảng cáo sản phẩm sẽ không có một số tính năng
                        nhất định. Những nội dung này bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Phòng họp mặt</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: <Typography>Bài viết ẩn danh</Typography>,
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
                        Lưu ý rằng tại một số quốc gia, nhóm thương mại có thể
                        không dùng được tính năng Chat cộng đồng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tất cả các bài niêm yết có mục đích mua, bán, quảng cáo
                        sản phẩm phải tuân thủ các nguyên tắc trong chính sách
                        thương mại của chúng tôi. Tìm hiểu thêm về chính sách
                        thương mại.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Sự khác biệt của nhóm mua và bán',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhóm mua và bán giống với nhóm thông thường, ngoại trừ
                        việc cho phép thành viên:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Niêm yết mặt hàng để bán.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Đánh dấu mặt hàng là đã bán.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Tìm kiếm mặt hàng để mua.</Typography>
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
                        Tìm hiểu cách thêm tính năng mua và bán vào nhóm Emso
                        bạn quản trị.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold: 'Các mặt hàng bị cấm',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Các mặt hàng như động vật, ma túy, vũ khí, hàng giả và
                        mặt hàng khác vi phạm quyền sở hữu trí tuệ đều bị nghiêm
                        cấm trong các nhóm mua và bán cũng như trên Không gian
                        thương mại.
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
              'Mặt hàng không được niêm yết để bán trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sản phẩm niêm yết trên Emso Không gian thương mại phải
                        tuân thủ Chính sách thương mại của Meta và Tiêu chuẩn
                        cộng đồng của Emso. Người bán và người mua cũng có trách
                        nhiệm tuân thủ mọi luật và quy định hiện hành.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ví dụ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không có mặt hàng nào để bán: Không được niêm yết
                            bất kỳ thứ gì không phải là sản phẩm hữu hình để bán
                            trên Không gian thương mại. Ví dụ: Chúng tôi không
                            cho phép hiển thị bài viết "tìm kiếm", bài viết tìm
                            đồ thất lạc, trò đùa và tin tức.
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
                            Dịch vụ: Không được phép bán dịch vụ (ví dụ: dọn dẹp
                            nhà cửa) trên Không gian thương mại.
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
                            Động vật: Không được phép bán động vật hoặc sản phẩm
                            từ động vật trên Không gian thương mại. Trong đó bao
                            gồm bài viết về động vật nhằm mục đích nhận nuôi,
                            ngoại trừ bài niêm yết của dịch vụ kết nối và nhận
                            nuôi thú cưng đã qua thẩm định.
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
                            Sản phẩm chăm sóc sức khỏe: Không được phép bán các
                            sản phẩm liên quan đến y tế và chăm sóc sức khỏe
                            trên Không gian thương mại (ví dụ: nhiệt kế, bộ dụng
                            cụ sơ cứu).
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
                            Sản phẩm bị thu hồi: Nếu bạn không chắc mặt hàng
                            mình đang mua hoặc bán có bị thu hồi hay không, hãy
                            xem trên trang web của nhà sản xuất mặt hàng đó hoặc
                            cơ quan chính phủ có liên quan. Ví dụ: Ủy ban An
                            toàn Sản phẩm Tiêu dùng Hoa Kỳ hoặc Hệ thống Cảnh
                            báo Nhanh của Liên minh châu Âu về Sản phẩm Nguy
                            hiểm Không phải thực phẩm.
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
                        Nếu bạn bị mất quyền truy cập Không gian thương mại do
                        vi phạm Chính sách thương mại, hãy tìm hiểu xem bạn có
                        thể làm gì.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy tìm hiểu cách báo cáo bài niêm yết trên Không gian
                        thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Thông tin bên trên tóm tắt các phần trong Chính
                        sách thương mại để bạn tiện theo dõi. Tuy nhiên, bạn nên
                        tham khảo chính sách cụ thể nhằm tìm hiểu thông tin đầy
                        đủ và mới nhất.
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
              'Emso có chịu trách nhiệm về mặt hàng bán trong nhóm hoặc trên Không gian thương mại không?',
            box_child: (
              <Typography>
                Các nhóm tập trung vào hoạt động mua bán, quảng cáo sản phẩm
                phải tuân thủ Chính sách thương mại của chúng tôi và có thể có
                nhiều tính năng khác nhau dành cho quản trị viên.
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
                        Không, cả người mua và người bán đều phải chịu trách
                        nhiệm về mặt hàng bán trên Không gian thương mại hoặc
                        trong nhóm mua và bán trên Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Người mua: Mọi giao dịch bán hàng thực hiện qua nhóm mua
                        và bán trên Emso hoặc người bán cá nhân trên Không gian
                        thương mại đều là giao dịch giữa bạn và người bán. Nếu
                        bạn có bất kỳ câu hỏi nào về mặt hàng mua trong nhóm mua
                        và bán trên Emso, hãy thử nhắn tin cho người bán. Bạn
                        cũng có thể báo cáo người bán với Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Người bán: Vui lòng mô tả rõ mặt hàng bạn bán và tuân
                        thủ Điều khoản dịch vụ, Tiêu chuẩn cộng đồng lẫn Chính
                        sách thương mại của chúng tôi. Đồng thời, ở một số quốc
                        gia nhất định (như Đức, Áo và Thụy Sĩ), luật pháp yêu
                        cầu những người bán hàng vì mục đích kinh doanh phải
                        cung cấp thông tin về danh tính của họ, bao gồm tên, địa
                        chỉ đường phố, email, số đăng ký và/hoặc số VAT. Nếu
                        không rõ yêu cầu này có áp dụng với mình hay không, bạn
                        nên tìm lời khuyên từ một luật sư đủ năng lực, am hiểu
                        luật pháp địa phương.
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
        id: 'by_market1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Cách mua và bán trong một nhóm',
        item_child: [
          {
            id: '4',
            title_child: 'Bán hàng trong nhóm mua và bán trên Emso',
            box_child: (
              <Typography>
                Các nhóm tập trung vào hoạt động mua bán, quảng cáo sản phẩm
                phải tuân thủ Chính sách thương mại của chúng tôi và có thể có
                nhiều tính năng khác nhau dành cho quản trị viên.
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
                        Bạn chỉ có thể bán sản phẩm trong nhóm đã thêm tính năng
                        mua và bán. Bạn phải là quản trị viên nhóm thì mới có
                        thể thêm tính năng nhóm mua và bán.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bán hàng trong nhóm mua và bán trên Emso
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
                        textChild: <Typography>Nhấp vào Bán gì đó.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nhấp vào Mặt hàng có bán, Xe có bán hoặc Nhà có bán
                            hay cho thuê trong phần Tạo bài niêm yết mới.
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
                            Nhập thông tin về sản phẩm bạn muốn bán rồi nhấp vào
                            Tiếp.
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
                            Chọn đối tượng. Để có thêm nhiều người xem sản phẩm,
                            bạn có thể:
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
                                Đăng sản phẩm lên nhóm mua và bán khác mà bạn
                                tham gia. Chọn vòng tròn bên cạnh tên nhóm để
                                thêm hoặc gỡ lựa chọn đó.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Tạo bài niêm yết trên Không gian thương mại cho
                                mặt hàng. Chọn vòng tròn bên cạnh Không gian
                                thương mại để thêm hoặc gỡ tuỳ chọn đó. Lưu ý:
                                nếu đăng với tư cách Trang, bạn sẽ không thấy
                                lựa chọn tạo bài niêm yết trên Không gian thương
                                mại.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '6',
                        textChild: <Typography>Nhấp vào Đăng.</Typography>,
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
                text_bold: 'Quản lý bài viết của bạn',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách chỉnh sửa hoặc xóa bài viết của mình trong
                        nhóm hoặc đánh dấu bài viết là đã bán. Lưu ý là bạn cần
                        chỉnh sửa hoặc xóa từng bài viết trong các nhóm mua và
                        bán riêng biệt, ngay cả khi các bài viết có nội dung về
                        cùng mặt hàng. Nếu tạo bài niêm yết trên Không gian
                        thương mại cho mặt hàng, bạn cũng phải chỉnh sửa bài
                        niêm yết trên Không gian thương mại riêng.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Các mặt hàng như động vật, ma túy, vũ khí, hàng
                        giả và các mặt hàng khác vi phạm quyền sở hữu trí tuệ
                        đều bị nghiêm cấm trong nhóm mua và bán hoặc trên Không
                        gian thương mại.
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
              'Đánh dấu mặt hàng là đã bán trong nhóm mua và bán trên Emso',
            box_child: (
              <Typography>
                Các nhóm tập trung vào hoạt động mua bán, quảng cáo sản phẩm
                phải tuân thủ Chính sách thương mại của chúng tôi và có thể có
                nhiều tính năng khác nhau dành cho quản trị viên.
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
                        Đánh dấu mặt hàng là đã bán trong nhóm mua và bán trên
                        Emso
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Nhóm trong menu bên trái.
                            Bạn có thể cần nhấp vào Xem thêm trước.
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
                            Chọn nhóm mua và bán rồi nhấp vào Mặt hàng của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Tìm bài viết gốc.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Đánh dấu là đã bán.</Typography>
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
                        Khi muốn niêm yết lại mặt hàng để bán, hãy nhấp vào Đánh
                        dấu là có hàng.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về hoạt động mua bán trên Emso Không gian
                        thương mại.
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
              'Làm cách nào để chỉnh sửa bài viết về sản phẩm tôi đang bán trong nhóm mua và bán trên Emso?',
            box_child: (
              <Typography>
                Các nhóm tập trung vào hoạt động mua bán, quảng cáo sản phẩm
                phải tuân thủ Chính sách thương mại của chúng tôi và có thể có
                nhiều tính năng khác nhau dành cho quản trị viên.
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
                        Cách chỉnh sửa giá, hình ảnh hoặc thông tin về sản phẩm
                        bạn đang bán trong nhóm mua và bán trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, nhấp vào Nhóm trong menu bên trái và
                            chọn nhóm mua và bán mà bạn đã tạo bài viết.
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
                            Cuộn để tìm bài viết bán hàng bạn muốn chỉnh sửa.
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
                            nhấp vào Chỉnh sửa bài viết.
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
                            Thực hiện thay đổi và nhấp vào Tiếp.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: <Typography>Nhấp vào Đăng.</Typography>,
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
                        Nếu bạn đã đánh dấu mặt hàng là đã bán nhưng muốn bán
                        lại mặt hàng đó, nhấp vào Mặt hàng của bạn trong menu
                        bên trái rồi nhấp vào tab Đã bán. Nhấp vào Đánh dấu là
                        có hàng bên dưới mặt hàng bạn muốn niêm yết lại.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Lưu ý rằng tính năng này chỉ dành cho một số nhóm và
                        quốc gia. Tìm hiểu thêm về hoạt động mua bán trên Emso
                        Không gian thương mại.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Thêm bộ tính năng mua và bán trên Emso vào nhóm',
            box_child: (
              <Typography>
                Các nhóm tập trung vào hoạt động mua bán, quảng cáo sản phẩm
                phải tuân thủ Chính sách thương mại của chúng tôi và có thể có
                nhiều tính năng khác nhau dành cho quản trị viên.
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
                        Bạn phải là quản trị viên nhóm thì mới có thể thêm bộ
                        tính năng mua và bán vào nhóm của mình.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bạn có thể cùng lúc thêm nhiều tính năng mua và bán vào
                        nhóm của mình, bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Định dạng bài viết Bán gì đó.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Hiển thị tab Mua và bán khi mọi người đến với nhóm
                            của bạn lần đầu.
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
                            Huy hiệu người bán: Người bán hăng hái, Có xếp hạng
                            cao và Rất nhiệt tình trả lời.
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
                        Lưu ý rằng nếu bạn thêm nhóm tính năng Mua & bán, tính
                        năng phòng họp mặt và bài viết ẩn danh sẽ không còn
                        trong nhóm của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Bạn cũng có thể chỉ thêm định dạng bài viết Bán gì đó
                        nếu không muốn bộ tính năng mua và bán đầy đủ. Tìm hiểu
                        thêm về bộ tính năng và quản lý tính năng trong nhóm mà
                        bạn quản trị.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700 }}>
                        Thêm bộ tính năng mua và bán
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
                            Nhấp vào Thêm tính năng ở menu bên trái.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Cách thêm:</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        listChild: [
                          {
                            id: '1',
                            listChildText: (
                              <Typography>
                                Bộ tính năng Mua & bán: Bên dưới phần Bộ tính
                                năng, cuộn cho đến khi bạn thấy Mua & bán, rồi
                                nhấp vào +Thêm bộ.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Định dạng bài viết Bán gì đó: Nhấp vào Xem tất
                                cả bên cạnh Định dạng bài viết, rồi nhấp vào
                                Thêm bên cạnh Bán gì đó.
                              </Typography>
                            )
                          }
                        ]
                      }
                    ]
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách gỡ bộ tính năng mua và bán khỏi nhóm Emso
                        bạn quản trị.
                      </Typography>
                    )
                  },
                  {
                    id: '7',
                    label_child: (
                      <Typography>
                        Lưu ý rằng bộ tính năng này chỉ dùng được ở một số nhóm
                        và quốc gia. Nếu bạn có câu hỏi về Không gian thương mại
                        cũng như nơi bạn có thể mua và bán hàng, hãy truy cập
                        Trung tâm trợ giúp Không gian thương mại.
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
    id: 'help',
    title: 'Marketplace',
    title_helper: 'Nhờ trợ giúp về Không gian thương mại',
    list_item: [
      {
        id: 'nonprofit',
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
            title_child: 'Tôi không thể truy cập Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu gặp sự cố khi truy cập Emso Không gian thương mại,
                        bạn nên thử các giải pháp sau.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trước tiên, hãy đảm bảo bạn đáp ứng yêu cầu để sử dụng
                        Emso Không gian thương mại.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold:
                  'Kiểm tra xem liên kết Không gian thương mại này có hoạt động không',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu không thể truy cập liên kết đó, bạn có thể thử truy
                        cập Không gian thương mại từ menu trong ứng dụng Emso.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách truy cập Không gian thương mại trong ứng dụng Emso:
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '3',
                text_bold:
                  'Đảm bảo bài niêm yết của bạn tuân thủ các chính sách của chúng tôi',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tất cả mặt hàng để bán trên Emso Không gian thương mại
                        phải tuân thủ Chính sách thương mại và Tiêu chuẩn cộng
                        đồng của chúng tôi. Nếu bài niêm yết của bạn vi phạm các
                        chính sách này, chúng tôi sẽ gỡ quyền truy cập Không
                        gian thương mại của bạn.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>Tìm hiểu cách xóa bài niêm yết.</Typography>
                    )
                  }
                ]
              },
              {
                id: '4',
                text_bold: 'Đảm bảo bạn chỉ niêm yết mặt hàng được phê duyệt',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn chỉ có thể bán mặt hàng được phê duyệt trên Emso
                        Không gian thương mại. Khi bạn niêm yết mặt hàng chưa
                        được phê duyệt, chúng tôi sẽ gỡ quyền truy cập của bạn.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu các mặt hàng không được bán trên Emso Không
                        gian thương mại.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '5',
                text_bold:
                  'Kiểm tra xem bài niêm yết của bạn đã được phê duyệt chưa',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn thấy bên cạnh bài niêm yết xuất hiện dòng chữ
                        "Có vấn đề với sản phẩm của bạn" thì nghĩa là bài niêm
                        yết này không được phê duyệt do vi phạm các chính sách
                        của chúng tôi.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu lý do bài niêm yết của bạn trên Emso Không gian
                        thương mại không được phê duyệt.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '6',
                text_bold: 'Gửi đơn kháng nghị để yêu cầu xem xét lại',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đã đọc chính sách của chúng tôi và cho rằng mặt
                        hàng của mình nên được phê duyệt, hãy điền vào mẫu kháng
                        nghị về mặt hàng trên Không gian thương mại.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Nếu quyền truy cập Không gian thương mại được
                        khôi phục, bạn có thể phải làm mới trang emso.com hoặc
                        tải xuống phiên bản ứng dụng mới nhất.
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
              'Lý do bài niêm yết trên Emso Không gian thương mại có thể không được phê duyệt',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bài niêm yết thường không được phê duyệt do sản phẩm
                        hoặc bài niêm yết đó không tuân thủ các chính sách của
                        chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Bài niêm yết không tuân thủ các chính sách của chúng tôi
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn thấy bên cạnh bài niêm yết có dòng chữ Có vấn đề
                        với sản phẩm của bạn, nghĩa là bài niêm yết này không
                        được phê duyệt do không tuân thủ Chính sách thương mại
                        của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Những người khác trên Không gian thương mại không thể
                        nhìn thấy bài niêm yết này.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Tìm hiểu xem bài niêm yết của bạn vi phạm chính sách nào
                      </Typography>
                    )
                  },
                  {
                    id: '8',
                    label_child: (
                      <Typography>
                        Nếu không biết được lý do cụ thể khiến bài niêm yết của
                        mình bị gỡ, bạn có thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu về các lý do phổ biến nhất khiến bài niêm
                            yết trên Không gian thương mại không được phê duyệt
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
                            Đọc toàn bộ Chính sách thương mại của chúng tôi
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
                        Kháng nghị hoặc xóa bài niêm yết
                      </Typography>
                    )
                  },
                  {
                    id: '10',
                    label_child: (
                      <Typography>
                        Lưu ý: Để bạn tiện xem, thông tin này tóm tắt các phần
                        trong Chính sách thương mại. Nội dung nói trên không
                        nhằm thay đổi Chính sách thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '11',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kháng nghị hoặc xóa bài niêm yết không được phê duyệt
                      </Typography>
                    )
                  },
                  {
                    id: '12',
                    label_child: (
                      <Typography>
                        Hãy xem lại Chính sách thương mại của chúng tôi để biết
                        mặt hàng này có được phép bán trên Không gian thương mại
                        không. Bạn có thể xóa bài niêm yết nếu bài đó vi phạm
                        Chính sách thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '13',
                    label_child: (
                      <Typography>
                        Nếu bạn cho rằng có sự nhầm lẫn, hãy điền vào mẫu này để
                        yêu cầu chúng tôi xem xét lại.
                      </Typography>
                    )
                  },
                  {
                    id: '14',
                    label_child: (
                      <Typography>
                        Hãy nhớ nhấp hoặc nhấn vào ô bên cạnh mặt hàng mà bạn
                        muốn kháng nghị.
                      </Typography>
                    )
                  },
                  {
                    id: '15',
                    label_child: (
                      <Typography>
                        Để biết đơn kháng nghị có được phê duyệt hay không, hãy
                        kiểm tra lại bài niêm yết sau khoảng 24 giờ.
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
              'Mặt hàng không được niêm yết để bán trên Emso Không gian thương mại',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sản phẩm niêm yết trên Emso Không gian thương mại phải
                        tuân thủ Chính sách thương mại của Meta và Tiêu chuẩn
                        cộng đồng của Emso. Người bán và người mua cũng có trách
                        nhiệm tuân thủ mọi luật và quy định hiện hành.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Ví dụ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không có mặt hàng nào để bán: Không được niêm yết
                            bất kỳ thứ gì không phải là sản phẩm hữu hình để bán
                            trên Không gian thương mại. Ví dụ: Chúng tôi không
                            cho phép hiển thị bài viết "tìm kiếm", bài viết tìm
                            đồ thất lạc, trò đùa và tin tức.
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
                            Dịch vụ: Không được phép bán dịch vụ (ví dụ: dọn dẹp
                            nhà cửa) trên Không gian thương mại.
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
                            Động vật: Không được phép bán động vật hoặc sản phẩm
                            từ động vật trên Không gian thương mại. Trong đó bao
                            gồm bài viết về động vật nhằm mục đích nhận nuôi,
                            ngoại trừ bài niêm yết của dịch vụ kết nối và nhận
                            nuôi thú cưng đã qua thẩm định.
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
                            Sản phẩm chăm sóc sức khỏe: Không được phép bán các
                            sản phẩm liên quan đến y tế và chăm sóc sức khỏe
                            trên Không gian thương mại (ví dụ: nhiệt kế, bộ dụng
                            cụ sơ cứu).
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
                            Sản phẩm bị thu hồi: Nếu bạn không chắc mặt hàng
                            mình đang mua hoặc bán có bị thu hồi hay không, hãy
                            xem trên trang web của nhà sản xuất mặt hàng đó hoặc
                            cơ quan chính phủ có liên quan. Ví dụ: Ủy ban An
                            toàn Sản phẩm Tiêu dùng Hoa Kỳ hoặc Hệ thống Cảnh
                            báo Nhanh của Liên minh châu Âu về Sản phẩm Nguy
                            hiểm Không phải thực phẩm.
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
                        Nếu bạn bị mất quyền truy cập Không gian thương mại do
                        vi phạm Chính sách thương mại, hãy tìm hiểu xem bạn có
                        thể làm gì.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy tìm hiểu cách báo cáo bài niêm yết trên Không gian
                        thương mại.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Thông tin bên trên tóm tắt các phần trong Chính
                        sách thương mại để bạn tiện theo dõi. Tuy nhiên, bạn nên
                        tham khảo chính sách cụ thể nhằm tìm hiểu thông tin đầy
                        đủ và mới nhất.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Báo cáo người bán trên Emso Không gian thương mại',
            box_child: (
              <Typography>
                Tìm hiểu điều cần làm nếu bạn gặp sự cố với đơn đặt hàng trên
                Không gian thương mại hoặc cách liên hệ với Emso nếu người bán
                không trả lời tin nhắn của bạn.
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
                        Nếu người bán trên Emso Không gian thương mại không tuân
                        thủ Chính sách thương mại hoặc Tiêu chuẩn cộng đồng của
                        chúng tôi, bạn có thể báo cáo người đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Báo cáo người bán
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Đăng nhập Emso.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Ở menu bên trái trên Bảng tin, nhấp vào Không gian
                            thương mại.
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
                            Nhấp vào bài niêm yết của người bán bạn muốn báo
                            cáo, rồi nhấp vào tên người bán bên dưới "Thông tin
                            về người bán".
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
                            <i className="fa-light fa-circle-ellipsis"></i>, rồi
                            nhấp vào Báo cáo.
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
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách báo cáo người bán đã chặn bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: Chúng tôi có thể đình chỉ hoặc cấm người bán nếu
                        họ vi phạm Chính sách thương mại của chúng tôi. Nếu gửi
                        khiếu nại gian lận, người mua cũng sẽ phải chịu các hậu
                        quả đã nêu trong Chính sách bảo vệ mua hàng của chúng
                        tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Nguồn lực hữu ích:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Cách báo cáo hành vi lừa đảo trên Không gian thương
                            mại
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
                            Cách báo cáo người mua trên Không gian thương mại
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
            title_child: 'Chặn ai đó trên Emso Không gian thương mại',
            box_child: (
              <Typography>
                Nếu bạn cho rằng ai đó vi phạm Chính sách thương mại hoặc Tiêu
                chuẩn cộng đồng, hãy báo cáo họ.
              </Typography>
            ),
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trước khi chặn một trang cá nhân',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Lưu ý rằng khi bạn chặn một trang cá nhân đã nhắn tin
                        cho bạn trên Không gian thương mại, trang cá nhân đó
                        cũng bị chặn trên Emso. Khi bạn chặn một trang cá nhân
                        trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Bạn và người đó không thể thấy bài niêm yết của nhau
                            trên Không gian thương mại.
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
                            Cả hai không thể gửi tin nhắn mới cho nhau.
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
                            Bạn và trang cá nhân bạn chặn vẫn có thể xem mọi tin
                            nhắn đã gửi trước khi chặn.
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
                            Người mua và người bán vẫn có thể thấy xếp hạng và
                            bài đánh giá, kể cả xếp hạng và bài đánh giá từ các
                            trang cá nhân mà họ đã chặn.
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
                text_bold: 'Chặn trang cá nhân của một người nào đó',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi bạn chặn trang cá nhân của một người nào đó trên
                        Emso, trang cá nhân đó sẽ không thể thực hiện một số
                        thao tác nữa, chẳng hạn như gắn thẻ trang cá nhân của
                        bạn hoặc xem nội dung bạn đăng lên trang cá nhân của
                        bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu có nhiều trang cá nhân Emso, bạn cần quản lý riêng
                        việc chặn trên từng trang.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Khi bạn chặn một trang cá nhân, trang cá nhân đó sẽ
                        không thể:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Xem bài viết từ trang cá nhân mà bạn sử dụng để chặn
                            họ.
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
                            Gắn thẻ trang cá nhân mà bạn sử dụng để chặn họ
                            trong bài viết, bình luận hoặc ảnh.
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
                            Mời trang cá nhân mà bạn sử dụng để chặn họ tham gia
                            các sự kiện hoặc nhóm.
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
                            Bắt đầu cuộc trò chuyện với trang cá nhân mà bạn sử
                            dụng để chặn họ.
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
                            Thêm trang cá nhân mà bạn sử dụng để chặn họ làm bạn
                            bè.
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
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Những điểm khác cần cân nhắc khi chặn trang cá nhân
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Khi bạn chặn trang cá nhân là bạn bè của bạn thì
                            trang cá nhân đó sẽ bị hủy kết bạn với trang cá nhân
                            của bạn. Hành động chặn này chỉ áp dụng trên trang
                            cá nhân bạn sử dụng để chặn bạn bè của mình. Các
                            trang cá nhân khác của bạn sẽ không hủy kết bạn hay
                            chặn trang cá nhân đó.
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
                                Nếu không muốn hủy kết bạn với một trang cá nhân
                                mà chỉ muốn ẩn bớt bài viết của trang cá nhân đó
                                trên Emso, bạn có thể giảm tương tác với trang
                                cá nhân đó.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Trang cá nhân mà bạn chặn sẽ không thể thực hiện
                            những việc như:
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
                                Bắt đầu cuộc trò chuyện với trang cá nhân mà bạn
                                đã chặn.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>
                                Thêm trang cá nhân mà bạn đã chặn làm bạn bè.
                              </Typography>
                            )
                          }
                        ]
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Nếu bạn chặn trang cá nhân của một người nào đó trên
                            nhiều trang cá nhân của mình, người bạn chặn có thể
                            nhận ra bạn sở hữu tất cả những trang cá nhân đó.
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
                      <Typography sx={{ fontSize: 20, fontWeight: 700 }}>
                        Bỏ chặn ai đó trên Emso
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Cài đặt.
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
                            Ở cột bên phải, nhấp vào Quyền riêng tư.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Nhấp vào Chặn.</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Trong phần Chặn người dùng, nhấp vào Chỉnh sửa.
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
                            Nhấp vào Xem danh sách chặn của bạn.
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
                            Nhấp vào Bỏ chặn bên cạnh trang cá nhân mà bạn muốn
                            bỏ chặn.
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
                            Nhấp vào Xác nhận để hoàn tất bỏ chặn trang cá nhân
                            đó.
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
