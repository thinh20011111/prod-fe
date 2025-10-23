import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  Divider,
  Grid,
  InputBase,
  List,
  ListItem,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import Collapse from '@mui/material/Collapse';
import FormControlLabel from '@mui/material/FormControlLabel';
import ListItemButton from '@mui/material/ListItemButton';
import ListSubheader from '@mui/material/ListSubheader';
import { alpha, styled } from '@mui/material/styles';
import Switch, { SwitchProps } from '@mui/material/Switch';
import { makeStyles, useTheme } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { getStatusUser, postStatusUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogPostVisibility from 'src/components/Dialog/DialogPostVisibility';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { listVisibilityUsers } from 'src/constants/common';
import { useDispatch } from 'react-redux';
import { accountSetting } from 'src/store/action/socialUserAction';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 0px 20px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',

    // marginBottom: 30,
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
  boxPersional: {
    marginTop: '-14px !important'
  },
  list: {
    '&.MuiListItem-root': {
      display: 'block !important'
    }
  }
}));
const BootstrapListItem = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputBase-input': {
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));
const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.mode === 'dark' ? '#2ECA45' : '#f7f7f',
        opacity: 1,
        border: 0
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5
      }
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff'
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[600]
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3
    }
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500
    })
  }
}));

const SettingsPersionalPage = () => {
  const classes = useStyles();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const [open, setOpen] = React.useState(false);
  const [openItem, setOpenItem] = React.useState(false);
  const [openVisibility, setOpenVisibility] = React.useState(false);
  const [visibility, setVisibility] = React.useState(listVisibilityUsers[0]);
  const [typeRemove, setTypeRemove] = React.useState();
  const [type, setType] = React.useState('');
  const [dataRoleUser, setDataRoleUser] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(false);
  const [buttonSeleted, setButtonSeleted] = React.useState('');
  const [flag, setFlag] = React.useState('');
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const handleClick = () => {
    setOpenItem(!openItem);
    formik.initialValues.monitored_keywords = dataRoleUser.monitored_keywords;
  };

  const fetchStatusUser = async setStateFunction => {
    let response = await getStatusUser();
    if (response.status === 200) {
      setStateFunction(response.data);
    }
  };
  React.useEffect(() => {
    fetchStatusUser(setDataRoleUser);
  }, []);
  const formik = useFormik({
    initialValues: {
      monitored_keywords: []
    },
    onSubmit: values => {}
  });

  const fieldSetting: any = [
    {
      field_type: 'textField',
      name: 'monitored_keywords',
      label: '',
      // size:'small',
      description: 'Thêm từ, cụm từ cần kiểm duyệt',
      buttonAdd: { label: 'Thêm', style: { width: '80px' } },
      multipleAdd: true,
      buttonSave: {
        label: 'Lưu',
        type: 'save',
        style: { width: 80 },
        action: () => {
          postStatusUsers('save');
          setLoading(true);
          setButtonSeleted('save');
        },
        dataDefault: formik.values.monitored_keywords ?? []
      },
      buttonDeleteAll: {
        label: 'Xóa tất cả',
        type: 'delete',
        style: { width: 130 },
        action: () => {
          postStatusUsers('delete');
          setLoading(true);
          setButtonSeleted('delete');
        },
        dataDefault: formik.values.monitored_keywords ?? []
      }
    }
  ];

  const updateMonitoredKeyword = async () => {
    setDataRoleUser({
      ...dataRoleUser,
      monitored_keywords: formik.values?.monitored_keywords
        ? formik.values.monitored_keywords
        : []
    });
  };
  const deleteMonitoredKeyword = async () => {
    formik.setFieldValue('monitored_keywords', []);
    setDataRoleUser({ ...dataRoleUser, monitored_keywords: [] });
  };

  const postStatusUsers = async type => {
    try {
      let res = await postStatusUser(dataRoleUser);
      if (res.status === 200) {
        if (type !== 'settings') {
          setLoading(false);
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message:
              type === 'save'
                ? 'Lưu danh sách từ thành công!'
                : 'Xóa danh sách từ thành công!'
          });
        } else {
          dispatch(accountSetting(res.data));
        }
      }
    } catch (err) {
      if (type !== 'settings') {
        setLoading(false);
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message:
            buttonSeleted === 'save'
              ? 'Lưu danh sách từ thất bại!'
              : 'Xóa danh sách từ thất bại!'
        });
      }
    }
  };

  React.useEffect(() => {
    if (buttonSeleted === 'save') {
      updateMonitoredKeyword();
    } else if (buttonSeleted === 'delete') {
      deleteMonitoredKeyword();
    }
  }, [buttonSeleted, JSON.stringify(dataRoleUser)]);

  React.useEffect(() => {
    if (dataRoleUser && Object.keys(dataRoleUser).length !== 0) {
      postStatusUsers('settings');
    }
  }, [JSON.stringify(dataRoleUser)]);

  const handleVisibility = key => {
    let visibilitySelected: any = listVisibilityUsers?.find(
      (el: any) => el.key === key
    );
    setVisibility(visibilitySelected);
    switch (flag) {
      case 'allow_post_status':
        setDataRoleUser({
          ...dataRoleUser,
          allow_post_status: visibilitySelected.key
        });
        break;
      case 'allow_view_status':
        setDataRoleUser({
          ...dataRoleUser,
          allow_view_status: visibilitySelected.key
        });
        break;
      case 'allow_tagging':
        setDataRoleUser({
          ...dataRoleUser,
          allow_tagging: visibilitySelected.key
        });
        break;
      case 'allow_view_tagging':
        setDataRoleUser({
          ...dataRoleUser,
          allow_view_tagging: visibilitySelected.key
        });
        break;
    }
  };
  const ListItemRender = [
    {
      text: 'Ai có thể đăng lên trang cá nhân của bạn?',
      type: 'public',
      attr: 'allow_post_status',
      type_remove: 'friend_of_friend'
    },
    {
      text: 'Ai có thể xem những gì người khác đăng lên trang cá nhân của bạn?',
      type: '',
      attr: 'allow_view_status',
      type_remove: 'friend_of_friend'
    },
    {
      text: ' Ai có thể xem bài viết có gắn thẻ bạn trên trang cá nhân của bạn?',
      type: 'friend',
      attr: 'allow_tagging'
    },
    {
      text: 'Khi bạn được gắn thẻ trong một bài viết, bạn muốn thêm ai vào đối tượng của bài viết nếu họ chưa thể nhìn thấy bài viết?',
      type: 'public',
      attr: 'allow_view_tagging',
      type_remove: 'friend_of_friend'
    }
  ];
  const renderBody = (item: any) => {
    return (
      <ListItem className={classes.listItem}>
        <ListItemText
          primary={
            <Typography
              style={{
                fontWeight: 600,
                fontSize: 15,
                maxWidth: 500,
                width: '100%'
              }}
            >
              {item.text}
            </Typography>
          }
        />

        <ButtonInherit
          label={
            item.attr === 'allow_view_status'
              ? dataRoleUser?.[item.attr] === 'friend'
                ? 'Bạn bè'
                : dataRoleUser?.[item.attr] === 'private'
                ? 'Riêng tư'
                : 'Công khai'
              : item.attr === 'allow_tagging'
              ? dataRoleUser?.[item.attr] === 'friend_of_friend'
                ? 'Bạn của bạn bè'
                : dataRoleUser?.[item.attr] === 'private'
                ? 'Riêng tư'
                : 'Công khai'
              : dataRoleUser?.[item.attr] === 'friend'
              ? 'Bạn bè'
              : 'Riêng tư'
          }
          style={{
            width: 160,
            fontSize: 15
          }}
          icon={
            <i
              style={{
                color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#65676b',
                fontSize: 16
              }}
              className={`${
                item.attr === 'allow_view_status'
                  ? dataRoleUser?.[item.attr] === 'friend'
                    ? 'fa-solid fa-user-friends'
                    : dataRoleUser?.[item.attr] === 'private'
                    ? 'fa-solid fa-lock'
                    : 'fa-solid fa-globe-asia'
                  : dataRoleUser?.[item.attr] === 'friend'
                  ? 'fa-solid fa-user-friends'
                  : dataRoleUser?.[item.attr] === 'friend_of_friend'
                  ? 'fa-solid fa-user-friends'
                  : dataRoleUser?.[item.attr] === 'private'
                  ? 'fa-solid fa-lock'
                  : 'fa-solid fa-globe-asia'
              }`}
            ></i>
          }
          action={() => (
            setTypeRemove(item.type_remove),
            setType(item.type),
            setOpenVisibility(true),
            setFlag(item.attr)
          )}
        />
      </ListItem>
    );
  };

  return (
    dataRoleUser && (
      <>
        <div className={classes.root}>
          <Grid container spacing={2} className={classes.boxPersional}>
            <List
              sx={{
                width: '100%',
                maxWidth: '100%',
                bgcolor: 'background.primary'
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
                      fontWeight: 600,
                      paddingTop: 5,
                      paddingBottom: 5
                    }}
                  >
                    Trang cá nhân
                  </Typography>
                </ListSubheader>
              }
            >
              {renderBody(ListItemRender[0])}
              <Divider />
              {renderBody(ListItemRender[1])}
              <Divider />
              <ListItemButton onClick={handleClick}>
                <ListItemText
                  primary={
                    <Typography
                      style={{
                        fontWeight: 600,
                        fontSize: 15
                      }}
                    >
                      Ẩn bình luận chứa một số từ nhất định khỏi trang của bạn
                    </Typography>
                  }
                />
                {openItem ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
              <Collapse in={openItem} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  <ListItem className={classes.list} sx={{ pl: 4 }}>
                    <ListItemText
                      style={{ fontWeight: 600, fontSize: 1 }}
                      primary="Chọn danh sách từ, cụm từ mà bạn muốn ẩn khỏi trang cá nhân."
                    />
                    <SocialFieldUpdate
                      formik={formik}
                      fieldUpdate={fieldSetting}
                      setLoading={setLoading}
                      loading={loading}
                      buttonSeleted={buttonSeleted}
                    />
                  </ListItem>
                </List>
              </Collapse>
            </List>
          </Grid>
        </div>
        <div className={classes.root}>
          <Grid container spacing={2} className={classes.boxPersional}>
            <List
              sx={{
                width: '100%',
                maxWidth: '100%',
                bgcolor: 'background.primary'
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
                      fontWeight: 600,
                      paddingTop: 5,
                      paddingBottom: 5
                    }}
                  >
                    Gắn thẻ
                  </Typography>
                </ListSubheader>
              }
            >
              {renderBody(ListItemRender[2])}
              <Divider />
              {renderBody(ListItemRender[3])}
            </List>
          </Grid>
        </div>
        <div className={classes.root}>
          <Grid container spacing={2} className={classes.boxPersional}>
            <List
              sx={{
                width: '100%',
                maxWidth: '100%',
                bgcolor: 'background.primary'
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
                      fontWeight: 600,
                      paddingTop: 5,
                      paddingBottom: 5
                    }}
                  >
                    Xem lại
                  </Typography>
                </ListSubheader>
              }
            >
              <ListItem>
                <ListItemText
                  primary={
                    <Typography
                      style={{
                        fontWeight: 600,
                        fontSize: 15
                      }}
                    >
                      Xét duyệt bài viết có gắn thẻ bạn trước khi bài viết đó
                      xuất hiện trên trang cá nhân của bạn{' '}
                    </Typography>
                  }
                />
                <FormControlLabel
                  style={{ marginRight: -20 }}
                  control={
                    <IOSSwitch
                      sx={{ m: 1 }}
                      checked={dataRoleUser?.review_tag_on_profile}
                    />
                  }
                  label=""
                  onClick={() => {
                    setDataRoleUser({
                      ...dataRoleUser,
                      review_tag_on_profile:
                        !dataRoleUser?.review_tag_on_profile
                    });
                  }}
                />
              </ListItem>
              {/* tính năng đang phát triển
              <ListItem>
                <ListItemText
                  primary={
                    <Typography
                      style={{
                        fontWeight: 600,
                        fontSize: 15
                      }}
                    >
                      Xem lại thẻ mọi người thêm vào bài viết của bạn trước khi
                      thẻ xuất hiện trên EMSO?
                    </Typography>
                  }
                />
                <FormControlLabel
                  style={{ marginRight: -20 }}
                  control={
                    <IOSSwitch
                      sx={{ m: 1 }}
                      checked={dataRoleUser?.review_tag_on_feed}
                    />
                  }
                  label=""
                  onClick={() => {
                    setDataRoleUser({
                      ...dataRoleUser,
                      review_tag_on_feed: !dataRoleUser?.review_tag_on_feed
                    });
                  }}
                />
              </ListItem> */}
            </List>
          </Grid>
          {openVisibility &&
            (type ? (
              <DialogPostVisibility
                open={openVisibility}
                setOpen={setOpenVisibility}
                handleOther={() => setOpen(true)}
                value={
                  flag === 'allow_post_status'
                    ? dataRoleUser?.allow_post_status
                    : flag === 'allow_view_status'
                    ? dataRoleUser?.allow_view_status
                    : flag === 'allow_tagging'
                    ? dataRoleUser?.allow_tagging
                    : dataRoleUser?.allow_view_tagging
                }
                handleAction={handleVisibility}
                type={type}
                typeRemove={typeRemove}
                typeVisibility="post_visibility"
              />
            ) : (
              <DialogPostVisibility
                open={openVisibility}
                setOpen={setOpenVisibility}
                handleOther={() => setOpen(true)}
                value={
                  flag === 'allow_post_status'
                    ? dataRoleUser?.allow_post_status
                    : flag === 'allow_view_status'
                    ? dataRoleUser?.allow_view_status
                    : flag === 'allow_tagging'
                    ? dataRoleUser?.allow_tagging
                    : dataRoleUser?.allow_view_tagging
                }
                typeRemove={typeRemove}
                handleAction={handleVisibility}
                typeVisibility="post_visibility"
              />
            ))}

          <SnackbarNotification
            open={openSnackbar}
            setOpen={setOpenSnackbar}
            code={noti?.code}
            message={noti?.message}
          />
        </div>
      </>
    )
  );
};

export default SettingsPersionalPage;
