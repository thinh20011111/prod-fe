import { Avatar, Box, Skeleton, Typography } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { getListLiveStream, getListLivesFollow } from 'src/apis/socialLive';
import { getPostDetailApi } from 'src/apis/socialPost.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import { PATHS } from 'src/constants/paths';
import { buttonColor } from 'src/constants/styles';
import { getPostSuccessAction } from 'src/store/action/socialPostAction';
import LiveStremDetail from './LiveStreamCenter/LiveStreamDetail';
import LiveStreamFollow from './LiveStreamCenter/LiveStreamFollow';
import LiveStreamGames from './LiveStreamCenter/LiveStreamGames';
import LiveStreamHome from './LiveStreamCenter/LiveStreamHome';
import LiveStreamSells from './LiveStreamCenter/LiveStreamSells';
import parse from 'html-react-parser';
import { formatCountToKOrM } from 'src/helpers/string';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        marginTop: 20,
        marginBottom: 20,
        width: '50%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      },
      styleGirdRoot: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        opacity: '1',
        position: 'static'
      },
      styleCardRoot: {
        width: '60%',
        height: '80%',
        boxSizing: 'border-box',
        marginTop: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        flexDirection: 'column'
      },
      styleCardChild_1: {
        width: '100%',
        height: '100%',
        border: 'none',
        boxShadow: 'none !important'
      },
      styleCardContent: {
        paddingTop: '10px',
        paddingBottom: '10px',
        display: 'flex',
        flexDirection: 'column'
      },

      title: {
        paddingBottom: '14px',
        fontSize: '22px !important',
        fontWeight: '600 !important',
        color: theme.palette.text.customColor
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },

      imageAccount: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderTopRightRadius: '4px',
        borderTopLeftRadius: '4px'
      },
      boxMedium: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '4px',
        position: 'relative',
        marginTop: '15px'
      },
      infoAccount: {
        padding: '0px 10px 18px'
      },
      liveFollow: {
        backgroundColor: theme.palette.background.primary,
        padding: '40px 0px 0px',
        marginBottom: '10px'
      },
      boxFollow: {
        padding: '0px 40px'
      },
      textBold: {
        fontWeight: '500'
      },
      boxEye: {
        position: 'absolute',
        top: '10px',
        marginLeft: '10px',
        zIndex: '1'
      },
      boxList: {
        position: 'relative',
        cursor: 'pointer',
        marginTop: '15px'
      },
      textEye: {
        fontSize: '12px  !important',
        fontWeight: '500 !important',
        color: '#fff'
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center'
      },
      avatarImage: {
        width: '40px !important',
        height: '40px !important'
      },
      imageFollow: {
        width: '100%',
        height: '100%',
        maxHeight: '200px',
        borderRadius: '4px',
        objectFit: 'cover'
      },
      playLive: {
        position: 'absolute',
        top: '25%',
        left: '42%',
        fontSize: '42px',
        color: '#fff',
        cursor: 'pointer'
      },
      avatarAccount: {
        border: '2px solid red',
        width: '50px !important',
        height: '50px  !important',
        '& .MuiAvatar-img': {
          borderRadius: '50%',
          padding: '2px'
        }
      }
    }),
  { index: 1 }
);

const LiveStream = React.memo((props: any) => {
  const history = useHistory();
  const match = useRouteMatch<any>();
  const classes = useStyles();
  const [listLiveFollow, setListLiveFollow] = React.useState<any>([]);
  const [listLiveSells, setListLiveSells] = React.useState<any>([]);
  const [listLiveGames, setListLiveGames] = React.useState<any>([]);
  const [liveSelected, setLiveSelected] = React.useState<any>(null);
  const [hoverSelected, setHoverSelected] = React.useState<any>(null);
  const [openPreview, setOpenPreview] = React.useState(false);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [numberItem, setNumberItem] = React.useState<any>(0);
  const [isHover, setIsHover] = React.useState<any>(false);
  const [postLive, setPostLive] = React.useState<any>({});
  const theme: any = useTheme();
  const dispatch = useDispatch();
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();

  let previewLive: any = query.get('postMediaId');

  const listFilterSell = [
    [
      {
        id: 'suggest',
        label: 'Gợi ý',
        checkbox: true
      },
      {
        id: 'view',
        label: 'Lượt xem(Từ cao xuống thấp)',
        checkbox: true
      }
    ]
  ];

  const listLiveUserFollows = async () => {
    try {
      let res = await getListLivesFollow();

      if (res.status === 200) {
        setListLiveFollow(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getListLiveSells = async params => {
    try {
      let res = await getListLiveStream(params);
      if (res.status === 200) {
        setListLiveSells(res.data);
      }
    } catch (err) {}
  };

  const getListLiveGames = async params => {
    try {
      let res = await getListLiveStream(params);
      if (res.status === 200) {
        setListLiveGames(res.data);
      }
    } catch (err) {}
  };

  const getPostLive = async () => {
    let res = await getPostDetailApi(liveSelected.id);
    if (res.status === 200) {
      dispatch(
        getPostSuccessAction([res.data], 'post_detail', window.location.href)
      );
    }
  };

  const handleMouseEnter = item => {
    setIsHover(true);
    setHoverSelected(item);
  };

  const handleMouseLeave = () => {
    setIsHover(false);
    setHoverSelected(null);
  };

  React.useEffect(() => {
    if (liveSelected) {
      getPostLive();
    }
  }, [JSON.stringify(liveSelected)]);

  React.useEffect(() => {
    if (activities.length) {
      setPostLive(activities[0]);
    }
  }, [JSON.stringify(activities)]);

  React.useEffect(() => {
    listLiveUserFollows();
    getListLiveSells({
      livestream_type: 'livestream_marketplace'
    });
    getListLiveGames({
      livestream_type: 'livestream_game'
    });
  }, []);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItem(1);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setNumberItem(2);
      } else if (window.innerWidth > 900 && window.innerWidth < 1600) {
        setNumberItem(3);
      } else if (window.innerWidth > 1600) {
        setNumberItem(4);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderLoadingVideo = () => {
    return (
      <Box sx={{ marginTop: '10px' }}>
        <Skeleton variant="rectangular" width={'100%'} height={'300px'} />
        <Skeleton />
        <Skeleton />
      </Box>
    );
  };

  const renderCarousel = (listData, renderItem: any, title, type) => {
    return (
      <CarouselV2
        title={title}
        typeShowAll={true}
        component={listData?.length ? renderItem : renderLoadingVideo}
        data={listData?.length ? listData : Array.from(Array(4).keys())}
        elOfPage={numberItem}
        styleRoot={{
          minHeight: '320px'
        }}
        styleButtonLeft={{
          width: '45px !important',
          height: '45px !important',
          left: '-12px !important',
          top: '38% !important'
        }}
        styleButtonRight={{
          width: '45px !important',
          height: '45px !important',
          right: '-22px !important',
          top: '38% !important'
        }}
        styleIcon={{
          fontSize: '16px'
        }}
        styleWrapTitle={{
          padding: '0px'
        }}
        styleTitle={{
          fontSize: '20px',
          marginBottom: '-10px',
          marginLeft: '4px',
          textTransform: 'inherit !important',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        }}
        styleSubTitle={{
          fontSize: '14px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        }}
        styleComponent={{ top: '20px' }}
        styleIconAll={{ display: 'none' }}
        styleDivider={{ display: 'none' }}
        itemComponentStyle={{
          margin: '10px 6px'
        }}
        typeCarousel="carousel_media"
        typeButton="out_box"
        actionChildren={() => {
          history.push(`/live/${type}`);
        }}
      />
    );
  };

  const renderCarouselLive = (listData: any, renderItem: any) => {
    return (
      <CarouselV2
        component={listData?.length ? renderItem : renderLoadingVideo}
        data={listData?.length ? listData : Array.from(Array(3).keys())}
        elOfPage={1}
        styleRoot={{
          minHeight: '430px'
        }}
        styleButtonLeft={{
          width: '45px !important',
          height: '45px !important',
          left: '-10px !important',
          top: '44% !important'
        }}
        styleButtonRight={{
          width: '45px !important',
          height: '45px !important',
          right: '-10px !important',
          top: '44% !important'
        }}
        styleIcon={{
          fontSize: '16px'
        }}
        styleWrapTitle={{
          padding: '0px'
        }}
        styleTitle={{
          fontSize: '20px',
          marginBottom: '-10px',
          marginLeft: '4px'
        }}
        itemComponentStyle={{
          margin: '10px 6px'
        }}
        typeCarousel="carousel_media"
        typeButton="out_box"
      />
    );
  };

  const renderEyeLive = (item, type) => {
    return (
      <Box
        className={classes.boxEye}
        sx={{
          marginLeft: type === 'account_suggest' ? '0px' : '10px',
          top: previewLive ? '12px' : '10px',
          left: previewLive ? '38px' : '0px'
        }}
      >
        {previewLive ? (
          <ButtonInherit
            label={
              <Avatar
                alt="Remy Sharp"
                src={logoEmso}
                className={classes.avatarImage}
              />
            }
            style={{
              backgroundColor: 'transparent',
              margin: '0px'
            }}
            action={() => history.push('/')}
          />
        ) : null}
        {type === 'popular' || type === 'account_suggest' ? null : (
          <ButtonInherit
            label={
              <Typography className={classes.textEye}>Trực tiếp</Typography>
            }
            style={{
              height: '28px',
              textTransform: 'uppercase',
              backgroundColor: '#D33115'
            }}
          />
        )}
        <ButtonInherit
          color={buttonColor.backgroundColor}
          label={
            <Typography className={classes.textEye}>
              <i
                className="fa-regular fa-eye"
                style={{ marginRight: '6px', fontSize: '12px' }}
              ></i>
              {item?.view_3s ? formatCountToKOrM(item.view_3s) : 0}
            </Typography>
          }
          style={{
            height: '28px',
            backgroundColor: '#666666'
          }}
        />
      </Box>
    );
  };

  const renderPlay = () => {
    return (
      <Box className={classes.playLive}>
        <i className="fa-sharp fa-regular fa-circle-play"></i>
      </Box>
    );
  };

  const renderVideo = (item, type) => {
    return (
      <Box
        className={classes.boxList}
        onMouseEnter={() => handleMouseEnter(item)}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          setLiveSelected(item);
          history.push(
            `/live/detail/${item?.id}?host=${item?.account?.username}`
          );
        }}
      >
        <img
          src={
            item.media_attachments[0].preview_url ??
            item.media_attachments[0].url
          }
          onError={(e: any) => (e.target.src = logoEmso)}
          className={classes.imageFollow}
        />
        <div
          className={classes.itemFlex}
          style={{ marginTop: '4px', height: '60px' }}
        >
          <Avatar
            alt="avatar"
            src={item?.account?.avatar_media?.preview_url}
            className={classes.avatarAccount}
          />
          <div style={{ marginLeft: '10px' }}>
            <Typography
              className={classes.lineClamp}
              sx={{ fontSize: '14px', fontWeight: '500' }}
            >
              {parse(item?.content)}
            </Typography>
            <Typography
              className={classes.lineClamp}
              sx={{
                fontSize: '14px',
                fontWeight: '500',
                opacity: '0.8'
              }}
            >
              {item?.page ? item?.page?.title : item?.account?.display_name}
            </Typography>
          </div>
        </div>
        {renderEyeLive(item, type)}
        {isHover && hoverSelected?.id === item?.id && renderPlay()}
      </Box>
    );
  };

  const renderLiveStream = () => {
    switch (match.path) {
      case PATHS.LIVESTREAM_FOLLOW:
        return (
          <Box sx={{ width: '100%' }}>
            <Box className={classes.liveFollow}>
              <Typography
                className={classes.title}
                sx={{ fontWeight: 'bold !important', paddingLeft: '50px' }}
              >
                Đang theo dõi
              </Typography>
            </Box>
            <LiveStreamFollow
              listData={listLiveFollow}
              renderVideo={renderVideo}
            />
          </Box>
        );
      case PATHS.LIVESTREAM_SELL:
        return (
          <Box sx={{ width: '100%' }}>
            <Box className={classes.liveFollow}>
              <Typography
                className={classes.title}
                sx={{ fontWeight: 'bold !important', paddingLeft: '50px' }}
              >
                Live bán hàng
              </Typography>
            </Box>
            <LiveStreamSells
              listData={listLiveFollow}
              renderVideo={renderVideo}
            />
          </Box>
        );
      case PATHS.LIVESTREAM_GAME:
        return (
          <Box sx={{ width: '100%' }}>
            <Box className={classes.liveFollow}>
              <Typography
                className={classes.title}
                sx={{ fontWeight: 'bold !important', paddingLeft: '50px' }}
              >
                Live chơi game
              </Typography>
            </Box>
            <LiveStreamGames
              listData={listLiveFollow}
              renderVideo={renderVideo}
            />
          </Box>
        );

      case PATHS.LIVESTREAM_DETAIL:
        return (
          <LiveStremDetail
            listData={listLiveFollow}
            renderVideo={renderVideo}
          />
        );

      default:
        return (
          <div style={{ width: '100%', padding: '0px 20px 30px' }}>
            <LiveStreamHome
              renderCarouselLive={renderCarouselLive}
              renderCarousel={renderCarousel}
              renderVideo={renderVideo}
              setOpenPreview={setOpenPreview}
              setLiveSelected={setLiveSelected}
              renderLoadingVideo={renderLoadingVideo}
              listLiveFollow={listLiveFollow}
              listLiveSells={listLiveSells}
              listLiveGames={listLiveGames}
            />
          </div>
        );
    }
  };

  return (
    <>
      {renderLiveStream()}

      {openPreview && Object.keys(postLive).length && (
        <DialogPreviewMedia
          open={openPreview}
          setOpen={setOpenPreview}
          post={postLive}
          postMedia={postLive}
          setPostMedia={setPostLive}
          indexMedia={indexMedia}
          setIndexMedia={setIndexMedia}
          setMediaSelected={setPostLive}
          typePreview="preview_live"
        />
      )}
    </>
  );
});

export default LiveStream;
