import {
  Box,
  Grid,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { getPostMediaApi } from 'src/apis/socialPost.api';
import { shortenLargeNumber } from 'src/common/number';
import { formatDateTimeToStringDateTimeYear } from 'src/common/string';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

const useStyles = makeStyles((theme: Theme) => ({
  wrapVideo: {
    width: '100%',
    borderRadius: 5,
    objectFit: 'cover',
    objectPosition: 'center',
    height: 260
  },
  wrapVideoSearch: {
    width: '100%',
    borderRadius: 5,
    objectFit: 'cover',
    objectPosition: 'center',
    height: 300
  },
  wrapAccount: {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 7,
    height: 50,
    left: 5,
    zIndex: 10
  },
  gridItem: {
    paddingLeft: '12px !important',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  }
}));

const VideoCardHashTag = props => {
  const { index, item, typePage, listMoments, keyTab, typeMoment, keyword } =
    props;

  const theme: any = useTheme();
  const classes = useStyles();
  const [isHover, setIsHover] = React.useState(false);
  const [openPreview, setOpenPreview] = React.useState<any>(false);
  const [indexMedia, setIndexMedia] = React.useState(-1);
  const [postMoment, setPostMoment] = React.useState(
    typePage === 'moment-user' ? null : item
  );
  const prevIndexMedia = React.useRef(indexMedia);
  const prevTypePage = React.useRef(typePage);
  const history = useHistory();

  const getPostMediaDetail = async id => {
    if (!id) return;
    let res = await getPostMediaApi(id);

    if (res.status === 200) {
      setPostMoment(res.data);
    }
  };
  React.useEffect(() => {
    if (
      listMoments.length &&
      postMoment?.id &&
      typeMoment !== 'account_moment'
    ) {
      let indexPost = listMoments?.findIndex(
        (el: any) =>
          (typePage === 'moment-user' ? el?.status_id : el?.id) ===
          postMoment?.id
      );
      setIndexMedia(indexPost);
    }
    prevIndexMedia.current = indexMedia;
    prevTypePage.current = typePage;
  }, [listMoments?.length, postMoment?.id]);

  React.useEffect(() => {
    if (item && Object.keys(item).length && typeMoment === 'account_moment') {
      setPostMoment(item);
    }
    return () => {};
  }, [item]);

  React.useEffect(() => {
    if (indexMedia + 1 > listMoments.length || indexMedia <= -1) {
      return;
    }

    if (indexMedia >= 0 && typeMoment !== 'account_moment') {
      if (typePage === 'moment-user') {
        getPostMediaDetail(listMoments[indexMedia]?.id);
      } else {
        setPostMoment(listMoments[indexMedia]);
      }
    }
  }, [indexMedia, listMoments, typePage]);

  function formatHashtags(str) {
    if (str && str !== '') {
      const regex = /#(\S+)/g;
      // /moment/hashtag/${item}
      //style= "color:#000;
      const replacedText = str?.replace(
        regex,
        `<a href="/moment/hashtag/$1" style="color: ${
          theme.palette.mode === 'dark' ? '#fff' : '#000'
        }"><strong>#$1</strong></a>`
      );
      return <span dangerouslySetInnerHTML={{ __html: replacedText }} />;
    }
  }
  const renderText = () => {
    if (postMoment.follow_count >= 0) {
      return (
        <>
          {postMoment.title ?? postMoment.display_name}&nbsp;-&nbsp;
          {postMoment.follow_count} người theo dõi
        </>
      );
    } else if (postMoment.member_count >= 0) {
      return (
        <>
          {postMoment.title ?? postMoment.display_name}&nbsp;-&nbsp;
          {postMoment.member_count} thành viên
        </>
      );
    } else if (postMoment.followers_count >= 0) {
      return (
        <>
          {postMoment.title ?? postMoment.display_name}&nbsp;-&nbsp;
          {postMoment.followers_count} người theo dõi
        </>
      );
    } else {
      return null;
    }
  };

  const renderMomentSearch = () => {
    if (keyTab.id === 'top') {
      return (
        <>
          {typeMoment === 'account_moment' ? (
            <ListItem
              sx={{ alignItems: 'center', gap: '17px', width: '100%' }}
              button
              onClick={() => {
                history.push(
                  postMoment?.group_relationship
                    ? `/moment/group/${postMoment.id}`
                    : postMoment?.page_relationship
                    ? `/moment/page/${postMoment.id}`
                    : `/moment/user/${postMoment.id}`
                );
              }}
            >
              <ListItemAvatar>
                <AvatarSocial
                  type="feed"
                  avatarObj={postMoment?.avatar_media ?? postMoment?.banner}
                  style={{ width: 60, height: 60 }}
                />
              </ListItemAvatar>
              <ListItemText
                sx={{ marginTop: 0 }}
                primary={
                  <Typography sx={{ fontSize: '18px', fontWeight: 700 }}>
                    {postMoment.title ?? postMoment.display_name}
                  </Typography>
                }
                secondary={
                  <>
                    <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                      {renderText()}
                    </Typography>
                    <Typography
                      className={classes.lineClamp}
                      sx={{ fontWeight: 400 }}
                    >
                      {postMoment?.description}
                    </Typography>
                  </>
                }
              />
            </ListItem>
          ) : (
            <Grid
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
              key={index}
              className={classes.gridItem}
              style={{ flexDirection: 'column' }}
              item
              xs={2}
              sm={4}
              md={3}
            >
              <div
                style={{ position: 'relative' }}
                onClick={() => {
                  setOpenPreview(true);
                }}
              >
                {isHover && (
                  <video
                    style={{ position: 'absolute', top: 0, left: 0, zIndex: 8 }}
                    autoPlay
                    muted
                    className={classes.wrapVideoSearch}
                    src={postMoment?.media_attachments?.[0]?.url}
                  ></video>
                )}

                <img
                  alt=""
                  className={classes.wrapVideoSearch}
                  src={
                    postMoment?.media_attachments?.[0]?.preview_url ??
                    postMoment?.media_attachments?.[0]?.show_url
                  }
                ></img>

                <Typography
                  style={{
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: 15,
                    position: 'absolute',
                    zIndex: 10,
                    bottom: 15,
                    left: 7
                  }}
                >
                  {formatDateTimeToStringDateTimeYear(postMoment.created_at)}
                </Typography>
              </div>
              <Typography
                sx={{
                  display: '-webkit-box',
                  overflow: 'hidden',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}
              >
                {formatHashtags(postMoment?.content)}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '5px',
                  alignItems: 'center'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: '5px',
                    alignItems: 'center'
                  }}
                >
                  <AvatarSocial
                    type="feed"
                    avatarObj={postMoment?.account?.avatar_media}
                    style={{
                      width: 28,
                      height: 28,
                      flexShrink: 0
                    }}
                  />
                  <Typography style={{ fontWeight: 600, fontSize: 15 }}>
                    {postMoment?.account?.display_name}
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontSize: '15px !important',
                      color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                      fontWeight: '500 !important'
                    }}
                    noWrap
                  >
                    <i className="fa-solid fa-play"></i> &nbsp;
                    {shortenLargeNumber(postMoment?.view_3s)}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          )}
        </>
      );
    } else if (keyTab.id === 'account') {
      return (
        <ListItem
          sx={{ alignItems: 'center', gap: '17px', width: '100%' }}
          button
          onClick={() => {
            history.push(
              postMoment?.group_relationship
                ? `/moment/group/${postMoment.id}`
                : postMoment?.page_relationship
                ? `/moment/page/${postMoment.id}`
                : `/moment/user/${postMoment.id}`
            );
          }}
        >
          <ListItemAvatar>
            <AvatarSocial
              type="feed"
              avatarObj={postMoment?.avatar_media ?? postMoment?.banner}
              style={{ width: 60, height: 60 }}
            />
          </ListItemAvatar>
          <ListItemText
            sx={{ marginTop: 0 }}
            primary={
              <Typography sx={{ fontSize: '18px', fontWeight: 700 }}>
                {postMoment.title ?? postMoment.display_name}
              </Typography>
            }
            secondary={
              <>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                  {renderText()}
                </Typography>
                <Typography
                  className={classes.lineClamp}
                  sx={{ fontWeight: 400 }}
                >
                  {postMoment?.description}
                </Typography>
              </>
            }
          />
        </ListItem>
      );
    } else {
      return (
        <Grid
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          key={index}
          className={classes.gridItem}
          style={{ flexDirection: 'column' }}
          item
          xs={2}
          sm={4}
          md={3.5}
        >
          <div
            style={{ position: 'relative' }}
            onClick={() => {
              setOpenPreview(true);
            }}
          >
            {isHover && (
              <video
                style={{ position: 'absolute', top: 0, left: 0, zIndex: 8 }}
                autoPlay
                muted
                className={classes.wrapVideoSearch}
                src={postMoment?.media_attachments?.[0]?.url}
              ></video>
            )}

            <img
              alt=""
              className={classes.wrapVideoSearch}
              src={
                postMoment?.media_attachments?.[0]?.show_url ??
                postMoment?.media_attachments?.[0]?.preview_url
              }
            ></img>

            <Typography
              style={{
                color: '#fff',
                fontWeight: 600,
                fontSize: 15,
                position: 'absolute',
                zIndex: 10,
                bottom: 15,
                left: 7
              }}
            >
              {formatDateTimeToStringDateTimeYear(postMoment.created_at)}
            </Typography>
          </div>
          <div style={{ marginLeft: '5px' }}>
            <Typography
              sx={{
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}
            >
              {formatHashtags(postMoment?.content)}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '5px',
                alignItems: 'center'
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  gap: '5px',
                  alignItems: 'center'
                }}
              >
                <AvatarSocial
                  type="feed"
                  avatarObj={postMoment?.account?.avatar_media}
                  style={{
                    width: 28,
                    height: 28,
                    flexShrink: 0
                  }}
                />
                <Typography style={{ fontWeight: 600, fontSize: 15 }}>
                  {postMoment?.account?.display_name}
                </Typography>
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontSize: '15px !important',
                    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
                    fontWeight: '500 !important'
                  }}
                  noWrap
                >
                  <i className="fa-solid fa-play"></i> &nbsp;
                  {shortenLargeNumber(postMoment?.view_3s)}
                </Typography>
              </Box>
            </Box>
          </div>
        </Grid>
      );
    }
  };
  return (
    <>
      {item && !keyTab ? (
        <Grid
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
          className={classes.gridItem}
          style={{ flexDirection: 'column' }}
          key={index}
          item
          sm={6}
          md={3}
          lg={2.4}
          xl={1.7143}
        >
          <div
            style={{ position: 'relative' }}
            onClick={() => {
              if (typePage === 'moment-user') {
                getPostMediaDetail(item.id);
                setOpenPreview(true);
              } else setOpenPreview(true);
            }}
          >
            {isHover && (
              <video
                style={{ position: 'absolute', top: 0, left: 0, zIndex: 8 }}
                autoPlay
                muted
                className={classes.wrapVideo}
                src={
                  typePage === 'moment-user'
                    ? item.url
                    : postMoment?.media_attachments?.[0]?.url
                }
              ></video>
            )}

            <img
              alt=""
              className={classes.wrapVideo}
              src={
                typePage === 'moment-user'
                  ? item.preview_url ?? item.show_url
                  : postMoment?.media_attachments?.[0]?.preview_url ??
                    postMoment?.media_attachments?.[0]?.show_url
              }
            ></img>

            {typePage !== 'moment-user' && (
              <div className={classes.wrapAccount}>
                <AvatarSocial
                  type="feed"
                  avatarObj={postMoment?.account?.avatar_media}
                  style={{
                    width: 28,
                    height: 28,
                    flexShrink: 0,
                    flexGrow: 0
                  }}
                />{' '}
                &nbsp;
                <Typography
                  style={{ color: '#fff', fontWeight: 600, fontSize: 15 }}
                >
                  {postMoment?.account?.display_name}
                </Typography>
              </div>
            )}
            <Box
              sx={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                zIndex: 8
              }}
            >
              <Typography
                sx={{
                  fontSize: '15px !important',
                  color: '#fff',
                  fontWeight: '500 !important'
                }}
                noWrap
              >
                <i className="fa-solid fa-play"></i> &nbsp;
                {shortenLargeNumber(item?.status_media?.view_3s)}
              </Typography>
            </Box>
          </div>
          <Typography
            sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical'
            }}
          >
            {/* {typePage === 'moment-user'
              ? item.description && formatHashtags(item.description)
              : formatHashtags(postMoment?.content) ?? ''} */}
          </Typography>
        </Grid>
      ) : (
        renderMomentSearch()
      )}
      {openPreview && postMoment && (
        <DialogPreviewMedia
          open={openPreview}
          setOpen={setOpenPreview}
          indexMedia={indexMedia}
          post={{
            media_attachments: postMoment.media_attachments
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={index => {}}
          postMedia={postMoment}
          setPostMedia={setPostMoment}
          listMoments={listMoments}
          typeMomentVideo={!!keyword ? 'moment-search' : ''}
          keyword={keyword}
        />
      )}
    </>
  );
};

export default VideoCardHashTag;
