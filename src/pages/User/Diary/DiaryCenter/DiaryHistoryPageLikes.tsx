import { ListItem, ListItemText, Typography } from '@mui/material';import * as React from 'react';
import { useHistory } from 'react-router-dom';
import { likeFollowPage } from 'src/apis/socialPages.api';
import { getListPageLikes } from 'src/apis/socialUser';
import ListItemDiary from 'src/components/List/ListItemDiary';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';

export default function FolderList(props) {
  const { meInfo } = props;
  const history = useHistory();

  const renderItem = (el: any) => {
    return (
      <ListItem
        button
        onClick={() =>
          history.push(
            `/page/${el?.page?.username ?? el?.page.id}
        `
          )
        }
      >
        <AvatarSocial
          type="feed"
          src={
            el?.page.avatar_media?.preview_url ??
            el?.page.avatar_media?.show_url
          }
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                {
                  <span style={{ fontWeight: '550' }}>
                    {meInfo.display_name}
                  </span>
                }{' '}
                thích{' '}
                {<span style={{ fontWeight: '550' }}>{el?.page.title}</span>}
              </Typography>

              <Typography style={{ fontSize: 13, fontWeight: '400' }}>
                {new Date(el.created_at).getHours() < 10
                  ? `0${new Date(el.created_at).getHours()}`
                  : new Date(el.created_at).getHours()}
                :
                {new Date(el.created_at).getMinutes() < 10
                  ? `0${new Date(el.created_at).getMinutes()}`
                  : new Date(el.created_at).getMinutes()}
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
        dataApi={getListPageLikes}
        apiDelete={likeFollowPage}
        paramsUnlike="unlikes"
        typeLoadMore="page"
        styleRoot={{
          padding: '0px 0px 20px 0px'
        }}
        paramsGroupBy="created_at"
        infoRequest={meInfo?.id}
      />
    </>
  );
}
