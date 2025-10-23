import React from 'react';import { Typography, Theme, Divider, useMediaQuery, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadowCardEdit, buttonColor } from 'src/constants/styles';
import offersBackground from 'src/assets/images/offers_background.png';
import ButtonCustom from 'src/components/Button/Button';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    padding: '20px 0px'
  },
  typography: {
    margin: 10,
    marginBottom: 0,
    fontWeight: 'bold'
  }
}));

const PageDetailDeal = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;

  const hiddenBottomImage = useMediaQuery('(max-width:1000px)');

  const contentIntro = [
    {
      title: 'Miễn phí tạo ưu đãi',
      description:
        'Bạn có thể chạy bao nhiêu ưu đãi tùy thích và chạy lại các ưu đãi đã hết hạn mà không cần làm lại từ đầu.',
      url_image:
        'https://www.facebook.com/images/pages/offers/offers_free_create.png'
    },
    {
      title: 'Lời nhắc khách hàng',
      description:
        'Mọi người có thể lưu ưu đãi và nhận được thông báo trước khi ưu đãi hết hạn.',
      url_image:
        'https://www.facebook.com/images/pages/offers/offers_get_notif.png'
    },
    {
      title: 'Tiếp cận những người ngoài đối tượng',
      description:
        'Khi bạn đăng, ưu đãi có thể hiển thị trong Bảng feed và lúc mọi người truy cập vào phần Ưu đãi từ menu lối tắt.',
      url_image:
        'https://www.facebook.com/images/pages/offers/offers_reach_audience.png'
    }
  ];

  return (
    <div className={classes.root}>
      <Box
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography className={classes.typography} style={{ fontSize: 20 }}>
          <b>Ưu đãi</b>
        </Typography>
        <ButtonCustom
          label="Tạo ưu đãi"
          icon={<i className="fa-light fa-pen-to-square"></i>}
          style={{
            display: 'flex',
            fontSize: 14,
            width: 140,
            backgroundColor: buttonColor.backgroundColor,
            color: ' #e7f3ff'
          }}
        />
      </Box>
      <Box
        sx={{
          borderRadius: '10px',
          padding: '12px 20px 0px 20px',
          display: 'flex',
          alignItems: 'start',
          margin: '20px 0px',
          ...boxShadowCardEdit
        }}
      >
        <div style={{ marginRight: '20px' }}>
          <Typography className={classes.typography} style={{ fontSize: 20 }}>
            <b>Tạo ưu đãi tại cửa hàng cho khách hàng</b>
          </Typography>
          <Typography className={classes.typography} style={{ fontSize: 16 }}>
            Khi tạo ưu đãi ngay từ Trang, bạn có thể thu hút thêm người ghé thăm
            cửa hàng của mình.
          </Typography>
        </div>
        <img
          src={offersBackground}
          style={{ width: 240 }}
        ></img>
      </Box>
      {!hiddenBottomImage && (
        <div
          style={{
            borderRadius: '10px',
            padding: '12px 0px 0px 0px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          {contentIntro.map((el: any) => (
            <Box
              sx={{
                borderRadius: '10px',
                padding: '2px 5px 10px 5px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'start',
                height: '304px',
                width: '296px',
                margin: '5px',
                ...boxShadowCardEdit
              }}
            >
              <img src={el.url_image} style={{ height: 136 }}></img>
              <div style={{ margin: 10 }}>
                <Typography
                  className={classes.typography}
                  style={{ fontSize: 16 }}
                >
                  <b>{el.title}</b>
                </Typography>
                <Typography
                  className={classes.typography}
                  style={{ fontSize: 14 }}
                >
                  {el.description}
                </Typography>
              </div>
            </Box>
          ))}
        </div>
      )}
    </div>
  );
};

export default PageDetailDeal;
