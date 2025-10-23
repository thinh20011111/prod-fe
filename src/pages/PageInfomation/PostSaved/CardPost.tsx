import { Box, Link, ListItemText, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import parse from 'html-react-parser';
import React from 'react';
import { useRouteMatch } from 'react-router-dom';
import imageDefault from 'src/assets/images/group_cover.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { PATHS } from 'src/constants/paths';
import { boxShadow, lineClamp } from 'src/constants/styles';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: 'auto',
    borderRadius: 10,
    margin: '8px',
    padding: 16,
    ...boxShadow,
    display: 'flex',
    alignItems: 'space-between',
    overflow: 'hidden'
  },
  wrapMedia: {
    height: 150,
    width: 150,
    borderRadius: 10,
    objectFit: 'cover'
  },
  block: {
    height: 150,
    width: 150,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    background: '#d0d4d4'
  },
  overlay: {
    position: 'relative'
  },
  bgWrap: {
    height: 150,
    width: 150,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
    position: 'absolute',
    top: 0,
    left: 0
  },
  wrapContent: {
    width: '100%',
    marginLeft: 10,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  wrapAction: { display: 'flex', alignItems: 'center', marginTop: 10 },
  content: {
    ...lineClamp(2)
  } as any,
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'break-word'
  }
}));

const CardPost = props => {
  const classes = useStyles();
  const {
    post,
    handleActionMenu,
    type,
    isLoading,
    setIsLoading,
    postType,
    isBlocked
  } = props;
  const match = useRouteMatch();
  const [itemSelected, setItemSelected] = React.useState(null);

  const renderMedia = () => {
    if (isBlocked) {
      return (
        <div className={classes.block}>
          <VisibilityOffIcon fontSize="large" color="disabled" />
        </div>
      );
    } else if (post?.status?.media_attachments?.length) {
      if (
        post?.status?.media_attachments[0].url.includes('.mp4') ||
        post?.status?.media_attachments[0].url.includes('.mov') ||
        post?.status?.media_attachments[0].url.includes('.qt')
      ) {
        return (
          <div className={classes.overlay}>
            <i
              style={{
                color: 'white',
                position: 'absolute',
                top: 60,
                left: 58,
                zIndex: 10
              }}
              className="far fa-play-circle fa-2x"
            ></i>
            <div className={classes.bgWrap}></div>
            <video
              style={{ backgroundColor: 'black' }}
              className={classes.wrapMedia}
              src={
                post?.status?.media_attachments[0].url ||
                post?.status?.media_attachments[0].preview_remote_url ||
                post?.status?.media_attachments[0].preview_url
              }
            />
          </div>
        );
      } else {
        return (
          <img
            className={classes.wrapMedia}
            src={
              post?.status?.media_attachments[0].preview_remote_url ||
              post?.status?.media_attachments[0].preview_url ||
              post?.status?.media_attachments[0].url
            }
            onError={(e: any) =>
              (e.target.src =
                post?.status?.account.banner !== null
                  ? post?.status?.account.banner.preview_url
                  : imageDefault)
            }
            alt={post?.status?.content}
          />
        );
      }
    } else if (post?.status?.page) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.page?.avatar_media?.preview_url ||
              post?.page?.avatar_media?.show_url ||
              post?.page?.avatar_media?.url) ??
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              post?.page?.avatar_media !== null
                ? post?.page?.avatar_media?.preview_url
                : imageDefault)
          }
          alt={post?.page?.title}
        />
      );
    } else if (post?.status?.card || post?.status?.reblog?.card) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            post?.status?.card?.image ??
            post?.status?.card?.url ??
            post?.status?.reblog?.card?.image ??
            post?.status?.reblog?.card?.url ??
            post?.status?.account?.avatar_media?.url ??
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              post?.status?.account.banner !== null
                ? post?.status?.account.banner.preview_url
                : imageDefault)
          }
          alt={post?.status?.content}
        />
      );
    } else if (post?.status?.reblog) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.status?.reblog?.media_attachments[0]?.preview_remote_url ??
              post?.status?.reblog?.media_attachments[0]?.preview_url ??
              post?.status?.reblog?.media_attachments[0]?.show_url) ||
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              (post?.status?.reblog?.media_attachments[0]?.preview_remote_url ??
                post?.status?.reblog?.media_attachments[0]?.preview_url ??
                post?.status?.reblog?.media_attachments[0]?.show_url) !== null
                ? post?.status?.reblog?.media_attachments[0]
                    ?.preview_remote_url ??
                  post?.status?.reblog?.media_attachments[0]?.preview_url ??
                  post?.status?.reblog?.media_attachments[0]?.show_url
                : imageDefault)
          }
          alt={post?.status?.reblog?.content}
        />
      );
    } else if (post?.status?.share_product_or_course) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            post?.status?.share_product_or_course?.preview_url || imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              post?.status?.share_product_or_course?.preview_url !== null
                ? post?.status?.share_product_or_course?.preview_url
                : imageDefault)
          }
          alt={post?.status?.share_product_or_course?.title}
        />
      );
    } else if (post?.status?.shared_recruit) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.status?.shared_recruit?.banner?.preview_url ??
              post?.status?.shared_recruit?.banner?.show_url) ||
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              (post?.status?.shared_recruit?.banner?.preview_url ??
                post?.status?.shared_recruit?.banner?.show_url) !== null
                ? post?.status?.shared_recruit?.preview_url
                : imageDefault)
          }
          alt={post?.status?.shared_recruit?.title}
        />
      );
    } else if (post?.status?.shared_project) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.status?.shared_project?.banner?.preview_url ??
              post?.status?.shared_project?.banner?.show_url) ||
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              (post?.status?.shared_project?.banner?.preview_url ??
                post?.status?.shared_project?.banner?.show_url) !== null
                ? post?.status?.shared_project?.preview_url
                : imageDefault)
          }
          alt={post?.status?.shared_project?.title}
        />
      );
    } else if (post?.status?.shared_event) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.status?.shared_event?.banner?.preview_url ??
              post?.status?.shared_event?.banner?.show_url) ||
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              (post?.status?.shared_event?.banner?.preview_url ??
                post?.status?.shared_event?.banner?.show_url) !== null
                ? post?.status?.shared_event?.preview_url
                : imageDefault)
          }
          alt={post?.status?.shared_event?.title}
        />
      );
    } else if (post?.status?.shared_music) {
      return (
        <img
          className={classes.wrapMedia}
          src={
            (post?.status?.shared_music?.banner?.preview_url ??
              post?.status?.shared_music?.banner?.show_url) ||
            imageDefault
          }
          onError={(e: any) =>
            (e.target.src =
              (post?.status?.shared_music?.banner?.preview_url ??
                post?.status?.shared_music?.banner?.show_url) !== null
                ? post?.status?.shared_music?.preview_url
                : imageDefault)
          }
          alt={post?.status?.shared_music?.name}
        />
      );
    } else {
      return (
        <img
          className={classes.wrapMedia}
          src={post?.status?.account?.avatar_media?.url ?? imageDefault}
          onError={(e: any) =>
            (e.target.src =
              post?.status?.account.banner !== null
                ? post?.status?.account.banner.preview_url
                : imageDefault)
          }
          alt={post?.status?.content}
        />
      );
    }
  };

  const handleRenderTitle = () => {
    if (isBlocked) {
      return 'Mục này chưa thể hiển thị ngay.';
    } else {
      return post?.status?.content?.length
        ? parse(post?.status?.content)
        : renderTitle();
    }
  };

  const renderTitle = () => {
    if (post?.status?.media_attachments?.length) {
      if (
        (post?.status?.media_attachments.length === 1 &&
          (post?.status?.media_attachments[0].url.includes('.mp4') ||
            post?.status?.media_attachments[0].url.includes('.mov'))) ||
        post?.status?.media_attachments[0].url.includes('.qt')
      ) {
        return '1 video';
      } else if (
        post?.status?.media_attachments.length === 1 &&
        (post?.status?.media_attachments[0].url.includes('.img') ||
          post?.status?.media_attachments[0].url.includes('.jpg'))
      ) {
        return '1 ảnh';
      } else {
        return 'Media';
      }
    } else {
      return (
        post?.page?.title ??
        post?.status?.group?.title ??
        post?.status?.shared_event?.title ??
        post?.status?.shared_project?.title ??
        post?.status?.shared_recruit?.title ??
        post?.status?.share_product_or_course?.title ??
        post?.status?.reblog?.content ??
        post?.status?.shared_music?.name ??
        'Bài viết đã lưu'
      );
    }
  };
  const renderLink = () => {
    if (isBlocked) {
      return null;
    } else if (post?.status?.group) {
      if (post?.status?.media_attachments[0]?.type === 'video') {
        const idVideo = post?.status?.media_attachments[0]?.id;
        return `/${post?.status?.group.id}/posts/${post?.status?.id}?mediaId=${idVideo}&type=post_saved`;
      }
      return `/${post?.status?.group.id}/posts/${post?.status?.id}`;
    } else if (
      post?.status?.page &&
      post?.status?.media_attachments[0]?.type === 'video'
    ) {
      if (postType === 'moment') {
        if (match.path === PATHS.PAGE_SAVED) {
          return `/moment/?mediaId=${post?.status?.media_attachments[0].id}&type=post_saved`;
        } else {
          return `/moment/?mediaId=${post?.status?.media_attachments[0].id}`;
        }
      } else if (type === 'watchSaved') {
        return `/watch/?v=${post?.status?.media_attachments[0].id}&type=post_saved`;
      } else {
        return `/watch/?v=${post?.status?.media_attachments[0].id}`;
      }
    } else if (post?.page) {
      return `/page/${post?.page?.username ?? post?.page?.id}`;
    }
    return `/${post?.status?.account?.username}/posts/${post?.status?.id}`;
  };

  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <Link href={renderLink()} underline="hover">
        {renderMedia()}
      </Link>

      <div className={classes.wrapContent}>
        <ListItemText
          primary={
            <Link
              href={renderLink()}
              sx={{
                fontWeight: 700,
                fontSize: '20px',
                color: 'text.primary'
              }}
              underline="hover"
            >
              <Typography
                fontSize={20}
                fontWeight={700}
                className={classes.content}
              >
                {handleRenderTitle()}
              </Typography>
            </Link>
          }
          secondary={
            isBlocked
              ? 'Những cài đặt quyền riêng tư này có thể đã thay đổi hoặc hết hạn.'
              : post?.status
              ? `Bài viết • Đã lưu vào ${
                  post?.bookmark_collection
                    ? post?.bookmark_collection.name
                    : 'Mục đã lưu'
                }`
              : post?.page
              ? `Trang • Đã lưu vào ${
                  post?.bookmark_collection
                    ? post?.bookmark_collection.name
                    : 'Mục đã lưu'
                }`
              : 'Những cài đặt quyền riêng tư này có thể đã thay đổi hoặc hết hạn.'
          }
        />
        {post?.status && !isBlocked ? (
          <div className={classes.wrapAction}>
            <AvatarSocial
              type="feed"
              style={{ width: '40px', height: '40px', flexShrink: 0 }}
              avatarObj={
                post?.status?.page
                  ? post?.page?.avatar_media?.preview_url ||
                    post?.page?.avatar_media?.show_url ||
                    post?.page?.avatar_media?.url
                  : post?.status?.account?.avatar_media
                  ? post?.status?.account?.avatar_media?.url
                  : imageDefault
              }
            />

            <Typography
              style={{ marginLeft: 10 }}
              className={classes.lineClamp}
            >
              Đã lưu từ bài viết của{' '}
              <Link
                href={
                  post.status?.page
                    ? `/page/${
                        post?.status?.page?.username ?? post?.status?.page?.id
                      }`
                    : `/user/${post?.status?.account?.id}`
                }
                underline="hover"
                sx={{ fontWeight: 500, color: 'text.primary' }}
              >
                {post.status?.page
                  ? post?.status?.page?.title
                  : post?.status?.account?.display_name}
              </Link>
              {post.status?.group ? (
                <Typography component="span">
                  {' '}
                  trong{' '}
                  <Link
                    href={`/group/${post?.status?.group?.id}`}
                    underline="hover"
                    sx={{ fontWeight: 500, color: 'text.primary' }}
                  >
                    {post?.status?.group?.title}
                  </Link>
                </Typography>
              ) : null}
            </Typography>
          </div>
        ) : null}
        <div
          style={{ justifyContent: 'flex-end' }}
          className={classes.wrapAction}
        >
          <ButtonInherit
            action={() => {
              handleActionMenu({
                bookmark_id: post.id
              });
              setIsLoading(true);
              setItemSelected(post.id);
            }}
            label="Bỏ lưu"
            loading={isLoading && itemSelected === post.id ? true : false}
          />
        </div>
      </div>
    </Box>
  );
};

export default CardPost;
