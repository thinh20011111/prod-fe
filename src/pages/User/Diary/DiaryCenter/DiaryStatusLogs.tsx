import { ListItem, ListItemText, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import ListItemDiary from 'src/components/List/ListItemDiary';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      titleBold: {
        fontWeight: '500 !important'
      }
    }),
  { index: 1 }
);

const DiaryStatusLogs = (props: any) => {
  const { meInfo, getData, unItem, params } = props;
  const history = useHistory();
  const classes = useStyles();

  const renderItem = item => {
    const renderText = type => {
      if (type?.comment_type) {
        if (
          type?.comment_type === 'user_comment_user' ||
          type?.comment_type === 'user_comment_page' ||
          type?.comment_type === 'page_comment_user' ||
          type?.comment_type === 'page_comment_page'
        ) {
          return (
            <>
              đã bình luận về bài viết của
              <span style={{ fontWeight: '550' }}>
                {' '}
                {type?.in_reply_to_account?.display_name ??
                  type?.in_reply_to_page?.title}
              </span>
            </>
          );
        }
        if (
          type?.comment_type === 'user_comment_self' ||
          type?.comment_type === 'page_comment_self'
        ) {
          return 'bình luận về bài viết của chính họ';
        }
        if (
          type?.comment_type === 'user_reply_self' ||
          type?.comment_type === 'page_reply_self'
        ) {
          return 'đã phản hồi bình luận của chính họ';
        }
        if (
          type?.comment_type === 'user_reply_user' ||
          type?.comment_type === 'user_reply_page' ||
          type?.comment_type === 'page_reply_user' ||
          type?.comment_type === 'page_reply_page'
        ) {
          return (
            <>
              đã phản hồi bình luận của
              <span style={{ fontWeight: '550' }}>
                {' '}
                {type?.in_reply_to_account?.display_name ??
                  type?.in_reply_to_page?.title}
              </span>
            </>
          );
        }
      } else if (type?.post_type) {
        if (type?.post_type === 'post_status') return 'đã đăng một bài viết';
        if (
          type?.post_type === 'post_target_account' ||
          type?.post_type === 'post_event' ||
          type?.post_type === 'post_group' ||
          type?.post_type === 'post_course' ||
          type?.post_type === 'post_project' ||
          type?.post_type === 'post_page'
        )
          return (
            <>
              đã đăng một bài viết trong
              <span style={{ fontWeight: '550' }}>
                {' '}
                {type?.target_account?.display_name ??
                  type?.event?.title ??
                  type?.group?.title ??
                  type?.course?.title ??
                  type?.project?.title ??
                  type?.page?.title}
              </span>
            </>
          );
        if (type?.post_type === 'share_post') return 'đã chia sẻ một bài viết';
        if (type?.post_type === 'share_event') return 'đã chia sẻ một sự kiện';
        if (type?.post_type === 'share_course')
          return 'đã chia sẻ một khóa học';
        if (type?.post_type === 'share_project')
          return 'đã chia sẻ một dự án gọi vốn';
        if (type?.post_type === 'share_group')
          return 'đã chia sẻ một bài viết của nhóm';
        if (type?.post_type === 'share_recruit')
          return 'đã chia sẻ một bài tuyển dụng';
        if (type?.post_type === 'share_music') return 'đã chia sẻ một bài hát';
      } else
        return (
          <>
            {meInfo?.id === type?.target_account?.id ? (
              'đã thêm một bài viết lên dòng thời gian của bạn'
            ) : (
              <>
                {type?.target_account ? (
                  <>
                    đã đăng một bài viết trong
                    <span style={{ fontWeight: '550' }}>
                      {' '}
                      {type?.target_account?.display_name}
                    </span>
                  </>
                ) : (
                  <>
                    {type?.in_reply_to_id
                      ? 'đã nhắc đến bạn trong một bình luận'
                      : 'đã gắn thẻ bạn trong một bài viết'}
                    <span style={{ fontWeight: '550' }}>
                      {' '}
                      {type?.account?.display_name}
                    </span>
                  </>
                )}
              </>
            )}
          </>
        );
    };
    return (
      <ListItem
        button
        onClick={() =>
          history.push(
            `/${
              item?.root_owner_id
                ? item?.root_owner_id
                : item?.page?.username ??
                  item?.page?.id ??
                  item?.group?.username ??
                  item?.group?.id ??
                  item?.account?.username ??
                  item?.account?.id
            }/posts/${
              item?.in_reply_to_parent_id
                ? item?.in_reply_to_parent_id
                : item?.in_reply_to_id ?? item?.id
            }`
          )
        }
      >
        <AvatarSocial
          type="feed"
          src={
            item?.page_owner
              ? item?.page_owner?.avatar_media?.preview_url
              : item?.account?.avatar_media?.preview_url ??
                item?.media_attachments[0]?.preview_url
          }
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                <span style={{ fontWeight: '550' }}>
                  {item?.page_owner
                    ? item?.page_owner?.title
                    : item?.account?.display_name}
                </span>

                <span style={{ padding: '0px 4px' }}>{renderText(item)}</span>
              </Typography>

              <Typography style={{ fontSize: 13, fontWeight: '400' }}>
                {new Date(item.created_at).getHours() < 10
                  ? `0${new Date(item.created_at).getHours()}`
                  : new Date(item.created_at).getHours()}
                :
                {new Date(item.created_at).getMinutes() < 10
                  ? `0${new Date(item.created_at).getMinutes()}`
                  : new Date(item.created_at).getMinutes()}
              </Typography>
            </>
          }
        />
      </ListItem>
    );
  };

  return (
    <>
      <ListItemDiary
        renderItem={renderItem}
        dataApi={getData}
        apiDelete={unItem}
        params={params}
        typeLoadMore="maxId"
        styleRoot={{
          boxShizing: 'border-box'
        }}
        paramsGroupBy="created_at"
        type="status"
      />
    </>
  );
};

export default DiaryStatusLogs;
