import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Typography,
  Theme,
  Avatar,
  Link
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles, useTheme } from '@mui/styles';
import { scrollStyle, modalBackdrop, buttonColor } from 'src/constants/styles';
import CloseIcon from '@mui/icons-material/Close';
import TabSocial from 'src/components/Tabs/TabSocial';

import InfiniteScroll from 'react-infinite-scroll-component';
import ButtonInherit from 'src/components/Button/ButtonInherit';

import {
  listRequestFriendApi,
  listRequestToFriendApi,
  deleteRequestFriendApi,
  approveRequestFriendApi,
  cancelRequestFriendApi
} from 'src/apis/socialUser';

import _ from 'lodash';

const useStyles = makeStyles((theme: Theme) => ({
  wrapAvatar: {
    display: 'flex',
    alignItems: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  wrapUser: {
    margin: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  wrapButtonRequest: {
    display: 'flex',
    alignItems: 'center'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    borderBottom: '0',
    ...scrollStyle,
    padding: '0px !important'
  },
  '& .MuiPaper-root': {
    width: 500,
    height: 500
  },
  '& .MuiDialogTitle-root': {
    borderBottom: '1px solid rgba(0, 0, 0, 0.12)'
  }
}));

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function CustomizedDialogs(props) {
  const { open, handleClose } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const [keyTab, setKeyTab] = React.useState('requestTo');
  const [listFriend, setListFriend] = React.useState<any>([]);
  const [listFriendTo, setListFriendTo] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState({});
  const [total, setTotal] = React.useState({
    friendTo: 0,
    toFriend: 0
  });

  const [listRender, setListRender] = React.useState<any>([]);

  const [hasMore, setHasMore] = React.useState(true);

  const fetchDataFriend = async (type, maxId = null) => {
    let response;
    if (type === 'requestTo') {
      response = await listRequestToFriendApi({
        max_id: maxId,
        limit: 20
      });
    } else if (type === 'request') {
      response = await listRequestFriendApi({
        max_id: maxId,
        limit: 20
      });
    }
    if (response.status === 200) {
      if (response.data?.data?.length) {
        if (type === 'requestTo') {
          setTotal(prev => ({
            ...prev,
            friendTo: response.data?.meta.total
          }));
          setListFriendTo(prev =>
            _.uniqBy(
              [
                ...prev,
                ...response.data.data?.map((el: any) => el.target_account)
              ],
              'id'
            )
          );
        } else if (type === 'request') {
          setTotal(prev => ({
            ...prev,
            toFriend: response.data?.meta.total
          }));
          setListFriend(prev =>
            _.uniqBy(
              [...prev, ...response.data.data?.map((el: any) => el.account)],
              'id'
            )
          );
        }
      } else {
        setHasMore(false);
      }
    }
  };

  let listMenu = [
    { text: `Lời mời đã gửi (${total.friendTo})`, id: 'requestTo' },
    { text: `Yêu cầu kết bạn (${total.toFriend})`, id: 'request' }
  ];

  const handleAction = async (type, item, index) => {
    if (!item) return;
    let response;
    setIsLoading(prevState => ({ ...prevState, [item.id]: true }));
    try {
      if (type === 'removeRequest') {
        response = await cancelRequestFriendApi(item.id);
      } else if (type === 'delete') {
        response = await deleteRequestFriendApi(item.id);
      } else if (type === 'approve') {
        response = await approveRequestFriendApi(item.id);
      }
      if (response.status === 200) {
        if (keyTab === 'requestTo') {
          setListFriendTo(prevUsers =>
            prevUsers.filter(prevUser => prevUser.id !== item.id)
          );
          setTotal(prev => ({
            ...prev,
            friendTo: prev.friendTo - 1
          }));
        } else if (keyTab === 'request') {
          setListFriend(prevUsers =>
            prevUsers.filter(prevUser => prevUser.id !== item.id)
          );
          setTotal(prev => ({
            ...prev,
            toFriend: prev.toFriend - 1
          }));
        }
      }
      setIsLoading(prevState => ({ ...prevState, [item.id]: false }));
    } catch (error) {
      setIsLoading(prevState => ({ ...prevState, [item.id]: false }));
    }
  };
  const renderButton = (item, index) => {
    if (keyTab === 'requestTo') {
      return (
        <ButtonInherit
          label="Hủy yêu cầu"
          icon={
            <i style={{ fontSize: 15 }} className="fa-solid fa-user-xmark"></i>
          }
          action={() => handleAction('removeRequest', item, index)}
        />
      );
    } else if (keyTab === 'request') {
      return (
        <div className={classes.wrapButtonRequest}>
          <ButtonInherit
            solid={true}
            loading={isLoading[item.id]}
            action={() => handleAction('approve', item, index)}
            label="Chấp nhận"
            color={buttonColor.backgroundColor}
          />
          <ButtonInherit
            loading={isLoading[item.id]}
            action={() => handleAction('delete', item, index)}
            style={{ marginRight: 0 }}
            label="Xóa"
          />
        </div>
      );
    }
  };

  const handleChangeKeyTab = (key: any) => {
    setListRender([]);
    setKeyTab(key);
    fetchDataFriend(key);
  };

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue].id;
    handleChangeKeyTab(newKeyValue);
  };

  const funcLoad = () => {
    let mediaLast = [...listFriend].pop();
    let maxId = mediaLast?.id;

    if (listFriend.length) {
      fetchDataFriend(keyTab, maxId);
    }
  };

  React.useEffect(() => {
    if (!listFriend.length) {
      fetchDataFriend('requestTo');
      fetchDataFriend('request');
    }
  }, []);

  React.useEffect(() => {
    if (keyTab === 'requestTo') {
      setListRender(listFriendTo);
    } else if (keyTab === 'request') {
      setListRender(listFriend);
    }
  }, [keyTab, listFriend, listFriendTo]);

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      fullWidth
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        <Typography
          style={{ fontWeight: 'bold', fontSize: 20 }}
          textAlign={'center'}
        >
          Lời mời kết bạn
        </Typography>
      </BootstrapDialogTitle>

      <DialogContent id="scrollableDivGif">
        <TabSocial
          value={keyTab}
          style={{ borderBottom: `3px solid ${buttonColor.backgroundColor}` }}
          listTabs={listMenu?.map((el: any) => ({
            ...el,
            text: (
              <Typography
                style={
                  keyTab === el.id
                    ? {
                        fontSize: 15,
                        color: buttonColor.backgroundColor,
                        fontWeight: 500
                      }
                    : { fontSize: 15, color: '#65676B', fontWeight: 500 }
                }
              >
                {el.text}
              </Typography>
            )
          }))}
          handleChange={handleChange}
        />

        <InfiniteScroll
          dataLength={listRender.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={''}
          style={{ overflow: 'hidden' }}
          scrollableTarget="scrollableDivGif"
          scrollThreshold={1}
        >
          {listRender?.map((el: any, index) => (
            <div className={classes.wrapUser} key={index}>
              <Link
                href={`/user/${el.id ?? el.target_account.id}`}
                underline="none"
                target="_blank"
                className={classes.wrapAvatar}
              >
                <Avatar
                  src={
                    el?.avatar_media?.url ??
                    el.target_account?.avatar_media?.url
                  }
                />
                &nbsp;
                <Typography
                  style={{
                    fontSize: '16px',
                    fontWeight: 500,
                    paddingLeft: '10px',
                    color: theme.palette.text.primary
                  }}
                >
                  {el.display_name ??
                    el.username ??
                    el.target_account.display_name}
                </Typography>
              </Link>

              {renderButton(el.target_account ?? el, index)}
            </div>
          ))}
        </InfiniteScroll>
      </DialogContent>
    </BootstrapDialog>
  );
}
