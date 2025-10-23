import {
  Avatar,
  Box,
  Divider,
  Grid,
  Theme,
  Typography,
  CardMedia
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import group_default from 'src/assets/images/group_cover.png';
import user_banner from 'src/assets/images/user_banner.png';
import { convertISO8601toStringDay } from 'src/common/string';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import { buttonColor } from 'src/constants/styles';
import { getColorGradient } from 'src/helpers/common';
import { resetRequest } from 'src/store/action/settingAction';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '10px 10px 15px 10px',
    borderRadius: 10,
    width: '100%',
    height: '97%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: theme.palette.background.default
  },
  headerProfile: {
    width: '100%',
    borderRadius: '8px'
  },
  avatar: {
    width: '168px !important',
    height: '168px !important',
    margin: '0px 20px',
    border: '5px solid #fff',
    cursor: 'pointer',
    backgroundColor: '#bdbdbd'
  },
  cardContent: {
    backgroundColor: 'transparent',
    display: 'flex',
    flexDirection: 'column'

    // backgroundImage: 'linear-gradient(to bottom, #232526, #414345)'
  },
  headerProfileDetail: {
    // '& > div': {
    //   overflow: 'inherit'
    // },
    display: 'flex',
    alignItems: 'flex-end'
  },
  textName: {
    fontWeight: 'bold !important'
  },
  textAction: {
    color: '#65676b',
    fontFamily: 'inherit',
    fontWeight: 600
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  media: {
    maxWidth: '100%',
    height: 350,
    width: '100%',
    borderRadius: 10
  }
}));

const GrowPreview = props => {
  const { type } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const growPreview = useSelector(
    (state: any) => state.growReducer?.infoPreview ?? state.growReducer?.info
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const theme = useTheme();
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);

  React.useEffect(() => {
    if (growPreview && Object.keys(growPreview)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : growPreview?.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(growPreview),
    JSON.stringify(imageUpload),
    JSON.stringify(theme)
  ]);

  React.useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [imageUpload?.hrefCurrent]);

  return (
    <Box className={classes.root} sx={{ width: '100%' }}>
      <Box className={classes.headerProfile}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingBottom: 20,
            padding: '0px 22px 16px 22px',
            borderRadius: '10px'
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <CardMedia
              className={classes.media}
              image={
                growPreview?.banner
                  ? growPreview.banner.show_url ??
                    growPreview?.banner?.file?.preview ??
                    growPreview?.banner?.file?.file?.preview
                  : user_banner
              }
            />
          </div>
          {/* <div
            style={{
              width: '86px',
              height: '86px',

              marginTop: !isButtonResolution
                ? growPreview?.banner
                  ? '-37px'
                  : '102px'
                : growPreview?.banner
                ? '-37px'
                : '12px'
            }}
          ></div> */}
          <div className={classes.headerProfileDetail}>
            <div className={classes.cardContent}>
              <Typography
                className={classes.textName}
                sx={{ color: '#f3425f', fontSize: 16, marginTop: '12px' }}
                variant="h4"
              >
                Thời gian gọi vốn từ:{' '}
                {growPreview?.start_date && growPreview?.due_date
                  ? `${convertISO8601toStringDay(growPreview?.start_date)} -
                   ${convertISO8601toStringDay(growPreview?.due_date)}`
                  : null}
              </Typography>

              <div
                style={{
                  display: 'flex',
                  width: '100%'
                }}
              >
                <Typography
                  sx={{ fontWeight: 'bold', wordBreak: 'break-word' }}
                  variant="h4"
                >
                  {growPreview?.title ? growPreview.title : 'Tên dự án'}
                </Typography>
              </div>
            </div>
          </div>
        </div>
        <Divider />
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '10px',
          backgroundColor: 'background.primary',
          width: '100%'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {['Giới thiệu'].map(el => (
            <a
              className={classes.textAction}
              style={{
                padding: 10
              }}
            >
              {el}
            </a>
          ))}
        </div>
        <div style={{ display: 'flex' }}>
          {[
            {
              label: 'Quan tâm',
              icon: 'fa-light fa-star'
            },
            {
              label: 'Mời',
              icon: 'fa-solid fa-envelope'
            }
          ]?.map((el: any) => (
            <ButtonInherit
              label={el.label}
              icon={
                <i
                  className={el.icon}
                  aria-hidden="true"
                  style={{ fontSize: 17 }}
                ></i>
              }
              style={{ fontSize: 15 }}
            />
          ))}
        </div>
      </Box>
      <div
        style={{
          width: '100%',
          padding: '22px'
        }}
      >
        <Grid container spacing={1} sx={{ width: '100%' }}>
          <Grid
            container
            item
            spacing={1}
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '6px'
            }}
          >
            <Grid
              item
              sx={{
                backgroundColor: 'background.primary',
                borderRadius: '10px',
                padding: '12px',
                margin: '8px 4px',
                width: isButtonResolution ? '59%' : '100%'
              }}
            >
              <Typography className={classes.typography} variant="h6">
                <b>Chi tiết</b>
              </Typography>
              <div style={{ width: '100%', padding: '12px' }}>
                {[{ type: 'private', label: '1 người đã phản hồi' }].map(el => (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '12px'
                    }}
                  >
                    <i
                      className="fa-solid fa-user-group"
                      aria-hidden="true"
                      style={{ color: '#717171', marginRight: '8px' }}
                    ></i>
                    <Typography sx={{ fontSize: 15 }}>{el.label}</Typography>
                  </div>
                ))}
                {growPreview?.description && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <Typography sx={{ fontSize: 15 }}>
                      {growPreview.description}
                    </Typography>
                  </div>
                )}
              </div>
            </Grid>
            <Grid
              item
              sx={{
                backgroundColor: 'background.primary',
                borderRadius: '10px',
                padding: '0px 8px 8px 8px',
                margin: '8px 4px',
                width: isButtonResolution ? '39%' : '100%'
              }}
            >
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <Typography className={classes.typography} variant="h6">
                  <b>Khách mời</b>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: buttonColor.backgroundColor }}
                >
                  Xem tất cả
                </Typography>
              </div>
              <div
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
                    1
                  </Typography>
                  <Typography sx={{ color: '#717171', fontSize: 14 }}>
                    SẼ THAM GIA
                  </Typography>
                </div>
                <div
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
                    0
                  </Typography>
                  <Typography sx={{ color: '#717171', fontSize: 14 }}>
                    QUAN TÂM
                  </Typography>
                </div>
              </div>
            </Grid>
          </Grid>
          <Grid
            container
            item
            sx={{
              backgroundColor: 'background.primary',
              borderRadius: '10px',
              width: isButtonResolution ? '59%' : '100%'
            }}
          >
            <Typography className={classes.typography} variant="h6">
              <b>Gặp gỡ người tổ chức</b>
            </Typography>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column',
                padding: '18px',
                width: '100%',
                margin: '12px 15px',
                border: 'solid 1px #e1e1e1',
                boxShadow: '1px 1px 1px 1px #e8e8e8',
                borderRadius: '8px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  borderBottom: 'solid 1px #d3d1d1',
                  width: '100%'
                }}
              >
                <Avatar
                  aria-label="recipe"
                  className={classes.avatar}
                  src={
                    growPreview?.pageInfo
                      ? growPreview?.pageInfo?.avatar_icon
                      : meInfo?.avatar_media
                      ? meInfo.avatar_media.show_url ??
                        meInfo?.avatar_media.preview_url
                      : group_default
                  }
                ></Avatar>
                <Typography
                  sx={{ fontWeight: '600', fontSize: 19, margin: '8px 0px' }}
                >
                  {growPreview?.pageInfo
                    ? growPreview?.pageInfo?.title
                    : meInfo?.display_name}
                </Typography>
              </div>
            </div>
          </Grid>
        </Grid>
      </div>
    </Box>
  );
};

export default GrowPreview;
