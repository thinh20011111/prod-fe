import { Box, Grid, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import TabSocial from 'src/components/Tabs/TabSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';

import InfiniteScroll from 'react-infinite-scroll-component';
import DialogRequestFriend from 'src/components/Dialog/DialogRequestFriend';
import FriendItem from './FriendItem';

import { useDispatch, useSelector } from 'react-redux';
import {
  followerUser,
  followingUser,
  getFriendUser
} from 'src/apis/socialUser';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogEditPrivacy from 'src/components/Dialog/DialogEditPrivacy';
import { SkeletonFriendItem } from 'src/components/Skeleton/skeleton';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    margin: '20px 0px 15px 0px',
    borderRadius: '10px !important',
    ...boxShadow,
    border: '0px !important',
    padding: 13,
    minHeight: '650px'
  },
  wrapTitle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  wrapTab: {
    margin: 20
  },
  textTitle: {
    fontSize: '20px !important',
    fontWeight: '700 !important'
  },
  buttonText: {
    fontSize: '15px !important',
    color: buttonColor.backgroundColor,
    fontWeight: '500 !important',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  actionFriend: {
    display: 'flex',
    alignItems: 'center',
    color: buttonColor.backgroundColor
  },
  wrapContent: {}
}));

function Index() {
  const classes = useStyles();

  const [keyTab, setKeyTab] = React.useState<any>('friend');
  const [listData, setListData] = React.useState<any>({
    friend: [],
    following: [],
    follower: [],
    followerNearly: []
  });
  const [isLoading, setIsLoading] = React.useState<any>(true);
  const [hasMore, setHasMore] = React.useState(true);
  const [open, setOpen] = React.useState(false);
  const [openDialogEditPrivacy, setOpenDialogEditPrivacy] =
    React.useState(false);

  const userSelected = useSelector((state: any) => state.userReducer.infor);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const listMenu = [
    { text: 'Tất cả bạn bè', id: 'friend', type: 'friend' },
    { text: 'Đã thêm gần đây', id: 'follower-nearly', type: 'follower-nearly' },

    { text: 'Người theo dõi', id: 'follower', type: 'follower' },
    { text: 'Đang theo dõi', id: 'following', type: 'following' }
  ];

  const dispatch = useDispatch();
  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue].id;
    setHasMore(true);
    setKeyTab(newKeyValue);
  };

  const renderComponent = () => {
    const listFriendByTab = listData[keyTab] || [];
    return (
      <InfiniteScroll
        dataLength={listFriendByTab.length}
        next={funcLoad}
        hasMore={hasMore}
        loader={''}
        style={{ overflow: 'hidden', marginRight: 10, width: '100%' }}
        scrollThreshold={1}
      >
        <Grid container spacing={2}>
          {listFriendByTab?.map((item: any, index: number) => (
            <Grid key={item.id} item xs={6}>
              <FriendItem
                item={item}
                index={index}
                setListFriend={newList =>
                  setListData(prev => ({
                    ...prev,
                    [keyTab]: Array.isArray(newList) ? newList : prev[keyTab]
                  }))
                }
                listFriend={listFriendByTab}
              />
            </Grid>
          ))}
        </Grid>
      </InfiniteScroll>
    );
  };

  const fetchFriendUser = async (maxId = null) => {
    try {
      setIsLoading(true);
      let response;
      let limit = 25;
      switch (keyTab) {
        case 'friend':
          response = await getFriendUser(
            userSelected.id,
            {
              limit: limit,
              max_id: maxId,
              order_by_column: 'created_at'
            } as any,
            null
          );
          break;
        case 'following':
          response = await followingUser(userSelected.id, {
            limit: limit,
            max_id: maxId
          } as any);
          break;
        case 'follower':
          response = await followerUser(userSelected.id, {
            limit: limit,
            max_id: maxId
          } as any);
          break;
        case 'follower-nearly':
          response = await getFriendUser(
            userSelected.id,
            {
              limit: 10,
              order_by_column: 'created_at'
            } as any,
            null
          );
          break;
        default:
          break;
      }
      if (response?.status === 200) {
        if (response?.data?.length < limit) {
          setHasMore(false);
        }
        setListData(prev => ({
          ...prev,
          [keyTab]: [...prev[keyTab], ...response.data]
        }));
      } else {
        setHasMore(false);
      }
    } catch (error) {
      setHasMore(false);
    } finally {
      setIsLoading(false);
    }
  };

  const funcLoad = () => {
    const listFriendByTab = listData[keyTab] || [];

    let mediaLast = [...listFriendByTab].pop();
    let maxId = mediaLast?.id;

    if (listFriendByTab.length) {
      fetchFriendUser(maxId);
    }
  };

  React.useEffect(() => {
    if (keyTab && userSelected?.id) {
      setListData(prev => ({
        ...prev,
        [keyTab]: []
      }));
      fetchFriendUser();
    }
  }, [keyTab, userSelected?.id]);

  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <div className={classes.wrapTitle}>
        <Typography className={classes.textTitle}>Bạn bè</Typography>
        <div className={classes.actionFriend}>
          {userSelected?.id === meInfo?.id && (
            <div onClick={() => setOpen(true)} className={classes.buttonText}>
              Lời mời kết bạn
            </div>
          )}
          {userSelected?.id === meInfo?.id && (
            <IconButtonOptions
              icon={
                <i
                  style={{ fontSize: '16px', fontWeight: '500' }}
                  className="fa-solid fa-ellipsis"
                ></i>
              }
              openPopup={true}
              options={[
                [
                  {
                    id: 'edit_privacy',
                    label: 'Chỉnh sửa quyền riêng tư',
                    action: () => {
                      setOpenDialogEditPrivacy(true);
                    }
                  }
                ]
              ]}
              stylePopup={{
                width: '350px',
                right: '-9%'
              }}
              styleListMenu={{
                padding: '5px 0 5px'
              }}
            />
          )}
        </div>
      </div>
      <div className={classes.wrapTab}>
        <TabSocial
          value={keyTab}
          style={{
            borderBottom: `3px solid ${buttonColor.backgroundColor}`
          }}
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
      </div>

      <>
        {isLoading ? (
          <Grid container spacing={2}>
            <SkeletonFriendItem
              xsItem={6}
              widthTextTop={120}
              widthTextBottom={70}
              widthAndHeightAvatar={80}
              itemRenderList={10}
            />
          </Grid>
        ) : listData[keyTab]?.length ? (
          <div className={classes.wrapContent}>{renderComponent()}</div>
        ) : (
          <div
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: 20
            }}
          >
            <Typography
              style={{ fontSize: 15, fontWeight: 500, color: '#65676b' }}
            >
              Không có bạn bè nào
            </Typography>
          </div>
        )}
      </>

      {open && (
        <DialogRequestFriend open={open} handleClose={() => setOpen(false)} />
      )}
      {openDialogEditPrivacy && (
        <DialogEditPrivacy
          open={openDialogEditPrivacy}
          setOpen={setOpenDialogEditPrivacy}
        />
      )}
    </Box>
  );
}

export default Index;
