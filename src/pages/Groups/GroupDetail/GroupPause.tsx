import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateGroupApi } from 'src/apis/socialGroup';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import { buttonColor } from 'src/constants/styles';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';

const useStyles = makeStyles((theme: any) => ({
  wrapContent: {
    width: '60%',
    backgroundColor: theme.palette.background.primary,
    border: theme.palette.border.solid,
    margin: 20,
    borderRadius: 10,
    [theme.breakpoints.down('xl')]: {
      width: '80%'
    }
  }
}));

const GroupPause = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const handleClose = () => {
    setOpen(false);
  };

  let handleUpdate = async () => {
    let data = {
      inactivate_reason: 'active'
    };
    let res = await updateGroupApi(groupSelected.id, data);
    if (res.status === 200) {
      dispatch(getGroupDetailReq(groupSelected.id, ''));
      handleClose();
    }
  };
  return (
    <div className={classes.wrapContent}>
      <ListItem>
        <div
          style={{
            width: 'calc(100% - 175px)',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <ListItemIcon>
            <i className="fas fa-pause-circle fa-2x"></i>
          </ListItemIcon>
          <ListItemText
            id="switch-list-label-wifi"
            primary={
              <Typography style={{ fontWeight: 600, fontSize: 20 }}>
                Nhóm này đang tạm dừng
              </Typography>
            }
            secondary={
              <Typography style={{ fontSize: 16 }}>
                Quản trị viên đã tạm dừng nhóm này vào{' '}
                {formatDateTimeToStringDateTime(
                  groupSelected?.updated_at,
                  false
                )}
              </Typography>
            }
          />
        </div>
        <div
          style={{
            width: 180,
            display: 'flex',
            justifyContent: 'flex-end'
          }}
        >
          {groupSelected.group_relationship.admin === true ? (
            <ButtonInherit
              color={buttonColor.backgroundColor}
              fullWidth
              action={() => setOpen(true)}
              label={'Tiếp tục'}
            />
          ) : (
            ''
          )}
        </div>
      </ListItem>

      <DialogConfirm
        open={open}
        handleClose={handleClose}
        action={handleUpdate}
        title="Tiếp tục hoạt động trong nhóm"
        text="Tất cả quản trị viên, người kiểm duyệt và thành viên đều có thể tạo bài viết, thích, bình luận và làm nhiều việc khác."
        labelButton="Xác nhận"
      />
    </div>
  );
};

export default GroupPause;
