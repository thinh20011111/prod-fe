import {
  Box,
  Breadcrumbs,
  CardMedia,
  Grid,
  Link,
  Typography
} from '@mui/material';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { breadcrumbsStyle } from 'src/constants/styles';
import { makeStyles, useTheme } from '@mui/styles';
import Shield from 'src/assets/images/marketPlace/emso_commit/Shield.png';
import like from 'src/assets/images/marketPlace/emso_commit/like.png';
import percent from 'src/assets/images/marketPlace/emso_commit/percent.png';
import shield1 from 'src/assets/images/marketPlace/emso_commit/shield1.png';
import star from 'src/assets/images/marketPlace/emso_commit/star.png';

const useStyles = makeStyles((theme: any) => ({
  linkBread: {
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const MarketEmsoCommit = () => {
  const theme: any = useTheme();
  const history = useHistory();
  const classes = useStyles();

  const breadcrumbs = [
    <Link
      underline="hover"
      key="1"
      color={breadcrumbsStyle.color}
      onClick={() => history.push('/marketplace/home')}
      fontSize={13}
      className={classes.linkBread}
    >
      Market Space
    </Link>,
    <Link
      key="2"
      underline="none"
      color={
        theme.palette.mode === 'dark'
          ? breadcrumbsStyle.whiteColor
          : breadcrumbsStyle.blackColor
      }
      fontSize={13}
    >
      Emso Cam kết
    </Link>
  ];

  const listEmsoCommit = [
    {
      id: 0,
      icon: percent,
      tittle:
        'Vì sao giá sản phẩm trên EMSO luôn thấp hơn so với các sàn Thương mại điện tử khác?',
      desc: (
        <>
          - Được xây dựng với Sứ mệnh:{' '}
          <b>
            Xây dựng vì lợi ích cộng đồng – Phát triển vì lợi ích quốc gia dân
            tộc.
          </b>{' '}
          Chúng tôi cam kết tạo dựng 1 nền tảng Thương mại điện tử với mục tiêu{' '}
          <b>Vì lợi ích người tiêu dùng Việt.</b> Cam kết là nền tảng thương mại
          điện tử duy nhất đem lại giá trị cho cả người Kinh doanh lẫn người
          tiêu dùng trên nền tảng với chiến lược xuyên suốt, đó là:{' '}
          <b>Hời cho người mua – Lợi cho người bán.</b> Để làm được điều này,
          chúng tôi sẵn sàng hy sinh lợi ích của mình, chúng tôi cam kết sẽ là
          sàn thương mại điện tử với chi phí bán hàng luôn thấp nhất để mang lại
          lợi ích tối đa cho người tiêu dùng, cho người kinh doanh/ doanh nghiệp
          và các nhãn hàng trên nền tảng Thương mại điện tử của Việt Nam chúng
          ta.
        </>
      )
    },
    {
      id: 1,
      icon: like,
      tittle: 'Niềm tin về một nền tảng thương mại điện tử khác biệt',
      desc: (
        <>
          - Chúng tôi tin tưởng, đây sẽ là nền tảng thương mại điện tử mới hoàn
          toàn khác biệt so với các nền tảng thương mại điện tử khác. Sẽ kết hợp
          được Mua sắm với các hành vi khác trên mạng xã hội EMSO, như Mua sắm
          kết hợp với giải trí, học tập, tìm việc làm, quảng bá thương hiệu.....
          Thông qua đó sẽ giúp người bán hàng tiết kiệm chi phí quảng cáo, chi
          phí bán hàng. Từ đó sẽ giảm giá thành sản phẩm và người tiêu dùng sẽ
          được hưởng lợi từ quy mô khép kín của hệ sinh thái Mạng xã hội thương
          mại điện tử này.
        </>
      )
    },
    {
      id: 2,
      icon: shield1,
      tittle: 'Cam kết về chất lượng',
      desc: (
        <>
          - EMSO cũng cam kết <b>không khoan nhượng</b> với hàng giả, hàng kém
          chất lượng nhằm bảo vệ lợi ích người tiêu dùng. Hướng tới một không
          gian thương mại minh bạch/ lành mạnh. Quyền lợi của người tiêu dùng
          được đặt lên trên hết.
        </>
      )
    },
    {
      id: 3,
      icon: star,
      tittle: 'Niềm tin về Việt Nam của chúng ta',
      desc: (
        <>
          - Chúng tôi tin tưởng, sẽ nhận được nhiều sự đóng góp, ủng hộ, chung
          tay xây dựng một nền tảng thương mại điện tử, một mạng xã hội tuyệt
          vời của người Việt chung tay xây dựng, do người Việt phát triển, vì
          lợi ích người Việt. Sẽ là nền tảng{' '}
          <b>
            Mạng xã hội – Thương mại điện tử mang lại nhiều giá trị lợi ích nhất
            cho người Việt.
          </b>
        </>
      )
    }
  ];

  return (
    <>
      <Box sx={{ margin: '20px 0 10px 0', width: '100%' }}>
        <Breadcrumbs
          separator={
            <i
              className="fa-solid fa-chevron-right"
              style={{ fontSize: '10px', marginTop: '5px' }}
            ></i>
          }
          aria-label="breadcrumb"
        >
          {breadcrumbs}
        </Breadcrumbs>
      </Box>
      <Box sx={{ width: '50vw', margin: '0 auto' }}>
        <CardMedia
          component="img"
          src={Shield}
          sx={{ width: 'auto', margin: '0 auto 40px' }}
        />

        <Grid container spacing={2}>
          {listEmsoCommit.map(item => (
            <Grid item container spacing={1} xs={12} key={item.id}>
              <Grid item xs={1}>
                <CardMedia
                  component="img"
                  src={item.icon}
                  sx={{ width: 'initial' }}
                />
              </Grid>
              <Grid item xs={11} sx={{ display: 'flex', alignItems: 'end' }}>
                <Typography fontWeight={500} fontSize={18}>
                  {item.tittle}
                </Typography>
              </Grid>
              <Grid item xs={1}></Grid>
              <Grid item xs={11}>
                <Typography color={theme.palette.text.customColor}>
                  {item?.desc}
                </Typography>
              </Grid>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};

export default MarketEmsoCommit;
