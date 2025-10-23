import {
  Avatar,
  Box,
  Divider,
  Grid,
  Theme,
  Typography,
  CardMedia
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import group_default from 'src/assets/images/group_cover.png';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useDispatch, useSelector } from 'react-redux';
import user_banner from 'src/assets/images/user_banner.png';
import {
  convertISO8601toStringDay,
  convertISO8601toStringOnlyDay
} from 'src/common/string';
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
    alignItems: 'center'
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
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
  media: {
    maxWidth: '100%',
    height: 350,
    width: '100%',
    borderRadius: 10
  },
  textName: {
    fontWeight: 'bold !important'
  },
  textAction: {
    color: '#65676b',
    fontFamily: 'inherit',
    fontWeight: 600
  },
  cardRoot: {
    margin: '8px 15px 15px 15px',
    borderRadius: '10px !important',
    border: '0px !important',
    width: '100%'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  message_sender_bottom: {
    width: '100%'
    // display: 'flex',
    // justifyContent: 'center'
  },
  message_sender_top: {
    display: 'flex',
    borderBottom: '1px solid #eff2f5',
    padding: '15px',
    alignItems: 'center'
  },
  message_sender: {
    backgroundColor: 'white',
    marginTop: '20px',
    boxShadow: ' 0px 5px 7px -7px rgba(0, 0, 0, 0.75)',
    width: '100%',
    borderRadius: '10px'
  },
  buttonCreatePost: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#f1f2f5',
    padding: 10,
    marginLeft: 10
  },
  text: {
    fontSize: 14,
    fontWeight: 600,
    marginLeft: 5,
    color: '#65676b',
    textTransform: 'none'
  },
  wrapButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }
}));

const EventPreview = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const eventPreview = useSelector(
    (state: any) => state.eventReducer?.infoPreview
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const isDesktopResolution = useMatchMedia('(min-width:897px)', true);
  const isButtonResolution = useMatchMedia('(min-width:1390px)', true);

  const theme = useTheme();
  React.useEffect(() => {
    if (eventPreview && Object.keys(eventPreview)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : eventPreview?.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(eventPreview),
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
    isDesktopResolution && (
      <Box
        className={classes.root}
        sx={{ width: '100%', backgroundColor: 'background.default' }}
      >
        <Box
          className={classes.headerProfile}
          sx={{ backgroundColor: 'background.primary' }}
        >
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
                  eventPreview?.banner
                    ? eventPreview.banner.show_url ??
                      eventPreview?.banner?.file?.preview ??
                      eventPreview?.banner?.file?.file?.preview
                    : user_banner
                }
              />
            </div>
            <div
              style={{
                width: '86px',
                height: '86px',
                borderRadius: '8px',
                backgroundColor: '#fff',
                border: '1px solid rgba(0,0,0,0.10)',
                boxShadow: '0px 0px 8px rgba(176, 174, 174, 0.35)',
                zIndex: 10,
                marginTop: eventPreview?.banner
                  ? '-37px'
                  : isButtonResolution
                  ? '0px'
                  : '50px'
              }}
            >
              <div
                style={{
                  height: '20px',
                  backgroundColor: '#f3425f',
                  borderTopRightRadius: '8px 8px',
                  borderTopLeftRadius: '8px 8px'
                }}
              ></div>
              <Typography
                alignItems="center"
                sx={{
                  fontWeight: '700',
                  fontSize: 39,
                  width: '86px',
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                {eventPreview?.start_date
                  ? ` ${convertISO8601toStringOnlyDay(eventPreview.start_date)}`
                  : '26'}
              </Typography>
            </div>
            <div className={classes.headerProfileDetail}>
              <div
                style={{
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: '10%',
                    left: '70%',
                    zIndex: 30,
                    backgroundColor: '#306193',
                    borderRadius: '50%'
                  }}
                ></div>
              </div>
              <div className={classes.cardContent}>
                <Typography
                  className={classes.textName}
                  sx={{ color: '#f3425f', fontSize: 16, marginTop: '12px' }}
                  variant="h4"
                >
                  {eventPreview?.start_time && eventPreview.start_date
                    ? `${eventPreview.start_time} ${convertISO8601toStringDay(
                        eventPreview.start_date
                      )}`
                    : 'Thời gian bắt đầu'}
                  {eventPreview?.end_date
                    ? ` - ${
                        eventPreview.end_time ? eventPreview.end_time : ''
                      } ${convertISO8601toStringDay(eventPreview.end_date)}`
                    : null}
                </Typography>

                <div
                  style={{
                    display: 'flex',
                    width: '100%'
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 'bold',
                      display: '-webkit-box',
                      WebkitLineClamp: 1,
                      wordBreak: 'break-all',
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                    variant="h4"
                  >
                    {eventPreview?.title ? eventPreview.title : 'Tên sự kiện'}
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
            padding: '17px',
            width: '100%',
            backgroundColor: 'background.primary'
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {['Giới thiệu'].map(el => (
              <Typography
                className={classes.textAction}
                style={{
                  padding: 10
                }}
              >
                {el}
              </Typography>
            ))}
          </div>
          <div style={{ display: 'flex' }}>
            {[
              {
                label: 'Quan tâm',
                icon: 'fa-light fa-star'
              },
              {
                label: 'Sẽ tham gia',
                icon: 'fa-light fa-circle-check'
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
                  {[{ type: 'private', label: '1 người đã phản hồi' }].map(
                    el => (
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
                        <Typography sx={{ fontSize: 15 }}>
                          {el.label}
                        </Typography>
                      </div>
                    )
                  )}
                  {eventPreview?.visibility && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '12px'
                      }}
                    >
                      <i
                        className={eventPreview?.visibility?.icon}
                        aria-hidden="true"
                        style={{ color: '#717171', marginRight: '8px' }}
                      ></i>
                      <Typography sx={{ fontSize: 15 }}>{`${
                        eventPreview.visibility.name
                      } ${eventPreview.visibility.description ? ' - ' : null} ${
                        eventPreview.visibility.description
                      }`}</Typography>
                    </div>
                  )}
                  {eventPreview?.description && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <Typography
                        sx={{ fontSize: 15, wordBreak: 'break-word' }}
                      >
                        {eventPreview.description}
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
                <Box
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
                </Box>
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
                      eventPreview?.pageInfo
                        ? eventPreview?.pageInfo?.avatar_icon
                        : meInfo?.avatar_media
                        ? meInfo.avatar_media?.show_url ??
                          meInfo?.avatar_media?.preview_url
                        : group_default
                    }
                  ></Avatar>
                  <Typography
                    sx={{ fontWeight: '600', fontSize: 19, margin: '8px 0px' }}
                  >
                    {eventPreview?.pageInfo
                      ? eventPreview?.pageInfo?.title
                      : meInfo?.display_name}
                  </Typography>
                </div>
              </div>
            </Grid>
          </Grid>
        </div>
      </Box>
    )
  );
};

export default EventPreview;
