import { Box, Grid, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import PerfectScrollbar from 'react-perfect-scrollbar';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import { getPostDetailApi } from 'src/apis/socialPost.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import MediaPreview from 'src/components/ImageGrid/components/MediaPreview';
import SocialContent from 'src/components/SocialPost/SocialContent';
import SocialPostAction from 'src/components/SocialPost/SocialPostAction';
import SocialPostInformation from 'src/components/SocialPost/SocialPostInformartion';
import { buttonColor } from 'src/constants/styles';
import { getPostSuccessAction } from 'src/store/action/socialPostAction';
import {
  newPeopleJoin,
  subStreaming,
  unSubStreaming
} from 'src/socket/Streaming';
import {
  addLiveStreamSocket,
  resetLiveStreamSocket
} from 'src/store/action/socialLiveStreamAction';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        width: '100%',
        display: 'flex',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#FAFAFA'
      },
      boxVideo: {
        backgroundColor: '#000',
        height: '50vh',
        display: 'flex'
      },
      typing: {
        width: '240px',
        height: '12px !important',
        position: 'relative',
        padding: '8px 4px',
        borderRadius: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      typingDot: {
        float: 'left',
        width: '6px',
        height: '6px',
        margin: '0 3px',
        background: theme.palette.mode === 'light' ? '#8d8c91' : '#FAFAFA',
        borderRadius: '50%',
        opacity: '0'
      },
      typingText: {
        marginLeft: '6px',
        fontColor: theme.palette.mode === 'light' ? '#8d8c91' : '#FAFAFA'
      },
      boxEye: {
        position: 'absolute',
        top: '10px',
        marginLeft: '10px',
        zIndex: '1000'
      },
      avatarImage: {
        width: '40px !important',
        height: '40px !important'
      },
      textEye: {
        fontSize: '12px  !important',
        fontWeight: '500 !important',
        color: '#fff'
      },
      title: {
        fontSize: '22px !important',
        fontWeight: '600 !important',
        padding: '10px 15px 0px !important',
        color: theme.palette.mode === 'light' ? '#8d8c91' : '#fff'
      }
    }),
  { index: 1 }
);

interface propsDetails {
  listData: any[];
  renderVideo: any;
}

const LiveStremDetail = (props: propsDetails) => {
  const { listData, renderVideo } = props;
  const history = useHistory();
  const classes = useStyles();
  const dispatch = useDispatch();
  const match: any = useRouteMatch();
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];

  const liveStreamSocket = useSelector(
    (state: any) => state.socialLiveStreamReducer.liveStreamSocket
  );
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [loadSuccess, setLoadSuccess] = React.useState<any>(false);
  const [openPreview, setOpenPreview] = React.useState(false);
  const [postDetail, setPostDetail] = React.useState<any>(null);
  const isMobile = useMatchMedia('(min-width:500px)', true);
  const postId = match.params.id;
  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }
  let query = useQuery();
  let typeLive: any = query.get('host');
  const videoRef: any = React.useRef();

  React.useEffect(() => {
    dispatch(addLiveStreamSocket(postDetail));

    if (postDetail?.page?.id) {
      subStreaming(postDetail?.id, meInfo?.id, postDetail.page.id);
    } else {
      subStreaming(postDetail?.id, meInfo?.id, null);
    }
    newPeopleJoin(postDetail?.id, {
      userId: meInfo?.id,
      display_name: meInfo?.display_name
    });

    return () => {
      if (postDetail?.page?.id) {
        unSubStreaming(postDetail.id, meInfo?.id, postDetail.page.id);
      } else {
        unSubStreaming(postDetail?.id, meInfo?.id, null);
      }
      dispatch(resetLiveStreamSocket());
    };
  }, [JSON.stringify(postDetail)]);

  const fetchPostDetail = async id => {
    try {
      let res = await getPostDetailApi(id);
      if (res.status === 200) {
        dispatch(
          getPostSuccessAction([res.data], 'post_detail', window.location.href)
        );
      }
    } catch (error) {}
    setLoadSuccess(true);
  };

  React.useEffect(() => {
    if (postId) {
      fetchPostDetail(postId);
    }
  }, [postId]);

  React.useEffect(() => {
    if (activities.length) {
      setPostDetail(activities[0]);
    }
  }, [JSON.stringify(activities), JSON.stringify(postDetail)]);

  const renderEyeLive = () => {
    return (
      <Box
        className={classes.boxEye}
        sx={{
          marginLeft: '10px',
          top: '16px',
          left: '0px'
        }}
      >
        <ButtonInherit
          label={<Typography className={classes.textEye}>Trực tiếp</Typography>}
          style={{
            height: '28px',
            textTransform: 'uppercase',
            backgroundColor: '#D33115'
          }}
        />
        {liveStreamSocket?.eye ? (
          <ButtonInherit
            color={buttonColor.backgroundColor}
            label={
              <Typography className={classes.textEye}>
                <i
                  className="fa-regular fa-eye"
                  style={{ marginRight: '6px', fontSize: '12px' }}
                ></i>
                {liveStreamSocket?.eye}
              </Typography>
            }
            style={{
              height: '28px',
              backgroundColor: '#666666'
            }}
          />
        ) : null}
      </Box>
    );
  };

  return (
    <div
      className={classes.root}
      style={{ flexDirection: isMobile ? 'row' : 'column' }}
    >
      <div
        style={{
          width: !isMobile ? '100%' : 'calc(100% - 390px)'
        }}
      >
        <div className={classes.boxVideo}>
          {renderEyeLive()}

          <div style={{ width: '100%' }}>
            {postDetail && (
              <>
                <MediaPreview
                  videoRef={videoRef}
                  postMedia={postDetail}
                  medias={postDetail?.media_attachments}
                  setPostData={setPostDetail}
                  typeLive={typeLive}
                  openPreview={openPreview}
                  setOpenPreview={setOpenPreview}
                />
              </>
            )}
          </div>
        </div>
        <div>
          {listData?.length ? (
            <Box>
              <Typography
                className={classes.title}
                sx={{ fontWeight: 'bold !important', paddingLeft: '50px' }}
              >
                Video LIVE được đề xuất
              </Typography>
              <Grid container spacing={2} sx={{ padding: '0px 20px' }}>
                {listData?.map((item, index) => (
                  <Grid key={index} item lg={4} md={6} sm={12}>
                    {renderVideo(item, '')}
                  </Grid>
                ))}
              </Grid>
            </Box>
          ) : null}
        </div>
      </div>
      {postDetail ? (
        <PerfectScrollbar
          options={{ suppressScrollX: true }}
          style={{
            width: !isMobile ? '100%' : '390px',
            height: 'calc(100% - 50px)',
            maxHeight: liveStreamSocket?.userJoin ? '900px' : '100%',
            position: 'fixed',
            right: '0',
            borderLeft: '1px solid #ccc'
          }}
        >
          <SocialPostInformation
            key={`${postDetail.id}-postInformation`}
            post={postDetail}
            setPostData={setPostDetail}
            type="previewMedia"
          />
          <SocialContent
            key={`${postDetail.id}-socialContent`}
            post={postDetail}
            setPostData={setPostDetail}
            type="previewMedia"
          />
          <SocialPostAction
            type="previewMedia"
            key={`${postDetail.id}-socialAction`}
            post={liveStreamSocket?.id ? liveStreamSocket : postDetail}
            setPostData={setPostDetail}
            typeLive={typeLive}
            typeComment="liveChat"
          />
          {postDetail.isTyping && (
            <div id="typing" className={classes.typing}>
              <div className={`typing__dot ${classes.typingDot}`}></div>
              <div className={`typing__dot ${classes.typingDot}`}></div>
              <div className={`typing__dot ${classes.typingDot}`}></div>
              <Typography className={classes.typingText} variant="caption">
                Ai đó đang viết bình luận ...
              </Typography>
            </div>
          )}

          {liveStreamSocket?.userJoin ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff',
                position: 'fixed',
                bottom: '5px',
                marginLeft: '10px',
                width: '100%'
              }}
            >
              <i
                className="fa-regular fa-arrow-right-from-bracket"
                style={{
                  borderRadius: '50%',
                  padding: '4px',
                  background: '#16182399',
                  color: '#fff',
                  fontSize: '10px',
                  marginRight: '5px'
                }}
              ></i>
              <Typography>
                <span style={{ color: '#16182399' }}>
                  {liveStreamSocket?.userJoin?.display_name}
                </span>{' '}
                đã tham gia
              </Typography>
            </Box>
          ) : null}
          {liveStreamSocket?.follow ? (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff',
                position: 'fixed',
                bottom: '5px',
                marginLeft: '10px',
                width: '100%'
              }}
            >
              <i
                className="fa-regular fa-arrow-right-from-bracket"
                style={{
                  borderRadius: '50%',
                  padding: '4px',
                  background: '#16182399',
                  color: '#fff',
                  fontSize: '10px',
                  marginRight: '5px'
                }}
              ></i>
              <Typography>
                <span style={{ color: '#16182399' }}>
                  {liveStreamSocket?.follow?.display_name}
                </span>{' '}
                đã follow chủ phòng
              </Typography>
            </Box>
          ) : null}
        </PerfectScrollbar>
      ) : null}
    </div>
  );
};

export default LiveStremDetail;
