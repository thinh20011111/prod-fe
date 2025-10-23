import * as React from 'react';
import { ListItem, ListItemText, Typography } from '@mui/material';
import { useHistory } from 'react-router-dom';
import ListItemDiary from 'src/components/List/ListItemDiary';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import {
  deleteBookMarkCollection,
  getBookMarkCollection
} from 'src/apis/socialPost.api';
export default function BookMarkCollectionLog(props) {
  const { meInfo } = props;
  const history = useHistory();

  const renderItem = (el: any) => {
    return (
      <ListItem button>
        <AvatarSocial
          type="feed"
          src={meInfo?.avatar_media?.preview_url}
          style={{ width: 60, height: 60, marginRight: '15px' }}
        ></AvatarSocial>
        <ListItemText
          onClick={() => history.push(`/saved/${el.id}`)}
          primary={
            <>
              <Typography style={{ fontWeight: '400' }}>
                {
                  <span style={{ fontWeight: '550' }}>
                    {meInfo.display_name}
                  </span>
                }{' '}
                đã tạo một bộ sưu tập mới:{' '}
                <span style={{ fontWeight: '550' }}>{el?.name}</span>
              </Typography>
              <Typography
                style={{ fontSize: 13, fontWeight: '400' }}
              ></Typography>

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
        dataApi={getBookMarkCollection}
        apiDelete={deleteBookMarkCollection}
        params={{}}
        typeLoadMore="maxId"
        styleRoot={{
          boxShizing: 'border-box'
        }}
        paramsGroupBy="created_at"
      />
    </>
  );
}
