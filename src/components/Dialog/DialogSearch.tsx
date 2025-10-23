import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  InputAdornment,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  MenuItem,
  TextField,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import * as React from 'react';

import IconButtonOptions from 'src/components/Button/IconButtonOption';
import { modalBackdrop } from 'src/constants/styles';
import { setAnchorElDialogGlobalSearch } from 'src/store/action/socialSearchGlobalAction';
import AvatarSocial from '../ProfileCardImage/AvatarSocial';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getListStatusUserInGroupRequest } from 'src/store/action/socialGroupAction';

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

export default function DialogSearch(props) {
  const { open, setOpen, userDisplayName, type, user } = props;
  const [keyword, setKeyword] = React.useState('');
  const theme = useTheme();

  const DomButtonGlobalSearch = document.getElementById('button_global_search');
  const dispatch = useDispatch();
  const history = useHistory();

  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const groupSelectedId =
    useSelector((state: any) => state.groupReducer.groupSelected.id) || {};
  const pageSelectedId =
    useSelector((state: any) => state.pageReducer.info?.id) || {};

  const handleClose = () => {
    setOpen(false);
    setKeyword('');
  };

  const handleSearchGlobal = () => {
    handleClose();
    dispatch(setAnchorElDialogGlobalSearch(DomButtonGlobalSearch));
  };

  const handleSearchActivityGroup = async item => {
    history.push(`/groups/${groupSelectedId}/user/${item.id}`);
    dispatch(
      getListStatusUserInGroupRequest(groupSelectedId, {
        account_id: item.id,
        sort_by: 'new_post',
        exclude_replies: true,
        limit: 3
      })
    );
  };

  return (
    <div style={{ maxWidth: '548px' }}>
      <Dialog
        onClose={() => handleClose()}
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
        style={{
          minHeight: '233px',
          top: '-60px',
          padding: '0px 50px'
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <TextField
            fullWidth
            size="small"
            value={keyword}
            onChange={(event: any) => {
              setKeyword(event.target.value);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <i
                    style={{
                      fontSize: 14,
                      fontWeight: 500,
                      color: theme.palette.mode === 'dark' ? '#eeeeee' : 'black'
                    }}
                    className="fa-light fa-magnifying-glass"
                    aria-hidden="true"
                  ></i>
                </InputAdornment>
              ),
              sx: {
                '&::placeholder': {
                  color: 'green'
                }
              },
              disableUnderline: true,
              onKeyDown: e => {
                if (e.keyCode === 13) {
                  if (type === 'group' && groupSelectedId) {
                    history.push(
                      `/group/${groupSelectedId}/search?q=${keyword}`
                    );
                  } else if (type === 'page' && pageSelectedId) {
                    history.push(`/page/${pageSelectedId}/search?q=${keyword}`);
                  } else if (type === 'user') {
                    history.push(`/user/${user?.id}/search?q=${keyword}`);
                  }
                }
              }
            }}
            InputLabelProps={{
              style: { fontSize: '19px' }
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderRadius: '20px',
                  maxHeight: '40px',
                  display: 'none'
                }
              },
              backgroundColor: 'background.input',
              borderRadius: '20px',
              maxHeight: '35px'
            }}
            placeholder={
              type === 'group'
                ? 'Tìm kiếm trong nhóm này'
                : type === 'page'
                ? 'Tìm kiếm trên Trang này'
                : `Tìm kiếm trong bài viết, ảnh và thẻ của ${user?.display_name}`
            }
            inputProps={{
              classes: {
                input: {
                  '&::placeholder': {
                    color: 'blue'
                  }
                }
              }
            }}
          />
          <IconButtonOptions
            icon={
              <i
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: theme.palette.mode === 'dark' ? '#dddddd' : '#505256'
                }}
                className="fa-light fa-xmark-large"
              ></i>
            }
            action={() => handleClose()}
            style={{ borderRadius: '50%', width: '36px', marginRight: '0' }}
          />
        </DialogTitle>
        <DialogContent
          style={{
            overflowX: 'hidden',
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'column',
            padding: 0
          }}
        >
          {!keyword ? (
            <>
              {(type === 'page' || type === 'user') && (
                <AvatarSocial
                  type="avatar"
                  style={{ width: '82px', height: '82px', marginTop: '10px' }}
                  avatarObj={
                    meInfo?.avatar_media
                      ? meInfo?.avatar_media?.show_url ??
                        meInfo?.avatar_media?.preview_url
                      : meInfo?.avatar_static
                  }
                ></AvatarSocial>
              )}
              {type === 'group' && (
                <List
                  style={{
                    width: '100%',
                    padding: 0
                  }}
                >
                  <ListItem style={{ padding: '0px 0px 0px 25px' }}>
                    <Typography variant="body1" fontWeight={600} fontSize={17}>
                      Khám phá nhóm này
                    </Typography>
                  </ListItem>
                  <ListItem
                    style={{ display: 'flex', flexDirection: 'column' }}
                  >
                    <MenuItem
                      sx={{
                        height: '48px',
                        width: '100%',
                        borderRadius: '10px',
                        padding: 0
                      }}
                      onClick={() => {
                        handleSearchActivityGroup(meInfo);
                      }}
                    >
                      <ListItemAvatar>
                        <AvatarSocial
                          avatarObj={meInfo.avatar_media}
                          style={{
                            width: 36,
                            height: 36,
                            marginRight: '10px',
                            marginLeft: '10px'
                          }}
                          type="feed"
                        />
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight="500">
                            {meInfo.display_name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption">
                            Xem hoạt động của bạn trong nhóm.
                          </Typography>
                        }
                      />
                    </MenuItem>
                    <MenuItem
                      sx={{
                        height: '48px',
                        width: '100%',
                        borderRadius: '10px',
                        padding: 0
                      }}
                      onClick={handleSearchGlobal}
                    >
                      <ListItemAvatar>
                        <Avatar
                          style={{
                            width: 36,
                            height: 36,
                            marginRight: '10px',
                            marginLeft: '10px'
                          }}
                        ></Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body2" fontWeight="500">
                            Tìm kiếm toàn bộ Emso
                          </Typography>
                        }
                      />
                    </MenuItem>
                  </ListItem>
                </List>
              )}
              <div
                style={{
                  overflowX: 'hidden',
                  alignItems: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  textAlign: 'center'
                }}
              >
                <Typography variant="body1" fontWeight={600} fontSize={15}>
                  Bạn đang tìm gì à?
                </Typography>
                {type === 'page' && (
                  <Typography variant="caption" fontSize={13}>
                    Tìm kiếm bài viết, ảnh, video và nội dung khác của{' '}
                    {userDisplayName}.
                  </Typography>
                )}
                {type === 'group' && (
                  <Typography variant="caption" fontSize={13}>
                    Tìm kiếm bài viết, bình luận hoặc thành viên trong{' '}
                    {userDisplayName}.
                  </Typography>
                )}
                {type === 'user' && (
                  <Typography variant="caption" fontSize={13}>
                    Tìm kiếm trên trang cá nhân của{' '}
                    {user?.display_name ?? user?.username} để xem bài viết, ảnh
                    và các hoạt động hiển thị khác.
                  </Typography>
                )}
              </div>
            </>
          ) : (
            <Button
              fullWidth
              sx={{
                textTransform: 'none',
                width: '94%',
                display: 'flex',
                justifyContent: 'start',
                borderRadius: '10px',

                ':hover': {
                  backgroundColor: '#e1e1e1' // theme.palette.primary.main
                }
              }}
              onClick={() => {
                if (type === 'group' && groupSelectedId) {
                  history.push(`/group/${groupSelectedId}/search?q=${keyword}`);
                } else if (type === 'page' && pageSelectedId) {
                  history.push(`/page/${pageSelectedId}/search?q=${keyword}`);
                } else if (type === 'user') {
                  history.push(`/user/${user?.id}/search?q=${keyword}`);
                }
              }}
            >
              {
                <i
                  style={{
                    fontSize: 16,
                    fontWeight: 500,
                    color: 'black',
                    backgroundColor: '#f0f2f5',
                    margin: '4px 10px 4px 4px',
                    padding: '10px',
                    borderRadius: '50%'
                  }}
                  className="fa-light fa-magnifying-glass"
                  aria-hidden="true"
                ></i>
              }
              {keyword}
            </Button>
          )}
        </DialogContent>
        <DialogActions></DialogActions>
      </Dialog>
    </div>
  );
}
