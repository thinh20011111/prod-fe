import { Avatar, Box, TextField, Typography, useTheme } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogAddImage from 'src/components/Dialog/DialogAddImage';
import DialogPrivacy from 'src/components/Dialog/DialogPrivacy';
import { buttonColor } from 'src/constants/styles';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import ContentNotification from './ContentNotification';
import Emso from 'src/assets/images/logoEmso/logoEmso.png';
import logo from 'src/assets/images/logoEmso/logo.png';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    item: {
      display: 'flex',
      alignItems: 'center',
      backgroundColor: theme.palette.mode === 'light' ? '#ffffff' : '#1c1e21',
      padding: '25px',
      borderRadius: '9px',
      gap: '19px',
      // width: '500px',
      marginBottom: '20px'
    },
    inputSearch: {
      width: '100%'
    },
    cssOutlinedInput: {
      '&$cssFocused $notchedOutline': {
        borderColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
      },
      '& fieldset': {
        display: 'none'
      },
      '&:hover': {
        backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
      },
      backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C',
      borderRadius: '30px !important',
      height: 35,
      padding: '7px !important',
      margin: 'auto'
    },
    input: {
      '&::placeholder': {
        fontSize: 15
      }
    },
    notchedOutline: {
      border: `1px solid ${theme.palette.myBackgroundColor?.main} !important`
    },
    multilineColor: {
      fontSize: 12
    }
  })
);
const Welcome = () => {
  const theme = useTheme();
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [openDialogAddAvatar, setOpenDialogAddAvatar] = React.useState(false);
  const [openDialogPrivacy, setOpenDialogPrivacy] = React.useState(false);
  const [hide, setHide] = React.useState(false);
  const [newAccount, setNewAccount] = React.useState(false);
  const [keyword, setKeyword] = React.useState<string>('');
  const history = useHistory();
  const listWelcome = [
    {
      id: 1,
      title: 'Tải ảnh đại diện lên',
      description: 'Hãy thêm ảnh để bạn bè dễ dàng nhận ra bạn.',
      avatar: true,
      button: [
        {
          label: 'Thêm ảnh',
          styleButton: {
            backgroundColor: buttonColor.backgroundColor,
            color: '#fff',
            width: '150px'
          },
          action: () => {
            setOpenDialogAddAvatar(true);
          }
        }
      ]
    },
    {
      id: 2,
      title: 'Ảnh bìa của bạn',
      description:
        'Chọn ảnh để hiển thị ở đầu trang cá nhân của bạn. Đó có thể là ảnh trong chuyến đi mới đây hoặc điều gì đó mà bạn tự hào.',
      button: [
        {
          label: 'Lúc khác ',
          styleButton: {
            width: '50%'
          },
          action: () => {
            setHide(true);
          }
        },
        {
          label: 'Thêm',
          styleButton: {
            backgroundColor: buttonColor.backgroundColor,
            color: '#fff',
            width: '50%'
          },
          action: () => {
            history.push(`/user/${meInfo.acct}`);
          }
        }
      ]
    },
    {
      id: 3,
      title: 'Trang cá nhân của bạn',
      description:
        'Thêm chi tiết để kết nối với nhiều bạn bè hơn và giúp họ hiểu bạn hơn.',
      button: [
        {
          label: 'Bắt đầu',
          styleButton: {
            backgroundColor: buttonColor.backgroundColor,
            color: '#fff',
            width: '100%'
          },
          action: () => {
            history.push(`/user/${meInfo.acct}/intro`);
          }
        }
      ]
    },
    {
      id: 4,
      title: 'Tìm những người bạn biết',
      description: 'Tìm kiếm theo tên hoặc tìm bạn học và đồng nghiệp.',
      inputText: 'Tìm kiếm theo tên'
    },
    {
      id: 5,
      title: 'Tìm hiểu cài đặt quyền riêng tư của bạn',
      description:
        'Bạn có thể kiểm soát cách bạn chia sẻ nội dung với mọi người và ứng dụng trên Emso.',
      button: [
        {
          label: 'Tìm hiểu về quyền riêng tư',
          styleButton: {
            backgroundColor: buttonColor.backgroundColor,
            color: '#fff',
            width: '100%'
          },
          action: () => {
            setOpenDialogPrivacy(true);
          }
        }
      ]
    }
  ];
  const optionPrivacy = [
    {
      id: 0,
      key: 'step1',
      text: 'Cách hoạt động của tính năng gắn thẻ',
      description:
        'Gắn thẻ là cách dễ dàng để cho mọi người biết họ có mặt trong ảnh. Thẻ tạo liên kết đến dòng thời gian của người được gắn thẻ và có thể chia sẻ bài viết của bạn với bạn bè của họ.',
      link: { text: 'Tìm hiểu thêm về việc gắn thẻ', url: '/help' },
      image: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e'
    },
    {
      id: 1,
      key: 'step2',
      text: 'Lối tắt quyền riêng tư của bạn',
      description:
        'Để tìm các cài đặt quan trọng, công cụ tài khoản và thông tin mới nhất về quyền riêng tư, bạn có thể nhấp vào menu thả xuống ở đầu trang.',
      image: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e'
    },
    {
      id: 2,
      key: 'step3',
      text: 'Chia sẻ với ứng dụng, game và trang web',
      description:
        'Kiểm soát ứng dụng và trang web (mà bạn đã kết nối với Emso) nào có thể truy cập vào thông tin của bạn. ',
      link: { text: 'Tìm hiểu cách thực hiện', url: '/help' },
      image: 'https://images.unsplash.com/photo-1551963831-b3b1ca40c98e'
    }
  ];
  const ref: any = React.useRef();

  useEffect(() => {
    checkDate();
  }, []);
  const checkDate = () => {
    const currentDate: any = new Date();
    const createdDate: any = new Date(meInfo.created_at);
    const timeDiff = currentDate - createdDate;
    const daysDiff = timeDiff / (1000 * 60 * 60 * 24);

    if (daysDiff <= 30) {
      setNewAccount(true);
    } else {
      setNewAccount(false);
    }
  };
  return newAccount ? (
    <Box
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: 'calc(100% - 330px)',
        margin: '30px 0'
      }}
    >
      <Box>
        <Box className={classes.item} style={{ justifyContent: 'center' }}>
          <ContentNotification
            title="Chào mừng và Cảm ơn bạn đã đăng ký trải nghiệm <br/> EMSO - Mạng xã hội Vì người Việt!"
            text={`Hiện tại, chúng tôi đang trong giai đoạn thử nghiệm hệ thống nhằm tối ưu trải nghiệm người dùng trước <br />
            thời điểm chính thức triển khai các hoạt động thương mại trên nền tảng. <br />
            Căn cứ Nghị định 147/2024/NĐ-CP. Chúng tôi đang thử nghiệm thuật toán phân phối nội dung căn cứ xác <br />
            tính đến những người dùng khác, nhằm tránh rủi ro về tin xấu độc, tin giả làm ảnh hưởng đến cộng đồng. <br />
            Ngay sau khi xác minh danh tính, những bài Post của bạn sẽ được ưu tiên phân phối đến cộng đồng. Chúng <br />
            tôi tin tưởng bạn sẽ sớm xác minh thông tin để có thể nhanh chóng khai thác được vô vàn giá trị lợi ích mà <br />
            nền tảng EMSO mang lại.  <br />
            Chúng tôi tin tưởng, chúng ta sẽ xây dựng một mạng xã hội của người Việt, vì người Việt với tiêu chí An toàn -<br />
            Sáng tạo. Cùng nhau xây dựng nên một mạng xã hội lành mạnh. Vì lợi ích người dùng Việt Nam.-<br />
            <strong>Trân trọng cảm ơn!</strong>`}
            icon={[Emso, logo]}
          />
        </Box>

        {listWelcome
          .filter((item: any) => {
            if (hide) {
              return item.id !== 2;
            } else {
              return true;
            }
          })
          .map((item: any, index) => (
            <Box className={classes.item} key={item.title}>
              <Box>
                <Typography sx={{ fontSize: '20px', fontWeight: 700 }}>
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '17px',
                    fontWeight: 400,
                    paddingBottom: '12px',
                    color:
                      theme.palette.mode === 'light' ? '#65676b' : '#b0b3b8'
                  }}
                >
                  {item.description}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  {!!item.button &&
                    item.button.map((el: any) => (
                      <ButtonInherit
                        fullWidth
                        style={{
                          height: '40px',
                          ...el.styleButton
                        }}
                        action={el.action}
                        label={el.label}
                      />
                    ))}
                </Box>
                {!!item.inputText && (
                  <TextField
                    classes={{ root: classes.inputSearch }}
                    value={keyword}
                    style={{
                      fontFamily:
                        'Segoe UI, Roboto, Helvetica, Arial, sans-serif'
                    }}
                    size="small"
                    fullWidth
                    variant="outlined"
                    placeholder={item.inputText}
                    InputLabelProps={{ shrink: false }}
                    InputProps={{
                      startAdornment: (
                        <i
                          style={{
                            marginRight: 5,
                            padding: 5,
                            fontWeight: 500,
                            color: '#7b7b7b'
                          }}
                          className="fa-light fa-magnifying-glass"
                        ></i>
                      ),
                      classes: {
                        root: classes.cssOutlinedInput,
                        notchedOutline: classes.notchedOutline,
                        input: classes.input
                      },
                      className: classes.multilineColor
                    }}
                    onKeyPress={e => {
                      if (e.key === 'Enter') {
                        history.push(`/search/all?q=${keyword}`);
                      }
                    }}
                    onChange={e => {
                      setKeyword(e.target.value);
                    }}
                    autoFocus={false}
                  />
                )}
              </Box>
              {item.avatar ? (
                <Avatar
                  alt=""
                  src={
                    meInfo.avatar_media
                      ? meInfo.avatar_media.preview_url ??
                        meInfo.avatar_media.show_url ??
                        meInfo.avatar_media.url
                      : avatarDefault
                  }
                  sx={{ width: '168px', height: '168px' }}
                />
              ) : null}
            </Box>
          ))}
        {openDialogAddAvatar && (
          <DialogAddImage
            open={openDialogAddAvatar}
            handleClose={() => setOpenDialogAddAvatar(false)}
            title={'Cập nhật ảnh đại diện'}
          />
        )}
        {openDialogPrivacy && (
          <DialogPrivacy
            open={openDialogPrivacy}
            handleClose={() => setOpenDialogPrivacy(false)}
            title={'Tìm hiểu thêm về quyền riêng tư'}
            option={optionPrivacy}
          />
        )}
      </Box>
    </Box>
  ) : null;
};
export default Welcome;
