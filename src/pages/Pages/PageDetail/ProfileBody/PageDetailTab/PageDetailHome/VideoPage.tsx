import React from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import { Theme, Typography, Button, Grid, Box, Skeleton } from '@mui/material';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { getPostDetailApi } from 'src/apis/socialPost.api';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import RenderReactionImg from 'src/components/ReactEmoji/RenderReactionImg';
import { listReactCount } from 'src/constants/common';
import DialogViewReaction from 'src/components/Dialog/DialogViewReation';
import { getPostMediaApi } from 'src/apis/socialPost.api';
import { handleTimeShow } from 'src/helpers/string';
import imageDefault from 'src/assets/images/group_cover.png';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px 0px 0px',
        borderRadius: '10px !important',
        padding: '15px',
        ...boxShadow,
        border: '0px !important'
      },
      wrapImage: {
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        height: '100%',
        display: 'inline-block',
        objectFit: 'cover',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      title: {
        fontSize: '17px',
        fontWeight: '600',
        '&:hover': {
          textDecoration: 'underline',
          cursor: 'pointer'
        }
      },
      reactionSize: {
        marginLeft: '3px',
        fontSize: '15px',
        '&:hover': {
          textDecoration: 'underline',
          cursor: 'pointer'
        }
      },
      reactionCount: {
        display: 'flex',
        marginTop: '5px',
        borderRadius: 10,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      reactionCountNoContent: {
        display: 'flex',
        marginTop: '5px',
        borderRadius: 10,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      commentCount: {
        fontSize: '13px',
        fontWeight: '400',
        marginLeft: '3px',
        marginTop: '3px',
        '&:hover': {
          textDecoration: 'underline',
          cursor: 'pointer'
        }
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }
    }),
  { index: 1 }
);

function VideoPage(props) {
  const classes = useStyles();
  const { itemData, action, isDesktopResolution, pageInfo, isLoadingVideo } =
    props;
  const [open, setOpen] = React.useState(false);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [postMedia, setPostMedia] = React.useState<any>(null);
  const [postDetail, setPostDetail] = React.useState<any>({});
  const [countReaction, setCountReaction] = React.useState<any>(0);
  const [openViewReaction, setOpenViewReaction] = React.useState(false);
  let timeCreated = handleTimeShow(postDetail?.created_at);

  const getPostMediaDetail = async () => {
    let res = await getPostMediaApi(mediaSelected);

    if (res.status === 200) {
      setPostMedia(res.data);
    }
  };

  React.useEffect(() => {
    if (mediaSelected) {
      setOpen(true);

      getPostMediaDetail();
    }
  }, [mediaSelected]);

  const fetchPostDetail = async id => {
    let res = await getPostDetailApi(id);
    if (res.status === 200) {
      setPostDetail(res.data);
    }
  };

  React.useEffect(() => {
    if (itemData?.length) {
      fetchPostDetail(itemData[0].status_id);
    }
  }, [itemData]);

  const getReactCount = key => {
    return postDetail?.reactions?.find(el => el[key] || el[key] === 0)
      ? postDetail?.reactions?.find(el => el[key] || el[key] === 0)[key]
      : 0 ?? 0;
  };

  React.useEffect(() => {
    if (postDetail) {
      let countReactionEmoji = listReactCount?.reduce(
        (total, el) => total + getReactCount(el),
        0
      );
      setCountReaction(countReactionEmoji);
    }
  }, [JSON.stringify(postDetail)]);

  return (
    <>
      {isLoadingVideo ? (
        <Box
          className={classes.cardRoot}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            <Skeleton variant="text" sx={{ width: '130px', height: '30px' }} />
          </Box>
          <Skeleton
            variant="rectangular"
            sx={{
              width: '100%',
              height: '300px',
              borderRadius: '12px',
              margin: '5px 0'
            }}
          />
          <Skeleton variant="text" sx={{ width: '100%', height: '30px' }} />
        </Box>
      ) : itemData?.length ? (
        <Box
          className={classes.cardRoot}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <Typography style={{ fontSize: 19 }}>
            <b>Video</b>
            <Button
              onClick={() => {
                action && action();
              }}
              sx={{ float: 'right', marginTop: '-4px', marginRight: '-6px' }}
            >
              <Typography
                style={{
                  textTransform: 'none',
                  fontSize: '16px',
                  color: buttonColor.backgroundColor
                }}
              >
                Xem tất cả video
              </Typography>
            </Button>
          </Typography>

          <Grid container spacing={0.5}>
            {itemData?.map((el: any, index) => (
              <Grid
                onClick={() => {
                  setOpen(true);
                  setMediaSelected(el.id);
                  setIndexMedia(index);
                }}
                item
                xs={12}
              >
                <Grid container>
                  <div
                    className={classes.wrapImage}
                    style={{
                      borderRadius: '12px'
                    }}
                  >
                    <img
                      src={el.preview_remote_url || el.preview_url || el.url}
                      className={classes.wrapImage}
                      style={{
                        maxHeight: isDesktopResolution ? '350px' : '500px',
                        borderRadius: '12px'
                      }}
                      onError={(e: any) =>
                        (e.target.src =
                          pageInfo?.banner !== null
                            ? pageInfo.banner.preview_url
                            : imageDefault)
                      }
                    ></img>
                  </div>
                  <Grid item className={classes.title}>
                    <div className={classes.lineClamp}>{el.description}</div>
                  </Grid>
                </Grid>
              </Grid>
            ))}
            {countReaction > 0 && (
              <Grid
                container
                onClick={() => setOpenViewReaction(true)}
                className={
                  postDetail?.content
                    ? classes.reactionCount
                    : classes.reactionCountNoContent
                }
              >
                <span>
                  <RenderReactionImg
                    post={postDetail}
                    reactions={postDetail.reactions}
                  />
                </span>
                <span
                  onClick={() => setOpenViewReaction(true)}
                  className={classes.reactionSize}
                >
                  {countReaction}
                </span>
              </Grid>
            )}
            <Grid
              container
              onClick={() => {
                setOpen(true);
                setMediaSelected(postDetail?.media_attachments[0].id);
              }}
              className={classes.commentCount}
            >
              {postDetail?.replies_count} lượt bình luận · {timeCreated}
            </Grid>
          </Grid>
        </Box>
      ) : null}
      {openViewReaction ? (
        <DialogViewReaction
          open={openViewReaction}
          setOpen={setOpenViewReaction}
          post={postDetail}
        />
      ) : null}

      {open && mediaSelected && (
        <DialogPreviewMedia
          open={open}
          setOpen={setOpen}
          indexMedia={indexMedia}
          post={{
            media_attachments: itemData
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={setMediaSelected}
          postMedia={postMedia}
          setPostMedia={setPostMedia}
        />
      )}
    </>
  );
}

export default VideoPage;
