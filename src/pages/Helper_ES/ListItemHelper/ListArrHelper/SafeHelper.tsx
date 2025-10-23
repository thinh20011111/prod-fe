import React from 'react';import { Box, Link, Typography } from '@mui/material';

export const SafeHelper = [
  {
    id: 'abuse',
    title: 'Giữ an toàn',
    title_helper: 'Tài nguyên về vấn đề lạm dụng',
    list_item: [
      {
        id: 'abuse',
        title_child: [
          {
            id: '1',
            child_text: (
              <Typography>
                Chúng tôi không khoan nhượng cho bất kỳ hành vi nào gây nguy
                hiểm cho mọi người, cho dù ai đó đang tổ chức hoặc ủng hộ bạo
                lực trong thế giới thực hay bắt nạt người khác. Vui lòng truy
                cập Tiêu chuẩn cộng đồng của chúng tôi để hiểu những kiểu chia
                sẻ nào được chấp nhận trên Emso, cũng như loại nội dung nào có
                thể bị báo cáo và bị chúng tôi gỡ bỏ. Tìm hiểu cách báo cáo hành
                vi lạm dụng.
              </Typography>
            )
          }
        ],
        title_item: 'Đăng',
        item_child: [
          {
            id: '1',
            title_child:
              'Làm cách nào để giữ an toàn trên Emso và có những tài nguyên nào về an toàn dành cho tôi?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau đây là một số điều bạn có thể làm để giữ an toàn
                        trên Emso:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Tìm hiểu cách sử dụng cài đặt và lối tắt quyền riêng
                            tư của Emso để yên tâm chia sẻ và kết nối với người
                            khác.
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
                            Tìm hiểu cách nhận diện nội dung và hành vi nhạy cảm
                            cũng như cách báo cáo nội dung và hành vi này.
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
                            Hãy ghi nhớ các quy tắc đơn giản về giữ an toàn trên
                            mạng sau đây:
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
                                Không bao giờ chia sẻ mật khẩu.
                              </Typography>
                            )
                          },
                          {
                            id: '2',
                            listChildText: (
                              <Typography>Cân nhắc trước khi đăng.</Typography>
                            )
                          },
                          {
                            id: '3',
                            listChildText: (
                              <Typography>
                                Điều chỉnh và thường xuyên xem lại cài đặt quyền
                                riêng tư.
                              </Typography>
                            )
                          },
                          {
                            id: '4',
                            listChildText: (
                              <Typography>
                                Chỉ chấp nhận lời mời kết bạn từ những người bạn
                                thực sự biết.
                              </Typography>
                            )
                          },
                          {
                            id: '5',
                            listChildText: (
                              <Typography>
                                Báo cáo nội dung có vẻ khả nghi.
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
            id: '2',
            title_child:
              'Tôi nên làm gì nếu trên Emso có người thách thức tôi làm điều gì đó mà tôi không thoải mái?',
            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Mặc dù video và các loại bài viết khác đề cập đến hành
                        động như chỉ định, thách thức hoặc thách đấu không hẳn
                        là vi phạm Tiêu chuẩn cộng đồng của Emso, chúng tôi biết
                        rằng nhiều người cảm thấy không thoải mái trong những
                        tình huống khó xử như vậy. Trên Emso, nếu ai đó yêu cầu
                        hoặc chỉ định bạn làm làm điều gì đó mà bạn không thoải
                        mái, đừng nghe lời họ.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Có một số cách để phản hồi các bài viết này:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Gỡ thẻ chính mình: Nếu bị ai đó chỉ định bằng cách
                            gắn thẻ bạn vào bài viết, bạn có thể gỡ thẻ chính
                            mình.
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
                            Gỡ nội dung đăng trên dòng thời gian của bạn: Nếu ai
                            đó đăng trực tiếp trên dòng thời gian của bạn, bạn
                            có thể gỡ bài viết đó khỏi dòng thời gian.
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
                            Chặn người chỉ định hoặc thách thức bạn: Bạn có thể
                            chặn người chỉ định bạn để họ không gắn thẻ hoặc
                            nhắn tin cho bạn được nữa.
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
                            Thay đổi cài đặt để xem lại thẻ thêm vào bài viết
                            của bạn: Bật tính năng xem lại thẻ để xem lại thẻ mà
                            người khác thêm vào bài viết của bạn.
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
                            Thay đổi cài đặt để xem lại bài viết có gắn thẻ trên
                            dòng thời gian của bạn: Bật tính năng xem lại dòng
                            thời gian để phê duyệt thủ công trước khi bài viết
                            mà bạn được gắn thẻ xuất hiện trên dòng thời gian.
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
              'Một mối quan hệ trên Emso đang khiến tôi cảm thấy khó chịu. Tôi nên làm gì?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Đầu tiên, đừng bao giờ đồng ý thực hiện bất kỳ việc gì
                        khiến bạn cảm thấy không thoải mái. Nếu ai đó ép bạn làm
                        điều bạn không muốn hoặc đi ngược lại lợi ích tốt nhất
                        của bạn thì họ không phải là bạn bè, dù có làm ra vẻ như
                        vậy.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Rất khó đưa ra quyết định đúng đắn khi cảm thấy buồn bực
                        hoặc bối rối. Chính vì vậy, bạn nên suy nghĩ thật rõ
                        ràng xem điều gì có lợi, điều gì không có lợi cho bản
                        thân. Nếu bạn cần giúp đỡ, hãy nói với ai đó mà bạn tin
                        cậy như một người bạn thân, thành viên gia đình hoặc cố
                        vấn.
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn nhận được một cách không mong muốn bất kỳ
                            bình luận hoặc nội dung giao tiếp khiêu dâm nào trên
                            Emso, cách tốt nhất bạn có thể làm là tự xóa mình
                            khỏi cuộc trò chuyện đó. Nếu điều đó không chấm dứt
                            ngay lập tức, bạn nên chặn người đó và báo cáo nội
                            dung lạm dụng cho Emso.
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
                            Nếu ai đó yêu cầu bạn chia sẻ ảnh khỏa thân hoặc ảnh
                            khiêu dâm của chính bạn trên Emso, câu trả lời đơn
                            giản nhất là: "Không. Điều đó không được phép trên
                            Emso". Việc chia sẻ ảnh khỏa thân hoặc khiêu dâm
                            trên Emso là hành động vi phạm Tiêu chuẩn cộng đồng
                            của chúng tôi. Tìm hiểu thêm.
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
                            Nếu ai đó đe dọa chia sẻ những thứ mà bạn muốn giữ
                            riêng tư, chẳng hạn như tin nhắn, hình ảnh hoặc yêu
                            cầu bạn gửi tiền cho họ hoặc bất cứ điều gì khác,
                            hãy liên hệ với cơ quan hành pháp tại địa phương,
                            chặn người đó và báo cáo họ. Tìm hiểu thêm.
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
                            Nếu bạn dưới 18 tuổi và có người đang gây áp lực cho
                            bạn liên quan đến tình dục, hãy liên hệ với cơ quan
                            hành pháp tại địa phương.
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
                        Tìm hiểu thêm về cách giữ an toàn trên Emso. Nếu bạn là
                        trẻ vị thành niên, phụ huynh hoặc giáo viên, bạn có thể
                        cũng muốn xem công cụ và mẹo về ngăn chặn bắt nạt.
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
              'Những gì bạn có thể làm khi ai đó đang kiểm soát hoặc giám sát tài khoản Emso của bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu người nào đó đang kiểm soát hoặc giám sát hoạt động
                        của bạn trên Emso, bạn có một số lựa chọn. Tùy tình
                        huống, bạn có thể thay đổi cài đặt quyền riêng tư trên
                        tài khoản Emso của mình để họ không thể truy cập thông
                        tin của bạn. Nếu cách này chưa đủ, hãy tham khảo thông
                        tin về hành vi bắt nạt của chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách thay đổi cài đặt quyền riêng tư trên Emso.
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
    id: 'suicidal',
    title: 'Giữ an toàn',
    title_helper: 'Tài nguyên về tự tử và tự gây thương thích',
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
            title_child: 'Tôi có ý định tự tử hoặc tự gây thương tích',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu bạn đang gặp nguy hiểm cận kề về thể chất, hãy liên
                        hệ với cơ quan công an tại địa phương hoặc các tổ chức
                        xã hội như: Hội phụ nữ, Đoàn thanh niên,v.v…
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn đang gặp khó khăn nhưng chưa phải là mối đe dọa
                        khẩn cấp, thì bạn cần làm ngay những điều sau đây để
                        giúp chính mình.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Liên hệ với người mà bạn tin tưởng
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>Thay đổi không gian xung quanh:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>Đi dạo ngoài trời nếu có thể.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Mở cửa hay cửa sổ để đón không khí trong lành.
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
                            Ngồi trên bậc cửa, trong phòng khác hoặc đơn giản là
                            đối diện với hướng khác.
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
              'Tôi nên làm gì nếu ai đó đăng nội dung về việc tự tử hoặc tự gây thương tích trên Emso?',
            item_textBold: [
              {
                id: '1',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu người mà bạn biết đang gặp nguy hiểm, hãy liên hệ
                        với cơ sở y tế hoặc bệnh viện gần nhất để được trợ giúp
                        ngay lập tức.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Sau khi gọi dịch vụ cấp cứu, hãy kết nối với người bạn
                        đó hoặc gọi cho người nào có thể làm điều đó. Điều quan
                        trọng là bạn phải thể hiện sự quan tâm của mình. Phải
                        đảm bảo họ biết bạn luôn ở bên và họ không cô đơn.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu mối đe dọa về thể chất chưa phải là khẩn cấp, hãy sử
                        dụng những nguồn lực dưới đây.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Nguồn lực bạn có thể dùng để hỗ trợ ai đó
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Hỗ trợ cho người này hoặc liên hệ với người có thể
                            hỗ trợ, như người thân, bạn bè, tư vấn viên hoặc
                            giáo viên, công an, cảnh sát…..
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
                            Báo cáo nội dung đó để chúng tôi tiếp cận và cung
                            cấp thông tin hữu ích cho họ. EMSO luôn bên bạn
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
              'Tôi cần làm gì nếu một người bạn đăng nội dung gợi ý rằng họ có thể gặp vấn đề về lạm dụng chất gây nghiện?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu lo ngại rằng bạn hoặc một trong những người bạn của
                        mình gặp vấn đề về lạm dụng chất gây nghiện, bạn có thể
                        làm một số việc để trợ giúp hoặc được trợ giúp. Nếu bạn
                        hoặc người khác gặp nguy hiểm khẩn cấp, hãy liên hệ với
                        cơ quan công an tại địa phương. Nếu tình huống nguy hiểm
                        nhưng không khẩn cấp, hãy liên hệ với những người có thể
                        hỗ trợ như người thân, bạn bè, người tư vấn hoặc giáo
                        viên để họ hỗ trợ bạn hoặc bạn của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu tình huống nguy hiểm nhưng không khẩn cấp, hãy liên
                        hệ với những người có thể hỗ trợ như người thân, bạn bè,
                        người tư vấn hoặc giáo viên để họ hỗ trợ bạn hoặc bạn
                        của bạn.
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
    id: 'parent',
    title: 'Giữ an toàn',
    title_helper: 'Tài nguyên về an toàn dành cho phụ huynh',
    list_item: [
      {
        id: 'chat_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Bắt đầu',
        item_child: [
          {
            id: '1',
            title_child:
              'Emso thực hiện những bước nào để giữ gìn sự an toàn cho trẻ vị thành niên?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi nỗ lực giữ gìn sự an toàn cho mọi người trên
                        Emso. Đối với trẻ vị thành niên, chúng tôi đã thiết kế
                        nhiều tính năng để nhắc nhở về những người mà trẻ đang
                        chia sẻ và hạn chế trẻ tương tác với người lạ.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Ví dụ: Chúng tôi cung cấp cho trẻ vị thành viên hướng
                        dẫn cụ thể về ý nghĩa của việc đăng công khai. Chúng tôi
                        cũng bảo vệ, không cho tính năng tìm kiếm làm hiển thị
                        công khai những thông tin nhạy cảm như: thông tin liên
                        hệ, trường học và ngày sinh của trẻ vị thành niên. Ngoài
                        ra, chúng tôi thực hiện các bước để nhắc nhở trẻ vị
                        thành niên chỉ nên chấp nhận lời mời kết bạn từ những
                        người mà trẻ quen biết.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Nếu lo lắng về sự an toàn của con bạn trên Emso, bạn có
                        thể đọc các tài nguyên về an toàn mà chúng tôi tạo cho
                        phụ huynh.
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
              'Làm cách nào để giúp con tôi sử dụng Emso một cách khôn ngoan?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Tùy vào độ tuổi của con mình, bạn có thể vào lối tắt
                        quyền riêng tư và cài đặt tài khoản cùng con, rồi đưa ra
                        lựa chọn mà cả hai đều thấy thoải mái. Dù con bạn bao
                        nhiêu tuổi đi nữa, bạn cũng nên đề cập đến việc sử dụng
                        Emso một cách có trách nhiệm trong những cuộc trò chuyện
                        thường xuyên về Internet và công nghệ. Trao đổi về những
                        mong muốn của bạn, về cách con bạn cư xử trên mạng và
                        giúp con hiểu điều gì là an toàn. Phải đảm bảo con bạn
                        hiểu rõ những ví dụ cơ bản sau đây về an toàn trên
                        Internet:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Không bao giờ chia sẻ mật khẩu.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Cân nhắc trước khi đăng.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: (
                          <Typography>
                            Chỉ chấp nhận lời mời kết bạn từ những người mà bạn
                            thực sự biết.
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
                            Báo cáo mọi nội dung có vẻ khả nghi.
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
            title_child: 'Làm cách nào để gỡ ảnh có mặt con tôi khỏi Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu ảnh hoặc video vi phạm Điều khoản dịch vụ hoặc Tiêu
                        chuẩn cộng đồng, bạn hãy tìm hiểu cách báo cáo ảnh/video
                        đó cho chúng tôi.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu bạn cho rằng ảnh vi phạm quyền riêng tư của con
                        mình, hãy xem lại thông tin của chúng tôi về trường hợp
                        vi phạm quyền riêng tư về hình ảnh.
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
              'Báo cáo ảnh hoặc video vi phạm quyền riêng tư của con bạn',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu con bạn dưới 13 tuổi: Nếu bạn muốn yêu cầu xóa hình
                        ảnh của con, hãy gửi báo cáo khiếu nại cho chúng tôi
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Nếu con bạn từ 13 đến 17 tuổi: Mặc dù chúng tôi hiểu cảm
                        giác lo lắng của bạn khi làm cha mẹ nhưng rất tiếc,
                        chúng tôi không thể hành động thay mặt cho bé nếu con
                        bạn trên 13 tuổi, trừ khi bé không đủ năng lực thể chất
                        hoặc tinh thần để tự báo cáo vấn đề này với chúng tôi.
                        Bạn nên nói chuyện với con mình về vấn đề này và hỗ trợ
                        bé tự gửi yêu cầu gỡ nội dung này. Bạn có thể tìm hiểu
                        thêm về cách giữ an toàn cho con trên Emso bằng cách
                        truy cập Trung tâm an toàn của chúng tôi.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '6',
            title_child: 'Tại sao hình ảnh tôi đã đăng về con mình bị gỡ?',

            item_textBold: [
              {
                id: '1',
                text_bold: 'Nhóm công khai',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Chúng tôi hiểu và trân trọng việc nhiều bậc phụ huynh
                        chia sẻ ảnh của con mình trên Emso với ý định tốt đẹp.
                        Tuy nhiên, ảnh khỏa thân có thể bị gỡ nếu không tuân thủ
                        Tiêu chuẩn cộng đồng của chúng tôi. Các tiêu chuẩn này
                        giữ cho Emso một môi trường an toàn và thân thiện với
                        mọi người.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý rằng chúng tôi cũng có thể gỡ những loại hình ảnh
                        này để tránh trường hợp người khác sử dụng lại theo các
                        cách không phù hợp.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '7',
            title_child: 'Trẻ vị thành niên và việc gắn thẻ trên Emso.',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bất kỳ ai có thể nhìn thấy bài viết đều thêm được thẻ
                        vào bài viết đó. Khi ai đó được gắn thẻ trong một bài
                        viết, đối tượng của bài viết này có thể mở rộng để bao
                        gồm bạn bè của họ. Trẻ vị thành niên và người lớn có thể
                        sử dụng công cụ Xem lại thẻ để phê duyệt thẻ mà mọi
                        người thêm vào bài viết trên Emso của họ trước khi bài
                        viết đó xuất hiện. Theo mặc định, tính năng này sẽ bật
                        đối với trẻ vị thành niên.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Trẻ vị thành niên và người lớn cũng có thể bật tính năng
                        Xem lại dòng thời gian để xem lại bài viết họ được gắn
                        thẻ trước khi bài viết đó xuất hiện trên dòng thời gian
                        của họ. Nếu trẻ vị thành niên hoặc bất kỳ ai khác được
                        gắn thẻ trong nội dung nào đó mà họ không thích, họ có
                        thể gỡ thẻ này hoặc yêu cầu người đó gỡ bài viết này
                        xuống.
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
    id: 'page_in_group',
    title: 'Nhóm',
    title_helper: 'Trang trong nhóm',
    list_item: [
      {
        id: 'page_in_group',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Tham gia với tư cách Trang',
        item_child: [
          {
            id: '1',
            title_child: 'Trang có vai trò gì trong nhóm?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang có thể là quản trị viên hoặc thành viên của một
                        nhóm nếu nhóm đó cho phép Trang tham gia. Chỉ quản trị
                        viên Trang với Quyền truy cập trên Emso của Trang mới có
                        thể hoạt động dưới tên Trang đó trong nhóm, kể cả ở vai
                        trò quản trị viên hay thành viên nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Hành động bạn thực hiện khi tương tác trong nhóm
                        với tư cách là Trang sẽ được ghi lại trong thông báo hay
                        những nơi tương tự là do Trang thực hiện. Nếu đang tương
                        tác dưới tên Trang, bạn cũng sẽ có thể mời fan của Trang
                        tham gia nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách giới thiệu Trang trên ảnh bìa của nhóm
                        liên kết và về sự khác biệt giữa trang cá nhân, Trang và
                        nhóm trên Emso.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '2',
            title_child: 'Làm cách nào để tham gia nhóm Emso?',
            box_child: (
              <Typography>
                Nếu bạn không thể tham gia nhóm với tư cách Trang Emso thì có
                thể là do quản trị viên nhóm đó không cho phép Trang tham gia.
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
                      <Typography sx={{ fontWeight: 600 }}>
                        Cách tham gia nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Từ Bảng tin, nhấp vào Nhóm trong menu bên trái.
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
                            Trong thanh tìm kiếm ở trên cùng, nhập tên nhóm mà
                            bạn đang tìm.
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
                            Chọn nhóm rồi nhấp vào + Tham gia nhóm bên dưới ảnh
                            bìa.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>Nhấp vào Tạo đoạn chat.</Typography>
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
                        Tùy theo cài đặt của nhóm, bạn có thể phải chờ quản trị
                        viên nhóm phê duyệt yêu cầu. Nhóm ẩn sẽ không xuất hiện
                        trong kết quả tìm kiếm nếu bạn không phải là thành viên
                        nhóm. Khi bạn tham gia một nhóm thì thành viên của nhóm
                        đó sẽ thấy bạn là thành viên. Những người không phải là
                        thành viên nhóm cũng có thể nhìn thấy bạn đang là thành
                        viên, tùy theo cấp độ quyền riêng tư của nhóm.
                      </Typography>
                    )
                  },

                  {
                    id: '3',
                    label_child: <Typography>Trang tham gia nhóm</Typography>,
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Có thể có nhiều người đang cùng quản lý Trang. Tùy
                            vào cài đặt của họ, một vài hoặc tất cả những người
                            quản lý Trang có thể xem, tương tác với bài viết và
                            thành viên của nhóm.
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
                            Có thể có nhiều người đang cùng quản lý Trang. Tùy
                            vào cài đặt của họ, một vài hoặc tất cả những người
                            quản lý Trang có thể xem, tương tác với bài viết và
                            thành viên của nhóm.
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
                            Trang không thể nhận được lời mời tham gia nhóm.
                            Trang chỉ có thể yêu cầu tham gia.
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
              'Đăng hoặc tương tác với tư cách Trang trong nhóm Emso',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Thay đổi tư cách tương tác sang Trang của bạn trong nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào <i className="fa-solid fa-caret-down"></i>{' '}
                            ở trên cùng bên phải Emso.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>Chọn Chuyển trang cá nhân.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn Trang của bạn.</Typography>,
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
                        Thay đổi tư cách tương tác sang trang cá nhân của bạn
                        trong nhóm
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nhấp vào ảnh đại diện của Trang ở trên cùng bên phải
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
                          <Typography>Chọn Chuyển trang cá nhân.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Chọn trang cá nhân.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      }
                    ]
                  },

                  {
                    id: '3',
                    label_child: (
                      <Typography sx={{ fontWeight: 600 }}>Lưu ý:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn không nhìn thấy lựa chọn nhắn tin cho ai đó
                            từ bình luận về bài viết của mình, nguyên nhân có
                            thể là quản trị viên không cho phép Trang trả lời
                            riêng trong nhóm của họ, tính năng này không dùng
                            được trong nhóm đó hoặc bình luận được đăng hơn 7
                            ngày trước.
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
                            Khi bạn tương tác với tư cách Trang trong nhóm mình
                            tham gia, hoạt động tương tác đó sẽ xuất hiện dưới
                            dạng hoạt động của Trang ở những nơi như thông báo
                            của mọi người.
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
                      <Typography>Tìm hiểu cách thực hiện:</Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Chia sẻ bài viết trên Trang trong nhóm.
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
                            Mời fan của Trang tham gia nhóm.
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
              'Làm cách nào để quản lý ai được hoạt động dưới tên Trang của tôi trong nhóm?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang có thể là quản trị viên hoặc thành viên của một
                        nhóm nếu nhóm đó cho phép Trang tham gia. Chỉ quản trị
                        viên với Quyền truy cập trên Emso của Trang mới có thể
                        hoạt động dưới tên Trang đó trong nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách cho phép quản trị viên Trang hoạt động dưới tên
                        Trang của bạn trong nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Đăng nhập vào Emso, rồi nhấp vào ảnh đại diện của
                            bạn ở trên cùng bên phải.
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
                            Nhấp vào Xem tất cả trang cá nhân, rồi chọn Trang mà
                            bạn muốn chuyển sang.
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
                            Nhấp vào ảnh đại diện của Trang ở trên cùng bên phải
                            Emso, rồi chọn Xem Trang của bạn.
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
                            <i className="fa-solid fa-screwdriver-wrench"></i> ở
                            bên dưới ảnh bìa để truy cập Công cụ quản trị.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '5',
                        textChild: (
                          <Typography>Chọn Quyền truy cập Trang.</Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '6',
                        textChild: (
                          <Typography>
                            Bên cạnh Người có quyền truy cập trên Emso, nhấp vào
                            Thêm mới, rồi chọn Tiếp.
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
                            Nhập tên hoặc địa chỉ email của người bạn muốn cấp
                            quyền truy cập, rồi nhấp vào trang cá nhân của họ.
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
                            Nhấp vào Cấp quyền truy cập. Nhập lại mật khẩu trang
                            cá nhân Emso của bạn nếu được nhắc, rồi nhấp vào Xác
                            nhận.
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
            id: '5',
            title_child:
              'Làm cách nào để chia sẻ bài viết từ nhóm Emso lên Trang?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ bài viết từ một nhóm công khai lên Trang
                        của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn chưa chuyển tài khoản sang tư cách Trang,
                            hãy nhấp vào{' '}
                            <i className="fa-solid fa-caret-down"></i> ở trên
                            cùng bên phải Emso, nhấp vào Chuyển trang cá nhân và
                            chọn Trang của mình.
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
                            Nhấp vào Chia sẻ ở bên dưới bài viết nhóm mà bạn
                            muốn chia sẻ và chọn Chia sẻ ngay (Công khai).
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
            id: '6',
            title_child:
              'Làm cách nào để chia sẻ bài viết từ Trang Emso lên nhóm?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Cách chia sẻ bài viết từ Trang lên nhóm của bạn:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn chưa chuyển tài khoản sang tư cách Trang,
                            hãy nhấp vào{' '}
                            <i className="fa-solid fa-caret-down"></i> ở trên
                            cùng bên phải Emso, nhấp vào Chuyển trang cá nhân và
                            chọn Trang của mình.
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
                            Nhấp vào ảnh đại diện của Trang ở trên cùng bên phải
                            Emso, rồi nhấp vào Xem Trang của bạn.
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
                            Nhấp vào Chia sẻ ở bên dưới bài viết bạn muốn chia
                            sẻ và chọn Chia sẻ lên nhóm.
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
                            Nhấp vào nhóm mà bạn muốn chia sẻ bài viết, thêm văn
                            bản (không bắt buộc) và nhấp vào Đăng.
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
        id: 'page_in_group1',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý với tư cách Trang',
        item_child: [
          {
            id: '7',
            title_child:
              'Làm cách nào để tạo nhóm Emso mà Trang của tôi là quản trị viên trong đó?',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu là quản trị viên Trang, bạn có thể tạo nhóm mới với
                        Trang của mình là quản trị viên. Nếu là quản trị viên
                        của một nhóm hiện có, bạn cũng có thể thêm Trang của
                        mình làm quản trị viên.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách tạo nhóm với Trang của bạn là quản trị viên:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trên Bảng feed, bạn hãy nhấp vào Trang trong menu
                            bên trái và chọn Trang của mình.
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
                            Nhấp vào Nhóm bên dưới ảnh bìa. Nếu không thấy mục
                            Nhóm, bạn hãy nhấp vào Thêm rồi chọn Chỉnh sửa tab
                            và nhấp vào{' '}
                            <i className="fa-regular fa-toggle-on"></i> bên cạnh
                            Nhóm. Sau đó, quay lại Trang và nhấp vào Thêm, rồi
                            chọn Nhóm.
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
                            Nhấp vào Tạo nhóm liên kết và điền vào các phần trên
                            màn hình cho nhóm của bạn.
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
                      }
                    ]
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Trang của bạn có thể làm quản trị viên cho tối đa 200
                        nhóm. Những nhóm này sẽ được liệt kê trên Trang của bạn.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách làm nổi bật Trang của bạn trên ảnh bìa của
                        nhóm liên kết.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Lưu ý: Bạn không thể liên kết nhóm với Trang có giới hạn
                        độ tuổi.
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
              'Làm cách nào để trở thành quản trị viên nhóm với tư cách Trang Emso?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Sau khi Trang của bạn tham gia nhóm, bất kỳ quản trị
                        viên nào của nhóm đó đều có thể chỉ định Trang làm quản
                        trị viên nhóm. Bạn có thể chỉ định Trang làm quản trị
                        viên nếu bạn là quản trị viên nhóm.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách chỉ định Trang làm quản trị viên cho nhóm mà bạn
                        quản trị:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn chưa chuyển tài khoản sang tư cách trang cá
                            nhân, hãy nhấp vào ảnh đại diện của Trang ở trên
                            cùng bên phải Emso, nhấp vào Chuyển trang cá nhân và
                            chọn trang cá nhân của mình.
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
                            Trên Bảng feed, nhấp vào Nhóm ở menu bên trái và
                            chọn nhóm do bạn quản trị mà có Trang của bạn là
                            thành viên.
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
                            Nhấp vào Thành viên bên dưới ảnh bìa của nhóm.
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
                            cạnh Trang mà bạn muốn đặt làm quản trị viên và chọn
                            Chỉ định làm quản trị viên, rồi nhấp vào Gửi lời
                            mời.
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
            id: '9',
            title_child:
              'Làm cách nào để kết nối Trang với nhóm đều do tôi quản trị?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể kết nối Trang bằng cách mời Trang tham gia
                        nhóm, sau đó mời Trang trở thành quản trị viên nhóm. Lưu
                        ý rằng bạn có thể phải thay đổi phần cài đặt nhóm thì
                        Trang mới tham gia nhóm được.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Sau khi Trang trở thành quản trị viên nhóm, bạn có thể
                        giới thiệu Trang trên ảnh bìa của nhóm.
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
            id: '11',
            title_child:
              'Làm cách nào để mời fan và người theo dõi Trang tham gia nhóm Emso của tôi?',
            item_textBold: [
              {
                id: '1',
                text_bold: 'Trang truyền thống',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu có Trang đã xác minh được liên kết với một nhóm, bạn
                        có thể mời fan của Trang này tham gia nhóm liên kết đó.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách mời fan của Trang tham gia nhóm:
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
                            Bên phải + Mời, nhấp vào{' '}
                            <i className="fa-solid fa-caret-down"></i> rồi chọn
                            Trang của bạn. Nếu không thấy{' '}
                            <i className="fa-solid fa-caret-down"></i>, hãy đảm
                            bảo Trang đã liên kết với nhóm của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấp vào + Mời.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhập tên những fan của Trang mà bạn muốn mời vào
                            nhóm liên kết, rồi nhấp vào Gửi lời mời. Bạn có thể
                            mời theo cách thủ công tối đa 1.000 người liên hệ
                            mỗi tuần.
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
                            Để bật tính năng tự động gửi lời mời tham gia nhóm
                            đến fan đã tương tác gần đây với Trang, hãy nhấp vào{' '}
                            <i className="fa-regular fa-toggle-off"></i> bên
                            cạnh Lời mời tự động, rồi nhấp vào Xác nhận.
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
                        Bạn chỉ có thể bật tính năng lời mời tự động cho một
                        nhóm liên kết tại một thời điểm. Khi đã xác nhận nhóm mà
                        mình muốn bật tính năng lời mời tự động, bạn sẽ không
                        thể thay đổi quyết định này trong 7 ngày. Mọi người sẽ
                        nhận được lời mời tự động nếu họ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Theo dõi Trang</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Đồng thời gần đây họ đã tương tác với Trang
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
                            Và chưa từng được mời tham gia nhóm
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
                        Lưu ý: Nếu trước đây bạn đã mời ai đó thì sẽ không thể
                        mời họ lần nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách truy cập mã QR của nhóm để giúp mọi người
                        tìm thấy nhóm.
                      </Typography>
                    )
                  }
                ]
              },
              {
                id: '2',
                text_bold: 'Trải nghiệm Trang mới',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Bạn có thể mời người theo dõi Trang của bạn tham gia
                        nhóm mà Trang đó làm quản trị viên.
                      </Typography>
                    )
                  },

                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Cách mời người theo dõi Trang tham gia nhóm:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu bạn chưa chuyển tài khoản sang tư cách Trang,
                            hãy nhấp vào{' '}
                            <i className="fa-solid fa-caret-down"></i> ở trên
                            cùng bên phải Emso, nhấp vào Chuyển trang cá nhân và
                            chọn Trang của mình.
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
                            Truy cập emso.com/groups và chọn nhóm của bạn.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '3',
                        textChild: <Typography>Nhấp vào Mời.</Typography>,
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: (
                          <Typography>
                            Nhập tên của người theo dõi Trang mà bạn muốn mời
                            vào nhóm, nhấp vào tên của họ, rồi nhấp vào Gửi lời
                            mời. Bạn có thể mời theo cách thủ công tối đa 1.000
                            người liên hệ mỗi tuần.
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
                            Để bật tính năng tự động gửi lời mời tham gia nhóm
                            đến người theo dõi đã tương tác gần đây với Trang,
                            hãy nhấp vào{' '}
                            <i className="fa-regular fa-toggle-off"></i> bên
                            cạnh Lời mời tự động, rồi nhấp vào Xác nhận.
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
                        Bạn chỉ có thể bật tính năng lời mời tự động cho một
                        nhóm liên kết tại một thời điểm. Khi đã xác nhận nhóm mà
                        mình muốn bật tính năng lời mời tự động, bạn sẽ không
                        thể thay đổi quyết định này trong 7 ngày. Mọi người sẽ
                        nhận được lời mời tự động nếu họ:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: <Typography>Theo dõi Trang</Typography>,
                        styleList: {
                          listStyleType: 'disc'
                        }
                      },
                      {
                        id: '2',
                        textChild: (
                          <Typography>
                            Đồng thời gần đây họ đã tương tác với Trang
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
                            Và chưa từng được mời tham gia nhóm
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
                        Lưu ý: Nếu trước đây bạn đã mời ai đó thì sẽ không thể
                        mời họ lần nữa.
                      </Typography>
                    )
                  },
                  {
                    id: '5',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách truy cập mã QR của nhóm để giúp mọi người
                        tìm thấy nhóm.
                      </Typography>
                    )
                  }
                ]
              }
            ]
          },
          {
            id: '12',
            title_child:
              'Nếu Trang Emso của tôi bị xóa, điều gì sẽ xảy ra với các nhóm mà Trang đó làm quản trị viên?',

            item_textBold: [
              {
                id: '2',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Nếu rời khỏi nhóm hoặc bị xóa, Trang của bạn sẽ không
                        còn làm quản trị viên của nhóm đó nữa. Nội dung của nhóm
                        sẽ được lưu giữ nhưng:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Nếu có quản trị viên khác trong nhóm thì sẽ không có
                            gì thay đổi.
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
                            Nếu không có quản trị viên khác trong nhóm, bất kỳ
                            thành viên nào cũng có thể xác nhận vai trò quản trị
                            viên.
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
        id: 'page_in_group2',
        title_child: [
          {
            id: '1',
            child_text: <Typography></Typography>
          }
        ],
        title_item: 'Quản lý Trang trong nhóm',
        item_child: [
          {
            id: '13',
            title_child: 'Trang có vai trò gì trong nhóm?',

            item_textBold: [
              {
                id: '1',
                text_bold: '',
                text_child: [
                  {
                    id: '1',
                    label_child: (
                      <Typography>
                        Trang có thể là quản trị viên hoặc thành viên của một
                        nhóm nếu nhóm đó cho phép Trang tham gia. Chỉ quản trị
                        viên Trang với Quyền truy cập trên Emso của Trang mới có
                        thể hoạt động dưới tên Trang đó trong nhóm, kể cả ở vai
                        trò quản trị viên hay thành viên nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography>
                        Lưu ý: Hành động bạn thực hiện khi tương tác trong nhóm
                        với tư cách là Trang sẽ được ghi lại trong thông báo hay
                        những nơi tương tự là do Trang thực hiện. Nếu đang tương
                        tác dưới tên Trang, bạn cũng sẽ có thể mời fan của Trang
                        tham gia nhóm.
                      </Typography>
                    )
                  },
                  {
                    id: '3',
                    label_child: (
                      <Typography>
                        Tìm hiểu cách giới thiệu Trang trên ảnh bìa của nhóm
                        liên kết và về sự khác biệt giữa trang cá nhân, Trang và
                        nhóm trên Emso.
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
              'Làm cách nào để chấp nhận hoặc không chấp nhận Trang tham gia nhóm Emso của tôi?',
            box_child: (
              <Typography>
                Chỉ quản trị viên nhóm mới có thể cho phép hoặc không cho phép
                Trang yêu cầu tư cách thành viên.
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
                        Cách thay đổi cài đặt yêu cầu tư cách thành viên của
                        nhóm:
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
                            Cuộn xuống Quản lý thành viên và nhấp vào bên cạnh
                            Ai có thể tham gia nhóm.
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
                            Nhấp vào Trang cá nhân và Trang hoặc Chỉ trang cá
                            nhân, rồi nhấp vào Lưu.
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
                        Lưu ý rằng Trang đã tham gia trong nhóm sẽ vẫn nằm trong
                        nhóm. Bạn có thể quản lý tư cách thành viên nhóm bất cứ
                        lúc nào.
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
              'Quản lý xem Trang có thể trả lời riêng bình luận trong nhóm Emso do bạn quản lý không',
            box_child: (
              <Typography>
                Hiện tại, chỉ một số nhóm công khai và Trang dùng được tính năng
                này, còn nhóm riêng tư thì không.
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
                        Quản trị viên nhóm Emso có thể chọn xem Trang Emso có
                        trả lời riêng được bình luận về bài viết của họ thông
                        qua Emso chat hay không. Ví dụ: Nếu Trang của nhà hàng
                        đăng bài viết trong nhóm của khu vực và nhóm đó cho phép
                        Trang trả lời riêng, Trang này có thể nhắn tin cho bất
                        kỳ ai bình luận về bài viết đó.
                      </Typography>
                    )
                  },
                  {
                    id: '2',
                    label_child: (
                      <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                        Cho phép hoặc không cho phép Trang trả lời riêng trong
                        nhóm do bạn quản lý
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Trong nhóm, nhấp vào Cài đặt nhóm ở menu bên trái.
                            Bạn có thể phải nhấp vào Quản lý trước.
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
                            Cuộn xuống phần Quản lý cuộc thảo luận.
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
                            Nhấp vào edit bên cạnh Trả lời riêng.
                          </Typography>
                        ),
                        styleList: {
                          listStyleType: 'decimal'
                        }
                      },
                      {
                        id: '4',
                        textChild: <Typography>Chọn Bật hoặc Tắt.</Typography>,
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
                        Nếu bạn không nhìn thấy phần cài đặt nói trên, nguyên
                        nhân có thể là nhóm của bạn không dùng được tính năng
                        này.
                      </Typography>
                    )
                  },
                  {
                    id: '4',
                    label_child: (
                      <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
                        Lưu ý rằng ngay cả khi quản trị viên cho phép Trang trả
                        lời riêng:
                      </Typography>
                    ),
                    item_textChild: [
                      {
                        id: '1',
                        textChild: (
                          <Typography>
                            Mọi người trong nhóm vẫn có thể chặn tin nhắn của
                            Trang hoặc báo cáo cuộc trò chuyện.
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
                            Trang chỉ có thể trả lời riêng các bình luận đăng
                            trong vòng 7 ngày gần nhất.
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
                            Trang không thể trả lời riêng Trang khác.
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
                            Quản trị viên có thể tắt tính năng cho Trang trả lời
                            riêng bất kỳ lúc nào.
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
                            Một số Trang có thể không dùng được tính năng này.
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
            id: '16',
            title_child:
              'Sự khác biệt giữa Trang cá nhân, Trang và Nhóm trên Emso',
            item_title: [
              {
                id: '1',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trang cá nhân
                  </Typography>
                )
              },
              {
                id: '2',
                text: (
                  <Typography>
                    <strong>Trang cá nhân</strong> là nơi trên Emso để bạn có
                    thể chia sẻ thông tin về chính mình như sở thích, ảnh,
                    video, tỉnh/thành phố hiện tại và quê quán.
                  </Typography>
                )
              },
              {
                id: '3',
                text: (
                  <Typography>
                    Người sáng tạo nội dung cũng có thể kết nối với fan bằng
                    cách <Link>bật chế độ chuyên nghiệp</Link> trên trang cá
                    nhân. Khi người sáng tạo nội dung{' '}
                    <Link>bật chế độ chuyên nghiệp</Link>, bất kỳ ai cũng có thể
                    theo dõi trang cá nhân của người sáng tạo nội dung đó và xem
                    nội dung công khai của họ trong Bảng feed của mình. Nếu là
                    người sáng tạo nội dung đang bật chế độ chuyên nghiệp trên
                    trang cá nhân, bạn vẫn chia sẻ được thông tin và bài viết
                    với chỉ bạn bè hoặc với đối tượng công khai. Để xem trang cá
                    nhân của bạn, hãy nhấp hoặc nhấn vào tên hoặc ảnh đại diện
                    của bạn ở đầu Emso.
                  </Typography>
                )
              },
              {
                id: '4',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Trang
                  </Typography>
                )
              },
              {
                id: '5',
                text: (
                  <Typography>
                    Bạn phải có trang cá nhân thì mới có thể{' '}
                    <Link>tạo Trang</Link> hoặc hỗ trợ quản lý Trang. Trang là
                    nơi trên Emso để các nghệ sĩ, người của công chúng, doanh
                    nghiệp, thương hiệu, tổ chức và tổ chức phi lợi nhuận kết
                    nối với fan hoặc khách hàng của họ. Khi một người nào đó
                    thích hoặc theo dõi <Link>Trang</Link> trên Emso, họ có thể
                    bắt đầu nhìn thấy thông tin mới của Trang đó trong Bảng tin.
                  </Typography>
                )
              },
              {
                id: '6',
                text: (
                  <Typography>
                    Để xem ví dụ về Trang, hãy xem ảnh chụp màn hình bên dưới.
                  </Typography>
                )
              },
              {
                id: '7',
                text: (
                  <img src="https://scontent.fhan5-11.fna.fbcdn.net/v/t39.8562-6/89128316_203873540729299_3016555608737316864_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=6825c5&_nc_ohc=S1YPpWdf1ucAX8ShYeg&_nc_ht=scontent.fhan5-11.fna&oh=00_AfAM1CGt1_CWc9JdXPk2wtPlygesFDIfRCNRSj-tRefRig&oe=649F330D"></img>
                )
              },
              {
                id: '8',
                text: (
                  <Typography sx={{ fontWeight: 700, fontSize: 20 }}>
                    Nhóm
                  </Typography>
                )
              },
              {
                id: '9',
                text: (
                  <Typography>
                    Bạn phải có trang cá nhân thì mới có thể tạo{' '}
                    <Link>nhóm</Link> hoặc hỗ trợ quản lý nhóm.{' '}
                    <Link>Nhóm</Link> là nơi để chia sẻ về sở thích chung với
                    một số người nhất định. Bạn có thể tạo nhóm về mọi chủ đề -
                    buổi sum họp gia đình, đội chơi thể thao sau giờ làm, câu
                    lạc bộ sách - và{' '}
                    <Link>tùy chỉnh cài đặt quyền riêng tư</Link> của nhóm tùy
                    vào việc bạn muốn ai tham gia và nhìn thấy nhóm. Khi tham
                    gia một nhóm trên Emso, bạn bắt đầu nhìn thấy nội dung của
                    nhóm đó trong Bảng tin.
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
                            Cập nhật ứng dụngemso hoặc Emso Lite. Nếu bạn gặp sự
                            cố khi tải ứng dụng xuống, hãy kiểm tra kết nối
                            Internet. Để có kết quả tốt nhất, hãy kết nối với
                            Wi-Fi trước khi tải xuống.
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
                text_bold: 'Trang truyền thống',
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
