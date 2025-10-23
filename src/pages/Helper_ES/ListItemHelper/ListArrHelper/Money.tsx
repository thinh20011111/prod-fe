import { Box, Link, Typography } from '@mui/material';
import React from 'react';

export const Money = [
  {
    id: 'conditions',
    title: 'Bật kiếm tiền',
    title_helper: 'Điều kiện để kiếm tiền thụ động',
    list_item: [
      {
        id: 'control_app',
        title_item:
          'Để bật kiếm tiền thụ động trên nền tảng Mạng xã hội EMSO – Mạng xã hội vì người Việt. Các EMSOER cần đạt đủ những điều kiện sau:',
        title_child: [
          {
            id: '1',
            styleList: {
              listStyleType: 'decimal'
            },
            child_text: (
              <Typography>
                • Tài khoản ít nhất phải hoạt động trên 30 ngày.
              </Typography>
            )
          },
          {
            id: '2',
            styleList: {
              listStyleType: 'decimal'
            },
            child_text: (
              <Typography>• Người dùng phải đủ 18 tuổi trở lên.</Typography>
            )
          },
          {
            id: '3',
            child_text: (
              <Typography>
                • Người dùng bật tính năng kiếm tiền khi đủ 1000 Follower.
              </Typography>
            )
          },
          {
            id: '4',
            child_text: (
              <Typography>
                • Trang bật tính năng kiếm tiền khi đủ 5000 Follower.
              </Typography>
            )
          }
        ]
      },
      {
        id: 'app1',
        title_item: 'Những trường hợp bị khóa tính năng kiếm tiền',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                • Tài khoản có hành vi vi phạm tiêu chuẩn cộng đồng, vi phạm
                pháp luật.
              </Typography>
            )
          },
          {
            id: '2',
            child_text: (
              <Typography>
                • Tài khoản bị báo cáo nhiều lần, có điểm uy tín thấp
              </Typography>
            )
          }
        ]
      }
    ]
  },
  {
    id: 'make_money',
    title: 'Những cách kiếm tiền',
    title_helper: 'Những cách kiếm tiền trên Mạng xã hội EMSO ',
    list_item: [
      {
        id: 'control_event',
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
              'Kiếm tiền thông qua tính năng bật kiếm tiền hưởng Donate',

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
                        styleList: {
                          listStyleType: 'disc'
                        },
                        textChild: (
                          <Typography>
                            Khi được bật tính năng kiếm tiền, người dùng có thể
                            nhận được Donate thông qua các hoạt động đăng post,
                            comment, đăng video, kêu gọi donate….Lúc này, trên
                            bài Post, comment, trong Video của tác giả sẽ hiển
                            thị Icon donate để người khác có thể Donate cho tác
                            giả Post, comment, Video… đó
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
            title_child: 'Kiếm tiền thông qua Không gian âm nhạc',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Nếu bạn là ca sĩ, nhạc sĩ và có bản quyền với tác
                            phẩm âm nhạc của mình. Hãy lập Trang và đăng tác
                            phẩm – gửi phê duyệt tác phẩm của mình lên Không
                            gian âm nhạc. Nếu Trang/ Tác phẩm của bạn đủ mọi
                            điều kiện/ không vi phạm bản quyền tác giả, chúng
                            tôi sẽ bật tính năng Ủng hộ để khán giả có thể ủng
                            hộ ngay lập tức cho tác phẩm của bạn.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi tin tưởng, Không gian Âm nhạc sẽ là sân
                            chơi nghệ thuật giúp khán giả và nghệ sĩ đến gần
                            nhau hơn, là kênh thu nhập thụ động bền vững cho
                            nghệ sĩ, giúp nghệ sĩ có thêm nguồn lực, động lực để
                            sáng tạo nên những tác phẩm Tuyệt vời, mang lại
                            nhiều niềm vui, nhiều giá trị cho cộng đồng Yêu âm
                            nhạc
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
            title_child: 'Kiếm tiền thông qua Không gian học tập',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Nếu bạn là giáo viên, là những chuyên gia muốn đem
                            kiến thức của mình chia sẻ cho Cộng đồng. Hãy xác
                            minh danh tính, lập Trang và đăng khóa học – gửi phê
                            duyệt tác phẩm của mình lên Không gian học tập. Nếu
                            Trang/ Khóa học của bạn đủ mọi điều kiện/ không vi
                            phạm bản quyền tác giả/ không vi phạm tiêu chuẩn
                            cộng đồng, chúng tôi sẽ công khai khóa học để người
                            dùng có thể mua/ ủng hộ Khóa học của bạn.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi tin tưởng Không gian học tập sẽ trở thành
                            Kho tàng tri thức cho người Việt. Với sứ mệnh Nâng
                            tầm tri thức – Chinh phục tương lai – Chúng tôi tin
                            tưởng sẽ góp phần nhỏ bé vào khát vọng chung của dân
                            tộc, đó là cùng nhau kiến tạo nên một xã hội tri
                            thức.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi cũng tin tưởng Không gian học tập trên
                            Mạng xã hội EMSO sẽ là kênh thu nhập thụ động vô
                            cùng tiềm năng cho các thầy cô giáo, những người sẵn
                            sàng chia sẻ kiến thức, tri thức của mình cho cộng
                            đồng.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi cũng hy vọng, sẽ có nhiều khóa học miễn
                            phí được các thầy cô chia sẻ trên Không gian học
                            tập, giúp những người khát khao tri thức - nhưng
                            chưa có điều kiện học tập có thể có thêm kênh học
                            tập miễn phí, để cùng chung tay xây dựng nên một đất
                            nước Việt Nam hùng cường, giàu mạnh trên nền tảng
                            tri thức của cả một dân tộc, làm rạng danh con Lạc –
                            cháu Hồng.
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
            title_child: 'Kiếm tiền thông qua Không gian gọi vốn',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Nếu bạn là giáo viên, là những chuyên gia muốn đem
                            kiến thức của mình chia sẻ cho Cộng đồng. Hãy xác
                            minh danh tính, lập Trang và đăng Dự án – gửi phê
                            duyệt Dự án của mình lên Không gian Gọi vốn. Nếu
                            Trang/ Dự án của bạn đủ mọi điều kiện/ không vi phạm
                            bản quyền tác giả/ không vi phạm tiêu chuẩn cộng
                            đồng, chúng tôi sẽ công khai Dự án để người dùng có
                            thể ủng hộ/ Đầu tư cho Dự án của bạn. - Với sứ mệnh
                            Chắp cánh giấc mơ doanh nghiệp Việt, chúng tôi tin
                            tưởng cộng đồng Doanh nghiệp, Startup sẽ Kiên định
                            niềm tin – Nắm bắt cơ hội và chinh phục được cộng
                            đồng, chinh phục được những nhà đầu tư khó tính nhằm
                            có thêm nguồn lực tài chính, kiến tạo nên những
                            Doanh nghiệp vĩ đại. Góp phần mang lại nhiều giá trị
                            lợi ích cho cộng đồng, cùng chung tay xây dựng quê
                            hương giàu đẹp.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi tin tưởng Không gian gọi vốn sẽ là nơi
                            Doanh nghiệp, Startup dễ dàng tiếp cận nguồn đầu tư
                            lớn từ Cộng đồng, từ các nhà đầu tư cá nhân, Qũy đầu
                            tư tài chính. Đồng thời dễ dàng Quảng bá và xây dựng
                            thương hiệu trên 1 hệ sinh thái thống nhất, một nền
                            tảng Mạng xã hội của người Việt, do người Việt và vì
                            người Việt.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi cũng tin tưởng, Không gian gọi vốn sẽ mang
                            đến Cơ hội cho các nhà đầu tư, sẽ giúp các nhà đầu
                            tư dễ dàng tìm kiếm được những dự án tiềm năng, mang
                            lại lợi nhuận lớn.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi cũng hy vọng, các doanh nghiệp/ Startup
                            trẻ - với những dự án mang lại nhiều giá trị lợi ích
                            cho cộng đồng sẽ nhận được nhiều những sự ủng hộ, hỗ
                            trợ thông qua kênh Donate, để có thêm động lực vượt
                            qua những khó khăn thách thức và có thêm cơ hội đem
                            lại nhiều hơn những giá trị lợi ích cho cộng đồng
                            thông qua sản phẩm, dự án của mình. Từ đó chung tay
                            xây dựng nên một Việt Nam hùng cường, giàu mạnh.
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
            id: '5',
            title_child:
              'Kiếm tiền thông qua Bán hàng trên Không gian Thương mại',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Để bán hàng trên EMSO, bắt buộc bạn phải xác minh
                            danh tính
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Bạn cần tuân thủ mọi điều khoản về hoạt động thương
                            mại điện tử theo quy định của pháp luật, chấp hành
                            mọi quy định định về Thuế. EMSO không chịu trách
                            nhiệm cho các hành vi vi phạm của cá nhân/ Tổ chức
                            bán hàng trên Không gian thương mại của EMSO
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Mọi hành vi vi phạm như buôn bán hàng giả, hàng cấm,
                            lừa đảo chiếm đoạt khuyến mãi… trên nền tảng EMSO sẽ
                            bị khóa gian hàng ngay lập tức, các cá nhân/ tổ chức
                            vi phạm sẽ phải chịu trách nhiệm trước pháp luật.-
                            EMSO Cam kết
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
            id: '6',
            title_child:
              'Kiếm tiền thông qua tìm việc làm trên Không gian Tuyển dụng',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Tùy theo thế mạnh và khả năng của bạn, bạn có thể
                            lựa chọn nộp CV thông qua các Thông tin đăng tuyển
                            trong Không gian Tuyển dụng. Hãy thiết lập CV thật
                            kỹ lưỡng để có thêm nhiều cơ hội việc làm hơn bạn
                            nhé.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Với sứ mệnh Kết nối cơ hội việc làm cho người Việt,
                            chúng tôi tin tưởng Không gian tuyển dụng trên Mạng
                            xã hội EMSO sẽ là nơi người Việt chúng ta Khởi đầu
                            sự nghiệp – Mở cửa tương lai.
                          </Typography>
                        )
                      },
                      {
                        id: '3',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Với mục tiêu góp phần giúp những ứng viên, những nhà
                            tuyển dụng sớm vượt qua những khó khăn thách thức
                            trong bối cảnh khủng hoảng kinh tế thế giới. Chúng
                            tôi sẽ Miễn phí hoàn toàn mọi hoạt động đăng tuyển,
                            ứng tuyển trên hệ thống.
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Với tính năng khác biệt, chúng tôi tin tưởng sẽ giúp
                            Ứng viên/ Nhà tuyển dụng tiết kiệm 70% thời gian và
                            quy trình tuyển dụng. Giúp các Doanh nghiệp giữ lại
                            nhiều hơn nguồn lực tài chính để thúc đẩy hoạt động
                            sản xuất kinh doanh của mình.
                          </Typography>
                        )
                      },
                      {
                        id: '5',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Chúng tôi cũng tin tưởng với tính năng xác minh danh
                            tính, Không gian tuyển dụng sẽ giúp các Ứng viên
                            loại bỏ được nỗi lo lừa đảo trong tuyển dụng, thông
                            qua đó yên tâm tìm kiếm những công việc mà mình yêu
                            thích, để có thêm cơ hội việc làm, có thêm cơ hội
                            mang lại giá trị cho xã hội, thông qua đó ổn định và
                            phát triển thu nhập, làm giàu mạnh cho cá nhân – gia
                            đình và xã hội.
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
            id: '7',
            title_child:
              'Kiếm tiền thông qua việc quảng cáo cho các nhãn hàng thông qua sản xuất nội dung',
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
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Trở thành KOLs - người có tầm ảnh hưởng: Khi tài
                            khoản EMSO có một lượng người theo dõi lớn, video có
                            nội dung mang phong cách riêng và có lượng tương tác
                            ổn định. Bạn có thể được các nhãn hàng quan tâm để
                            đặt quảng cáo sản phẩm trên kênh hoặc bạn cũng có
                            thể tự quảng bá cho sản phẩm của riêng mình.
                          </Typography>
                        )
                      },
                      {
                        id: '2',
                        styleList: {
                          listStyleType: 'decimal'
                        },
                        textChild: (
                          <Typography>
                            Kiếm tiền bằng lượt view trên kênh EMSO: Để kiếm
                            tiền bằng số lượng view bạn phải bật kiếm tiền thành
                            công trên EMSO. Với số lượng view càng cao sẽ kiếm
                            được nhiều tiền, nhưng không phải tài khoản nào cũng
                            đủ điều kiện để bật kiếm tiền. Những tiêu chí để bật
                            kiếm tiền thành công thông qua lượt view được chúng
                            tôi đánh giá trên nhiều yếu tố, như điểm tương tác,
                            nội dung lành mạnh, có ích cho cộng đồng …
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
            id: '8',
            title_child:
              'Kiếm tiền thông qua chia sẻ doanh thu Quảng cáo trong luồng',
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
                        // styleList: {
                        //   listStyleType: 'decimal'
                        // },
                        textChild: (
                          <Typography>Tính năng đang phát triển</Typography>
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
