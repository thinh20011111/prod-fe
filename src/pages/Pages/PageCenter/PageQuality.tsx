import React from 'react';import { Typography, Theme, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useHistory } from 'react-router-dom';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: 20,
    width: '100%'
  }
}));

const PageQuality = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;
  const isDesktopResolution = useMatchMedia('(min-width:1400px)', true);
  const history = useHistory();

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        style={{
          width: isDesktopResolution ? '900px' : '100%'
        }}
      >
        <Typography
          variant="h6"
          sx={{
            margin: '0px 0px 5px',
            width: '100%',
            display: 'flex'
          }}
        >
          <b>Chất lượng trang</b>
        </Typography>
        <Box
          style={{
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            marginTop: '10px',
            height: 40,
            backgroundColor: '#31a24c',
            borderRadius: 8,
            padding: '8px 12px'
          }}
        >
          <i
            className="fa-solid fa-circle-check"
            style={{ color: '#fff', fontSize: 24, padding: '6px' }}
          ></i>
          <Typography
            variant="body2"
            sx={{ fontSize: 17, color: '#fff', padding: '6px' }}
          >
            Trang <b style={{ fontWeight: 600 }}>không có vấn đề</b>
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: isDesktopResolution ? 'row' : 'column',
            margin: '15px 0px'
          }}
        >
          <Box
            sx={{
              borderRadius: '12px',
              padding: '20px 16px',
              backgroundColor: 'background.primary'
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '20px 16px !important'
              }}
            >
              <Typography sx={{ fontSize: 17, fontWeight: 600 }}>
                Các nội dung vi phạm Tiêu chuẩn cộng đồng
              </Typography>
              <Typography sx={{ fontSize: 15 }}>
                Nếu nội dung trên một Trang vi phạm Tiêu chuẩn cộng đồng của
                chúng tôi, Trang đó có nguy cơ phải chịu các hình thức hạn chế.
              </Typography>
            </div>
            <div
              style={{ width: '100%', display: 'flex', alignItems: 'center' }}
            >
              <i
                className="fa-solid fa-circle-check"
                style={{
                  fontSize: 20,
                  backgroundColor: '#e4e6eb',
                  padding: '10px',
                  borderRadius: '50%',
                  color: buttonColor.backgroundColor,
                  margin: '6px'
                }}
              ></i>
              <Typography
                sx={{
                  color: '#929195',
                  fontSize: 15,
                  fontWeight: 500,
                  padding: '6px'
                }}
              >
                Tin vui: không có trường hợp vi phạm để hiển thị
              </Typography>
            </div>
          </Box>
          <Box
            sx={{
              borderRadius: '12px',
              minWidth: '360px',
              backgroundColor: 'background.primary',
              padding: '20px 16px',
              margin: isDesktopResolution
                ? '0px 0px 0px 18px '
                : '18px 0px 0px 0px',
              height: '118px'
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '20px 16px !important'
              }}
            >
              <Typography sx={{ fontSize: 17, fontWeight: 600 }}>
                Trang này
              </Typography>
            </div>
            <IconButtonOptions
              name="Quản lý quản trị viên"
              action={() => {
                history.push(
                  `/page/${
                    pageInfo?.username ? pageInfo.username : pageInfo.id
                  }/settings/admin_roles`
                );
              }}
              styleNameButton={{
                color: 'text.primary'
              }}
              style={{
                margin: '0px 0px',
                width: '100%',
                minHeight: '64px',
                display: 'flex',
                justifyContent: 'space-between',
                borderRadius: '12px'
              }}
              icon={
                <i
                  style={{ fontSize: '16px' }}
                  className="fa-solid fa-angle-right"
                ></i>
              }
              startIcon="fa-solid fa-shield-halved"
              startIconStyle={{
                fontSize: 20,
                backgroundColor: '#e4e6eb',
                padding: '10px',
                borderRadius: '50%',
                color: '#929195',
                margin: '6px'
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default PageQuality;
