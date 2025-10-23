import * as React from 'react';import { deleteHistorySearch, getHistorysearch } from 'src/apis/socialUser';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { ListItem, ListItemText, Typography } from '@mui/material';
import ListItemDiary from 'src/components/List/ListItemDiary';

export default function FolderList(props) {
  const { meInfo } = props;

  const renderItem = (el: any) => {
    return (
      <ListItem>
        <AvatarSocial
          type="feed"
          avatarObj={meInfo.avatar_media ?? meInfo?.avatar_static}
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                Bạn đã tìm kiếm trên EMSO
              </Typography>
              <Typography style={{ fontSize: 13, fontWeight: '400' }}>
                "{el?.keyword}"
              </Typography>
              <Typography style={{ fontSize: 13, fontWeight: '400' }}>
                {new Date(el.updated_at).getHours() < 10
                  ? `0${new Date(el.updated_at).getHours()}`
                  : new Date(el.updated_at).getHours()}
                :
                {new Date(el.updated_at).getMinutes() < 10
                  ? `0${new Date(el.updated_at).getMinutes()}`
                  : new Date(el.updated_at).getMinutes()}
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
        dataApi={getHistorysearch}
        apiDelete={deleteHistorySearch}
        params={{ entity_type: 'Group' }}
        typeLoadMore="page"
        styleRoot={{
          padding: '0px 0px 20px 0px'
        }}
        paramsGroupBy="updated_at"
      />
    </>
  );
}
