import * as React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Grid,
  Typography,
  Avatar,
  CardMedia,
  Divider,
  Card,
  Button,
  Box
} from '@mui/material';
import page_default from 'src/assets/images/page_default.png';
import user_banner from 'src/assets/images/user_banner.png';
import imageDefault from 'src/assets/images/pages_profile.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { listMenuPost } from 'src/constants/common';
import { useMatchMedia } from 'src/common/useMatchMedia';

import { useSelector } from 'react-redux';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '10px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    // backgroundColor: 'button.primary.background',
    borderRadius: 10,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    marginTop: '10px',
    alignItems: 'center',
    [theme.breakpoints.down(1000)]: {
      display: 'none'
    }
  },
  headerProfile: {
    width: '100%',
    backgroundColor: 'button.primary.background'
  },
  avatar: {
    width: '168px !important',
    height: '168px !important',
    margin: '0px 20px',
    marginTop: -35,
    zIndex: 15,
    border: '5px solid #fff',
    cursor: 'pointer',
    backgroundColor: '#bdbdbd'
  },
  cardContent: {
    backgroundColor: 'transparent'
  },
  headerProfileDetail: {
    display: 'flex',
    alignItems: 'flex-end'
  },
  media: {
    maxWidth: '100%',
    height: 300,
    width: '100%',
    borderRadius: 10
  },
  textName: {
    fontWeight: 'bold !important',
    wordBreak: 'break-word'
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
    backgroundColor: 'transparent !important'
  },
  typography: {
    margin: 10,
    marginBottom: 0,
    fontWeight: 'bold'
  },
  message_sender_bottom: {
    width: '100%'
  },
  message_sender_top: {
    display: 'flex',
    borderBottom: '1px solid #eff2f5',
    padding: '15px',
    alignItems: 'center'
  },
  message_sender: {
    backgroundColor: 'button.primary.background',
    marginTop: '20px',
    boxShadow: ' 0px 5px 7px -7px rgba(0, 0, 0, 0.75)',
    width: '100%',
    borderRadius: '10px',
    border: '1px solid #ced4da'
  },
  buttonCreatePost: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: theme.palette.mode === 'dark' ? '#3A3B3C' : '#fff',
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
  },
  boxData: {
    position: 'absolute',
    bottom: '10%',
    left: '70%',
    zIndex: 30,
    backgroundColor: '#fafbfc',
    borderRadius: '50%'
  },
  boxHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: 10,
    backgroundColor: 'button.primary.background',
    width: '100%'
  },
  introPage: {
    width: '100%',
    backgroundColor: 'button.primary.background',
    borderRadius: '10px',
    marginTop: '28px'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}));

const PagePreview = props => {
  const classes = useStyles();
  const pagePreview = useSelector((state: any) => state.pageReducer);
  const isButtonResolution = useMatchMedia('(min-width:1147px)', true);
  const meInfo = useSelector((state: any) => state?.meReducer.info);

  const listMenuRender = listMenuPost?.filter(
    (el: any) => el.priority && el.priority === 'space'
  );

  const renderButton = data => {
    return (
      <Button
        disabled
        key={data.key}
        sx={{ textTransform: 'none' }}
        color="inherit"
      >
        <div className={classes.wrapButton}>
          <i style={{ color: data.color }} className={`${data.icon} fa-lg`}></i>
          &nbsp;
          <Typography style={{ fontWeight: 500 }}>{data.label}</Typography>
        </div>
      </Button>
    );
  };

  return (
    <Box className={classes.root} style={{ width: '100%' }}>
      <div className={classes.headerProfile}>
        <CardMedia
          className={classes.media}
          image={
            pagePreview?.banner
              ? pagePreview.banner.show_url ??
                pagePreview?.banner?.file?.preview ??
                pagePreview?.banner?.file?.file?.preview
              : user_banner
          }
        />
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            paddingBottom: 20
          }}
        >
          <div className={classes.headerProfileDetail}>
            <div
              style={{
                position: 'relative'
              }}
            >
              <Avatar
                aria-label="recipe"
                className={classes.avatar}
                src={
                  pagePreview?.avatar
                    ? pagePreview.avatar.show_url ??
                      pagePreview?.avatar?.file?.preview
                    : imageDefault
                }
              ></Avatar>

              <div className={classes.boxData}></div>
            </div>
            <div className={classes.cardContent}>
              <Typography className={classes.textName} variant="h4">
                {pagePreview?.title ? pagePreview.title : 'Tên trang'}
              </Typography>
              <Typography>
                {pagePreview?.page_category_ids?.length > 0
                  ? pagePreview.page_category_ids[0].text
                  : 'Hạng mục'}
              </Typography>
              <div className={classes.itemFlex}></div>
            </div>
          </div>
        </div>
        <Divider />
      </div>
      <div className={classes.boxHeader}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center'
          }}
        >
          {['Trang chủ', 'Ảnh', 'Giới thiệu', 'Video', 'Xem thêm'].map(el =>
            el === 'Ảnh' || el === 'Video' ? (
              isButtonResolution && (
                <a
                  className={classes.textAction}
                  style={{
                    padding: 10
                  }}
                >
                  {el}
                </a>
              )
            ) : (
              <a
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
        <div style={{ display: 'flex' }}>
          {isButtonResolution && <ButtonInherit label="Nhắn tin" disabled />}
          <ButtonInherit
            icon={<i className="fa fa-search" aria-hidden="true"></i>}
          />
          <ButtonInherit
            icon={<i className="fa fa-ellipsis-h" aria-hidden="true"></i>}
          />
        </div>
      </div>
      <div
        style={{
          width: '100%',
          backgroundColor: 'button.primary.background'
        }}
      >
        <Grid
          container
          spacing={1}
          sx={{ padding: 3, display: 'flex', alignItems: 'start' }}
        >
          <Grid item xs={12} sm={4} className={classes.introPage}>
            <Card className={classes.cardRoot} variant="outlined">
              <Box display="flex" alignItems="center" sx={{ gridGap: '6px' }}>
                <Typography className={classes.typography} variant="h6">
                  <b>Giới thiệu</b>
                </Typography>
                <i className="fa fa-info-circle" aria-hidden="true"></i>
              </Box>
              <Typography sx={{ wordBreak: 'break-word' }}>
                {pagePreview?.description ? pagePreview.description : 'Mô tả'}
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} sm={8}>
            <div className={classes.message_sender}>
              <div className={classes.message_sender_top}>
                <Avatar
                  style={{ border: '1px solid #e1e1e1' }}
                  src={
                    pagePreview?.avatar
                      ? pagePreview.avatar.preview
                      : imageDefault
                  }
                />
                <div className={classes.buttonCreatePost}>
                  <div
                    style={{
                      backgroundColor: 'button.primary.background',
                      color: '#65676B'
                    }}
                  >
                    Bạn ơi, bạn đang nghĩ gì thế?
                  </div>
                </div>
              </div>
              <div className={classes.message_sender_bottom}>
                {listMenuRender?.map((item: any) => renderButton(item))}
              </div>
            </div>
          </Grid>
        </Grid>
      </div>
    </Box>
  );
};

export default PagePreview;
