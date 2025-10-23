import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const IntellectualPropertyRights = [
  {
    id: 'license',
    title: 'Quyền sở hữu trí tuệ',
    title_helper: 'Bản quyền',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Quyền Tác Giả và Quyền Liên Quan Đến Tác Giả: Luật SHTT bảo vệ
                quyền tác giả đối với các tác phẩm sáng tạo như sách, bài hát,
                phim, tranh vẽ, và quyền của người tham gia trong việc tạo ra
                tác phẩm. Quyền này giúp bảo vệ quyền lợi của những người tạo ra
                tác phẩm đó.
              </Typography>
            )
          },
          {
            id: '2',
            child_text: (
              <Typography>
                Quyền Sở Hữu Công Nghiệp: Đây bao gồm các quyền liên quan đến
                sáng chế, thương hiệu, mẫu thiết kế và phát minh. Các quyền này
                cho phép người sở hữu kiểm soát việc sử dụng và phân phối sản
                phẩm, dịch vụ hoặc phát minh của họ. Quyền Đối Với Giống Cây
                Trồng: Luật SHTT cũng cung cấp quyền bảo vệ cho người sở hữu
                giống cây trồng, giúp họ kiểm soát việc sản xuất, phân phối và
                sử dụng giống cây trồng mà họ đã phát triển.
              </Typography>
            )
          },
          {
            id: '3',
            child_text: (
              <Typography>
                Quyền Đối Với Nguồn Gốc Địa Lý: Luật này bảo vệ quyền của người
                sản xuất sản phẩm có nguồn gốc địa lý đối với tên gọi hoặc chữ
                ký gắn với nguồn gốc địa lý đó, để ngăn chặn việc lạm dụng hoặc
                sử dụng sai mục đích.
              </Typography>
            )
          },
          {
            id: '4',
            child_text: (
              <Typography>
                Luật Sở Hữu Trí Tuệ cũng quy định về thủ tục đăng ký và bảo vệ
                các quyền sở hữu trí tuệ, cách thức giải quyết tranh chấp và xử
                phạt vi phạm.
              </Typography>
            )
          }
        ],
        title_item: 'Tìm hiểu về quyền sở hữu trí tuệ theo pháp luật Việt Nam',
        item_child: [
          {
            id: '1',
            title_child: 'Bản quyền là gì và bản quyền bảo hộ những gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ở hầu hết các quốc gia, bản quyền là quyền hợp pháp bảo
                        hộ tác phẩm gốc của tác giả. Thông thường, bạn sẽ có bản
                        quyền đối với tác phẩm gốc ngay từ thời điểm bạn tạo ra
                        tác phẩm này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bản quyền bảo hộ nhiều loại tác phẩm khác nhau, bao gồm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tác phẩm hình ảnh hoặc nghe nhìn: video, phim, nội
                            dung phát sóng và chương trình TV, trò chơi điện tử,
                            tranh, ảnh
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
                            Tác phẩm âm thanh: bài hát, tác phẩm âm nhạc, bản
                            ghi âm, bản ghi âm lời nói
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
                            Tác phẩm văn học: sách, kịch bản, bản thảo, bài báo,
                            bản nhạc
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
                        Lưu ý: chỉ tác phẩm gốc mới đủ điều kiện được bảo hộ bản
                        quyền. Một tác phẩm phải do chính tác giả tạo ra, đồng
                        thời có sự sáng tạo ở mức tối thiểu thì mới đủ điều kiện
                        là tác phẩm gốc được bảo hộ bản quyền.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nhìn chung, những nội dung như tên gọi, tiêu đề, khẩu
                        hiệu hoặc cụm từ ngắn không đủ điều kiện là tác phẩm gốc
                        để được bảo hộ bản quyền. Ví dụ: ký hiệu "+" có thể
                        không có bản quyền, nhưng một bức tranh với đầy đủ hình
                        dạng và màu sắc được sắp xếp theo cách riêng thì có khả
                        năng được bảo hộ bản quyền.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Nhìn chung, bản quyền không bảo hộ những dữ kiện hoặc ý
                        tưởng, nhưng có thể bảo hộ từ ngữ hoặc hình ảnh gốc biểu
                        đạt dữ kiện hoặc ý tưởng đó. Điều này nghĩa là bạn có
                        thể diễn đạt cùng một ý tưởng hoặc sự việc như tác giả
                        khác, với điều kiện bạn không sao chép cách diễn đạt của
                        họ. Ví dụ: Nhà soạn kịch có thể không có bản quyền đối
                        với ý tưởng về một người đàn ông thức giấc và lặp lại
                        một ngày như mọi ngày, nhưng kịch bản cho vở kịch hoặc
                        bộ phim biểu đạt ý tưởng đó thì có thể có bản quyền.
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
              'Làm cách nào để biết tôi có sở hữu bản quyền đối với một tác phẩm hay không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhìn chung, người tạo ra nguyên tác sẽ sở hữu bản quyền
                        của tác phẩm đó. Ví dụ: Bạn có thể sở hữu bản quyền bức
                        tranh do chính mình vẽ. Tương tự, bạn có thể sở hữu bản
                        quyền ảnh do chính mình chụp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trong một số trường hợp bạn cho rằng mình có bản quyền
                        đối với một tác phẩm gốc nhưng thực tế không phải vậy.
                        Ví dụ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn có mặt trong ảnh hoặc video, điều đó không
                            có nghĩa là bạn có bản quyền đối với ảnh hoặc video
                            đó. (Tìm hiểu thêm về những điều bạn cần làm nếu cho
                            rằng ảnh hoặc video nào đó trên Emso có thể vi phạm
                            quyền riêng tư của mình.)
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
                            Nếu bạn chụp ảnh một tác phẩm điêu khắc, điều đó
                            không có nghĩa bạn có quyền ngăn người khác chụp ảnh
                            tác phẩm này.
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
                            Nếu bạn tạo tác phẩm theo trách nhiệm thường xuyên
                            của công việc, có thể bạn không phải là chủ sở hữu
                            bản quyền đối với tác phẩm đó. Thay vì thế, có những
                            trường hợp luật pháp sẽ xem công ty bạn là "tác giả"
                            của tác phẩm đó vì mục đích bản quyền.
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
                        Nếu bạn không chắc chắn về phạm vi bản quyền đối với tác
                        phẩm gốc, bạn có thể liên hệ với luật sư để được tư vấn
                        về quyền của mình.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '3',
            title_child: 'Tôi có những quyền gì khi là chủ sở hữu bản quyền?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi là chủ sở hữu bản quyền, bạn có một số quyền theo
                        quy định pháp luật. Các quyền này bao gồm ngăn người
                        khác sao chép, phân phối hoặc tạo tác phẩm mới dựa trên
                        tác phẩm của bạn. Việc vi phạm bản quyền thường xảy ra
                        khi ai đó có một trong những hành vi sau đây mà không có
                        sự cho phép của chủ sở hữu bản quyền.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ví dụ: ai đó tải lên ảnh hoặc video của bạn nghĩa là họ
                        đã sao chép ảnh hoặc video đó. Khi ai đó sử dụng bản
                        nhạc phim cho video, cho dù họ đã trả phí cho bản sao
                        bài hát đó trên dịch vụ khác.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Bạn được quyền cho phép sử dụng tác phẩm có bản quyền
                        của mình, cũng như ngăn người khác sử dụng tác phẩm đó
                        nếu bạn chưa cho phép.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '4',
            title_child: 'Thời gian bảo hộ bản quyền là bao lâu?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Không có bản quyền nào được bảo hộ vĩnh viễn. Khi không
                        còn được bảo hộ bản quyền, tác phẩm cuối cùng sẽ thuộc
                        về "phạm vi công cộng". Khi tác phẩm thuộc phạm vi công
                        cộng, ai cũng có thể tự do sử dụng tác phẩm đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Mục đích chính của luật bản quyền là khuyến khích mọi
                        người tạo ra các tác phẩm sáng tạo. Vì lý do này, phạm
                        vi công cộng đảm bảo chủ sở hữu bản quyền có một số
                        quyền nhưng chỉ trong một khoảng thời gian giới hạn. Sự
                        cân bằng giữa luật bản quyền và phạm vi công cộng khích
                        lệ tác giả sáng tạo, nhưng cũng cho người khác sử dụng
                        tác phẩm mà không cần xin phép sau khi bản quyền hết hạn
                        bảo hộ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Có nhiều yếu tố để xác định khi nào một tác phẩm thuộc
                        phạm vi công cộng. Các yếu tố này bao gồm thời gian, địa
                        điểm phát hành tác phẩm lần đầu tiên, loại tác phẩm và
                        nhà phát hành. Ví dụ: Công ước Berne - một hiệp ước quốc
                        tế về bản quyền - quy định rằng bản quyền của hầu hết
                        các loại tác phẩm phải kéo dài tối thiểu 50 năm sau khi
                        tác giả qua đời. Tuy nhiên, các quốc gia có thể tự đặt
                        ra thời hạn bản quyền lâu hơn theo luật pháp của riêng
                        mình.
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
        id: 'self1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Bản quyền và đăng nội dung lên Emso',
        item_child: [
          {
            id: '6',
            title_child:
              'Làm cách nào để đảm bảo nội dung tôi đăng lên Emso không vi phạm luật bản quyền?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Theo Điều khoản dịch vụ và Nguyên tắc cộng đồng của
                        Emso, bạn chỉ có thể đăng nội dung lên Emso nếu không vi
                        phạm quyền sở hữu trí tuệ của người khác. Cách tốt nhất
                        để đảm bảo nội dung đăng lên Emso không vi phạm luật bản
                        quyền là chỉ đăng nội dung do mình tạo. Bạn có thể vi
                        phạm bản quyền của người khác khi đăng nội dung của họ
                        lên Emso, kể cả khi bạn đã:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mua hoặc tải nội dung xuống (ví dụ: một bài hát trên
                            iTunes)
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
                            Ghi nội dung vào thiết bị ghi của mình (ví dụ: một
                            bài hát phát trong bữa tiệc, buổi hòa nhạc, sự kiện
                            thể thao, đám cưới, v.v.)
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>Ghi tên chủ sở hữu bản quyền</Typography>
                        ),
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Đưa ra tuyên bố miễn trừ trách nhiệm rằng bạn không
                            có ý định vi phạm bản quyền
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
                            Không có ý định thu lợi từ việc sử dụng nội dung đó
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
                            Sửa đổi tác phẩm hoặc thêm tài liệu do chính bạn tạo
                            ra vào nội dung đó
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
                            Tìm thấy nội dung này có sẵn trên Internet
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
                            Nhìn thấy người khác cũng đăng nội dung đó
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
                            Cho rằng đây là cách sử dụng hợp lý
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
                      <Typography>Các điều khác cần lưu ý:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mình có tự tạo tất cả nội dung không?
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
                            Mình có quyền sử dụng tất cả nội dung trong bài viết
                            của mình không?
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
                            Việc sử dụng nội dung này có thuộc trường hợp ngoại
                            lệ về vi phạm bản quyền không?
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
                            Nội dung có được bảo vệ bản quyền (ví dụ: đây có
                            phải là cụm từ ngắn, ý tưởng hoặc tác phẩm thuộc
                            phạm vi công cộng không?) hay không?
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
                        Thông thường, tốt nhất là bạn nên được tác giả cho phép
                        bằng văn bản trước khi đăng nội dung lên Emso. Bạn có
                        thể sử dụng nội dung của người khác trên Emso nếu được
                        họ cho phép, chẳng hạn như bằng giấy phép. Ngoài ra, bạn
                        có thể sử dụng nội dung của người khác nếu nội dung đó
                        thuộc miền công khai, được sử dụng hợp lý hoặc có ngoại
                        lệ khác đối với bản quyền.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu thêm về bản quyền và những gì được luật bản
                        quyền bảo vệ.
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
              'Có khi nào tôi vẫn vi phạm bản quyền của người khác trên Emso dù không cố ý?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể vi phạm bản quyền của người khác ngay cả khi
                        không có ý định đó. Trong hầu hết các trường hợp, bạn
                        không nên sử dụng tác phẩm có bản quyền của người khác
                        khi chưa được phép. Emso cũng không cho phép đăng những
                        nội dung tạo điều kiện cho việc vi phạm bản quyền thông
                        qua các thiết bị hoặc dịch vụ trái phép.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng khi sử dụng nội dung của người khác, bạn vẫn
                        có thể bị xem là vi phạm bản quyền của họ hoặc tạo điều
                        kiện cho việc vi phạm bản quyền, kể cả khi bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Ghi tên chủ sở hữu bản quyền</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Đưa ra tuyên bố miễn trừ trách nhiệm rằng bạn không
                            có ý định vi phạm bản quyền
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
                            Cho rằng đó là cách sử dụng hợp lý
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
                            Không có ý định thu lợi từ việc sử dụng đó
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
                            Mua hoặc tải xuống nội dung này (ví dụ: bản sao DVD
                            hoặc bài hát trên iTunes)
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
                            Sửa đổi tác phẩm hoặc thêm tài liệu do chính bạn tạo
                            ra vào đó
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '7',
                        textChild: (
                          <Typography>
                            Thấy nội dung này có sẵn trên Internet
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '8',
                        textChild: (
                          <Typography>
                            Đã ghi lại nội dung này trên thiết bị ghi của mình
                            (ví dụ: từ phim, buổi hòa nhạc, sự kiện thể thao)
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '9',
                        textChild: (
                          <Typography>
                            Thấy người khác cũng đăng nội dung đó
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '10',
                        textChild: (
                          <Typography>
                            Đang sử dụng thiết bị hoặc dịch vụ phát trái phép
                            (ví dụ: ứng dụng hoặc dịch vụ được "bẻ khóa" hoặc
                            "đã tải")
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
                        Tìm hiểu thêm về bản quyền và luật bản quyền bảo hộ
                        những nội dung gì.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '9',
            title_child:
              'Video tôi đăng lên Emso bị gỡ ngay lập tức. Điều gì đã xảy ra và tôi có những lựa chọn nào?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đăng video nhưng lại bị gỡ ngay lập tức, có thể
                        video này được xác định là có khả năng chứa nội dung bản
                        quyền của người khác. Đó có thể là video, âm thanh hoặc
                        cả hai.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu video bị gỡ vì lý do bản quyền, bạn sẽ nhận được
                        email và thông báo về việc này. Email này cũng cung cấp
                        thông tin để bạn tìm hiểu thêm về các lựa chọn, chẳng
                        hạn xác nhận rằng bạn có quyền sử dụng tác phẩm và vẫn
                        muốn đăng nội dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn không nhận được email của chúng tôi về việc gỡ
                        nội dung, hãy đảm bảo địa chỉ email bạn đang kiểm tra đã
                        liên kết với tài khoản Emso. Bạn có thể thấy địa chỉ
                        chính của mình trong phần cài đặt tài khoản. Nếu vẫn
                        chưa nhận được email từ chúng tôi, bạn nên xem lại cài
                        đặt thông báo và thư mục spam trong email.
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
              'Nội dung tôi đăng trên Emso bị gỡ do có báo cáo về vi phạm quyền sở hữu trí tuệ. Tôi cần làm gì tiếp theo?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi nhận được báo cáo từ chủ sở hữu quyền khiếu nại rằng
                        nội dung bạn đăng trên Emso vi phạm quyền sở hữu trí tuệ
                        của họ, chúng tôi có thể gỡ ngay nội dung đó khỏi Emso
                        mà không cần liên hệ với bạn trước.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu chúng tôi gỡ nội dung bạn đăng do có báo cáo về
                        quyền sở hữu trí tuệ qua mẫu trực tuyến, bạn sẽ nhận
                        được thông báo của Emso. Thông báo này có thể cho biết
                        tên và địa chỉ email của chủ sở hữu quyền đã báo cáo
                        và/hoặc các chi tiết khác của báo cáo. Nếu cho rằng
                        không nên gỡ nội dung đó, bạn có thể liên hệ trực tiếp
                        với chủ sở hữu quyền để giải quyết vấn đề.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn là quản trị viên của Trang và nội dung mà một
                        quản trị viên khác đăng trên Trang bị gỡ do có báo cáo
                        về quyền sở hữu trí tuệ, bạn sẽ nhận được thông báo về
                        nội dung bị gỡ, cũng như tên của quản trị viên đăng nội
                        dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Nếu nội dung bạn đăng trong nhóm bị gỡ do báo cáo về
                        quyền sở hữu trí tuệ, quản trị viên nhóm cũng sẽ được
                        thông báo về việc gỡ bài cũng như danh tính của thành
                        viên đăng nội dung bị gỡ.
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
        id: 'self2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Báo cáo việc vi phạm bản quyền trên Emso',
        item_child: [
          {
            id: '11',
            title_child:
              'Làm cách nào để báo cáo lỗi vi phạm bản quyền trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn cho rằng nội dung trên Emso vi phạm bản quyền
                        của mình, bạn có thể thực hiện một hoặc một số hành động
                        sau đây:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Box>
                            <Box sx={{ display: 'flex' }}>
                              <b>Bước 1:</b>{' '}
                              <p>
                                Người dùng gửi Mail cho chúng tôi với những nội
                                dung sau đây:
                              </p>
                            </Box>
                            <ul style={{ listStyle: 'disc' }}>
                              <li>Tiêu đề: [Khiếu nại]</li>
                              <li>
                                Thông tin bên khiếu nại ( Họ và Tên, Email, số
                                điện thoại liên hệ…)
                              </li>
                              <li>
                                Thông tin vi phạm (Văn bản, ảnh chụp, Link,
                                video,…)
                              </li>
                              <li>Thông tin khác nếu có.</li>
                            </ul>
                          </Box>
                        ),

                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Box sx={{ display: 'flex' }}>
                            <b>Bước 2:</b> <p>Tiếp nhận thông tin khiếu nại</p>
                          </Box>
                        ),

                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Box sx={{ display: 'flex' }}>
                            <b>Bước 3:</b>
                            <p>
                              {' '}
                              Chúng tôi sẽ tiến hành xem xét, kiểm tra và phân
                              tích nội dung khiếu nại
                            </p>
                          </Box>
                        ),

                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Box sx={{ display: 'flex' }}>
                            <b style={{ whiteSpace: 'nowrap' }}>Bước 4:</b>{' '}
                            <p>
                              Sau khi phân tích nội dung khiếu nại, Chúng tôi
                              đưa ra kết luận về khiếu nại, Chúng tôi sẽ đưa ra
                              các hình thức xử lý khiếu nại trong phạm vi thẩm
                              quyền của mình nhằm bảo vệ quyền và lợi ích hợp
                              pháp của các Người dùng và các bên có quyền lợi,
                              nghĩa vụ liên quan.
                            </p>
                          </Box>
                        ),

                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Box sx={{ display: 'flex' }}>
                            <b style={{ whiteSpace: 'nowrap' }}>Bước 5:</b>{' '}
                            <p>
                              Sau khi Chúng tôi đưa giải quyết và đưa ra hình
                              thức xử lý phù hợp chúng tôi sẽ trả lời Người dùng
                              qua email trong thời gian sớm nhất. Chậm nhất là
                              14 ngày làm việc không tính thứ 7 và chủ nhật.
                            </p>
                          </Box>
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
                          <i>
                            Chỉ có chủ sở hữu bản quyền hoặc người đại diện được
                            ủy quyền của họ mới được gửi báo cáo lỗi vi phạm bản
                            quyền. Nếu cho rằng nội dung nào đó trên Emso vi
                            phạm bản quyền của người khác, bạn nên báo cho chủ
                            sở hữu quyền của nội dung đó biết.
                          </i>
                        ),

                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <i>
                            Chúng tôi thường cung cấp tên của chủ sở hữu quyền,
                            email và các chi tiết trong báo cáo của bạn cho
                            người đăng nội dung mà bạn đang báo cáo. Trong
                            trường hợp bạn là người đại diện được ủy quyền gửi
                            báo cáo, chúng tôi sẽ cung cấp tên của tổ chức hoặc
                            khách hàng sở hữu quyền liên quan. Do đó, bạn nên
                            cung cấp địa chỉ email hợp lệ nói chung cho công
                            việc hoặc doanh nghiệp.
                          </i>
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
            title_child:
              'Tôi cần cân nhắc những yếu tố nào trước khi gửi báo cáo về vi phạm quyền sở hữu trí tuệ đến Emso?',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Trước khi gửi báo cáo, cần cân nhắc xem nội dung mà bạn muốn
                    báo cáo có phải là trường hợp được phép sử dụng bản quyền
                    hoặc nhãn hiệu hàng hóa không. Nếu bạn không biết rõ nội
                    dung mình muốn báo cáo có vi phạm quyền sở hữu trí tuệ của
                    bạn không (ví dụ: đó có thể là trường hợp sử dụng hợp lý),
                    bạn cần được tư vấn về pháp lý.
                  </Typography>
                )
              },
              {
                id: 'item_2',
                text: (
                  <Typography>
                    Lưu ý rằng khi bạn gửi báo cáo về vi phạm quyền sở hữu trí
                    tuệ, sự việc mang tính chất nghiêm trọng và có thể dẫn đến
                    hậu quả về mặt pháp lý. Nếu bạn cố tình gửi báo cáo gây hiểu
                    nhầm hoặc gian lận về việc vi phạm bản quyền hoặc nhãn hiệu
                    hàng hóa, Emso có quyền xử lý, kể cả biện pháp chấm dứt tài
                    khoản của bạn.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '14',
            title_child:
              'Tôi báo cáo hành động vi phạm quyền sở hữu trí tuệ của người khác trên Emso được không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chỉ người có quyền sở hữu trí tuệ hoặc đại diện được ủy
                        quyền của họ mới có thể báo cáo trường hợp nghi ngờ vi
                        phạm. Nếu cho rằng nội dung nào đó trên Emso vi phạm
                        quyền về bản quyền hoặc nhãn hiệu hàng hóa của người
                        khác, bạn có thể cho chủ sở hữu biết.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '15',
            title_child:
              'Emso đã gỡ nội dung sau khi tôi báo cáo trường hợp vi phạm bản quyền. Người đăng nội dung đó sẽ nhận được thông tin gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi nhận được báo cáo vi phạm bản quyền qua mẫu trực
                        tuyến và gỡ nội dung bị báo cáo, chúng tôi thường cung
                        cấp cho người đăng nội dung thông tin như sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Số báo cáo</Typography>
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Tên của chủ sở hữu quyền</Typography>
                        )
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Địa chỉ email mà bên báo cáo cung cấp
                          </Typography>
                        )
                      },
                      {
                        id: '4',
                        textChild: <Typography>Chi tiết báo cáo</Typography>
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>
                            Hướng dẫn về cách gửi kháng nghị
                          </Typography>
                        )
                      }
                    ]
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Người bị gỡ nội dung có thể liên hệ với bạn theo thông
                        tin bạn cung cấp. Do đó, bạn nên cung cấp địa chỉ email
                        công việc hoặc email công ty hợp lệ.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Trong một số ít trường hợp (chẳng hạn như liên hệ qua
                        fax, thư hoặc email), chúng tôi chỉ có thể cung cấp số
                        báo cáo và bản mô tả về nội dung bị gỡ. Chúng tôi có thể
                        cung cấp thêm thông tin nếu có yêu cầu của người đã đăng
                        nội dung bị báo cáo.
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
    id: 'brand',
    title: 'Quyền sở hữu trí tuệ',
    title_helper: 'Nhãn hiệu hàng hóa',
    list_item: [
      {
        id: 'creat_group',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Các bài viết trong phần này cung cấp thông tin về nhãn hiệu hàng
                hóa. Thông tin này bao gồm nhãn hiệu hàng hóa bảo vệ và không
                bảo vệ những gì, làm cách nào để tránh vi phạm nhãn hiệu hàng
                hóa của người khác khi đăng nội dung lên Emso và Emso xử lý báo
                cáo vi phạm nhãn hiệu hàng hóa như thế nào.
              </Typography>
            )
          },
          {
            id: '2',
            child_text: (
              <Typography>
                Nếu cho rằng ai đó đang vi phạm nhãn hiệu hàng hóa của mình, bạn
                có thể điền vào mẫu này. Bạn có thể đăng ký sử dụng Bảo vệ bản
                quyền thương hiệu, công cụ để các thương hiệu phát hiện và báo
                cáo những nội dung lạm dụng tài sản trí tuệ của mình.
              </Typography>
            )
          },
          {
            id: '3',
            child_text: (
              <Typography>
                Lưu ý rằng luật pháp ở từng quốc gia có thể khác nhau. Để biết
                thêm thông tin về luật nhãn hiệu hàng hóa, bạn có thể truy cập
                trang web của Cục Sáng chế và Nhãn hiệu Hàng hóa Hoa Kỳ (United
                States Patent and Trademark Office) hoặc Tổ chức Sở hữu Trí tuệ
                Thế giới (WIPO). Emso không thể tư vấn pháp lý cho bạn. Vì vậy,
                bạn có thể hỏi luật sư nếu có thắc mắc khác về nhãn hiệu hàng
                hóa.
              </Typography>
            )
          }
        ],
        title_item: 'Tìm hiểu thêm về nhãn hiệu hàng hóa',
        item_child: [
          {
            id: '1',
            title_child: 'Nhãn hiệu hàng hóa là gì và bảo hộ những gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhãn hiệu hàng hóa là từ, khẩu hiệu, ký hiệu hoặc mẫu
                        thiết kế (ví dụ: logo hoặc tên thương hiệu) mà cá nhân
                        hoặc công ty sử dụng để phân biệt sản phẩm hoặc dịch vụ
                        của họ với sản phẩm hoặc dịch vụ do bên khác cung cấp.
                        Nhãn hiệu hàng hóa có thể được bảo hộ khi sử dụng theo
                        cách khác biệt nhằm nhận diện một sản phẩm hoặc dịch vụ.
                        Dù có nhận ra điều này hay không, bạn luôn có thể bắt
                        gặp nhãn hiệu hàng hóa vào bất cứ lúc nào, bất kể khi đi
                        mua sắm ở cửa hàng hay trên mạng, xem quảng cáo trên
                        tivi, v.v.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nhìn chung, mục tiêu của luật nhãn hiệu hàng hóa là bảo
                        vệ người tiêu dùng không bị nhầm lẫn về nhà cung cấp,
                        tài trợ hoặc liên kết với sản phẩm hoặc dịch vụ cụ thể.
                        Để tránh xảy ra vấn đề này, chủ sở hữu nhãn hiệu hàng
                        hóa có thể không cho người khác sử dụng nhãn hiệu hàng
                        hóa của họ (hoặc nhãn hiệu hàng hóa tương tự) khi chưa
                        được phép nếu việc sử dụng đó có thể gây nhầm lẫn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Không phải từ ngữ nào cũng đủ điều kiện để được pháp
                        luật bảo hộ nhãn hiệu hàng hóa. Việc bảo hộ phụ thuộc
                        vào nhiều yếu tố, bao gồm nhãn hiệu hàng hóa có tính độc
                        đáo, phổ thông hoặc chi tiết mô tả như thế nào và cách
                        sử dụng nhãn hiệu đó. Ví dụ: từ “banana” (quả chuối) có
                        thể được bảo hộ như một nhãn hiệu hàng hóa để nhận diện
                        một công ty điện tử nhưng có thể không phải để mô tả một
                        trang trại chuối.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý rằng Emso không thể giải quyết tranh chấp giữa các
                        bên thứ ba nên chúng tôi sẽ không có khả năng xử lý
                        những báo cáo nhãn hiệu hàng hóa cần phân tích chuyên
                        sâu về nhãn hiệu hàng hóa. Điều này cũng áp dụng cho các
                        báo cáo nhãn hiệu hàng hóa có vẻ liên quan đến tranh
                        chấp thực tế mà dù Emso có thực hiện bất kỳ hành động
                        nào cũng sẽ không giải quyết được. Ví dụ: Chủ sở hữu có
                        nhà hàng tại một quốc gia duy nhất và sử dụng nhãn hiệu
                        hàng hóa cho nhà hàng này. Họ sẽ không thể ngăn người
                        khác sử dụng từ ngữ đó cho một nhà hàng không liên quan
                        của chính người đó ở quốc gia khác.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Trong những trường hợp này, thay vì liên hệ với Emso,
                        bạn có thể liên hệ trực tiếp với bên mà bạn cho rằng
                        đang vi phạm quyền của mình. Bạn cũng có thể tìm kiếm
                        bất kỳ cách giải quyết nào ở tòa án hay các hình thức
                        giải quyết tư pháp khác. Nếu bạn chắc chắn muốn báo cáo
                        nội dung trên Emso mà bạn cho là vi phạm nhãn hiệu hàng
                        hóa của mình, bạn có thể hoàn tất mẫu này.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Vi phạm nhãn hiệu hàng hóa là gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nhìn chung, một hành vi được xem là vi phạm nhãn hiệu
                        hàng hóa khi rơi vào cả 3 trường hợp sau:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Doanh nghiệp hoặc cá nhân sử dụng nhãn hiệu hàng hóa
                            của chủ sở hữu (hoặc nhãn hiệu hàng hóa tương tự) mà
                            không có sự cho phép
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
                            Việc sử dụng này diễn ra trong hoạt động thương mại,
                            nghĩa là liên quan đến hoạt động bán hàng hoặc quảng
                            cáo sản phẩm hoặc dịch vụ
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
                            Việc sử dụng này có thể làm người dùng nhầm lẫn về
                            nguồn gốc, sự ủng hộ hoặc liên kết với sản phẩm hoặc
                            dịch vụ.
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
                        Tiêu chí xác định hành vi vi phạm nhãn hiệu hàng hóa
                        thường là "khả năng gây nhầm lẫn". Có nhiều yếu tố để
                        xác định việc sử dụng nhãn hiệu hàng hóa có thể gây nhầm
                        lẫn hay không. Ví dụ: khi một người sử dụng nhãn hiệu
                        hàng hóa của người khác trên sản phẩm hoặc dịch vụ không
                        liên quan, việc sử dụng đó có thể không gây nhầm lẫn nên
                        có thể không phải là vi phạm. Bên nào sử dụng nhãn hiệu
                        hàng hóa trước cũng thường có thể là yếu tố quan trọng
                        để xem xét.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Để ngăn ngừa khiếu nại vi phạm nhãn hiệu hàng hóa, nhiều
                        giới hạn được áp dụng cho quyền đối với nhãn hiệu hàng
                        hóa. Các giới hạn này bao gồm giới hạn địa lý, khả năng
                        ai đó sử dụng nhãn hiệu hàng hóa để bình luận hoặc phê
                        bình sản phẩm hay dịch vụ một cách hợp pháp, cùng một số
                        giới hạn khác.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Lưu ý: luật pháp liên quan đến vấn đề vi phạm nhãn hiệu
                        hàng hóa và quyền đối với nhãn hiệu hàng hóa có thể khác
                        nhau tùy theo quốc gia. Trong trường hợp cụ thể, nếu
                        không chắc chắn việc sử dụng nhãn hiệu hàng hóa nào đó
                        có bị xem là vi phạm hay không, bạn nên nhờ luật sư tư
                        vấn.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Hành vi làm lu mờ nhãn hiệu hàng hóa
                      </Typography>
                    )
                  },
                  {
                    id: '6',
                    label_child: (
                      <Typography>
                        Hành vi làm lu mờ nhãn hiệu hàng hóa cũng có thể được
                        xem là bất hợp pháp ở một số quốc gia. Hành vi làm lu
                        mờ, đối với nhãn hiệu hàng hóa nổi tiếng, là việc sử
                        dụng nhãn hiệu đó trong hoạt động thương mại mà không có
                        sự cho phép. Ví dụ về hành vi làm lu mờ nhãn hiệu hàng
                        hóa bao gồm việc làm mờ (sử dụng nhãn cho sản phẩm/dịch
                        vụ không liên quan theo cách thức làm giảm đi tính độc
                        đáo của nhãn) hoặc làm xấu (cách sử dụng gây bất lợi
                        hoặc hạ thấp giá trị của nhãn).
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
              'Có cần đăng ký nhãn hiệu hàng hóa để được bảo vệ không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tại Hoa Kỳ, có thể đăng ký nhãn hiệu hàng hóa với Cục
                        Thương hiệu và Bằng sáng chế Hoa Kỳ (USPTO). Việc đăng
                        ký ở cấp liên bang với USPTO sẽ thiết lập quyền sở hữu
                        nhãn hiệu hàng hóa kể từ một thời điểm nhất định, tạo
                        căn cứ thừa nhận người đăng ký sở hữu nhãn hiệu hàng hóa
                        hợp lệ, cùng những yếu tố khác. Vì các lý do này, chủ sở
                        hữu nhãn hiệu hàng hóa thường đăng ký với USPTO.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ngoài Hoa Kỳ, nhiều quốc gia khác cũng áp dụng hệ thống
                        tương tự, bao gồm khả năng chủ sở hữu nhãn hiệu hàng hóa
                        đăng ký nhãn hiệu của mình. Ví dụ, trong Liên minh châu
                        Âu, nhãn hiệu hàng hóa có thể đăng ký với Cơ quan Sở hữu
                        trí tuệ của Liên minh châu Âu (EUIPO) hoặc cơ quan sở
                        hữu trí tuệ quốc gia trong Quốc gia Thành viên.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Ở Hoa Kỳ và một số quốc gia khác, tùy theo luật liên
                        quan, chủ sở hữu nhãn hiệu hàng hóa vẫn có những quyền
                        nhất định mà không cần đăng ký. Thông thường, khi chủ sở
                        hữu nhãn hiệu hàng hóa chưa đăng ký thì quyền của họ
                        (thường gọi là quyền theo thông luật) có thể yếu hơn
                        quyền khi đã đăng ký. Đồng thời, điều quan trọng cần lưu
                        ý là việc đăng ký công ty với một cơ quan chính phủ hoặc
                        nhận được giấy phép kinh doanh ở một quốc gia hay tiểu
                        bang cụ thể (ví dụ: giấy đăng ký kinh doanh) thường
                        không tự tạo nên quyền sở hữu nhãn hiệu hàng hóa.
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
              'Sự khác biệt giữa đăng ký nhãn hiệu hàng hóa và đăng ký kinh doanh là gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Ở một số tiểu bang tại Hoa Kỳ hoặc một số quốc gia khác,
                        doanh nghiệp có thể đăng ký với cơ quan chính phủ hoặc
                        xin giấy phép kinh doanh ở quốc gia hoặc tiểu bang đó.
                        Những loại giấy đăng ký này, chẳng hạn như giấy đăng ký
                        do Tổng trưởng của tiểu bang cấp, nhìn chung không phải
                        là giấy đăng ký nhãn hiệu hàng hóa và không nhất thiết
                        cấu thành quyền sở hữu nhãn hiệu hàng hóa cho doanh
                        nghiệp.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tại Hoa Kỳ, có thể đăng ký nhãn hiệu hàng hóa với Cục
                        Thương hiệu và Bằng sáng chế Hoa Kỳ (USPTO). Tại Liên
                        minh châu Âu, có thể đăng ký nhãn hiệu hàng hóa với Cục
                        Sở hữu trí tuệ Liên minh châu Âu (EUIPO) hoặc với cơ
                        quan quản lý quyền sở hữu trí tuệ quốc gia tại các quốc
                        gia thành viên.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '5',
            title_child: 'Thời gian bảo hộ nhãn hiệu hàng hóa kéo dài bao lâu?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Quyền đối với nhãn hiệu hàng hóa có thể kéo dài vô thời
                        hạn, nhưng chỉ khi chủ sở hữu nhãn hiệu hàng hóa còn
                        tiếp tục sử dụng nhãn hiệu hàng hóa đó trong thương mại
                        để nhận dạng sản phẩm hoặc dịch vụ của họ. Nếu chủ sở
                        hữu nhãn hiệu hàng hóa sử dụng nhãn hiệu hàng hóa không
                        đúng cách hoặc dừng sử dụng, họ có thể mất quyền đối với
                        nhãn hiệu hàng hóa đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Đối với nhãn hiệu hàng hóa đăng ký với Cơ quan Sáng chế
                        và Nhãn hiệu hàng hóa Hoa Kỳ (USPTO), giấy chứng nhận
                        đăng ký phải được gia hạn định kỳ. Đối với nhãn hiệu
                        hàng hóa đăng ký với Cơ quan Sở hữu trí tuệ châu Âu
                        (EUIPO), giấy chứng nhận đăng ký sẽ có hiệu lực 10 năm
                        và sau đó có thể gia hạn vô thời hạn. Luật này có thể
                        khác ở các khu vực pháp lý khác.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Hàng giả là gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Hàng giả là phiên bản bắt chước hoặc phiên bản y như
                        thật của sản phẩm thuộc công ty khác. Hàng giả thường
                        sao chép nhãn hiệu hàng hóa (tên hoặc logo) và/hoặc các
                        nét đặc trưng của sản phẩm thuộc công ty khác để bắt
                        chước sản phẩm thật. Việc sản xuất, quảng cáo hoặc bán
                        hàng giả là một dạng vi phạm nhãn hiệu hàng hóa và là
                        hành vi bất hợp pháp ở hầu hết các quốc gia. Đây cũng bị
                        xem là hành vi gây hại cho người tiêu dùng, chủ sở hữu
                        nhãn hiệu hàng hóa và những người bán hàng trung thực.
                        Xin lưu ý rằng hàng giả vẫn là bất hợp pháp ngay cả khi
                        người bán công khai nói rằng hàng của họ là hàng giả
                        hoặc ngược lại, chối bỏ tính xác thực của hàng hóa.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu cho rằng nội dung nào đó trên Emso đang quảng bá
                        hoặc bán hàng giả, xin hãy báo cáo nội dung đó bằng cách
                        điền vào biểu mẫu này.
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
              'Có bất kỳ giới hạn nào về quyền sở hữu nhãn hiệu hàng hóa không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Không phải mọi trường hợp sử dụng nhãn hiệu hàng hóa mà
                        không có sự cho phép của chủ sở hữu quyền cũng đều vi
                        phạm nhãn hiệu hàng hóa. Việc sử dụng nhãn hiệu hàng hóa
                        chỉ mang tính vi phạm khi có khả năng gây nhầm lẫn cho
                        mọi người về nguồn gốc, sự ủng hộ hoặc mối liên kết với
                        sản phẩm hoặc dịch vụ. Vì vậy, nếu nhãn hiệu hàng hóa
                        được sử dụng theo cách không có khả năng gây nhầm lẫn
                        cho người tiêu dùng, trường hợp đó thường không bị xem
                        là vi phạm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Việc đề cập đến nhãn hiệu hàng hóa chỉ để thảo luận về
                        sản phẩm hoặc dịch vụ được cung cấp thì có thể không
                        phải là vi phạm, miễn sao không đề cập đến nhãn hiệu
                        hàng hóa quá mức cần thiết để thể hiện quan điểm của
                        mình. Trong thực tế, bạn có thể cần sử dụng nhãn hiệu
                        hàng hóa để mô tả hoặc bình luận về sản phẩm hoặc dịch
                        vụ cụ thể. Đây còn được gọi là học thuyết sử dụng hợp lý
                        và thường cho phép sử dụng trong các trường hợp như bình
                        luận, phê bình, châm biếm, đánh giá và quảng cáo so sánh
                        (ở một số quốc gia).
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Mặc dù những vấn đề này phụ thuộc rất nhiều vào thực tế,
                        nhưng quyền sở hữu nhãn hiệu hàng hóa cũng thường không
                        ngăn chặn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Việc bán hoặc bán lại hàng hóa hợp pháp thông qua
                            các kênh không được chủ sở hữu nhãn hiệu hàng hóa ủy
                            quyền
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
                            Việc sử dụng từ ngữ có nhãn hiệu hàng hóa theo nghĩa
                            thông thường trong từ điển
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
                            Chọn Cài đặt & quyền riêng tư, rồi nhấp vào Cài đặt.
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
                        Quyền sở hữu nhãn hiệu hàng hóa thường được giới hạn
                        trong phạm vi lãnh thổ địa lý, nơi mà chủ sở hữu sử dụng
                        nhãn hiệu hàng hóa để nhận diện hàng hóa hoặc dịch vụ
                        của mình. Ví dụ: nếu một chủ sở hữu nhãn hiệu hàng hóa
                        sử dụng nhãn hiệu hàng hóa để nói đến nhà hàng của mình
                        ở Quốc gia A, họ có thể sẽ không ngăn được người khác sử
                        dụng từ ngữ đó để nói đến nhà hàng của người này ở Quốc
                        gia B.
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
              'Sự khác nhau giữa bản quyền và nhãn hiệu hàng hóa là gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Luật pháp của hầu hết các quốc gia đều công nhận bản
                        quyền cũng như nhãn hiệu hàng hóa. Luật bản quyền và
                        luật nhãn hiệu hàng hóa phục vụ hai mục đích khác nhau.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Bản quyền phục vụ mục đích khuyến khích sáng tạo và
                        khích lệ tác giả tạo tác phẩm gốc vì lợi ích của công
                        chúng. Bản quyền bảo vệ các tác phẩm gốc như ảnh, video,
                        phim và nhạc. Một điều quan trọng cũng cần lưu ý là ở
                        Hoa Kỳ, Đạo luật bản quyền thiên niên kỷ kỹ thuật số
                        (DMCA) chỉ áp dụng cho bản quyền, không áp dụng cho nhãn
                        hiệu hàng hóa.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Luật nhãn hiệu hàng hóa phục vụ mục đích ngăn chặn việc
                        gây tổn hại đến người tiêu dùng. Theo đó, người không
                        phải là chủ sở hữu quyền bị cấm sử dụng nhãn hiệu hàng
                        hóa (ví dụ: logo của thương hiệu) theo cách có thể khiến
                        người tiêu dùng nhầm lẫn. Luật nhãn hiệu hàng hóa bảo vệ
                        tên thương hiệu, khẩu hiệu, logo hoặc các biểu tượng
                        khác mà qua đó người tiêu dùng xác định được nguồn gốc
                        hàng hóa hoặc dịch vụ.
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
        id: 'self1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Nhãn hiệu hàng hóa và đăng nội dung trên Emso',
        item_child: [
          {
            id: '9',
            title_child:
              'Làm cách nào để đảm bảo nội dung tôi đăng lên Emso không vi phạm luật nhãn hiệu hàng hóa?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Theo Điều khoản dịch vụ và Tiêu chuẩn cộng đồng của
                        Emso, bạn chỉ có thể đăng nội dung lên Emso nếu nội dung
                        đó không vi phạm quyền sở hữu trí tuệ của người khác,
                        bao gồm nhãn hiệu hàng hóa. Lưu ý rằng khi trở thành
                        người dùng Emso, bạn phải chịu trách nhiệm đối với nội
                        dung mình đăng. Nếu nội dung của bạn vi phạm chính sách
                        của Emso hoặc bị báo cáo với Emso là vi phạm quyền sở
                        hữu trí tuệ của bên khác, Emso có thể gỡ nội dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trước khi đăng nội dung, bạn nên tự hỏi:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mình có sử dụng nhãn hiệu hàng hóa của người khác để
                            bán hoặc quảng cáo hàng hóa hay dịch vụ theo cách có
                            thể khiến mọi người nhầm lẫn không?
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
                            Có phải mình sử dụng nhãn hiệu hàng hóa chỉ để đề
                            cập đến hàng hóa hoặc dịch vụ của người khác, hay là
                            hình thức sử dụng khác không vi phạm nhãn hiệu hàng
                            hóa đó (ví dụ: sử dụng từ ngữ có bản quyền theo
                            nghĩa từ điển thông thường hay sử dụng nhãn hiệu
                            hàng hóa theo cách không liên quan đến việc bán hay
                            quảng cáo sản phẩm hoặc dịch vụ)?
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
                        Nếu có thắc mắc về luật nhãn hiệu hàng hóa hoặc không
                        biết nội dung của mình có vi phạm quyền nhãn hiệu hàng
                        hóa của bên khác hay không, bạn cần được tư vấn pháp lý.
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
              'Nội dung tôi đăng trên Emso bị gỡ do có báo cáo về vi phạm quyền sở hữu trí tuệ. Tôi cần làm gì tiếp theo?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Khi nhận được báo cáo từ chủ sở hữu quyền khiếu nại rằng
                        nội dung bạn đăng trên Emso vi phạm quyền sở hữu trí tuệ
                        của họ, chúng tôi có thể gỡ ngay nội dung đó khỏi Emso
                        mà không cần liên hệ với bạn trước.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu chúng tôi gỡ nội dung bạn đăng do có báo cáo về
                        quyền sở hữu trí tuệ qua mẫu trực tuyến, bạn sẽ nhận
                        được thông báo của Emso mà có thể cho biết tên và địa
                        chỉ email của chủ sở hữu quyền đã báo cáo và/hoặc các
                        chi tiết khác của báo cáo. Nếu cho rằng không nên gỡ nội
                        dung đó, bạn có thể liên hệ trực tiếp với chủ sở hữu
                        quyền để giải quyết vấn đề.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu bạn là quản trị viên của Trang và nội dung mà một
                        quản trị viên khác đăng trên Trang bị gỡ do có báo cáo
                        về quyền sở hữu trí tuệ, bạn sẽ nhận được thông báo về
                        nội dung bị gỡ, cũng như tên của quản trị viên đăng nội
                        dung đó.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Kháng nghị việc gỡ nội dung
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Nếu nội dung của bạn bị gỡ do có báo cáo nhãn hiệu hàng
                        hóa, bạn có thể gửi kháng nghị. Bạn có thể xem hướng dẫn
                        trong thông báo mà bạn nhận được từ chúng tôi trong tài
                        khoản Emso. Tìm hiểu thêm về quy trình kháng nghị của
                        chúng tôi.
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
        id: 'self2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Báo cáo vi phạm nhãn hiệu hàng hóa trên Emso',
        item_child: [
          {
            id: '11',
            title_child:
              'Làm cách nào để báo cáo lỗi vi phạm nhãn hiệu hàng hóa trên Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Emso không thể giải quyết tranh chấp giữa các bên thứ
                        ba. Do đó, chúng tôi không thể xử lý những báo cáo cần
                        phân tích chuyên sâu về nhãn hiệu hàng hóa, cũng không
                        xử lý được tranh chấp thực tế bên ngoài Emso. Trong
                        những trường hợp này, thay vì liên hệ với Emso, bạn nên
                        liên hệ trực tiếp với bên mà mình cho là vi phạm, cũng
                        có thể giải quyết tranh chấp thông qua tòa án hoặc các
                        biện pháp pháp lý khác. Nếu bạn chắc chắn muốn báo cáo
                        nội dung trên Emso mà bạn cho là vi phạm nhãn hiệu hàng
                        hóa của mình, bạn có thể hoàn tất mẫu này.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng việc khiếu nại hành vi vi phạm nhãn hiệu hàng
                        hóa là vấn đề nghiêm trọng, có thể dẫn đến hệ quả pháp
                        lý. Trước khi gửi báo cáo, bạn nên nhắn tin cho người
                        đăng nội dung đó và trực tiếp giải quyết vấn đề với họ.
                        Như vậy, bạn có thể giải quyết vấn đề mà không cần liên
                        hệ với Emso.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Hãy nhớ rằng, chỉ có chủ sở hữu nhãn hiệu hàng hóa hoặc
                        người đại diện được ủy quyền của họ mới có thể báo cáo
                        lỗi vi phạm nhãn hiệu hàng hóa. Nếu cho rằng trên Emso
                        có nội dung vi phạm nhãn hiệu hàng hóa của người khác,
                        bạn có thể cho chủ sở hữu quyền biết.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Xin lưu ý rằng chúng tôi thường cung cấp tên của chủ sở
                        hữu quyền, địa chỉ email và các chi tiết trong báo cáo
                        của bạn cho người đăng nội dung mà bạn báo cáo. Người
                        này có thể sẽ liên hệ với bạn về thông tin bạn đã đưa
                        ra. Do đó, bạn nên cung cấp địa chỉ email hợp lệ nói
                        chung cho công việc hoặc doanh nghiệp.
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
              'Tôi báo cáo hành động vi phạm quyền sở hữu trí tuệ của người khác trên Emso được không?',
            item_title: [
              {
                id: 'item_one',
                text: (
                  <Typography>
                    Chỉ người có quyền sở hữu trí tuệ hoặc đại diện được ủy
                    quyền của họ mới có thể báo cáo trường hợp nghi ngờ vi phạm.
                    Nếu cho rằng nội dung nào đó trên Emso vi phạm quyền về bản
                    quyền hoặc nhãn hiệu hàng hóa của người khác, bạn có thể cho
                    chủ sở hữu biết.
                  </Typography>
                )
              }
            ]
          },
          {
            id: '14',
            title_child:
              'Tôi báo cáo tên người dùng Emso vi phạm nhãn hiệu hàng hóa của mình được không?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tên người dùng thường được cung cấp trên cơ sở ai đến
                        trước có trước. Điều đó nghĩa là bạn có thể nhìn thấy
                        trang cá nhân hoặc Trang Emso có nhãn hiệu hàng hóa của
                        bạn trong tên người dùng của họ.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tùy theo bối cảnh, có những trường hợp kiểu sử dụng như
                        vậy bị báo cáo là vi phạm nhãn hiệu hàng hóa. Tuy nhiên,
                        lưu ý rằng không phải cứ sử dụng nhãn hiệu hàng hóa của
                        bạn trong tên người dùng thì có nghĩa là vi phạm. Việc
                        sử dụng cùng một từ hoặc cụm từ trong bối cảnh khác có
                        thể không vi phạm nhãn hiệu hàng hóa của bạn. Tìm hiểu
                        thêm về vi phạm nhãn hiệu hàng hóa trong Trung tâm trợ
                        giúp của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu cho rằng tên người dùng nào đó vi phạm quyền sở hữu
                        nhãn hiệu hàng hóa của mình, bạn có thể liên hệ với
                        người chịu trách nhiệm và trực tiếp giải quyết vấn đề
                        này với họ. Nếu chắc chắn muốn báo cáo tên người dùng
                        Emso mà bạn cho là vi phạm nhãn hiệu hàng hóa của mình,
                        bạn có thể hoàn tất mẫu này.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '15',
            title_child:
              'Tôi cần cân nhắc những yếu tố nào trước khi gửi báo cáo về vi phạm quyền sở hữu trí tuệ đến Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trước khi gửi báo cáo, cần cân nhắc xem nội dung mà bạn
                        muốn báo cáo có phải là trường hợp được phép sử dụng bản
                        quyền hoặc nhãn hiệu hàng hóa không. Nếu bạn không biết
                        rõ nội dung mình muốn báo cáo có vi phạm quyền sở hữu
                        trí tuệ của bạn không (ví dụ: đó có thể là trường hợp sử
                        dụng hợp lý), bạn cần được tư vấn về pháp lý.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng khi bạn gửi báo cáo về vi phạm quyền sở hữu
                        trí tuệ, sự việc mang tính chất nghiêm trọng và có thể
                        dẫn đến hậu quả về mặt pháp lý. Nếu bạn cố tình gửi báo
                        cáo gây hiểu nhầm hoặc gian lận về việc vi phạm bản
                        quyền hoặc nhãn hiệu hàng hóa, Emso có quyền xử lý, kể
                        cả biện pháp chấm dứt tài khoản của bạn.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '19',
            title_child:
              'Rút lại báo cáo về quyền sở hữu trí tuệ mà bạn đã gửi đến Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể rút lại báo cáo về quyền sở hữu trí tuệ đã
                        gửi nếu thỏa thuận được với người đăng nội dung hoặc báo
                        cáo do nhầm lẫn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Để làm vậy, cách tốt nhất là hoàn tất Mẫu rút lại mà bạn
                        nhận được qua email khi báo cáo. Ngoài ra, bạn cũng có
                        thể gửi mẫu này.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Sau khi nhận được yêu cầu rút lại báo cáo, chúng tôi sẽ
                        khôi phục nội dung bị báo cáo (nếu nội dung đó đã bị gỡ)
                        và gửi cho bạn email xác nhận. Chúng tôi không thể khôi
                        phục nội dung trong một số trường hợp, chẳng hạn như hạn
                        chế về kỹ thuật hoặc nội dung bị gỡ vì lý do khác, không
                        liên quan đến báo cáo quyền sở hữu trí tuệ của bạn.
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
