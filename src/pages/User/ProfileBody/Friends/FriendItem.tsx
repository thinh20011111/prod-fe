import React from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Link, Avatar, Typography, Box, Tooltip } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import Button from 'src/components/Button/Button';
import MenuAction from 'src/components/Menu';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import PopupInformation from 'src/components/Popup/PopupInformation';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import {
  cancelRequestFriendApi,
  followUser,
  requestFriendApi,
  unFollowUser,
  unFriendUser,
  approveRequestFriendApi,
  deleteRequestFriendApi
} from 'src/apis/socialUser';
import { useSelector } from 'react-redux';
import {
  updateStatusFriend,
  getFriendOneSuccess
} from 'src/store/action/socialFriendsAction';
import { useDispatch } from 'react-redux';
import { buttonColor } from 'src/constants/styles';
import produce from 'immer';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    border: '1px solid rgba(0,0,0,0.05)',
    borderRadius: 10,
    width: '100%',
    maxHeight: 100,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10
  },
  wrapLeft: {},
  wrapRight: {},
  textTitle: {
    fontSize: '15px !important',
    fontWeight: '500 !important',
    display: 'flex',
    alignItems: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  avatar: {
    height: '80px !important',
    width: '80px !important',
    borderRadius: '8px !important'
  },
  wrapIcon: {
    height: 32,
    width: 32,
    borderRadius: '50%',
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: 'rgba(0,0,0,0.1)'
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarFrame: {
    width: '100%',
    height: '100%',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    borderRadius: '50%',
    cursor: 'pointer'
  }
}));

const fnHandleItemArray = (newData, index, oldArray, setListData) => {
  const updateOne = () => {
    // Validate params for action update
    if (typeof index !== 'number') {
      console.log('Index không đúng');
      return;
    }
    if (!newData) {
      console.log('Dự liệu mới không đúng');
      return;
    }
    if (!setListData) {
      console.log('Thiếu hàm cập nhật Array');
      return;
    }

    //Action
    setListData(prev => {
      return produce(prev, draft => {
        draft[index].relationships = newData;
      });
    });
  };
  return {
    addItem: () => {},
    updateItem: updateOne,
    removeItem: () => {}
  };
};

const FriendItem = props => {
  const { item, index: indexChild, setListFriend, listFriend } = props;
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [loadingConfirm, setLoadingConfirm] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const listFriendUpdate =
    useSelector((state: any) => state.socialFriendsReducer.listFriends) ?? [];
  const dispatch = useDispatch();

  React.useEffect(() => {
    // Đồng bộ dữ liệu từ BE trả về và dữ liệu từ redux. Có thể khác nhau
    // Đối với tab Người theo dõi là rebuild dữ liệu từ API trả về
    let indexOfListUpdate = listFriendUpdate.findIndex(
      (el: any) => el.id === item?.id
    );
    let indexOfListFriend = listFriend.findIndex(
      (el: any) => el.id === item?.id
    );
    if (indexOfListUpdate !== -1 && indexOfListFriend !== -1) {
      return setListFriend(prev => [
        ...prev.slice(0, indexOfListFriend),
        {
          ...prev[indexOfListFriend],
          relationships: {
            ...prev[indexOfListFriend]?.relationships,
            ...listFriendUpdate[indexOfListUpdate]?.relationships
          }
        },
        ...prev.slice(indexOfListFriend + 1)
      ]);
    }
  }, [listFriendUpdate]);

  const handleClick = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleRequestFriendApi = api => {
    try {
      const res: any = api(item.id);
      if (res.status === 200) {
        fnHandleItemArray(
          res.data,
          indexChild,
          null,
          setListFriend
        ).updateItem();
      }
    } catch (e) {
      console.log(e);
    }
  };

  let listMenu = [
    {
      key: 'unFollow',
      icon: 'fa-light fa-square-xmark',
      label: item?.relationships?.following ? 'Bỏ theo dõi' : 'Theo dõi',
      action: () => {
        handleAction(
          item?.relationships?.following ? 'unFollow' : 'follow',
          item?.id
        );
        handleCloseMenu();
      },
      show:
        item?.relationships?.friendship_status === 'ARE_FRIENDS' ? true : false
    },
    {
      key: 'unFriend',
      icon: 'fa-light fa-user-xmark',
      label: 'Hủy kết bạn',
      action: () => {
        setOpenConfirm(true);
        handleCloseMenu();
      },
      show:
        item?.relationships?.friendship_status === 'ARE_FRIENDS' ? true : false
    },
    {
      key: 'approvalRequest',
      // icon: 'fa-light fa-user-xmark',
      label: 'Xác nhận',
      action: () => {
        handleRequestFriendApi(approveRequestFriendApi);
      },
      show: item?.relationships?.friendship_status === 'INCOMING_REQUEST'
    },
    {
      key: 'rejectRequest',
      // icon: 'fa-light fa-user-xmark',
      label: 'Xóa lời mời',
      action: () => {
        handleRequestFriendApi(deleteRequestFriendApi);
      },
      show: item?.relationships?.friendship_status === 'INCOMING_REQUEST'
    }
  ];

  const handleAction = async (type, id) => {
    let response;
    if (type === 'follow') {
      response = await followUser(id);
    } else if (type === 'unFollow') {
      response = await unFollowUser(id);
    } else if (type === 'unFriend') {
      response = await unFriendUser(id);
    } else if (type === 'request') {
      response = await requestFriendApi(id);
    } else if (type === 'cancel') {
      response = await cancelRequestFriendApi(id);
    } else if (type === 'approve') {
      response = await approveRequestFriendApi(id);
    }
    if (response?.status === 200) {
      let index = listFriend.findIndex((el: any) => el.id === id);
      let updatedFriend = { ...listFriend[index] };

      if (type === 'unFollow') {
        setListFriend(prev => [
          ...prev.slice(0, index),
          {
            ...prev[index],
            relationships: {
              ...prev[index]?.relationships,
              following: false
            }
          },
          ...prev.slice(index + 1)
        ]);
      } else if (type === 'request' || type === 'cancel') {
        updatedFriend.relationships.friendship_status =
          type === 'request' ? 'OUTGOING_REQUEST' : 'CAN_REQUEST';
        setListFriend(prev => [
          ...prev.slice(0, index),
          updatedFriend,
          ...prev.slice(index + 1)
        ]);
      } else {
        setListFriend(prev => [
          ...prev.slice(0, index),
          {
            ...prev[index],
            relationships: {
              ...prev[index]?.relationships,
              ...response.data
            }
          },
          ...prev.slice(index + 1)
        ]);
      }

      //Đoạn update redux này gây lỗi trạng thái theo dõi và bỏ theo dõi /user/hungnguyen12e/member
      if (!['follow', 'unFollow'].includes(type)) {
        const user = {
          ...listFriend[index],
          relationships: {
            ...listFriend[index].relationships,
            ...response.data
          }
        };
        let idIndex = listFriendUpdate.findIndex((el: any) => el.id === id);
        if (idIndex !== -1) {
          dispatch(
            updateStatusFriend(
              listFriend[index].username,
              response.data.friendship_status
            )
          );
        } else {
          dispatch(getFriendOneSuccess(user));
        }
      } else {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: (() => {
            if (type === 'unFollow') return 'Đã bỏ theo dõi';
            if (type === 'follow') return 'Đã theo dõi';
          })()
        });
      }

      setOpenConfirm(false);
      setLoadingConfirm(false);
    }
  };

  return (
    <>
      <Box className={classes.root}>
        <div className={classes.wrapLeft}>
          <PopupInformation
            object={item}
            listData={listFriend}
            setListData={setListFriend}
          >
            {(popupState, bindHover) => {
              return (
                <Link
                  href={`/user/${item.id}`}
                  underline="none"
                  className={classes.textTitle}
                  sx={{ color: 'text.primary' }}
                  {...bindHover(popupState)}
                >
                  <div style={{ position: 'relative' }}>
                    <Avatar
                      className={classes.avatar}
                      variant="square"
                      src={item.avatar_media?.url}
                      alt=""
                    />
                    {item.avatar_media?.frame && (
                      <div
                        className={classes.avatarFrame}
                        style={{
                          backgroundImage: `url(${item.avatar_media.frame.url})`
                        }}
                      ></div>
                    )}
                  </div>
                  <Box sx={{ marginLeft: 2 }}>
                    {item.display_name ? item.display_name : item.username}
                    {item.certified ? (
                      <span>
                        {' '}
                        <Tooltip
                          placement="top-start"
                          title="Emso đã xác nhận tài khoản này đã được xác minh danh tính và có tác động tích cực đến cộng đồng"
                          arrow
                          sx={{
                            '& .MuiTooltip-tooltip': {
                              fontSize: '14px',
                              padding: '10px'
                            }
                          }}
                        >
                          <VerifiedIcon
                            // titleAccess="Tài khoản đã xác minh"
                            fontSize="small"
                            viewBox="0 -2 24 24"
                            sx={{
                              color: buttonColor.backgroundColor,
                              fontSize: '14px',
                              '&:hover': {
                                color: buttonColor.backgroundColor
                              }
                            }}
                          />
                        </Tooltip>
                      </span>
                    ) : null}
                    {!item.certified && item.identity_verification ? (
                      <Tooltip
                        placement="top-start"
                        title="Emso đã xác nhận tài khoản này đã được xác minh danh tính"
                        arrow
                        PopperProps={{
                          sx: {
                            '& .MuiTooltip-tooltip': {
                              fontSize: '14px',
                              padding: '10px'
                            }
                          }
                        }}
                      >
                        <VerifiedIcon
                          // titleAccess="Tài khoản đã xác minh"
                          fontSize="small"
                          viewBox="0 -2 24 24"
                          sx={{
                            color: 'hsla(0, 0%, 50%)',
                            fontSize: '14px',
                            '&:hover': {
                              color: 'hsla(0, 0%, 60%)'
                            }
                          }}
                        />
                      </Tooltip>
                    ) : null}
                    {item.relationships?.mutual_friend_count >= 1 && (
                      <Typography style={{ fontSize: 15, color: '#65676b' }}>
                        {item.relationships.mutual_friend_count} bạn chung
                      </Typography>
                    )}
                  </Box>
                </Link>
              );
            }}
          </PopupInformation>
        </div>

        <div className={classes.wrapRight}>
          {item?.relationships?.friendship_status === 'ARE_FRIENDS' ? (
            <div onClick={handleClick} className={classes.wrapIcon}>
              <i className="fa-solid fa-ellipsis"></i>
            </div>
          ) : item?.relationships?.friendship_status === 'OUTGOING_REQUEST' ? (
            <Button
              action={() => {
                handleAction('cancel', item.id);
                handleAction('unFollow', item.id);
              }}
              style={{ width: '116px', height: '36px' }}
              label="Hủy lời mời"
            />
          ) : item?.relationships?.friendship_status === 'INCOMING_REQUEST' ? (
            <div onClick={handleClick}>
              <Button
                style={{ width: '116px', height: '36px' }}
                label="Phản hồi"
              />
            </div>
          ) : item?.relationships?.friendship_status === 'CAN_REQUEST' ? (
            <Button
              action={() => handleAction('request', item.id)}
              style={{ width: '116px', height: '36px' }}
              label="Thêm bạn bè"
            />
          ) : null}
        </div>
      </Box>

      {anchorEl && (
        <MenuAction
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={listMenu.filter(item => item.show)}
        />
      )}

      {openConfirm && (
        <DialogConfirm
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          title={`Hủy kết bạn với ${item.display_name}`}
          text={`Bạn có chắc chắn muốn xóa ${item.display_name} khỏi danh sách bạn bè không ?`}
          labelButton="Xác nhận"
          action={() => {
            handleAction('unFriend', item.id);
          }}
          loading={loadingConfirm}
          setLoading={setLoadingConfirm}
        />
      )}

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
};

export default FriendItem;
