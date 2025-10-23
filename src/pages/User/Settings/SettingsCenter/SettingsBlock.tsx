import {
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  ListSubheader,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import * as React from 'react';
import { useDispatch } from 'react-redux';
import { getListObjectBlock } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogSearchUserBlock from 'src/components/Dialog/DialogSearchUserBlock';
import DialogSettingsBlock from 'src/components/Dialog/DialogSettingsBlock';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '10px 5px 5px 20px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    marginBottom: 30,
    borderRadius: 10,
    width: '100%',
    border: '1px solid rgba(0,0,0,0.10)',
    boxShadow: '0 1px 2px rgb(0 0 0 / 20%) !important',
    marginTop: 10,
    minWidth: 550
  },
  listItem: {
    '&.MuiListItemButton-root': {
      cursor: 'text',
      '&:hover': {
        backgroundColor: '#fff'
      },
      '&:focus': {
        backgroundColor: '#fff'
      },
      '&.Mui-focusVisible': {
        '&:focus': {
          backgroundColor: '#fff'
        }
      }
    }
  },
  list: {
    '&.MuiListItem-root': {
      display: 'block !important',
      padding: '0px 5px 0px 0px'
    }
  },
  firstListItem: {
    '&.MuiListItemText-root': {
      fontWeight: 'bold'
    }
  }
}));

const SettingsBlock = () => {
  const classes = useStyles();
  const theme: any = useTheme();
  const [open, setOpen] = React.useState(false);
  const [itemBlockSelected, setItemBlockSelected] = React.useState('');
  const [openDialogBlock, setOpenDialogBlock] = React.useState(false);
  const [listObjectBlock, setListObjectBlock] = React.useState({});
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const dispatch = useDispatch();

  const ListItemBlock = [
    // {
    //   id: 'limitList',
    //   title: 'Danh sách hạn chế',
    //   content:
    //     'Khi bạn thêm một người bạn vào Danh sách hạn chế thì trên EMSO, họ sẽ không nhìn thấy các bài viết mà bạn chỉ chia sẻ với Bạn bè. Họ có thể vẫn nhìn thấy nội dung bạn chia sẻ Công khai hoặc trên dòng thời gian của một người bạn chung cũng như các bài viết có gắn thẻ họ. EMSO không thông báo cho bạn bè của bạn khi bạn thêm họ vào Danh sách hạn chế.'
    // },
    {
      id: 'blocks',
      title: 'Chặn người dùng',
      content:
        'Khi bạn chặn ai đó, họ sẽ không xem được nội dung bạn đăng trên dòng thời gian của mình, gắn thẻ bạn, mời bạn tham gia sự kiện, khóa học, gọi vốn hoặc nhóm, bắt đầu cuộc trò chuyện hay thêm bạn làm bạn bè.'
    },
    {
      id: 'block_messages',
      title: 'Chặn tin nhắn',
      content:
        'Nếu bạn chặn ai đó trên EMSO, bạn đồng thời sẽ chặn tin nhắn của người đó trên EmsoChat. Tuy nhiên, khi bạn chặn tin nhắn của ai đó trên EmsoChat, điều đó không có nghĩa là bạn đã chặn người đó trên EMSO. Nếu bạn muốn chặn người đó trên EMSO, bạn cần thực hiện thao tác Chặn người dùng.'
    },
    // {
    //   id: 'block_invitation_events',
    //   title: 'Chặn lời mời tham gia sự kiện',
    //   content:
    //     'Khi bạn chặn lời mời tham gia sự kiện từ trang cá nhân của một người, bạn sẽ tự động bỏ qua những lời mời trong tương lai từ trang cá nhân đó.'
    // },
    {
      id: 'block_pages',
      title: 'Chặn trang',
      content:
        'Sau khi bạn chặn một Trang, Trang đó không thể tương tác với bài viết của bạn hoặc thích, phản hồi bình luận của bạn nữa. Bạn sẽ không thể đăng lên dòng thời gian của Trang hoặc gửi tin nhắn cho Trang. Nếu bạn đang thích Trang, việc chặn Trang cũng đồng nghĩa với bỏ thích và bỏ theo dõi Trang đó.'
    }
  ];

  const handleClose = () => {
    setOpen(false);
  };
  const handleClickOpenDialogBlock = () => {
    setOpenDialogBlock(true);
  };
  const handleCloseDialogBlock = () => {
    setOpenDialogBlock(false);
  };
  const getDataBlock = async (type: any) => {
    if (type !== '') {
      let response = await getListObjectBlock(type, null);
      setListObjectBlock(response?.data);
    }
  };
  const renderBody = (
    item: any,
    title: string,
    content: string,
    id: string
  ) => {
    return (
      <>
        <ListItem className={classes.listItem}>
          <ListItem className={classes.list}>
            <ListItemText
              className={classes.firstListItem}
              primary={
                <Typography style={{ fontSize: 15, fontWeight: 600 }}>
                  {title}
                </Typography>
              }
            />
            <ListItemText
              primary={
                <Typography
                  style={{
                    fontSize: 13,

                    fontFamily: 'inherit'
                  }}
                >
                  {content}
                </Typography>
              }
            />
          </ListItem>
          <ButtonInherit
            label={'Chỉnh sửa'}
            style={{
              backgroundColor: buttonColor.backgroundColor,
              width: 120,
              color: 'white'
            }}
            action={() => {
              setItemBlockSelected(item);
              setOpen(true);
              getDataBlock(id);
            }}
          />
        </ListItem>
        {title !== 'Chặn trang' && <Divider />}
      </>
    );
  };

  return (
    <>
      <div className={classes.root}>
        <Grid container spacing={2} style={{ paddingTop: 10 }}>
          <List
            sx={{
              width: '100%',
              maxWidth: '100%',
              backgroundColor:
                theme.palette.mode === 'dark' ? '#242526' : '#fff'
            }}
            component="nav"
            aria-labelledby="nested-list-subheader"
            subheader={
              <ListSubheader
                component="div"
                id="nested-list-subheader"
                sx={{ backgroundColor: 'inherit' }}
              >
                <Typography
                  style={{
                    fontSize: 17,
                    fontWeight: 600
                  }}
                >
                  Quản lý chặn
                </Typography>
              </ListSubheader>
            }
          >
            {ListItemBlock.map(el =>
              renderBody(el, el.title, el.content, el.id)
            )}
          </List>
        </Grid>
        {open && (
          <DialogSettingsBlock
            open={open}
            onClose={handleClose}
            item={itemBlockSelected}
            listBlock={listObjectBlock}
            updateDataBlock={getDataBlock}
            handleClickOpenDialogBlock={handleClickOpenDialogBlock}
          />
        )}
        {openDialogBlock && (
          <DialogSearchUserBlock
            open={openDialogBlock}
            item={itemBlockSelected}
            handleClose={handleCloseDialogBlock}
            listBlock={listObjectBlock}
            getDataBlock={getDataBlock}
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        )}
        {openSnackbar && (
          <SnackbarNotification
            open={openSnackbar}
            setOpen={setOpenSnackbar}
            code={noti?.code}
            message={noti?.message}
          />
        )}
      </div>
    </>
  );
};

export default SettingsBlock;
