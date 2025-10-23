import {
  Avatar,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  InputBase,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  ListItemAvatar,
  List,
  Theme
} from '@mui/material';
import Skeleton from '@mui/lab/Skeleton';
import { cloneDeep, findIndex } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import { getListUserReq } from 'src/store/action/user';
import InfiniteScroll from 'react-infinite-scroller';
import { makeStyles, createStyles } from '@mui/styles';
interface PropType {
  openInvite: boolean;
  handleCloseInvite: Function;
  // groupInfo: any;
  handleInvite: Function;
  entityType: string;
  entity: any;
}

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      loading: { width: '96%', margin: 'auto' }
    }),
  { index: 1 }
);

function Invitation(props: PropType) {
  const classes = useStyles();
  const {
    openInvite,
    handleCloseInvite,
    // groupInfo,
    handleInvite,
    entityType,
    entity
  } = props;
  const [listUserChecked, setListUserChecked] = useState([]);
  const [keyword, setKeyword] = useState<string>('');
  const listUser = useSelector((state: any) => state?.userReducer?.list?.data);
  const currentPage = useSelector(
    (state: any) => state?.userReducer?.list?.currentPage
  );
  const loaded = useSelector((state: any) => state?.userReducer?.list?.loaded);
  const dispatch = useDispatch();

  const handleCheck = (user: any) => {
    let list: any = cloneDeep(listUserChecked);
    let index: number = findIndex(
      listUserChecked,
      (userChecked: any) => user.uuid === userChecked.uuid
    );
    if (index === -1) {
      list.push(user);
    } else {
      list.splice(index, 1);
    }
    setListUserChecked(list);
  };

  const handleCancel = () => {
    handleCloseInvite();
  };

  const onClickInvite = (listUserChecked: any) => {
    handleInvite(listUserChecked);
    handleCloseInvite();
  };

  const renderListUser = listUser => {
    let result: any = null;
    result = listUser.map((user: any, index: number) => (
      <ListItem button key={index}>
        <ListItemAvatar>
          <Avatar alt={`Avatar${index}`} src={user.profile_image?.url} />
        </ListItemAvatar>
        <ListItemText id={user.uuid} primary={user.name} />
        <ListItemSecondaryAction>
          <Checkbox
            edge="end"
            onChange={() => {
              handleCheck(user);
            }}
            checked={
              findIndex(
                listUserChecked,
                (userChecked: any) => userChecked.uuid === user.uuid
              ) !== -1
            }
            // inputProps={{ 'aria-labelledby': user.uuid }}
          />
        </ListItemSecondaryAction>
      </ListItem>
    ));
    return result;
  };

  const renderListUserChecked = listUser => {
    let result: any = null;
    result = listUser.map((user: any, index: number) => (
      <ListItem key={index}>
        <ListItemAvatar>
          <Avatar alt={`Avatar${index}`} src={user.profile_image?.url} />
        </ListItemAvatar>
        <ListItemText id={user.uuid} primary={user.name} />
        <ListItemSecondaryAction>
          <Button
            onClick={() => {
              handleCheck(user);
            }}
          >
            <i className="fas fa-times"></i>
          </Button>
        </ListItemSecondaryAction>
      </ListItem>
    ));
    return result;
  };

  const funcLoad = (currentPage: number, keyword: string, loaded: boolean) => {
    // let groupId: any = groupInfo.uuid;
    let params = {};
    let entityId = entity?.uuid ?? '';
    let page = currentPage + 1;

    if (entityType === 'group') {
      params = {
        group_id: entityId,
        per_page: 10,
        page,
        keyword
      };
    }
    if (entityType === 'event') {
      params = {
        event_id: entityId,
        per_page: 10,
        page,
        keyword
      };
    }

    if (loaded) {
      // dispatch(getListUserReq(params));
    }
  };

  const handleSearchMember = (value: string) => {
    setKeyword(value);
    funcLoad(-1, value, true);
  };

  useEffect(() => {
    if (openInvite === true) {
      // let groupId: any = groupInfo.uuid;
      let params = {};
      let entityId = entity?.uuid ?? '';

      if (entityType === 'group') {
        params = { group_id: entityId, page: 0, per_page: 10, keyword };
      }
      if (entityType === 'event') {
        params = { event_id: entityId, page: 0, per_page: 10, keyword };
      }

      // dispatch(getListUserReq(params));
    } else {
      setListUserChecked([]);
    }
  }, [dispatch, entity.uuid, openInvite]);

  return (
    <div>
      <Dialog
        fullWidth={true}
        maxWidth="md"
        open={openInvite}
        onClose={() => {
          handleCloseInvite();
        }}
        aria-labelledby="form-dialog-title"
        scroll="body"
      >
        <DialogTitle
          id="form-dialog-title"
          style={{ borderBottom: '1px solid #e0e0e0' }}
        >
          Mời bạn tham gia nhóm này
        </DialogTitle>
        <DialogContent style={{ minWidth: '600px', padding: '8px' }}>
          <Grid container spacing={1}>
            <Grid item xs={7}>
              <InputBase
                placeholder="Tìm kiếm bạn bè"
                startAdornment={
                  <i className="fas fa-search" style={{ padding: '10px' }}></i>
                }
                onChange={e => {
                  handleSearchMember(e.target.value);
                }}
                style={{
                  borderRadius: '30px',
                  backgroundColor: '#f5f5f5',
                  width: '100%'
                }}
              />
              {listUser?.length > 0 && (
                <div
                  style={{
                    overflowY: 'auto',
                    maxHeight: 500,
                    marginTop: '10px'
                  }}
                >
                  <InfiniteScroll
                    initialLoad={false}
                    pageStart={0}
                    loadMore={() => {
                      funcLoad(currentPage, keyword, loaded);
                    }}
                    hasMore={loaded}
                    loader={
                      <div className={classes.loading}>
                        <Skeleton />
                        <Skeleton animation="wave" />
                      </div>
                    }
                    threshold={50}
                    useWindow={false}
                    // getScrollParent={() => refScroll.current}
                  >
                    <List>{renderListUser(listUser)}</List>
                  </InfiniteScroll>
                </div>
              )}
            </Grid>
            <Grid item xs={5} style={{ backgroundColor: '#eeeeee' }}>
              <div>
                <List>{renderListUserChecked(listUserChecked)}</List>
              </div>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button color="primary" onClick={handleCancel}>
            Hủy
          </Button>
          <Button
            onClick={() => {
              onClickInvite(listUserChecked);
            }}
            color="primary"
          >
            Gửi lời mời
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default Invitation;
