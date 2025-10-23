import { ListItem, ListItemText, Typography } from '@mui/material';import * as React from 'react';
import { useHistory } from 'react-router-dom';
import ListItemDiary from 'src/components/List/ListItemDiary';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { getStatusBookMarkLog } from 'src/apis/socialPost.api';
export default function StatusBookMarkLog(props) {
  const { meInfo } = props;
  const history = useHistory();
  const handleCheckStatus = (post_type: string): string => {
    if (post_type === 'moment') {
      return 'Khoảnh khắc';
    } else if (post_type === 'watch') {
      return 'một video';
    } else {
      return 'bài viết';
    }
  };
  const handleCheckAccount = (status: any): string => {
    if (status?.page) {
      return status?.page?.title;
    } else if (status?.account.id === meInfo?.id) {
      return 'anh ấy';
    } else {
      return status?.account?.display_name;
    }
  };
  const renderItem = (el: any) => {
    return (
      <ListItem
        button
        onClick={() =>
          history.push(
            `/${
              el?.status?.page?.username ??
              el?.status?.page?.id ??
              el?.status?.group?.username ??
              el?.status?.group?.id ??
              el?.status?.account?.username ??
              el?.status?.account?.id
            }/posts/${el?.status?.id}`
          )
        }
      >
        <AvatarSocial
          type="feed"
          src={el?.status?.media_attachments[0]?.preview_url}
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
                đã lưu{' '}
                {
                  <span style={{ fontWeight: '550' }}>
                    {handleCheckStatus(el.status?.post_type)}
                  </span>
                }
                {' của '}
                {
                  <span style={{ fontWeight: '550' }}>
                    {handleCheckAccount(el.status)}
                  </span>
                }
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
        dataApi={getStatusBookMarkLog}
        // apiDelete={}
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
