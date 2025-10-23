import { Box, ListItemText, Typography } from '@mui/material';import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { responseRequestListAccountGroupApi } from 'src/apis/socialGroup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';

const useStyles = makeStyles((theme: any) => ({
  wrapContent: {
    width: '60%',
    backgroundColor: theme.palette.mode === 'light' ? ' #f0f2f5' : '#121212',
    margin: '20px',
    padding: '15px',
    borderRadius: 10,
    [theme.breakpoints.down('xl')]: {
      width: '80%'
    }
  }
}));

const GroupAdminInviation = props => {
  const { groupId } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const { admin_invitation, moderator_invitation } =
    groupSelected.group_relationship;

  const handleAction = async typeAction => {
    let response;
    response = await responseRequestListAccountGroupApi(groupId, {
      type: typeAction === 'accept' ? 'approved' : 'rejected'
    });
    if (response.status === 200) {
      dispatch(getGroupDetailReq(groupId, ''));
    }
  };
  return (
    <Box className={classes.wrapContent}>
      <ListItemText
        sx={{ marginTop: '0px' }}
        primary={
          <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
            {`Bạn đã được mời làm ${
              admin_invitation ? 'quản trị viên' : 'người kiểm duyệt'
            } của nhóm này`}
          </Typography>
        }
        secondary={
          <Typography sx={{ fontSize: 16 }}>
            {admin_invitation
              ? `Nếu chấp nhận, bạn sẽ có thể thêm hoặc xóa quản trị viên và người
            kiểm duyệt, chỉnh sửa cài đặt nhóm cũng như làm nhiều việc khác.`
              : ` Nếu chấp nhận, bạn sẽ có thể phê duyệt hoặc từ chối yêu cầu làm thành viên, gỡ bài viết và bình luận, xóa thành viên khỏi nhóm cũng như làm nhiều việc khác.`}
          </Typography>
        }
      />

      <Box
        sx={{
          display: 'flex',
          padding: '0 10px 0 10px'
        }}
      >
        <ButtonInherit
          fullWidth
          style={{
            backgroundColor: buttonColor.backgroundColor,
            color: '#fff'
          }}
          action={() => handleAction('accept')}
          label={'Chấp nhận'}
        />
        <ButtonInherit
          fullWidth
          action={() => handleAction('deleteAccept')}
          label={'Từ chối'}
        />
      </Box>
    </Box>
  );
};

export default GroupAdminInviation;
