import * as React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Grid,
  Typography,
  Avatar,
  Divider,
  Box,
  CardMedia
} from '@mui/material';
import user_banner from 'src/assets/images/user_banner.png';
import { useTheme } from '@mui/material/styles';

import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useMatchMedia } from 'src/common/useMatchMedia';
import group_default from 'src/assets/images/group_cover.png';
import { useDispatch, useSelector } from 'react-redux';
import { convertISO8601toStringDay } from 'src/common/string';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import { getColorGradient } from 'src/helpers/common';
import { resetRequest } from 'src/store/action/settingAction';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '10px 10px 15px 10px',
    borderRadius: 10,
    width: '100%',
    height: '97%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: 'button.primary.background'
  },
  headerProfile: {
    width: '100%',
    backgroundColor: 'button.primary.background',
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

const RecruitPreview = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const recruitPreview = useSelector(
    (state: any) => state.recruitReducer?.infoPreview
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const isDesktopResolution = useMatchMedia('(min-width:897px)', true);
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);

  const theme = useTheme();

  React.useEffect(() => {
    if (recruitPreview && Object.keys(recruitPreview)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : recruitPreview?.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(recruitPreview),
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
              padding: '16px 22px 16px 22px',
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
                  recruitPreview?.banner
                    ? recruitPreview.banner.show_url ??
                      recruitPreview?.banner?.file?.preview ??
                      recruitPreview?.banner?.file?.file?.preview
                    : user_banner
                }
              />
            </div>
            {/* <div
              style={{
                marginTop: recruitPreview?.banner
                  ? '20px'
                  : isButtonResolution
                  ? '300px'
                  : '50px'
              }}
            ></div> */}
            <div className={classes.headerProfileDetail}>
              <div className={classes.cardContent}>
                <Typography
                  className={classes.textName}
                  sx={{ color: '#f3425f', fontSize: 16, marginTop: '12px' }}
                  variant="h4"
                >
                  {'Hạn nộp hồ sơ: '}
                  {recruitPreview?.due_date
                    ? `${convertISO8601toStringDay(recruitPreview.due_date)}`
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
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      width: 700
                    }}
                    variant="h4"
                  >
                    {recruitPreview?.title
                      ? recruitPreview.title
                      : 'Tiêu đề tin tuyển dụng'}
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
                  {recruitPreview?.visibility && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '12px'
                      }}
                    >
                      <i
                        className={recruitPreview?.visibility?.icon}
                        aria-hidden="true"
                        style={{ color: '#717171', marginRight: '8px' }}
                      ></i>
                      <Typography sx={{ fontSize: 15 }}>{`${
                        recruitPreview.visibility.name
                      } ${
                        recruitPreview.visibility.description ? ' - ' : null
                      } ${recruitPreview.visibility.description}`}</Typography>
                    </div>
                  )}
                  {recruitPreview?.description && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      <Typography sx={{ fontSize: 15 }}>
                        {recruitPreview.description}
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
                <b>Thông tin nhà tuyển dụng</b>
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
                      recruitPreview?.pageInfo
                        ? recruitPreview?.pageInfo?.avatar_icon
                        : meInfo?.avatar_media
                        ? meInfo.avatar_media.show_url ??
                          meInfo?.avatar_media?.preview_url
                        : group_default
                    }
                  ></Avatar>
                  <Typography
                    sx={{ fontWeight: '600', fontSize: 19, margin: '8px 0px' }}
                  >
                    {recruitPreview?.pageInfo
                      ? recruitPreview?.pageInfo?.title
                      : meInfo?.display_name}
                  </Typography>
                </div>
                {/* <div
                  style={{
                    paddingTop: '14px',
                    display: 'flex',
                    justifyContent: 'center'
                  }}
                >
                  <ButtonInherit
                    icon={<i className="fa-solid fa-user-plus"></i>}
                    label="Thêm bạn bè"
                  />
                </div> */}
              </div>
            </Grid>
          </Grid>
        </div>
      </Box>
    )
  );
};

export default RecruitPreview;
