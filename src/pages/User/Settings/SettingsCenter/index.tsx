import { Theme, Typography } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useRouteMatch } from 'react-router-dom';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SettingsBlock from './SettingsBlock';
import SettingsCommon from './SettingsCommon';
import SettingsInformation from './SettingsInformation';
import SettingsMakeMoney from './SettingsMakeMoney';
import SettingsPersionalPage from './SettingsPersionalPage';
import SettingsPrivacy from './SettingsPrivacy';
import SettingsPublicPost from './SettingsPublicPost';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        display: 'flex',
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        justifyContent: 'center'
      },
      coverWidgets: {
        width: '100%',
        height: '100%'
      },
      feed: {
        width: '66%',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '66%'
        },
        borderRadius: '10px'
      },
      feedPreview: {
        width: '65%',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '90%'
        },
        background: '#fff',
        borderRadius: '10px'
      },
      pageList: {
        width: '100%',
        [theme.breakpoints.down('xl')]: {
          // margin: '0px 45px 0px 50px'
        }
      },
      pageDiscover: {
        width: '100%',
        margin: '0px 50px',
        [theme.breakpoints.down('xl')]: {
          margin: '0px 50px 30px 50px'
        }
      },
      pageInvites: {
        width: '45vw',
        padding: '0px 10px',
        [theme.breakpoints.down('xl')]: {
          width: '60%'
        },
        display: 'flex',
        flexDirection: 'column'
      },
      topVisibility: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '10px 0'
      }
    }),
  { index: 1 }
);

const SettingsCenter = (props: any) => {
  const match = useRouteMatch();
  const classes = useStyles();
  const renderSettingsCenter = () => {
    let { key } = match.params as any;
    switch (key) {
      case 'common': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Cài đặt tài khoản chung
              </Typography>
              <SettingsCommon />
            </div>
          </div>
        );
      }
      case 'personalPage': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Trang cá nhân và gắn thẻ
              </Typography>
              <SettingsPersionalPage />
            </div>
          </div>
        );
      }
      case 'information': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Thông tin của bạn trên EMSO
              </Typography>
              <SettingsInformation />
            </div>
          </div>
        );
      }
      case 'security': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Bảo mật và đăng nhập
              </Typography>
              <SettingsPrivacy />
            </div>
          </div>
        );
      }
      case 'privacy': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Bảo mật và đăng nhập
              </Typography>
              <SettingsPrivacy />
            </div>
          </div>
        );
      }
      case 'block': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 900
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Đang chặn
              </Typography>
              <SettingsBlock />
            </div>
          </div>
        );
      }
      case 'money': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: 1100
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Bật kiếm tiền
              </Typography>
              <SettingsMakeMoney />
            </div>
          </div>
        );
      }
      case 'publicPost': {
        return (
          <div
            className={classes.pageDiscover}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                maxWidth: '900px'
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontSize: 20, fontWeight: 'bold' }}
              >
                Bộ lọc và công cụ của bài viết trên trang
              </Typography>
              <SettingsPublicPost />
            </div>
          </div>
        );
      }
      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
          />
        );
    }
  };
  return <div className={classes.root}>{renderSettingsCenter()}</div>;
};

export default SettingsCenter;
