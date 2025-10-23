import { Box, Dialog, Grid, TextField, Typography } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import _ from 'lodash';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { createPageBloodDonations } from 'src/apis/socialPages.api';
import imgBloodDonation from 'src/assets/images/ai có thể truyền máu.jpg';
import imgChronicPatient from 'src/assets/images/bệnh mãn tính.jpg';
import imgErythrocytePatient from 'src/assets/images/hồng cầu lưỡi liềm.jpg';
import imgAccidentAndBurnPatient from 'src/assets/images/tai nạn.jpg';
import imgCancerPatient from 'src/assets/images/ung thư.jpg';
import imageLeft from 'src/assets/images/ảnh dưới.jpg';
import imageRight from 'src/assets/images/ảnh trên.jpg';
import Button from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import ListButton from 'src/components/List/ListButton';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { PATHS } from 'src/constants/paths';
import { buttonColor, lineClamp } from 'src/constants/styles';
import {
  getListMyPageReq,
  getPageDetailReq
} from 'src/store/action/socialPageAction';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      margin: '20px 0 !important',
      width: '100%',
      display: 'flex',
      justifyContent: 'center'
    },
    boxLeft: {
      maxWidth: '500px',
      width: '500px',
      borderRadius: '6px',
      overflow: 'hidden',
      backgroundColor: theme.palette.background.primary,
      margin: '0 6px'
    },
    boxRight: {
      maxWidth: '360px',
      width: '360px',
      margin: '0 6px'
    },
    boxRghtChildren: {
      borderRadius: '6px',
      overflow: 'hidden',
      backgroundColor: theme.palette.background.primary
    },
    padding: {
      padding: '20px 16px 0 16px'
    },
    borderBottom: {
      borderBottom:
        theme.palette.mode === 'dark'
          ? '1px solid #3e4042'
          : '1px solid #ced0d4'
    },
    boxButton: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    boxPopup: {
      backgroundColor: 'rgba(0,0,0,0.04)',
      borderRadius: '10px',
      '& .css-wxj5kc-MuiPaper-root-MuiDialog-paper': {
        maxWidth: 'unset'
      }
    },
    boxChildrenPopup: {
      height: '230px',
      maxWidth: '1110px',
      width: '100%',
      backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
      padding: '20px'
    },
    icon: {
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.palette.mode === 'dark' ? '#474849' : '#e4e6eb',
      cursor: 'pointer'
    },
    diaLog: {
      '& .MuiPaper-root': {
        borderRadius: '8px'
      }
    },
    textError: {
      fontSize: '12px !important',
      color: '#ff0000ad',
      lineHeight: '22px'
    }
  })
);
interface PagesAdmin {
  action: any;
  avatar_social: any;
  id: string;
  label: string;
  title: string;
  username: string;
}
const BloodDonationCenter = () => {
  const dispatch = useDispatch();
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();

  const [openPopup, setOpenPopup] = React.useState('');
  const [page, setPage] = React.useState(1);
  const minWidth = useMediaQuery('(min-width:800px)');
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const pageInfo = useSelector((state: any) => state.pageReducer.info) ?? {};
  const hasMore = useSelector((state: any) => state.pageReducer.hasMore);
  const match: any = useRouteMatch();
  const pagesAdmin: PagesAdmin[] = useSelector(
    (state: any) => state.pageReducer.my_pages
  )?.map((el: any) => ({
    id: el.id,
    username: el.username,
    title: el.title,
    avatar_social: el.avatar_media
      ? el.avatar_media
      : {
          ...meInfo.avatar_media,
          frame: null,
          show_url: meInfo?.avatar_static
        },
    action: () => {
      dispatch(getPageDetailReq(el.id));
    },
    label: el.title
  }));
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [createBoold, setCreateBoold] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const matches = minWidth
    ? null
    : {
        flexDirection: 'column',
        alignItems: 'center'
      };

  React.useEffect(() => {
    if (match.path === PATHS.BLOOD_DONATION && pagesAdmin?.length > 0) {
      dispatch(getPageDetailReq(pagesAdmin[0]?.id));
    }
  }, [match.path]);
  const textCssChiidren = {
    fontSize: 13,
    fontWeight: 400,
    cursor: 'text',
    ...lineClamp(5)
  };
  const expandInfoCss = {
    fontSize: 15,
    fontWeight: 600,
    cursor: 'text'
  };
  const minWidthButton = {
    minWidth: '436px'
  };
  const buttonCss = {
    color: '#fff',
    backgroundColor: buttonColor.backgroundColor
  };
  const listQuestion = [
    {
      parent: [
        {
          id: 1,
          title: 'Ai có thể hiến máu?',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children2',
          title: (
            <Typography sx={{ fontSize: 13 }}>
              Một số quốc gia có quy định đặc biệt về hiến máu, nhưng với danh
              sách yêu cầu của{' '}
              <a
                href="https://www.who.int/campaigns/world-blood-donor-day/2019/who-can-give-blood?fbclid=IwAR38o1kIXWMo70-_F3w0VEtXCteIutC6jqRAjSZ_BhZkUp_QcTb0oRrcl6k"
                style={{ color: buttonColor.backgroundColor }}
              >
                Tổ chức Y tế Thế giới (WHO)
              </a>
              , bạn sẽ tìm hiểu được mình có thể hiến máu hay không.
            </Typography>
          ),
          styleTitle: {
            ...textCssChiidren
          },
          expandInfo: '',

          stackButton: [
            {
              label: 'Xem thêm',
              fullWidth: true,
              styleButton: { ...minWidthButton },
              action: () => setOpenPopup('popup1')
            }
          ]
        }
      ]
    },
    {
      parent: [
        {
          id: 2,
          title: 'Nếu tôi không thể hiến máu thì sao?',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children3',
          title:
            'Không phải ai cũng có thể hiến máu và đây cũng không phải là cách duy nhất để giải quyết tình trạng thiếu máu. Tuyên truyền để nâng cao nhận thức cũng là hành động không kém phần quan trọng. Hãy chia sẻ công cụ Hiến máu và cho bạn bè biết tại sao bạn xem trọng nghĩa cử này nhé.',
          styleTitle: {
            ...textCssChiidren
          },
          stackButton: [
            {
              label: 'Kêu gọi mọi người hiến máu',
              fullWidth: true,
              styleButton: { ...minWidthButton }
            }
          ]
        }
      ]
    },
    {
      parent: [
        {
          id: 3,
          title: 'Lập sẵn kế hoạch hiến máu',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children4_1',
          title:
            'Chúng tôi sẽ thông báo cho bạn khi bạn có thể tiếp tục hiến máu',
          expandInfo:
            'Khi đăng ký nhận thông tin mới về việc hiến máu trên Emso, bạn sẽ nhận được thông báo nếu có cơ sở ở gần bạn cần máu. Chúng tôi sẽ thông báo cho bạn không quá 2 tuần 1 lần.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-sharp fa-solid fa-bell"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children4_2',
          title: 'Hiến máu khi bạn thấy thuận tiện',
          expandInfo:
            'Đa số các buổi hiến máu thường kéo dài khoảng 1 giờ. Tùy theo trung tâm hiến máu, bạn có thể gọi điện thoại, đặt lịch hiến máu trên mạng hoặc đặt lời nhắc để đi hiến máu vào giờ làm việc của họ.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i className="fa-solid fa-calendar" style={{ fontSize: 20 }}></i>
          )
        }
      ]
    },
    {
      parent: [
        {
          id: 4,
          title: 'Cách chuẩn bị để hiến máu',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children5_1',
          title: 'Ăn uống lành mạnh trước khi hiến máu',
          expandInfo:
            'Ăn uống lành mạnh, tránh thực phẩm nhiều chất béo như đồ chiên rán hoặc kem. Bổ sung thực phẩm giàu sắt, chẳng hạn như thịt đỏ, cá, thịt gia cầm, đậu, rau bó xôi, ngũ cốc tăng cường chất sắt hoặc nho khô.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-sharp fa-solid fa-bell"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children5_2',
          title: 'Bổ sung nước',
          expandInfo:
            'Uống trên nửa lít nước (hoặc đồ uống khác không chứa cồn) trước buổi hiến máu.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-solid fa-glass-water-droplet"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children5_3',
          title: ' Nghỉ ngơi đầy đủ',
          expandInfo: ' Đảm bảo bạn ngủ ngon giấc trước ngày hiến máu.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: <i className="fa-solid fa-moon" style={{ fontSize: 20 }}></i>
        },
        {
          id: 'children5_4',
          title: '',
          expandInfo: ''
        }
      ]
    },
    {
      parent: [
        {
          id: 5,
          title: 'Những việc sẽ diễn ra khi hiến máu',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children6_0',
          expandInfo:
            'Mỗi trung tâm hiến máu mỗi khác, nhưng đa phần đều thực hiện theo các bước này. Toàn bộ quy trình sẽ diễn ra trong khoảng 1 giờ.',
          expandInfoStyle: {
            ...textCssChiidren
          }
        },
        {
          id: 'children6_1',
          title: ' Đăng ký',
          expandInfo:
            'Khi vào đăng ký, bạn sẽ đăng nhập, xuất trình giấy tờ tùy thân có ảnh rồi đọc một số thông tin bắt buộc.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-duotone fa-address-card"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children6_2',
          title: 'Tóm tắt về bệnh sử',
          expandInfo:
            'Bạn sẽ trả lời một số câu hỏi trên mạng hoặc trong một cuộc phỏng vấn riêng và được khám sức khỏe tổng quát.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i className="fa-solid fa-card-heart" style={{ fontSize: 20 }}></i>
          )
        },
        {
          id: 'children6_3',
          title: 'Tiến hành hiến máu',
          expandInfo:
            'Bạn sẽ ngồi ở tư thế thoải mái trong khi hiến máu. Quá trình này chỉ mất 8-10 phút.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-solid fa-hand-holding-heart"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children6_4',
          title: 'Hãy nghỉ ngơi đôi chút          ',
          expandInfo:
            'Sau khi hiến máu, bạn sẽ được ăn đồ ăn nhẹ và uống nước. Hãy nghỉ ngơi 10-15 phút trước khi tiếp tục làm việc.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-sharp fa-solid fa-apple-whole"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children6_5',
          title: 'Lên kế hoạch cho lần hiến máu tiếp theo          ',
          expandInfo:
            'Emso sẽ thông báo cho bạn khi bạn có thể tiếp tục hiến máu. Trung bình mỗi người có thể hiến máu 3-5 tháng 1 lần.',
          styleTitle: {
            ...expandInfoCss
          },
          expandInfoStyle: {
            ...textCssChiidren
          },
          icon: (
            <i
              className="fa-sharp fa-solid fa-bell"
              style={{ fontSize: 20 }}
            ></i>
          )
        },
        {
          id: 'children6_6',
          title: '',
          expandInfo: ''
        }
      ]
    },
    {
      parent: [
        {
          id: 6,
          title: 'Hoạt động hiến máu có ý nghĩa như thế nào với bệnh nhân',
          accordion: true,
          styleTitle: { ...expandInfoCss, cursor: 'pointer' }
        }
      ],
      children: [
        {
          id: 'children7_1',
          title:
            'Cứ mỗi 2 giây lại ai đó trên thế giới cần truyền máu. Mỗi ngày, người hiến máu có thể cứu giúp bệnh nhân thuộc mọi độ tuổi: người gặp tai nạn, bị bỏng, phẫu thuật tim, ghép tạng và những người đang chiến đấu với ung thư.',
          styleTitle: {
            ...textCssChiidren
          },
          expandInfo: '',
          stackButton: [
            {
              label: 'Bệnh nhân ung thư cần truyền máu',
              icon: (
                <i
                  className="fa-solid fa-heart-pulse"
                  style={{ fontSize: 16 }}
                ></i>
              ),
              fullWidth: true,
              styleButton: { ...minWidthButton },
              action: () => setOpenPopup('popup2')
            },
            {
              label: 'Bệnh nhân mắc hồng cầu lưỡi liềm cần truyền máu',
              icon: (
                <i
                  className="fa-solid fa-card-heart"
                  style={{ fontSize: 16 }}
                ></i>
              ),
              fullWidth: true,
              styleButton: { ...minWidthButton },
              action: () => setOpenPopup('popup3')
            },
            {
              label: 'Bệnh nhân gặp tai nạn và bị bỏng cần truyền máu',
              icon: (
                <i
                  className="fa-solid fa-car-mirrors"
                  style={{ fontSize: 16 }}
                ></i>
              ),
              fullWidth: true,
              styleButton: { ...minWidthButton },
              action: () => setOpenPopup('popup4')
            },
            {
              label: 'Bệnh nhân mắc bệnh mãn tính cần truyền máu',
              icon: (
                <i
                  className="fa-solid fa-notes-medical"
                  style={{ fontSize: 16 }}
                ></i>
              ),
              fullWidth: true,
              styleButton: { ...minWidthButton },
              action: () => setOpenPopup('popup5')
            }
          ]
        }
      ]
    }
  ];

  const ListPopup1 = [
    {
      img: imgBloodDonation,
      title: 'Ai có thể hiến máu?',
      textInfo: (
        <Typography sx={{ fontSize: 17, fontWeight: 400 }}>
          Sau đây là một số yêu cầu cơ bản để hiến máu của{' '}
          <a
            href="https://www.who.int/campaigns/world-blood-donor-day/2019/who-can-give-blood?fbclid=IwAR38o1kIXWMo70-_F3w0VEtXCteIutC6jqRAjSZ_BhZkUp_QcTb0oRrcl6k"
            style={{ color: buttonColor.backgroundColor }}
          >
            Tổ chức Y tế Thế giới (WHO)
          </a>
          . Những yêu cầu này có thể thay đổi tùy từng quốc gia. Trung tâm hiến
          máu tại địa phương có thể giải đáp mọi thắc mắc của bạn.
        </Typography>
      ),
      textInfoTo: 'Nguồn: Tổ chức Y tế Thế giới',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfo: {
        fontSize: 17,
        fontWeight: 400
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      }
    },
    {
      title: 'Độ tuổi',
      textInfoTo:
        'Tại hầu hết mọi quốc gia, người hiến máu phải ở độ tuổi từ 16 - 65.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: (
        <i className="fa-regular fa-user-group" style={{ fontSize: 16 }}></i>
      )
    },
    {
      title: 'Cân nặng',
      textInfoTo:
        'Tại hầu hết mọi quốc gia, bạn cần đạt cân nặng tối thiểu là 110 pound (tức 50 kg) thì mới có thể hiến một đơn vị máu tiêu chuẩn.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: (
        <i
          className="fa-regular fa-scale-unbalanced-flip"
          style={{ fontSize: 16 }}
        ></i>
      )
    },
    {
      title: 'Sức khỏe',
      textInfoTo:
        'Hầu hết những ai có sức khỏe tốt đều có thể hiến máu. Không hiến máu nếu bạn bị cúm, cảm lạnh, đau họng, lở miệng, rối loạn tiêu hóa hoặc các bệnh lây nhiễm khác.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: <i className="fa-solid fa-card-heart" style={{ fontSize: 16 }}></i>
    },
    {
      title: 'Xăm mình và xỏ khuyên',
      textInfoTo:
        'Sau khi xăm hoặc xỏ khuyên, bạn cần đợi 6 tháng mới có thể hiến máu.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: (
        <i className="fa-regular fa-leaf-heart" style={{ fontSize: 16 }}></i>
      )
    },
    {
      title: 'Mang thai và cho con bú',
      textInfoTo:
        'Bạn không nên hiến máu nếu đang cho con bú hoặc nếu đã sinh con trong 9 tháng vừa rồi.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: (
        <i className="fa-solid fa-baby-carriage" style={{ fontSize: 16 }}></i>
      )
    },
    {
      title: 'Đi lại',
      textInfoTo:
        'Tùy vào quốc gia bạn sinh sống, sau khi đi đến nơi nào đó mà có nhiều bệnh lây nhiễm từ muỗi, có thể bạn phải đợi một thời gian rồi mới được hiến máu.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: <i className="fa-solid fa-plane" style={{ fontSize: 16 }}></i>
    },
    {
      title: 'Hàm lượng sắt',
      textInfoTo:
        'Trước khi hiến máu, bạn sẽ được xét nghiệm máu nhanh để đảm bảo hàm lượng sắt của bạn ở mức khỏe mạnh.',
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: (
        <i className="fa-solid fa-chart-simple" style={{ fontSize: 16 }}></i>
      )
    },
    {
      title: 'Tìm hiểu thêm',
      textInfoTo: (
        <Typography style={{ fontSize: 13 }}>
          Đọc toàn bộ nguyên tắc của{' '}
          <a
            href="https://www.who.int/campaigns/world-blood-donor-day/2019/who-can-give-blood?fbclid=IwAR38o1kIXWMo70-_F3w0VEtXCteIutC6jqRAjSZ_BhZkUp_QcTb0oRrcl6k"
            style={{ color: buttonColor.backgroundColor }}
          >
            Tổ chức Y tế Thế giới (WHO)
          </a>{' '}
          hoặc{' '}
          <a
            href="#"
            style={{ color: theme.palette.text.primary, fontWeight: 650 }}
          >
            gọi cho một trung tâm hiến máu gần bạn và đặt câu hỏi.
          </a>
        </Typography>
      ),
      styleText: {
        fontSize: 17,
        fontWeight: 600
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      icon: <i className="fa-regular fa-globe" style={{ fontSize: 16 }}></i>
    }
  ];

  const ListPopup2 = [
    {
      img: imgCancerPatient,
      title: 'Bệnh nhân ung thư cần truyền máu',
      textInfo:
        'Bệnh nhân trải qua các cuộc phẫu thuật, hóa trị và xạ trị trong quá trình điều trị ung thư đều cần truyền máu. Mỗi lần hiến máu có thể cứu đến 3 mạng người.',
      textInfoTo: 'Nguồn: Tổ chức Y tế Thế giới',
      styleText: {
        fontSize: 24,
        fontWeight: 600
      },
      styleTextInfo: {
        fontSize: 17,
        fontWeight: 400
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      buttonPopup: {
        label: 'Xong',
        styleButtonPopup: { ...buttonCss }
      }
    }
  ];
  const ListPopup3 = [
    {
      img: imgErythrocytePatient,
      title: 'Bệnh nhân mắc hồng cầu lưỡi liềm cần truyền máu',
      textInfo:
        'Bệnh nhân mắc hồng cầu lưỡi liềm cần truyền máu nhiều lần và phải có nhóm máu gần khớp với người hiến máu, thường là thuộc cùng một chủng tộc và sắc tộc.\n\n\n Căn bệnh này đặc biệt ảnh hưởng đến người gốc Phi, nên rất cần những người gốc Phi tham gia hiến máu. ',
      textInfoTo: 'Nguồn: Trung tâm Kiểm soát Dịch bệnh',
      styleText: {
        fontSize: 24,
        fontWeight: 600
      },
      styleTextInfo: {
        fontSize: 17,
        fontWeight: 400
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      buttonPopup: {
        label: 'Xong',
        styleButtonPopup: { ...buttonCss }
      }
    }
  ];
  const ListPopup4 = [
    {
      img: imgAccidentAndBurnPatient,
      title: 'Bệnh nhân gặp tai nạn và bị bỏng cần truyền máu',
      textInfo:
        'Bệnh nhân bị tai nạn giao thông có thể cần ít nhất là 50 đơn vị đồng cầu, tức là khoảng 16 người hiến máu cứu được một mạng người.\n\n\n Bệnh nhân bỏng nặng có thể cần được truyền khoảng 20 đơn vị tiểu cầu, tương đương với 7 người hiến máu.',
      textInfoTo: 'Nguồn: Givingblood.org',
      styleText: {
        fontSize: 24,
        fontWeight: 600
      },
      styleTextInfo: {
        fontSize: 17,
        fontWeight: 400
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      buttonPopup: {
        label: 'Xong',
        styleButtonPopup: { ...buttonCss }
      }
    }
  ];
  const ListPopup5 = [
    {
      img: imgChronicPatient,
      title: 'Bệnh nhân mắc bệnh mãn tính cần truyền máu',
      textInfo:
        'Người mắc bệnh mãn tính có thể phải truyền máu thường xuyên để duy trì sự sống. Ví dụ: Cứ 10.000 người trên thế giới thì có xấp xỉ 4,4 người mắc bệnh tan máu bẩm sinh, buộc phải truyền máu hàng tháng.',
      textInfoTo: 'Nguồn: Tổ chức Y tế Thế giới',
      styleText: {
        fontSize: 24,
        fontWeight: 600
      },
      styleTextInfo: {
        fontSize: 17,
        fontWeight: 400
      },
      styleTextInfoTo: {
        fontSize: 13,
        fontWeight: 400
      },
      buttonPopup: {
        label: 'Xong',
        styleButtonPopup: { ...buttonCss }
      }
    }
  ];

  const handleOpenPopup = () => {
    switch (openPopup) {
      case 'popup1': {
        return ListPopup1;
      }
      case 'popup2': {
        return ListPopup2;
      }
      case 'popup3': {
        return ListPopup3;
      }
      case 'popup4': {
        return ListPopup4;
      }
      case 'popup5': {
        return ListPopup5;
      }
      default:
        return [];
    }
  };

  const loadActivity = page => {
    dispatch(
      getListMyPageReq({
        page: page,
        limit: 10,
        status: 'active'
      })
    );
  };

  const funcLoad = () => {
    setPage(page + 1);
  };

  React.useEffect(() => {
    loadActivity(page);
  }, [page]);

  const handlePageBloodDonations = async data => {
    try {
      let response = await createPageBloodDonations(data);
      if (response.status === 200) {
        setOpenPopup('');
        setIsLoading(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đăng ký hiến máu thành công.'
        });
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message:
          err.response.status === 422
            ? err.response.data.error
            : 'Có lỗi xảy ra trong quá trình xử lý. Vui lòng thử lại sau!'
      });
    } finally {
      setIsLoading(false);
    }
  };
  const phoneRegExp =
    /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

  const formik = useFormik({
    initialValues: {
      phone_number: '',
      email: ''
    },
    validationSchema: Yup.object({
      phone_number: Yup.string()
        .matches(phoneRegExp, 'Số điện thoại không hợp lệ.Vui lòng nhập lại!!')
        .typeError('Số điện thoại không hợp lệ.Vui lòng nhập lại!!')
        .min(10, 'Số điện thoại phải bằng 10 số')
        .max(10, 'Số điện thoại phải bằng 10 số')
        .nullable(),
      email: Yup.string()
        .email('Địa chỉ email không hợp lệ')
        .required('Trường này không được bỏ trống')
    }),
    onSubmit: values => {
      try {
        if (values) {
          handlePageBloodDonations({
            ...values,
            page_id: pageInfo.id
          });
        }
      } catch (e) {
        console.log(e);
      }
    }
  });

  const handleChanges = _.debounce((key, value) => {
    formik.setFieldValue(key, value);
  }, 300);

  React.useEffect(() => {
    if (
      formik.values.phone_number &&
      formik.values.email &&
      !Object.keys(formik.errors).length
    ) {
      setCreateBoold(true);
    } else {
      setCreateBoold(false);
    }
  }, [JSON.stringify(formik.values), JSON.stringify(formik.errors)]);

  const renderBodyLeft = () => {
    return (
      <Grid item xs={12} sm={12} lg={12} xl={12} md={12}>
        <Box>
          <div>
            <img
              src={imageLeft}
              alt="imgLeft"
              style={{ width: '100%', height: '200px' }}
            />
          </div>
          <div className={classes.padding}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Tìm hiểu thêm về hoạt động hiến máu
            </Typography>
          </div>
          <div className={classes.padding}>
            <Typography sx={{ fontSize: '17px', fontWeight: 600 }}>
              Câu hỏi thường gặp
            </Typography>
            <Typography sx={{ fontSize: '15px' }}>
              Tìm hiểu xem quy trình hiến máu diễn ra như thế nào và giúp được
              những ai.
            </Typography>
            {listQuestion.map((el: any, index: any) => {
              return (
                <div className={classes.borderBottom} key={index}>
                  <ListButton
                    item={el.parent}
                    itemChildren={el.children}
                    styleChildren={{ margin: '0px -5px' }}
                    styleHover={{ marginLeft: 0, paddingLeft: 0 }}
                    styleTitle={{
                      marginLeft: 0
                    }}
                    expandInfoStyle={{ margin: '0px' }}
                    stylePadding={{
                      padding: '0 !important'
                    }}
                    noButtonChildren={true}
                    typeAction={'action'}
                  />
                </div>
              );
            })}
          </div>
        </Box>
      </Grid>
    );
  };

  const renderBodyRight = () => {
    return (
      <Grid item xs={12} sm={12} lg={12} xl={12} md={12}>
        <Box className={classes.boxRghtChildren} sx={{ marginBottom: '12px' }}>
          <div>
            <img
              src={imageRight}
              alt="imageRight"
              style={{ width: '100%', height: '150px' }}
            />
          </div>
          <div style={{ padding: '0 16px 0 16px' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '18px' }}>
              Nếu bạn là đại diện Bệnh viện, Trung tâm hiến máu. Vui lòng lập
              Trang hiến máu và đăng ký với chúng tôi
            </Typography>
          </div>
          <div className={classes.boxButton} style={{ padding: '20px 0' }}>
            <Button
              label="Tạo trang hiến máu"
              style={{ fontSize: 13, margin: '0 6px' }}
              action={() => history.push('/pages/creation')}
            />
            <Button
              label="Đăng ký trang với EMSO"
              style={{ fontSize: 13, margin: '0 6px' }}
              action={() => setOpenPopup('popupRegister')}
            />
          </div>
        </Box>
      </Grid>
    );
  };

  const renderPopupRegister = () => {
    return (
      <Dialog
        open={openPopup === 'popupRegister'}
        onClose={() => setOpenPopup('')}
        maxWidth="lg"
        className={classes.diaLog}
      >
        <Box
          className={classes.boxChildrenPopup}
          sx={{ height: minWidth ? '395px' : '380px' }}
        >
          <div
            className={classes.boxButton}
            style={{ flexDirection: 'column' }}
          >
            <div>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Đăng ký trang hiến máu với EMSO
              </Typography>
            </div>
            <div
              className={classes.boxButton}
              style={{
                justifyContent: 'space-around',
                width: '100%',
                margin: minWidth ? '20px 0 188px 0' : '20px 0 40px 0',
                gap: '20px',
                flexDirection: minWidth ? 'unset' : 'column'
              }}
            >
              <div>
                <IconButtonOptions
                  isBloodPage
                  name={pageInfo.title}
                  avatar_social={
                    pageInfo.avatar_media ?? {
                      ...meInfo.avatar_media,
                      frame: null,
                      show_url: meInfo?.avatar_static
                    }
                  }
                  icon={
                    <i
                      style={{ fontSize: '14px' }}
                      className="fa-solid fa-caret-down"
                    ></i>
                  }
                  openPopup={true}
                  style={{
                    margin: '0px 0px',
                    minWidth: '300px',
                    padding: '30px 0',
                    width: '100%'
                  }}
                  options={[
                    pagesAdmin?.map((el: any) => ({
                      ...el,
                      title: null,
                      label: el.title,
                      checkbox: true,
                      avatar_social: {
                        type: 'avatar',
                        avatarObj: el?.avatar_social,
                        style: {
                          width: 36,
                          height: 36,
                          margin: '0px 15px 0px 0px',
                          border: '1px solid #fff'
                        }
                      },
                      styleLabel: {
                        wordBreak: 'break-word',
                        width: '190px',
                        textOverflow: 'ellipsis',
                        overflow: 'hidden'
                      }
                    }))
                  ]}
                  style_avatar_social={{ width: 48, height: 48 }}
                  styleListMenu={{
                    minWidth: '290px',
                    height: '250px',
                    overflowY: 'scroll'
                  }}
                  styleNameButton={{
                    wordBreak: 'break-word',
                    width: '190px',
                    color: 'text.primary'
                  }}
                  searchFeature={true}
                  infiniteScroll={true}
                  funcLoad={funcLoad}
                  hasMore={hasMore}
                />
              </div>
              <div>
                <TextField
                  label="Số điện thoại liên hệ"
                  variant="outlined"
                  sx={{ minWidth: '300px', height: '56px' }}
                  name="phone_number"
                  onChange={event => {
                    handleChanges('phone_number', event.target.value);
                  }}
                  helperText={
                    <Typography className={classes.textError}>
                      {formik.errors.phone_number}
                    </Typography>
                  }
                />
              </div>
              <div>
                <TextField
                  label="Email"
                  variant="outlined"
                  sx={{ minWidth: '300px', height: '56px' }}
                  name="email"
                  onChange={event => {
                    handleChanges('email', event.target.value);
                  }}
                  helperText={
                    <Typography className={classes.textError}>
                      {formik.errors.email}
                    </Typography>
                  }
                />
              </div>
            </div>
            <div style={{ width: '100%', height: '100%' }}>
              <div
                className={classes.boxButton}
                style={{ justifyContent: 'end' }}
              >
                <ButtonInherit
                  label="Hủy"
                  style={{
                    maxWidth: '160px',
                    margin: '0px 10px'
                  }}
                  action={() => {
                    setOpenPopup('');
                    setIsLoading(false);
                  }}
                />
                <ButtonInherit
                  label="Đăng ký"
                  color={buttonColor.backgroundColor}
                  disabled={!createBoold}
                  action={() => {
                    formik.submitForm();
                    setIsLoading(true);
                  }}
                  loading={isLoading}
                />
              </div>
            </div>
          </div>
        </Box>
      </Dialog>
    );
  };
  const renderPopup = () => {
    return (
      <Dialog
        open={
          openPopup === 'popup1' ||
          openPopup === 'popup2' ||
          openPopup === 'popup3' ||
          openPopup === 'popup4' ||
          openPopup === 'popup5'
        }
        onClose={() => setOpenPopup('')}
        scroll="body"
        className={classes.diaLog}
      >
        {handleOpenPopup().map((item: any, index) => (
          <Box sx={{ maxWidth: '500px' }} key={item?.title}>
            {item?.img && (
              <Box style={{ position: 'relative' }}>
                <img
                  src={item?.img}
                  alt="img"
                  style={{ width: '100%', height: '200px' }}
                />
                <Box
                  className={classes.icon}
                  style={{ position: 'absolute', top: 10, right: 10 }}
                  onClick={() => setOpenPopup('')}
                >
                  <i className="fa-solid fa-xmark" style={{ fontSize: 20 }}></i>
                </Box>
              </Box>
            )}
            <Box sx={{ padding: '8px 16px' }}>
              <Box
                className={classes.boxButton}
                sx={{ alignItems: 'unset', justifyContent: 'start' }}
              >
                {item?.icon && (
                  <Box sx={{ marginRight: '10px' }}>{item?.icon}</Box>
                )}
                <Box>
                  <Box>
                    <Typography variant="h6" sx={item?.styleText}>
                      {item?.title}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={item?.styleTextInfo}>
                      {item?.textInfo}
                    </Typography>
                  </Box>
                  <Box sx={{ padding: '4px 0' }}>
                    <Typography sx={item?.styleTextInfoTo}>
                      {item?.textInfoTo}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              {item?.buttonPopup && (
                <Box sx={{ margin: '10px 0' }}>
                  <Button
                    label={item?.buttonPopup?.label}
                    style={item?.buttonPopup?.styleButtonPopup}
                    action={() => setOpenPopup('')}
                  />
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Dialog>
    );
  };

  return (
    <>
      {minWidth ? (
        <Grid
          className={classes.root}
          item
          xs={12}
          sm={12}
          lg={12}
          xl={12}
          md={12}
        >
          <Box className={classes.boxLeft}>{renderBodyLeft()}</Box>
          <Box className={classes.boxRight}>{renderBodyRight()}</Box>
        </Grid>
      ) : (
        <Grid
          className={classes.root}
          item
          xs={12}
          sm={12}
          lg={12}
          xl={12}
          md={12}
        >
          <Box
            className={classes.boxRight}
            sx={{ width: '500px', maxWidth: '500px' }}
          >
            {renderBodyRight()}
          </Box>
          <Box className={classes.boxLeft}>{renderBodyLeft()}</Box>
        </Grid>
      )}
      {renderPopupRegister()}
      {renderPopup()}
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
};

export default BloodDonationCenter;
