import React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { Theme, Typography } from '@mui/material';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { requestFriendApi, cancelRequestFriendApi } from 'src/apis/socialUser';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme: Theme) => ({
  wrapImg: {
    width: '100%',
    height: '70%',
    borderRadius: '8px',
    objectFit: 'cover',
    objectPosition: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapBlockText: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 10,
    borderRadius: '0px 0px 10px 10px',
    zIndex: 2
  }
}));

const FriendDiscoverItem = props => {
  const { index, item } = props;
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const [relationships, setRelationships] = React.useState<any>([]);

  const handleAction = async (type, userInfor) => {
    let response;
    if (type === 'removeRequest') {
      response = await cancelRequestFriendApi(userInfor.id);
    } else if (type === 'addFriend') {
      response = await requestFriendApi(userInfor.id);
    }
    if (response.status === 200) {
      setRelationships(response.data);
    }
  };

  const renderButton = userInfor => {
    if (relationships?.friendship_status === 'OUTGOING_REQUEST') {
      return (
        <ButtonInherit
          style={{ width: '100%', marginRight: 0 }}
          label="Hủy yêu cầu"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-xmark"></i>
          }
          action={() => handleAction('removeRequest', userInfor)}
        />
      );
    } else if (
      relationships?.friendship_status === 'CAN_REQUEST' ||
      (relationships?.following === false &&
        relationships?.friendship_status === 'CAN_REQUEST')
    ) {
      return (
        <ButtonInherit
          style={{ width: '100%', marginRight: 0 }}
          label="Thêm bạn bè"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-plus"></i>
          }
          action={() => handleAction('addFriend', userInfor)}
        />
      );
    }
  };

  React.useEffect(() => {
    if (item?.relationships) {
      setRelationships(item?.relationships);
    }
  }, [JSON.stringify(item?.relationships)]);

  return (
    <div
      key={index}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        borderRadius: 10,
        paddingBottom: '10px',
        border: '1px solid rgba(0,0,0,0.1)'
      }}
    >
      <img
        onClick={() => {
          history.push(`/friends/suggestions/${item.username ?? item.id}`);
        }}
        className={classes.wrapImg}
        alt=""
        src={item.avatar_media?.preview_url ?? item.avatar_media?.show_url}
      />
      <Typography
        noWrap
        onClick={() => {
          history.push(`/friends/suggestions/${item.username ?? item.id}`);
        }}
        style={{ fontSize: 17, fontWeight: 500, padding: '8px 0px 0px 8px' }}
      >
        {item.display_name ? item.display_name : item.username}
      </Typography>
      <Typography
        style={{
          fontSize: 15,
          fontWeight: 500,
          color: '#65676b',
          padding: '0px 0px 8px 8px'
        }}
      >
        {item.relationships?.mutual_friend_count ?? 0} bạn chung
      </Typography>
      <div style={{ margin: '0px 8px 0px 8px' }}>{renderButton(item)}</div>
    </div>
  );
};

export default FriendDiscoverItem;
