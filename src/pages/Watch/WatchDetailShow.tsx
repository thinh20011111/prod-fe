import {
  Avatar,
  AvatarGroup,
  Box,
  Divider,
  Grid,
  Skeleton,
  Typography
} from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { getListPlaylistPage } from 'src/apis/socialPages.api';
import {
  FollowSeries,
  getDetailWatchShow,
  unFollowSeries
} from 'src/apis/socialPost.api';
import like from 'src/assets/images/iconEmojiStatic/like.png';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import { buttonColor, lineClamp } from 'src/constants/styles';

import wow from 'src/assets/images/iconEmojiStatic/wow.png';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',

        display: 'flex',
        flexDirection: 'column',
        marginTop: '-20px',
        alignItems: 'center'
      },
      rootBanner: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      },
      styleRootNoChat: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222'
      },
      styleRootNoComment: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      },
      root_chat: {
        height: '100vh',
        width: '100%',

        display: 'flex',
        flexDirection: 'column',
        marginTop: '0px'
      },
      root_commentChat_Nodata: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      },
      styleBoxChat: {
        display: 'flex',
        width: '100%',
        height: '100%'
      },
      styleBodyHeaderChatPage: {
        width: '100%%',
        height: 'calc(100vh - 200px) !important',
        marginTop: '8px',
        boxShadow:
          'rgba(9, 30, 66, 0.25) 0px 4px 8px -2px, rgba(9, 30, 66, 0.08) 0px 0px 0px 1px'
      },
      styleButtonHeaderChatPage: {
        width: '100%',
        height: '56px',
        borderRadius: '0px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid rgba(9, 30, 66, 0.25)'
      },
      headerProfile: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      headerProfileDetail: {
        display: 'flex',
        alignItems: 'center',
        width: '100%'
      },
      wrapAvatarEdit: {
        position: 'absolute',
        bottom: '10%',
        left: '70%',
        zIndex: 20,
        backgroundColor: theme.palette.button.primary.hover,
        borderRadius: '50%'
      },
      cardContent: {
        backgroundColor: 'transparent'
      },
      wrapVideoSearch: {
        width: '100%',
        borderRadius: 5,
        objectFit: 'cover',
        objectPosition: 'center',
        height: '160px',
        cursor: 'pointer'
      },
      textName: {
        fontWeight: 'bold !important',
        wordBreak: 'break-word',
        ...lineClamp(2)
      } as any,
      textChild: {
        width: 1000,
        overFlow: 'hidden',
        fontWeight: 'bold !important',
        wordBreak: 'break-word',
        ...lineClamp(1)
      } as any,
      boxWatchShow: {
        width: '100%',
        maxWidth: '1200px',
        height: '100%',
        backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#242526',
        padding: '10px'
      }
    }),
  { index: 1 }
);

const WatchShow = () => {
  const match: any = useRouteMatch();
  const history = useHistory();
  const classes = useStyles();
  const theme: any = useTheme();
  const [isHover, setIsHover] = React.useState(false);
  const [watchShowFriend, setWatchShowFriend] = React.useState<any>([]);
  const [listSeriesShow, setListSeriesShow] = React.useState<any>([]);
  const [hasMore, setHasMore] = React.useState(true);
  const [idPage, setIdPage] = React.useState<any>();
  const [followSeries, setFollowSeries] = React.useState<any>();
  const [loadingWatchShow, setLoadingWatchShow] = React.useState<boolean>(true);
  async function getListWatchFriendShow(id: any) {
    try {
      let res = await getDetailWatchShow(id);
      if (res.status === 200) {
        setWatchShowFriend(res.data);
        setFollowSeries(res.data?.series_relationships?.follow_series);
        setIdPage(res.data.page_id);
        let response = await getListPlaylistPage(
          res.data.page_id,
          res.data.id,
          // {}
          { page: 0, limit: 20 }
        );
        setLoadingWatchShow(true);
        if (response.status === 200) {
          setLoadingWatchShow(false);
          setListSeriesShow(response.data);
          if (response.data < 10) setHasMore(false);
        }
      }
    } catch (error) {}
  }
  async function getListWatchShow(
    maxId = null,
    idPage: any,
    idSeries: any,
    source: any = null
  ) {
    try {
      // let response;
      setLoadingWatchShow(true);
      // let response = await getListPostTagApi('football', params);
      let response = await getListPlaylistPage(idPage, idSeries, {
        limit: 10,
        maxId: maxId
      });
      if (response.status === 200) {
        setLoadingWatchShow(false);
        if (response.data.length) {
          setListSeriesShow(prev => [...prev, ...response.data]);
        } else {
          setHasMore(false);
        }
      }
    } catch (error) {
      console.log(error);
      setLoadingWatchShow(false);
    }
  }
  const funcLoad = () => {
    let mediaLast = [...listSeriesShow].pop();
    let maxId = mediaLast?.id;

    if (listSeriesShow?.length) {
      getListWatchShow(maxId, idPage, match?.params.id);
    }
  };
  async function handleActionSeries() {
    let res;
    if (!followSeries) {
      res = await FollowSeries(match?.params.id);
    } else res = await unFollowSeries(match?.params.id);
    if (res.status === 200) {
      setFollowSeries(prev => !prev);
    }
  }
  React.useEffect(() => {
    // getListWatchShow();
    if (match.params?.id) {
      getListWatchFriendShow(match.params?.id);
    }
  }, [JSON.stringify(match.params)]);

  return (
    <div className={classes.root}>
      <div className={classes.wrapHeader}>
        <div className={classes.rootBanner}>
          <div id="scroll-top"></div>
          <Box
            className={classes.headerProfile}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <ProfileCardImage profile={watchShowFriend} page={'page'} />
            <Box
              style={{
                display: 'flex',
                flexDirection: 'row',
                width: '100%',
                padding: '0px 22px 5px',
                maxWidth: '1200px'
              }}
            >
              <div className={classes.headerProfileDetail}>
                <div
                  style={{
                    display: 'flex',
                    position: 'relative',
                    flexDirection: 'row'
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      display: 'block'
                    }}
                  >
                    <AvatarSocial
                      type="avatar-user"
                      avatarObj={{
                        frame: null,
                        preview_url: watchShowFriend?.banner_url
                      }}
                      style={{
                        width: 168,
                        height: 168,
                        margin: '-35px 20px 0px 0px',
                        borderRadius: '5px',
                        border:
                          theme.palette.mode === 'dark'
                            ? '4px solid :rgb(51 54 58)'
                            : '4px solid #fff'
                      }}
                      isBanner
                    />
                  </div>
                </div>
                <div
                  className={classes.cardContent}
                  style={{
                    width: '100%'
                  }}
                >
                  <Typography
                    // className={classes.textName}
                    sx={{ fontSize: 13 }}
                  >
                    NGUYÊN TÁC TRÊN EMSO WATCH
                  </Typography>
                  <Typography
                    className={classes.textName}
                    sx={{ fontSize: 24 }}
                  >
                    {watchShowFriend?.title}
                  </Typography>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap'
                    }}
                  >
                    <Typography
                      // className={classes.textName}
                      sx={{ fontSize: 13 }}
                    >
                      {watchShowFriend?.followers_count} người theo dõi
                    </Typography>
                  </div>
                </div>
              </div>
              <div
                // className={classes.cardContent}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: '10px 20px 0px'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}
                >
                  <IconButtonOptions
                    style={{
                      width: '271px',
                      backgroundColor: buttonColor.backgroundColor,
                      color: 'text.primary',
                      '&:hover': {
                        backgroundColor: buttonColor.backgroundColor
                      }
                    }}
                    name={!followSeries ? 'Theo dõi' : 'Đang theo dõi'}
                    styleNameButton={{
                      color: '#fff'
                    }}
                    startIcon={
                      !followSeries
                        ? 'fa-light fa-calendar-plus'
                        : 'fa-light fa-check'
                    }
                    startIconStyle={{
                      fontSize: 16,
                      margin: '0px 12px',
                      color: '#fff'
                    }}
                    stylePopup={{ marginTop: '10px' }}
                    styleListMenu={{ width: '290px' }}
                    action={() => handleActionSeries()}
                  />
                </div>
              </div>
            </Box>
            <Divider sx={{ width: '100%', maxWidth: '1150px' }} />
            <Box sx={{ padding: '5px 0px 5px 0px' }}>
              <Typography className={classes.textChild}>
                {watchShowFriend?.description}
              </Typography>
            </Box>
          </Box>
        </div>
      </div>
      {listSeriesShow.length > 0 ? (
        <Box className={classes.boxWatchShow} id="scrollableWatchShow">
          <InfiniteScroll
            dataLength={listSeriesShow.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={<></>}
            style={{
              overflow: 'hidden',
              marginRight: 10,
              width: '100%',
              padding: '12px'
            }}
            scrollableTarget="scroll-top"
            scrollThreshold={0.8}
          >
            <Grid container spacing={1}>
              {listSeriesShow?.map((item: any, index: any) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={6}
                  lg={4}
                  onMouseEnter={() => setIsHover(true)}
                  onMouseLeave={() => setIsHover(false)}
                  sx={{ paddingBottom: '20px' }}
                >
                  <div
                    style={{ position: 'relative' }}
                    onClick={() => {
                      history.push(
                        `?v=${item?.status?.media_attachments[0]?.id}&watchshowId=${match?.params.id}`
                      );
                    }}
                  >
                    {isHover && (
                      <video
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          zIndex: 8
                        }}
                        autoPlay
                        muted
                        className={classes.wrapVideoSearch}
                        src={item?.status?.media_attachments[0]?.url}
                      ></video>
                    )}
                    <img
                      alt=""
                      className={classes.wrapVideoSearch}
                      src={
                        item?.status?.media_attachments[0]?.preview_url ??
                        item?.status?.media_attachments[0]?.show_url
                      }
                    ></img>
                  </div>
                  <Typography
                    fontSize="21px"
                    sx={{
                      display: '-webkit-box',
                      overflow: 'hidden',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical'
                    }}
                  >
                    {item?.status?.content !== ''
                      ? item?.status?.content
                      : `Video của ${item?.status?.page?.title}`}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <AvatarGroup max={3}>
                      <Avatar
                        alt=""
                        src={like}
                        sx={{
                          width: '18px',
                          height: '18px'
                        }}
                      />
                      <Avatar
                        alt=""
                        src={wow}
                        sx={{
                          width: '18px',
                          height: '18px'
                        }}
                      />
                    </AvatarGroup>
                    <Typography fontSize="13px">
                      {item?.status?.favourites_count}
                    </Typography>
                    <span style={{ padding: '0px 5px 0px 5px' }}> · </span>
                    <Typography fontSize="13px">
                      {item?.status?.replies_total} bình luận
                    </Typography>
                    <span style={{ padding: '0px 5px 0px 5px' }}> · </span>
                  </Box>
                  <Typography fontSize="13px">
                    {item?.status?.view_3s} lượt xem
                  </Typography>
                </Grid>
              ))}
            </Grid>
            {/* <div style={{ margin: '5px 0' }} className={classes.wrapMenu}>
            {renderList(listFriend)}
          </div> */}
          </InfiniteScroll>
        </Box>
      ) : loadingWatchShow ? (
        <Grid container spacing={2} sx={{ paddingTop: '10px' }}>
          {Array.from(new Array(3)).map((item, index) => (
            <Grid key={index} item xs={12} sm={6} md={6} lg={4}>
              <Skeleton
                variant="rectangular"
                height={200}
                sx={{ borderRadius: '4px' }}
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography
          style={{
            margin: 20,
            color: '#65676b',
            fontSize: 20,
            fontWeight: 700,
            textAlign: 'center'
          }}
        >
          Không có video nào về nội dung này
        </Typography>
      )}
    </div>
  );
};

export default WatchShow;
