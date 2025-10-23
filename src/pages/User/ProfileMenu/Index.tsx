import React from 'react';import { makeStyles, createStyles } from '@mui/styles';
import { Button, Tab, Tabs, Theme, Menu, MenuItem } from '@mui/material';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        width: '100%',
        position: 'relative',

        borderTop: '1px solid #9e9e9e',
        backgroundColor: 'white'
      },
      paperRoot: {
        maxWidth: '70%'
      },
      btnUpdate: {
        position: 'absolute',
        right: 5,
        top: 5
      },
      tab: {
        textTransform: 'none',
        fontWeight: 'bold !important'
      }
    }),
  { index: 10 }
);

function Index(props) {
  const classes = useStyles();
  const { value, handleChangeKeyTab } = props;
  // const userInfor = useSelector((state: any) => state.userReducer.infor);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openUpdateInfo, setOpenUpdateInfo] = React.useState(false);
  const [openUpdatePassWord, setOpenUpdatePassWord] = React.useState(false);

  const handleClickMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleOpenDialog = () => {
    setOpenUpdateInfo(true);
  };

  const handleCloseDialog = () => {
    setOpenUpdateInfo(false);
  };

  const handleOpenUpdatePassWord = () => {
    setOpenUpdatePassWord(true);
  };

  const handleCloseUpdatePassWord = () => {
    setOpenUpdatePassWord(false);
  };

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    handleChangeKeyTab(newValue);
  };

  return (
    <div className={classes.root}>
      <Tabs
        className={classes.paperRoot}
        value={value}
        onChange={handleChange}
        variant="fullWidth"
        indicatorColor="primary"
        textColor="primary"
        aria-label="icon tabs example"
      >
        <Tab
          label="Bài viết"
          value="post"
          aria-label="phone"
          style={{ textTransform: 'none', fontWeight: 'bold' }}
        />
        <Tab
          label="Giới thiệu"
          value="intro"
          aria-label="favorite"
          style={{ textTransform: 'none', fontWeight: 'bold' }}
        />
        <Tab
          label="Ảnh"
          value="img"
          aria-label="favorite"
          style={{ textTransform: 'none', fontWeight: 'bold' }}
        />
        <Tab
          label="Video"
          value="video"
          aria-label="favorite"
          style={{ textTransform: 'none', fontWeight: 'bold' }}
        />
        <Tab
          label="Bạn bè"
          value="friend"
          aria-label="favorite"
          style={{ textTransform: 'none', fontWeight: 'bold' }}
        />
      </Tabs>
      <div className={classes.btnUpdate}>
        <Button
          style={{ minWidth: 48, marginLeft: 5 }}
          variant="contained"
          onClick={handleClickMenu}
          color="inherit"
        >
          <i
            className="fas fa-ellipsis-v"
            style={{ padding: '5px 0px 0px 0px' }}
          ></i>
        </Button>
        <Menu
          id="simple-menu"
          anchorEl={anchorEl}
          keepMounted
          open={Boolean(anchorEl)}
          onClose={handleCloseMenu}
        >
          <MenuItem
            onClick={() => {
              handleOpenDialog();
              handleCloseMenu();
            }}
          >
            <i className="fas fa-pencil-alt"></i>
            <span style={{ marginLeft: 10 }}>Chỉnh sửa thông tin</span>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleOpenUpdatePassWord();
              handleCloseMenu();
            }}
          >
            <i className="fas fa-user-cog"></i>
            <span style={{ marginLeft: 5 }}>Thay đổi mật khẩu</span>
          </MenuItem>
        </Menu>
      </div>
    </div>
  );
}

export default Index;
