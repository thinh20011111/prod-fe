import {
  Box,
  Divider,
  Link,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteAccountGroupApi,
  removeAccountGroupApi
} from 'src/apis/socialGroup';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import { boxShadow } from 'src/constants/styles';
import { getRemoveAccountReq } from 'src/store/action/socialGroupAction';
import ActionPopover from './ActionPopover';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    marginTop: 20,
    marginLeft: 20,
    padding: 10,
    borderRadius: 10,
    width: 360,
    ...boxShadow,
    backgroundColor: theme.palette.background.primary
  },
  textBlock: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  }
}));

const AccountRemove = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const group =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const listAccountRemove =
    useSelector((state: any) => state.groupReducer.accountsRemove) || [];

  const handleRemoveAccount = async accountId => {
    let response = await removeAccountGroupApi(
      group.id,
      {
        account_id: accountId
      },
      'delete'
    );
    if (response.status === 200) {
      dispatch(getRemoveAccountReq(group.id));
    }
  };

  const handleDeleteAccount = async accountId => {
    let response = await deleteAccountGroupApi(group.id, {
      account_id: accountId
    });
    if (response.status === 200) {
      dispatch(getRemoveAccountReq(group.id));
    }
  };

  return (
    <Box className={classes.root}>
      <Typography
        style={{
          marginBottom: 10,
          fontSize: '17px',
          fontWeight: 500
        }}
        variant="h6"
      >
        Danh sách thành viên bị chặn ({listAccountRemove?.length})
      </Typography>
      <Divider />
      <List>
        {listAccountRemove?.map((member: any) => (
          <ListItem key={member.id} sx={{ p: 1, gap: '10px' }}>
            <ListItemAvatar>
              <AvatarSocial
                type="feed"
                avatarObj={member?.avatar_media}
                style={{ width: 60, height: 60 }}
              ></AvatarSocial>
            </ListItemAvatar>
            <ListItemText
              primary={
                <Link
                  href={`/user/${member.id}`}
                  className={classes.textBlock}
                  sx={{
                    '&:hover': {
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }
                  }}
                  target="_blank"
                  underline="none"
                >
                  {member.display_name}
                </Link>
              }
            />
            <ActionPopover
              member={member}
              handleRemoveAccount={handleRemoveAccount}
              handleDeleteAccount={handleDeleteAccount}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default AccountRemove;
