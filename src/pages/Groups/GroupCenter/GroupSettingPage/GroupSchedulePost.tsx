import { Box, Menu, MenuItem, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteSchedulePostGroupApi,
  publishSchedulePostGroupApi,
  updateSchedulePostGroupApi
} from 'src/apis/socialGroup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogSchedulePost from 'src/components/Dialog/DialogSchedulePost';
import SocialContent from 'src/components/SocialPost/SocialContent';
import SocialPostInformation from 'src/components/SocialPost/SocialPostInformartion';
import { boxShadow, buttonColor } from 'src/constants/styles';
import {
  approvedSchedulePost,
  changeSchedulePost
} from 'src/store/action/socialGroupAction';

const useStyles = makeStyles((theme: Theme) => ({
  postWaiting: {
    width: '45%',
    marginBottom: 20,
    marginTop: 20,
    borderRadius: 10,
    padding: '-20px 0px',
    ...boxShadow,
    [theme.breakpoints.down('xl')]: {
      width: '60%'
    }
  },
  buttonTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: 30
  },
  buttonMore: {
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

interface Props {
  setOpenSnackbar: React.Dispatch<React.SetStateAction<boolean>>;
  setNoti: React.Dispatch<React.SetStateAction<any>>;
}

const GroupSchedulePost = (props: Props) => {
  const { setOpenSnackbar, setNoti } = props;
  let { schedulePosts } = useSelector((state: any) => state.groupReducer);
  const classes = useStyles();
  const dispatch = useDispatch();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [openSchedulePost, setOpenSchedulePost] = React.useState(false);
  const [postSelected, setPostSelected] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClose = () => {
    setOpenDialogDelete(false);
    setPostSelected(null);
  };

  const handleAction = async (type, item) => {
    try {
      let res: any;
      let text;
      if (type === 'delete') {
        res = await deleteSchedulePostGroupApi(groupSelected.id, {
          scheduled_status_id: item.id
        });
      } else if (type === 'update') {
        res = await updateSchedulePostGroupApi(
          groupSelected.id,
          {
            scheduled_status_id: item.id
          },
          {
            scheduled_at: item.scheduled_at
          }
        );
      } else if (type === 'public') {
        res = await publishSchedulePostGroupApi(groupSelected.id, item.id);
      }
      if (res.status === 200) {
        if (type === 'delete') {
          handleClose();
        }
        if (type === 'public') {
          text = 'Đăng bài viết thành công.';
        } else if (type === 'delete') {
          text = 'Xóa bài viết thành công.';
        } else {
          text = 'Chỉnh sửa bài viết thành công.';
        }
        if (type === 'update') {
          dispatch(changeSchedulePost(res.data));
        } else {
          dispatch(approvedSchedulePost(item.id));
        }
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: text
        });
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };

  const handleCloseSchedulePost = () => {
    setOpenSchedulePost(false);
  };

  const listMoreAction = [
    {
      id: 1,
      value: 'Xóa bài viết',
      action: () => {
        handleCloseMenu();
        setOpenDialogDelete(true);
      }
    }
  ];

  return (
    <>
      {schedulePosts?.map((item: any, index) => (
        <Box
          key={index}
          className={classes.postWaiting}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <SocialPostInformation
            key={item.id}
            post={{
              ...item.status,
              id_scheduled_post: item.id,
              scheduled_at: item.scheduled_at
            }}
            typeAction={'scheduled_action'}
            roleGroupMember={item?.status?.group_account_relationship}
          />
          <SocialContent
            key={`${item.id}-socialContent`}
            post={item.status}
            type="scheduled_action"
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              marginBottom: 20,
              marginTop: 10
            }}
          >
            <div style={{ width: 150, marginRight: 20 }}>
              <ButtonInherit
                fullWidth
                label="Đổi lịch"
                action={() => {
                  setOpenSchedulePost(true);
                  setPostSelected(item);
                }}
              />
            </div>
            <div style={{ width: 150, marginRight: 20 }}>
              <ButtonInherit
                label="Đăng ngay"
                color={buttonColor.backgroundColor}
                fullWidth
                disabled={groupSelected?.inactivate_reason ? true : false}
                action={() => handleAction('public', item)}
              />
            </div>
          </div>
        </Box>
      ))}
      <Menu
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {listMoreAction?.map((el: any) => (
          <MenuItem
            key={el.id}
            onClick={() => {
              el.action();
            }}
          >
            <Typography variant="body1">{el.value}</Typography>
          </MenuItem>
        ))}
      </Menu>

      <DialogConfirmDelete
        open={openDialogDelete}
        handleClose={handleClose}
        title="Xóa bài viết?"
        text="Bạn có chắc chắn muốn xóa bài viết này không? Nếu xóa thì bạn không thể hoàn tác nữa."
        action={() => handleAction('delete', postSelected)}
      />

      <DialogSchedulePost
        minDay={new Date()}
        open={openSchedulePost}
        postSelected={postSelected}
        handleActionUpdate={handleAction}
        handleClose={handleCloseSchedulePost}
      />
    </>
  );
};

export default GroupSchedulePost;
