import {
  Alert,
  Box,
  Divider,
  FormControlLabel,
  Grid,
  Link,
  List,
  ListItem,
  ListItemText,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import ListSubheader from '@mui/material/ListSubheader';
import { styled } from '@mui/material/styles';
import Switch, { SwitchProps } from '@mui/material/Switch';
import { makeStyles, useTheme } from '@mui/styles';
import _ from 'lodash';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  getStatusUser,
  postStatusUser,
  updateCredentialsUser
} from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogPostVisibility from 'src/components/Dialog/DialogPostVisibility';
import { listVisibilityUsers } from 'src/constants/common';
import { buttonColor } from 'src/constants/styles';
import { accountSetting } from 'src/store/action/socialUserAction';
import { getInfoMeReq } from 'src/store/action/userAction';
import { urlWebEmso } from 'src/util/config';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 10px 20px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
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
  },
  titleText: {
    fontSize: '14px !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
    textAlign: 'justify'
  },
  title: {
    fontSize: '15px !important',
    fontWeight: '500 !important',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000'
  },
  infoUser: {
    display: 'flex',
    alignItems: 'center'
  },
  avatarUser: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    marginRight: '10px'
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

const SettingsPublicPost = () => {
  const classes = useStyles();
  const theme: any = useTheme();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [openVisibility, setOpenVisibility] = React.useState(false);
  const [visibility, setVisibility] = React.useState(listVisibilityUsers[0]);
  const [open, setOpen] = React.useState(false);
  const [type, setType] = React.useState('');
  const [typeRemove, setTypeRemove] = React.useState();
  const userSelected = useSelector((state: any) => state.meReducer.info);
  const [dataCommonUser, setDataCommonUser] = React.useState<any>(null);
  const [dataRoleUser, setDataRoleUser] = React.useState<any>(null);
  const [userNameInput, setUserNameInput] = React.useState('');
  const [nameInput, setNameInput] = React.useState('');
  const [validate, setValidate] = React.useState(false);
  const configTextAlert = 'Tên người dùng của bạn phải có tên thật';
  const [textAlert, setTextAlert] = React.useState(configTextAlert);
  const [openEdit, setOpenEdit] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [flag, setFlag] = React.useState('');
  const dispatch = useDispatch();

  const handleUpdate = () => {
    setValidate(false);
    setTextAlert(configTextAlert);
    setOpenEdit(true);
  };

  const fetchStatusUser = async setStateFunction => {
    let response = await getStatusUser();
    if (response.status === 200) {
      setStateFunction(response.data);
    }
  };

  const handleVisibility = key => {
    let visibilitySelected: any = listVisibilityUsers?.find(
      (el: any) => el.key === key
    );
    setVisibility(visibilitySelected);
    switch (flag) {
      case 'who_can_follow_me':
        setDataRoleUser({
          ...dataRoleUser,
          who_can_follow_me: visibilitySelected.key
        });
        break;
      case 'public_post_comment':
        setDataRoleUser({
          ...dataRoleUser,
          public_post_comment: visibilitySelected.key
        });
        break;
      case 'public_post_notification':
        setDataRoleUser({
          ...dataRoleUser,
          public_post_notification: visibilitySelected.key
        });
        break;
      case 'public_profile_info':
        setDataRoleUser({
          ...dataRoleUser,
          public_profile_info: visibilitySelected.key
        });
        break;
    }
  };

  const handleUpdateName = async () => {
    try {
      let response = await updateCredentialsUser({
        display_name: nameInput,
        username: userNameInput
      });

      if (response.status === 200) {
        let dataStorage: any = localStorage.getItem('dataUser');
        let dataUser: any = JSON.parse(dataStorage) ?? [];
        let index = dataUser?.findIndex((el: any) => el.id === meInfo?.id);
        let token: any = localStorage.getItem('token');

        if (index >= 0) {
          dataUser = [
            ...dataUser.slice(0, index),
            {
              id: meInfo?.id,
              name: response?.data?.display_name,
              // show_url: meInfo?.avatar_media?.url,
              token: token,
              username: meInfo?.username,
              darkThemeUser: meInfo?.theme
              // email: meInfo?.email
            },
            ...dataUser.slice(index + 1)
          ];
          localStorage.setItem('darkThemeUser', meInfo?.theme);
          localStorage.setItem(
            'dataUser',
            JSON.stringify(
              _.uniqBy(
                dataUser?.filter((el: any) => el.id),
                'id'
              )
            )
          );
        }
        dispatch(getInfoMeReq());
        setOpenEdit(false);
        setLoading(false);
        window.location.reload();
      }
    } catch (error: any) {
      setUserNameInput(dataCommonUser.username);
      setValidate(true);
      setTextAlert(error.response.data.error);
    }
  };

  const postStatusUsers = async () => {
    try {
      let res = await postStatusUser(dataRoleUser);
      if (res.status === 200) {
        dispatch(accountSetting(res.data));
      }
    } catch (err) {}
  };

  React.useEffect(() => {
    if (dataRoleUser && Object.keys(dataRoleUser).length !== 0) {
      postStatusUsers();
    }
  }, [JSON.stringify(dataRoleUser)]);

  React.useEffect(() => {
    fetchStatusUser(setDataRoleUser);
  }, []);

  React.useEffect(() => {
    if (userSelected && Object.keys(userSelected).length !== 0) {
      setDataCommonUser(userSelected);
    }
  }, [JSON.stringify(userSelected)]);

  React.useEffect(() => {
    setNameInput(dataCommonUser?.display_name);
    setUserNameInput(dataCommonUser?.username);
  }, [JSON.stringify(dataCommonUser)]);

  const listItemRender: any = [
    {
      title: 'Ai có thể theo dõi tôi',
      subText:
        'Người theo dõi bạn sẽ có thể nhìn thấy các bài viết, bình luận, các nội dung bạn đã chia sẻ, thước phim và tin của bạn trên Bảng tin. Theo mặc định thì đối tượng có thể nhìn thấy các bài viết, bình luận, các nội dung bạn đã chia sẻ, thước phim và tin của bạn là bạn bè của bạn. Tuy nhiên, bạn cũng có thể điều chỉnh đối tượng để những người không phải bạn bè của bạn có thể theo dõi các bài viết, bình luận, các nội dung bạn đã chia sẻ, thước phim và các tin công khai của bạn bằng cách sử dụng cài đặt này.',
      subText1:
        'Trong mỗi lần đăng tải bài viết, tạo tin/ thước phim hoặc chia sẻ các nội dung, bạn có thể tùy ý điều chỉnh đối tượng mình muốn chia sẻ.',
      subText2:
        'Cài đặt này không áp dụng cho những đối tượng đã theo dõi bạn trên công cụ Không gian Thương mại và cũng như trong các nhóm mua bán. Bạn có thể quản lý các cài đặt riêng tư này trên công cụ Không gian Thương mại.',
      type: 'friend_of_friend',
      type_remove: 'private',
      attr: 'who_can_follow_me',
      link: true
    },
    {
      listItem: [
        {
          title: 'Bình luận về bài viết công khai',
          subText:
            'Khi đăng nội dung nào đó lên EMSO, bạn có thể sử dụng cài đặt bộ chọn đối tượng để chọn đối tượng được thích hoặc bình luận trong bài đăng công khai, các nội dung mà bạn chia sẻ công khai hay các thước phim/ tin mà bạn công khai.',
          subText1:
            'Những người được gắn thẻ trong bài đăng công khai, các nội dung mà bạn chia sẻ công khai hay các thước phim/ tin mà bạn công khai và bạn bè của họ vẫn có thể bình luận vào bài viết của bạn.',
          subText2:
            'Bạn cũng có thể vào phần cài đặt người theo dõi để thay đổi đối tượng có thể thích hoặc bình luận về bài viết công khai của mình.',
          divider: true,
          type: 'private',
          attr: 'public_post_comment'
        },
        {
          title: 'Thông báo về bài viết công khai',
          subText:
            'Bạn có thể nhận được thông báo khi những người không phải là bạn bè bắt đầu theo dõi bạn và chia sẻ, thích hay bình luận về những bài viết công khai của bạn.',
          style: { marginBottom: '10px' },
          divider: true,
          type: 'friend',
          attr: 'public_post_notification'
        },
        {
          title: 'Thông báo công khai trên trang cá nhân',
          subText:
            'Quản lý xem ai có thể thích hoặc bình luận về những thông tin luôn công khai trên trang cá nhân của bạn, bao gồm ảnh đại diện, video đại diện, ảnh bìa, ảnh đáng chú ý và phần cập nhật tiểu sử ngắn.',
          type: 'private',
          attr: 'public_profile_info'
        }
      ]
    },
    {
      title: 'Bản xem trước ngoài Emso',
      subText:
        'Hiển thị bản xem trước khi bài viết trong Nhóm công khai của bạn được chia sẻ ra ngoài Emso. Bản xem trước có thể bao gồm tên người dùng, ảnh đại diện và bất kỳ nội dung nào khác trong bài viết gốc của bạn.',
      control: true,
      attr: 'off_preview'
    },
    {
      listItem: [
        //không có chức năng này
        // {
        //   title: 'Hiển thị bình luận phù hợp nhất trước tiên',
        //   subText:
        //     'Khi bạn bật tính năng xếp thứ tự bình luận thì bình luận nào liên quan nhất đến bài viết sẽ hiển thị trước tiên.',
        //   control: true,
        //   divider: true,
        //   attr: 'comment_ranking'
        // },
        {
          title: 'Tên người dùng',
          linkInfo: `${urlWebEmso}/user/${userNameInput}`,
          edit: true,
          styleBottom: { padding: '0px' }
        }
      ]
    }
  ];

  const renderButton = () => {
    return (
      <>
        <Box sx={{ display: 'flex', justifyContent: 'right' }}>
          <ButtonInherit
            label={'Hủy'}
            style={{
              backgroundColor:
                theme.palette.mode === 'dark' ? '#4b4b4b' : '#eeeeee',
              width: '100px'
            }}
            action={() => {
              setNameInput(dataCommonUser?.display_name);
              setUserNameInput(dataCommonUser?.username);
              setOpenEdit(false);
            }}
          />
          <ButtonInherit
            label={'Lưu thay đổi'}
            style={{
              backgroundColor: loading ? '#ccc' : buttonColor.backgroundColor,
              color: '#fff',
              width: '135px'
            }}
            loading={loading}
            action={() => {
              handleUpdateName();
              setLoading(true);
            }}
          />
        </Box>
      </>
    );
  };

  const renderBody = (item: any) => {
    return (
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
              sx={{ backgroundColor: 'inherit', padding: '0px 10px' }}
            >
              <Typography
                className={classes.title}
                sx={{
                  padding: item.styleBottom ? item.styleBottom : '15px 0px'
                }}
              >
                {item.title}
              </Typography>
            </ListSubheader>
          }
        >
          <ListItem className={classes.listItem} sx={{ padding: '0px 10px' }}>
            <ListItemText
              sx={{ margin: '0px' }}
              primary={
                <Box>
                  <Grid container sx={{ alignItems: 'center' }}>
                    <Grid md={item.linkInfo && openEdit ? 12 : 9}>
                      <Typography
                        className={classes.titleText}
                        sx={{
                          marginBottom: item.style ? item.style : '0px'
                        }}
                      >
                        {item.subText}
                      </Typography>
                      {item.subText1 ? (
                        <Typography
                          className={classes.titleText}
                          sx={{ padding: '10px 0px' }}
                        >
                          {item.subText1}
                        </Typography>
                      ) : null}
                      {item.subText ? (
                        <Typography className={classes.titleText}>
                          {item.subText2}
                        </Typography>
                      ) : null}
                      {item.linkInfo && !openEdit ? (
                        <Typography className={classes.titleText}>
                          {item.linkInfo}
                        </Typography>
                      ) : openEdit && item.linkInfo ? (
                        <Box sx={{ margin: '20px 0px' }}>
                          <Box className={classes.infoUser}>
                            <img
                              src={dataCommonUser?.avatar_media?.show_url}
                              className={classes.avatarUser}
                            />
                            <Box>
                              <Typography
                                sx={{
                                  fontSize: '16px',
                                  fontWeight: '500',
                                  color:
                                    theme.palette.mode === 'dark'
                                      ? '#fff'
                                      : '#000'
                                }}
                              >
                                {`${urlWebEmso}/${dataCommonUser?.username}`}
                              </Typography>
                              <Typography>
                                Tên người dùng công khai giống với tên trong địa
                                chỉ trên dòng thời gian của bạn:
                              </Typography>
                            </Box>
                          </Box>
                          <Box>
                            <TextField
                              fullWidth
                              id="outlined-basic"
                              label="Tên người dùng"
                              value={userNameInput}
                              variant="outlined"
                              onChange={e => setUserNameInput(e.target.value)}
                              sx={{ margin: '15px 0px' }}
                            />
                          </Box>
                          <Box>
                            {!validate ? (
                              <Alert style={{ width: '100%' }} severity="info">
                                Tên người dùng của bạn phải có tên thật.
                              </Alert>
                            ) : (
                              <Alert style={{ width: '100%' }} severity="error">
                                {textAlert}
                              </Alert>
                            )}
                          </Box>
                        </Box>
                      ) : null}

                      {item.link ? (
                        <Link
                          href="#"
                          className={classes.titleText}
                          sx={{ margin: '10px 0px' }}
                        >
                          Tìm hiểu thêm
                        </Link>
                      ) : null}
                    </Grid>
                    <Grid md={3} sx={{ textAlign: 'right' }}>
                      {item.control ? (
                        <FormControlLabel
                          style={{ marginRight: -20 }}
                          control={
                            <IOSSwitch
                              sx={{ m: 1 }}
                              checked={dataRoleUser?.[item.attr]}
                            />
                          }
                          label=""
                          onClick={() => {
                            setDataRoleUser({
                              ...dataRoleUser,
                              [item.attr]: !dataRoleUser?.[item.attr]
                            });
                          }}
                        />
                      ) : item.edit && !openEdit ? (
                        <ButtonInherit
                          label="Chỉnh sửa"
                          action={() => handleUpdate()}
                        />
                      ) : !item.linkInfo ? (
                        <ButtonInherit
                          label={
                            item.attr === 'who_can_follow_me'
                              ? dataRoleUser?.[item.attr] === 'friend'
                                ? 'Bạn bè'
                                : 'Công khai'
                              : dataRoleUser?.[item.attr] === 'friend_of_friend'
                              ? 'Bạn của bạn bè'
                              : dataRoleUser?.[item.attr] === 'friend'
                              ? 'Bạn bè'
                              : dataRoleUser?.[item.attr] === 'private'
                              ? 'Riêng tư'
                              : 'Công khai'
                          }
                          style={{
                            width: '160px',
                            fontSize: 15
                          }}
                          icon={
                            <i
                              style={{
                                color:
                                  theme.palette.mode === 'dark'
                                    ? '#b8b8b8'
                                    : '#65676b',
                                fontSize: 16
                              }}
                              className={`${
                                item.attr === 'who_can_follow_me'
                                  ? dataRoleUser?.[item.attr] === 'friend'
                                    ? 'fa-solid fa-user-friends'
                                    : 'fa-solid fa-globe-asia'
                                  : dataRoleUser?.[item.attr] === 'friend'
                                  ? 'fa-solid fa-user-friends'
                                  : dataRoleUser?.[item.attr] ===
                                    'friend_of_friend'
                                  ? 'fa-solid fa-user-friends'
                                  : dataRoleUser?.[item.attr] === 'public'
                                  ? 'fa-solid fa-globe-asia'
                                  : 'fa-solid fa-lock'
                              }`}
                            ></i>
                          }
                          action={() => (
                            setType(item.type),
                            setOpenVisibility(true),
                            setFlag(item.attr),
                            setTypeRemove(item?.type_remove)
                          )}
                        />
                      ) : null}
                    </Grid>
                  </Grid>
                  {item.divider ? (
                    <Divider sx={{ margin: '12px 0px' }} />
                  ) : null}
                  {item.linkInfo && openEdit ? (
                    <>
                      <Divider sx={{ margin: '30px 0px 20px' }} />
                      {renderButton()}
                    </>
                  ) : null}
                </Box>
              }
            />
          </ListItem>
        </List>
      </Grid>
    );
  };

  return (
    dataRoleUser && (
      <>
        <Box className={classes.root}>{renderBody(listItemRender[0])}</Box>
        <Box className={classes.root}>
          {listItemRender[1].listItem.map(item => renderBody(item))}
        </Box>
        {/* ẩn option
        <Box className={classes.root}>{renderBody(listItemRender[2])}</Box> */}
        <Box className={classes.root}>
          {listItemRender[3].listItem.map(item => renderBody(item))}
        </Box>
        {openVisibility && (
          <DialogPostVisibility
            open={openVisibility}
            setOpen={setOpenVisibility}
            handleOther={() => setOpen(true)}
            value={
              flag === 'who_can_follow_me'
                ? dataRoleUser?.who_can_follow_me
                : flag === 'public_post_comment'
                ? dataRoleUser?.public_post_comment
                : flag === 'public_post_notification'
                ? dataRoleUser?.public_post_notification
                : dataRoleUser?.public_profile_info
            }
            handleAction={handleVisibility}
            type={type}
            typeRemove={typeRemove}
            typeVisibility={'public_post'}
          />
        )}
      </>
    )
  );
};

export default SettingsPublicPost;
