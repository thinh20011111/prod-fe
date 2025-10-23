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
    alignItems: 'center'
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
  rootBanner: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingBottom: 20,
    padding: '0px 22px 16px 22px',
    borderRadius: '10px'
  },
  wrapBanner: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center'
  },
  divFlex: {
    width: '100%',
    display: 'flex'
  },
  wrapFlex: {
    display: 'flex'
  },
  flexCenter: {
    display: 'flex',
    alignItems: 'center'
  },
  wrapHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px',
    backgroundColor: theme.palette.background.primary,
    width: '100%'
  },
  rootPreview: {
    width: '100%',
    padding: '22px',
    backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#18191A',
    borderRadius: '8px'
  },
  wrapContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '6px'
  },
  description: {
    width: '100%',
    padding: '12px'
  },
  detailDescription: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px'
  },
  typographySecondary: {
    fontSize: '15px !important'
  },
  wrapTitleRight: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  wrapContentRight: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapItemRight: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center'
  },
  number: {
    fontSize: '19px !important',
    fontWeight: 'bold !important'
  },
  numberDescription: {
    color: '#717171 !important',
    fontSize: '14px !important'
  },
  wrapInfoRoot: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column',
    padding: '18px',
    width: '100%',
    margin: '12px 15px',
    border: 'solid 1px #e1e1e1',
    boxShadow: '1px 1px 1px 1px #e8e8e8',
    borderRadius: '8px'
  },
  wrapInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    borderBottom: 'solid 1px #d3d1d1',
    width: '100%'
  },
  displayName: {
    fontWeight: '600 !important',
    fontSize: '19px !important',
    margin: '8px 0px !important'
  },
  wrapButtonAdd: {
    paddingTop: '14px',
    display: 'flex',
    justifyContent: 'center'
  },
  media: {
    maxWidth: '100%',
    height: 350,
    width: '100%',
    borderRadius: 10
  }
}));

const CoursePreview = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const coursePreview = useSelector(
    (state: any) => state.courseReducer?.infoPreview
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
    if (coursePreview && Object.keys(coursePreview)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : coursePreview?.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(coursePreview),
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
        <div className={classes.rootBanner}>
          <div className={classes.wrapBanner}>
            <CardMedia
              className={classes.media}
              image={
                coursePreview?.banner
                  ? coursePreview.banner.show_url ??
                    coursePreview?.banner?.file?.preview ??
                    coursePreview?.banner?.file?.file?.preview
                  : user_banner
              }
            />
          </div>
          {/* <div
            style={{
              width: '86px',
              height: '86px',

              marginTop: !isButtonResolution
                ? coursePreview?.banner
                  ? '-37px'
                  : '102px'
                : coursePreview?.banner
                ? '-37px'
                : '12px'
            }}
          ></div> */}
          <div className={classes.headerProfileDetail}>
            <div className={classes.cardContent}>
              <div className={classes.divFlex}>
                <Typography
                  sx={{ fontWeight: 'bold', wordBreak: 'break-all' }}
                  variant="h4"
                >
                  {coursePreview?.title
                    ? coursePreview.title
                    : 'Tiêu đề khóa học'}
                </Typography>
              </div>
            </div>
          </div>
        </div>
        <Divider />
      </Box>
      <Box className={classes.wrapHeader}>
        <div className={classes.wrapFlex}>
          {['Giới thiệu', 'Thảo luận', 'Bài học', 'Đánh giá'].map(
            (el: any, index) => (
              <a
                key={index}
                className={classes.textAction}
                style={{
                  padding: 10
                }}
              >
                {el}
              </a>
            )
          )}
        </div>
        <div className={classes.wrapFlex}>
          {[
            {
              label: 'Quan tâm',
              icon: 'fa-light fa-star'
            },
            {
              label: 'Mời',
              icon: 'fa-solid fa-envelope'
            }
          ]?.map((el: any, index: any) => (
            <ButtonInherit
              key={index}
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
      <div className={classes.rootPreview}>
        <Grid container spacing={1} sx={{ width: '100%' }}>
          <Grid className={classes.wrapContainer} container item spacing={1}>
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
              <div className={classes.description}>
                {[{ type: 'private', label: '1 người đã phản hồi' }].map(
                  (el: any, index: any) => (
                    <div className={classes.detailDescription} key={index}>
                      <i
                        className="fa-solid fa-user-group"
                        aria-hidden="true"
                        style={{ color: '#717171', marginRight: '8px' }}
                      ></i>
                      <Typography sx={{ fontSize: 15 }}>{el.label}</Typography>
                    </div>
                  )
                )}
                {coursePreview?.visibility && (
                  <div className={classes.detailDescription}>
                    <i
                      className={coursePreview?.visibility?.icon}
                      aria-hidden="true"
                      style={{ color: '#717171', marginRight: '8px' }}
                    ></i>
                    <Typography className={classes.typographySecondary}>{`${
                      coursePreview.visibility.name
                    } ${coursePreview.visibility.description ? ' - ' : null} ${
                      coursePreview.visibility.description
                    }`}</Typography>
                  </div>
                )}
                {coursePreview?.description && (
                  <div className={classes.flexCenter}>
                    <Typography className={classes.typographySecondary}>
                      {coursePreview.description}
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
              <div className={classes.wrapTitleRight}>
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
              <div className={classes.wrapContentRight}>
                <div className={classes.wrapItemRight}>
                  <Typography className={classes.number}>1</Typography>
                  <Typography className={classes.numberDescription}>
                    SẼ THAM GIA
                  </Typography>
                </div>
                <div className={classes.wrapItemRight}>
                  <Typography className={classes.number}>0</Typography>
                  <Typography className={classes.numberDescription}>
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
              <b>Thông tin giảng viên</b>
            </Typography>
            <div className={classes.wrapInfoRoot}>
              <div className={classes.wrapInfo}>
                <Avatar
                  aria-label="recipe"
                  className={classes.avatar}
                  src={
                    coursePreview?.pageInfo
                      ? coursePreview?.pageInfo?.avatar_icon
                      : meInfo?.avatar_media
                      ? meInfo.avatar_media.show_url ??
                        meInfo?.avatar_media?.preview_url
                      : meInfo?.avatar_static
                  }
                ></Avatar>
                <Typography className={classes.displayName}>
                  {coursePreview?.pageInfo
                    ? coursePreview?.pageInfo?.title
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

export default CoursePreview;
