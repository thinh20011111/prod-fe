import { Box, Link, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import advertisement from 'src/assets/images/advertisement.png';
import complain from 'src/assets/images/complain.png';
import courses from 'src/assets/images/courses.png';
import grow from 'src/assets/images/grow.png';
import marketplace from 'src/assets/images/marketplace.png';
import music from 'src/assets/images/music.png';
import recruit from 'src/assets/images/recruit.png';
import rules from 'src/assets/images/rules.png';
import security from 'src/assets/images/security.png';
import standards from 'src/assets/images/standards.png';
import { PATHS } from 'src/constants/paths';
import { getInfoMeReq } from 'src/store/action/userAction';
import { AbuseReport } from './ListItemHelper/ListArrHelper/AbuseReport';
import { AccessibilityHelper } from './ListItemHelper/ListArrHelper/AccessibilityHelper';
import { AccountHack } from './ListItemHelper/ListArrHelper/AccountHack';
import { AddFriend } from './ListItemHelper/ListArrHelper/AddFriend';
import { AdjustSetting } from './ListItemHelper/ListArrHelper/AdjustSetting';
import { AdvertisingOptions } from './ListItemHelper/ListArrHelper/AdvertisingOptions';
import { AppMobile } from './ListItemHelper/ListArrHelper/AppMobile';
import { ChatHelper } from './ListItemHelper/ListArrHelper/ChatHelper';
import { ControlObject } from './ListItemHelper/ListArrHelper/ControlObject';
import { CreateHelper } from './ListItemHelper/ListArrHelper/CreateHelper';
import { DownloadImformation } from './ListItemHelper/ListArrHelper/DownloadImformation';
import { EventHelper } from './ListItemHelper/ListArrHelper/EventHelper';
import { GroupHelper } from './ListItemHelper/ListArrHelper/GroupHelper';
import { HomeHelper } from './ListItemHelper/ListArrHelper/HomeHelper';
import { IntellectualPropertyRights } from './ListItemHelper/ListArrHelper/IntellectualPropertyRights';
import { LoginAndPassword } from './ListItemHelper/ListArrHelper/LoginAndPassword';
import { MaintainAccount } from './ListItemHelper/ListArrHelper/MaintainAccount';
import { MarketPlaceHelper } from './ListItemHelper/ListArrHelper/MarketPlaceHelper';
import { Money } from './ListItemHelper/ListArrHelper/Money';
import { NotificationHelper } from './ListItemHelper/ListArrHelper/NotificationHelper';
import { PageHelper } from './ListItemHelper/ListArrHelper/PageHelper';
import { PersonalPage } from './ListItemHelper/ListArrHelper/PersonalPage';
import { PictureAndVideo } from './ListItemHelper/ListArrHelper/PictureAndVideo';
import { RemoveAccount } from './ListItemHelper/ListArrHelper/RemoveAccount';
import { ReportProblem } from './ListItemHelper/ListArrHelper/ReportProblem';
import { SafeHelper } from './ListItemHelper/ListArrHelper/SafeHelper';
import { ScopeReport } from './ListItemHelper/ListArrHelper/ScopeReport';
import { WatchHelper } from './ListItemHelper/ListArrHelper/WatchHelper';
import { ActionLiveVideo } from './ListItemHelper/ListArrTerms/ActionLiveVideo';
import { ActionSpaceMarket } from './ListItemHelper/ListArrTerms/ActionSpaceMarket';
import { DealGrowsCommunity } from './ListItemHelper/ListArrTerms/DealGrowsCommunity';
import { DealSpaceStudy } from './ListItemHelper/ListArrTerms/DealSpaceStudy';
import { PolicyAdvertise } from './ListItemHelper/ListArrTerms/PolicyAdvertise';
import { PolicyGrowsCommunity } from './ListItemHelper/ListArrTerms/PolicyGrowsCommunity';
import { PolicyPaymentComplain } from './ListItemHelper/ListArrTerms/PolicyPaymentComplain';
import { PolicyRecruit } from './ListItemHelper/ListArrTerms/PolicyRecruit';
import { PolicySecurity } from './ListItemHelper/ListArrTerms/PolicySecurity';
import { PolicySpaceMusic } from './ListItemHelper/ListArrTerms/PolicySpaceMusic';
import { PolicySpaceStudy } from './ListItemHelper/ListArrTerms/PolicySpaceStudy';
import { ReportComplain } from './ListItemHelper/ListArrTerms/ReportComplain';
import { StandardCommunity } from './ListItemHelper/ListArrTerms/StandardCommunity';
import { TermsService } from './ListItemHelper/ListArrTerms/TermsService';
import { ToolRecruit } from './ListItemHelper/ListArrTerms/ToolRecruit';
import ListHelper from './ListItemHelper/ListHelpers';
import ListItemHelpers from './ListItemHelper/ListItemHelpers';
import ListItemTerms from './ListItemHelper/ListItemTerms';
import ListTerms from './ListItemHelper/ListTerms';
import FileViewer from 'react-file-viewer';

const HelperCenter = () => {
  const history = useHistory();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const token: any = localStorage.getItem('token');

  React.useEffect(() => {
    if (token) {
      dispatch(getInfoMeReq());
    } else {
      localStorage.setItem('darkThemeUser', 'light');
    }
  }, []);

  const label = { inputProps: { 'aria-label': 'Switch demo' } };
  const listHelpers = [
    {
      id: 'personal_page',
      title: 'Trang cá nhân của bạn',
      banner:
        'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/image_2023_11_22T10_17_55_019Z.png',
      subText: [
        {
          id: 'text_one',
          label: (
            <Typography>
              <Link
                href={`/user/${meInfo.id ?? meInfo.username}`}
                underline="hover"
              >
                Trang cá nhân
              </Link>{' '}
              nói lên con người bạn.Bạn có thể chọn
              <Link href="#" underline="hover">
                {' '}
                nội dung muốn chia sẻ
              </Link>
              ,chẳng hạn như sở thích, ảnh và thông tin cá nhân như quê quán và
              đối tượng được chia sẻ. Bạn có thể xem bài viết của riêng mình và
              bài viết có gắn thẻ bạn.
            </Typography>
          )
        },
        {
          id: 'text_two',
          label: (
            <Typography>
              {' '}
              Khi bạn muốn thêm bạn bè trên Emso,hãy lưu ý:
            </Typography>
          ),
          subLabel: [
            {
              id: 'sbl_1',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_2',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_3',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_4',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            }
          ]
        },
        {
          id: 'text_three',
          label_bold: 'Tìm hiểu thêm',
          subLabel: [
            {
              id: 'sbl_1',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            },

            {
              id: 'sbl_2',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_3',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_4',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            }
          ]
        }
      ],
      subTitle: [
        {
          id: 'title_one',
          sb_title: 'Ảnh 360'
        },
        {
          id: 'title_two',
          sb_title:
            'Tôi có thể biết ai đang xem trang cá nhân Emso của mình không?'
        },
        {
          id: 'title_three',
          sb_title: 'Khóa bảo vệ trang cá nhân Emso'
        },
        {
          id: 'title_for',
          sb_title: 'Ảnh '
        }
      ],
      subCard: [
        {
          id: 'card_one',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        },
        {
          id: 'card_two',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        },
        {
          id: 'card_three',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        }
      ],
      boxHelper: (
        <Typography>
          Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ giúp
          về ứng dụng Emso Chat, hãy truy cập{' '}
          <Link href="#" underline="hover">
            Trung tâm trợ giúp Emso Chat{' '}
          </Link>
          . Bạn cũng có thể{' '}
          <Link sx={{ cursor: 'pointer' }}>
            tìm hiểu cách cài đặt ứng dụng Emso Chat.
          </Link>
        </Typography>
      )
    },
    {
      id: 'interested',
      title: 'Thêm bạn bè',
      banner:
        'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/image_2023_11_22T10_17_55_018Z.png',
      subText: [
        {
          id: 'text_one',
          label: (
            <Typography>
              Tính năng kết bạn trên Emso sẽ kết nối bạn với những người mà bạn
              quan tâm. Khi bạn thêm một người nào đó làm bạn bè, bạn và họ có
              thể thấy hoạt động của nhau trong Bảng tin, Tin và Ảnh.
            </Typography>
          )
        },
        {
          id: 'text_two',
          label: (
            <Typography>
              {' '}
              Khi bạn muốn thêm bạn bè trên Emso,hãy lưu ý:
            </Typography>
          ),
          subLabel: [
            {
              id: 'sbl_1',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_2',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_3',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_4',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            }
          ]
        },
        {
          id: 'text_three',
          label_bold: 'Tìm hiểu thêm',
          subLabel: [
            {
              id: 'sbl_1',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            },

            {
              id: 'sbl_2',
              sb_label: (
                <Typography>
                  Bạn nên gửi lời mời kết bạn đến những người mà mình biết và
                  tin cậy.<Link sx={{ cursor: 'pointer' }}>Thêm bạn bè</Link>{' '}
                  bằng cách tìm kiếm họ hoặc thêm trực tiếp từ{' '}
                  <Link sx={{ cursor: 'pointer' }}>
                    Những người bạn có thể biết
                  </Link>{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_3',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            },
            {
              id: 'sbl_4',
              sb_label: (
                <Typography>
                  <Link sx={{ cursor: 'pointer' }}> Công cụ gây quỹ </Link> dành
                  cho tổ chức từ thiện{' '}
                </Typography>
              )
            }
          ]
        }
      ],
      subTitle: [
        {
          id: 'title_one',
          sb_title: 'Ảnh 360'
        },
        {
          id: 'title_two',
          sb_title:
            'Tôi có thể biết ai đang xem trang cá nhân Emso của mình không?'
        },
        {
          id: 'title_three',
          sb_title: 'Khóa bảo vệ trang cá nhân Emso'
        },
        {
          id: 'title_for',
          sb_title: 'Ảnh '
        }
      ],
      subCard: [
        {
          id: 'card_one',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        },
        {
          id: 'card_two',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        },
        {
          id: 'card_three',
          icon: 'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/images/helper/desktop_app_mobile.png',
          title_card: 'Trang chủ của bạn',
          sub_card:
            'Tìm hiểu cách hoạt động của Bảng tin, kiểm soát nội dung bạn thấy trong Bảng tin và bày tỏ cảm xúc về bài viết.'
        }
      ],
      boxHelper: (
        <Typography>
          Bài viết này đề cập việc sử dụng tin nhắn trên Emso. Để được trợ giúp
          về ứng dụng Emso Chat, hãy truy cập{' '}
          <Link href="#" underline="hover">
            Trung tâm trợ giúp Emso Chat{' '}
          </Link>
          . Bạn cũng có thể{' '}
          <Link sx={{ cursor: 'pointer' }}>
            tìm hiểu cách cài đặt ứng dụng Emso Chat.
          </Link>
        </Typography>
      )
    }
  ];
  const listTerms = [
    {
      id: 'terms_policy',
      title_terms: 'Điều khoản và chính sách',
      title_content_terms: 'Tất cả mọi thứ bạn cần biết, tất cả ở một nơi.',
      title_des_terms: 'Chúng ta làm việc như thế nào',
      list_summary_content: [
        {
          id: 'card_term_one',
          img: security,
          title_content: 'Điều khoản dịch vụ',
          link_to: '/terms_item/terms_service?helpref=hc_enav',
          content_box: (
            <p>
              Bao gồm những điều khoản dịch vụ trên nền tảng mạng xã hội EMSO
              Mạng xã hội vì người Việt, sẽ giúp các bạn nắm bắt những quy định
              của nền tảng
            </p>
          )
        },
        {
          id: 'card_term_two',
          img: rules,
          title_content: 'Chính sách riêng tư và tiêu chuẩn bảo mật',
          link_to: '/terms_item/policy_security?helpref=hc_enav',
          content_box: (
            <p>
              Chính sách riêng tư và Tiêu chuẩn bảo mật sẽ giúp bạn cùng chúng
              tôi chung tay xây dựng nên một mạng xã hội An toàn – Sáng tạo –
              Đậm đà bản sắc dân tộc
            </p>
          )
        },
        {
          id: 'card_term_three',
          img: standards,
          title_content: 'Tiêu chuẩn cộng đồng',
          link_to: '/terms_item/standard_community?helpref=hc_enav',
          content_box: (
            <p>
              Là nhưng tiêu chuẩn chung nhất, nhằm đảm bảo bạn có không gian
              chung tốt đẹp. Hãy cùng chúng tôi tuân thủ tiêu chuẩn cộng đồng
              trên nền tảng bạn nhé
            </p>
          )
        },
        {
          id: 'card_term_four',
          img: advertisement,
          title_content: 'Chính sách quảng cáo',
          link_to: '/terms_item/policy_advertise?helpref=hc_enav',
          content_box: (
            <p>
              Là nơi cập nhật những chính sách quảng cáo mới nhất, giúp bạn có
              những chiến lược quảng cáo hiệu quả và tiết kiệm.
            </p>
          )
        },
        {
          id: 'card_term_five',
          img: complain,
          title_content: 'Báo cáo khiếu nại',
          link_to: '/terms_item/report_complain?helpref=hc_enav',
          content_box: (
            <p>
              Hãy giúp chúng tôi xây dựng nên Mạng xã hội Vì người Việt bằng các
              gửi những báo cáo thông tin xấu độc, gửi cho chúng tôi những báo
              cáo Lỗi nếu có bạn nhé
            </p>
          )
        }
      ]
    },
    {
      id: 'terms_policy_private',
      title_terms: 'Điều khoản và chính sách riêng',
      title_content_terms: 'Tất cả mọi thứ bạn cần biết, tất cả ở một nơi.',
      title_des_terms: 'Chúng ta làm việc như thế nào',
      list_summary_content: [
        {
          id: 'card_term_one',
          img: recruit,
          title_content: 'KHÔNG GIAN TUYỂN DỤNG',
          link_to: '/terms_item/policy_emso_recruit?helpref=hc_enav',
          content_box: (
            <p>
              Với sứ mệnh Kết nối cơ hội việc làm cho người Việt, chúng tôi tin
              tưởng Không gian tuyển dụng trên Mạng xã hội EMSO sẽ là nơi người
              Việt chúng ta Khởi đầu sự nghiệp – Mở cửa tương lai.
            </p>
          )
        },
        {
          id: 'card_term_two',
          img: grow,
          title_content: 'KHÔNG GIAN GỌI VỐN',
          link_to: '/terms_item/policy_grows_community?helpref=hc_enav',
          content_box: (
            <p>
              Với sứ mệnh Chắp cánh giấc mơ doanh nghiệp Việt, chúng tôi tin
              tưởng cộng đồng Doanh nghiệp, Startup sẽ Kiên định niềm tin – Nắm
              bắt cơ hội và chinh phục được cộng đồng, chinh phục được những nhà
              đầu tư khó tính nhằm có thêm nguồn lực tài chính, kiến tạo nên
              những Doanh nghiệp vĩ đại.
            </p>
          )
        },
        {
          id: 'card_term_three',
          img: music,
          title_content: 'KHÔNG GIAN ÂM NHẠC',
          link_to: '/terms_item/use_space_music?helpref=hc_enav',
          content_box: (
            <p>
              Với sứ mệnh trở thành Bệ phóng cho Nghệ sĩ và Âm nhạc Việt, chúng
              tôi tin tưởng Không gian Âm nhạc sẽ Khơi dòng sáng tạo – Chắp cánh
              ước mơ, sẽ giúp thu hẹp khoảng cách giữa công chúng với thần tượng
              của mình.
            </p>
          )
        },
        {
          id: 'card_term_four',
          img: courses,
          title_content: 'KHÔNG GIAN HỌC TẬP',
          link_to: '/terms_item/use_space_study?helpref=hc_enav',
          content_box: (
            <p>
              Chúng tôi tin tưởng Không gian học tập sẽ trở thành Kho tàng tri
              thức cho người Việt. Với sứ mệnh Nâng tầm tri thức – Chinh phục
              tương lai – Chúng tôi tin tưởng sẽ góp phần nhỏ bé vào khát vọng
              chung của dân tộc, đó là cùng nhau kiến tạo nên một xã hội tri
              thức.
            </p>
          )
        },
        {
          id: 'card_term_five',
          img: marketplace,
          title_content: 'KHÔNG GIAN THƯƠNG MẠI',
          link_to: '/terms_item/action_space_market?helpref=hc_enav',
          content_box: (
            <p>
              Chúng tôi cam kết tạo dựng 1 nền tảng Thương mại điện tử với mục
              tiêu Vì lợi ích người tiêu dùng Việt. Là nền tảng thương mại điện
              tử duy nhất đem lại giá trị cho cả người Kinh doanh lẫn người tiêu
              dùng trên nền tảng với chiến lược xuyên suốt, đó là: Hời cho người
              mua – Lợi cho người bán.
            </p>
          )
        }
      ]
    }
  ];

  const listItemHelpers = [
    ...CreateHelper,
    ...PersonalPage,
    ...MarketPlaceHelper,
    ...GroupHelper,
    ...PageHelper,
    ...PictureAndVideo,
    ...ChatHelper,
    ...HomeHelper,
    ...AddFriend,
    ...EventHelper,
    ...AppMobile,
    ...AccessibilityHelper,
    ...LoginAndPassword,
    ...AdjustSetting,
    ...NotificationHelper,
    ...AdvertisingOptions,
    ...DownloadImformation,
    ...RemoveAccount,
    ...ControlObject,
    ...SafeHelper,
    ...MaintainAccount,
    ...AbuseReport,
    ...ReportProblem,
    ...ScopeReport,
    ...AccountHack,
    ...IntellectualPropertyRights,
    ...WatchHelper,
    ...Money
  ];
  const listItemTerms = [
    ...TermsService,
    ...PolicySecurity,
    ...StandardCommunity,
    ...PolicyRecruit,
    ...ToolRecruit,
    ...ReportComplain,
    ...PolicyGrowsCommunity,
    ...DealGrowsCommunity,
    ...PolicySpaceMusic,
    ...PolicySpaceStudy,
    ...DealSpaceStudy,
    ...PolicyPaymentComplain,
    ...ActionSpaceMarket,
    ...PolicyAdvertise,
    ...ActionLiveVideo
  ];
  const renderComponent = () => {
    switch (match.path) {
      case PATHS.HELPER_ITEM:
        return (
          <ListItemHelpers
            listItemHelpers={listItemHelpers.filter(
              item => item.id === match.params.key
            )}
          />
        );
      case PATHS.HElPER_WRAP:
        return (
          <ListTerms
            sx={{
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? '#242526 !important'
                  : '#fff !important'
            }}
            listTerms={listTerms.filter(item => item.id === match.params.key)}
          />
        );
      case PATHS.TERMS_ITEM:
        return (
          <ListItemTerms
            listItemTerms={listItemTerms.filter(
              item => item.id === match.params.key
            )}
          />
        );

      case PATHS.POLICY_DOC:
        return (
          <FileViewer
            fileType="docx"
            filePath="https://s3.hn-1.cloud.cmctelecom.vn/production/sn-web/default/policy/%C4%90IE%CC%82%CC%80U%20KHOA%CC%89N%20VE%CC%82%CC%80%20TICK%20XA%CC%81M.docx"
          />
        );
      default:
        return (
          <ListHelper
            sx={{
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? '#242526 !important'
                  : '#fff !important'
            }}
            listHelpers={listHelpers}
          />
        );
    }
  };

  return (
    <Box
      sx={{
        width: '100%',
        paddingTop: '10px',
        color:
          theme.palette.mode === 'dark' ? '#fff !important' : '#333 !important'
        // backgroundColor:
        //   theme.palette.mode === 'dark' ? 'black !important' : '#fff !important'
      }}
    >
      {renderComponent()}
    </Box>
  );
};

export default HelperCenter;
