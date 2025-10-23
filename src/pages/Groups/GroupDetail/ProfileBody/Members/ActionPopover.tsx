import {
  Box,
  ClickAwayListener,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Paper,
  Popper,
  Typography
} from '@mui/material';
import React from 'react';

const ActionPopover = props => {
  const { member, handleRemoveAccount, handleDeleteAccount } = props;
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [openPopper, setOpenPopper] = React.useState<boolean>(false);
  const handleOpenPopover = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  return (
    <Box>
      <IconButton
        edge="end"
        size="small"
        aria-describedby={member?.id}
        onClick={e => {
          handleOpenPopover(e);
        }}
      >
        <i className="fa-regular fa-ellipsis"></i>
      </IconButton>
      {openPopper && (
        <ClickAwayListener
          onClickAway={() => {
            setOpenPopper(false);
          }}
        >
          <Popper
            id="simple_menu"
            anchorEl={anchorEl}
            key="popper"
            open={openPopper}
            placement="bottom-end"
            disablePortal
            style={{
              padding: '5px 0px',
              zIndex: 1001
            }}
          >
            <Paper>
              <List
                sx={{ padding: 0 }}
                component="nav"
                aria-label="main mailbox folders"
              >
                <ListItem
                  sx={{ padding: '0px 16px' }}
                  button
                  onClick={() => {
                    handleRemoveAccount(member.id);
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography
                        style={{
                          fontSize: 15,
                          fontWeight: 500
                        }}
                      >
                        Bỏ chặn
                      </Typography>
                    }
                  />
                </ListItem>
                {/* <ListItem
                  sx={{ padding: '8px 16px' }}
                  button
                  onClick={() => {
                    handleDeleteAccount(member.id);
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography
                        style={{
                          fontSize: 15,
                          fontWeight: 500
                        }}
                      >
                        Xóa khỏi nhóm
                      </Typography>
                    }
                  />
                </ListItem> */}
              </List>
            </Paper>
          </Popper>
        </ClickAwayListener>
      )}
    </Box>
  );
};

export default ActionPopover;
