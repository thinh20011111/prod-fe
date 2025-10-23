import { ListItem, ListItemText, Typography } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory, useRouteMatch } from 'react-router-dom';
import { getReactionsLogs, unReactionPostApi } from 'src/apis/socialPost.api';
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

const DiaryReactionsLogs = (props: any) => {
  const { meInfo } = props;
  const history = useHistory();
  const classes = useStyles();

  const renderTitle = el => {
    if (el?.status?.account?.id === meInfo?.id) {
      return 'bài viết của mình';
    } else if ((el?.status?.group || el?.status?.page) && el?.status?.account) {
      if (el?.status?.account?.id === meInfo?.id) {
        return (
          <span>
            bài viết của{' '}
            <strong className={classes.titleBold}>
              {el?.status?.group?.title ?? el?.status?.page?.title}
            </strong>
          </span>
        );
      } else {
        return (
          <span>
            bài viết của{' '}
            <strong className={classes.titleBold}>
              {el?.status?.account?.display_name}
            </strong>{' '}
            trong{' '}
            <strong className={classes.titleBold}>
              {el?.status?.group?.title ?? el?.status?.page?.title}
            </strong>
          </span>
        );
      }
    } else if (el?.status?.account?.id !== meInfo?.id) {
      return (
        <span>
          bài viết của{' '}
          <strong className={classes.titleBold}>
            {el?.status?.account?.display_name}
          </strong>
        </span>
      );
    }
  };

  const renderItem = item => {
    return (
      <ListItem
        button
        onClick={() =>
          history.push(
            `/${
              item?.status?.page?.username ??
              item?.status?.page?.id ??
              item?.status?.group?.username ??
              item?.status?.group?.id ??
              item?.status?.account?.username ??
              item?.status?.account?.id
            }/posts/${item?.status?.id}`
          )
        }
      >
        <AvatarSocial
          type="feed"
          src={
            item?.status?.account?.avatar_media?.preview_url ??
            item?.status?.media_attachments[0]?.preview_url
          }
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                <span style={{ fontWeight: '550' }}>{meInfo.display_name}</span>
                <span style={{ padding: '0px 4px' }}>
                  {item.custom_vote_type === 'like'
                    ? 'đã thích'
                    : 'đã bày tỏ cảm xúc'}
                </span>
                <span>{renderTitle(item)}</span>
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
        dataApi={getReactionsLogs}
        apiDelete={unReactionPostApi}
        params={{ post_type: 'moment' }}
        type="moment"
        typeLoadMore="maxId"
        styleRoot={{
          boxShizing: 'border-box'
        }}
        paramsGroupBy="created_at"
      />
    </>
  );
};

export default DiaryReactionsLogs;
