import { ListItem, ListItemText, Typography } from '@mui/material';import * as React from 'react';
import { useHistory } from 'react-router-dom';
import ListItemDiary from 'src/components/List/ListItemDiary';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { getPageLogs } from 'src/apis/socialPost.api';
import { likeFollowPage } from 'src/apis/socialPages.api';
export default function PagesLogs(props) {
  const { meInfo } = props;
  const history = useHistory();

  const handleRenderPage = (pageInfo: any): string => {
    return pageInfo?.title;
  };
  const renderItem = (el: any) => {
    return (
      <ListItem button onClick={() => history.push(`/page/${el?.page?.id}`)}>
        <AvatarSocial
          type="feed"
          src={el?.page?.avatar_media?.preview_url}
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
                {
                  <span style={{ fontWeight: '550' }}>
                    {handleRenderPage(el.page)}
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
        dataApi={getPageLogs}
        apiDelete={likeFollowPage}
        paramsUnlike="unlikes"
        params={{}}
        typeLoadMore="offset"
        styleRoot={{
          boxSizing: 'border-box'
        }}
        paramsGroupBy="created_at"
      />
    </>
  );
}
