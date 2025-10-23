import React, { useEffect, useState } from 'react';import {
  Typography,
  Theme,
  Grid,
  ListItem,
  ListItemText,
  Avatar,
  ListItemAvatar,
  Box
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadow } from 'src/constants/styles';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import {
  formatDateTimeToStringDateTime,
  convertISO8086toLTime
} from 'src/common/string';
import {
  getListAdminPage,
  getPageManagementHistory
} from 'src/apis/socialPages.api';
import parse from 'html-react-parser';
import Loading from 'src/components/Loading/Loading';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { limitText } from 'src/common/limitText';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    borderRadius: 10,
    marginTop: 10,
    marginLeft: 0,
    width: '100%',
    minWidth: '400px'
  },
  text: {
    fontSize: '18px !important',
    wordBreak: 'break-all',
    '& a': {
      textDecoration: 'none',
      fontWeight: 500,
      color: theme.palette.mode === 'light' ? '#000' : '#f6f6f6'
    }
  },
  divCreateRule: {
    ...boxShadow,
    borderRadius: 10,
    width: '100%',
    padding: '15px 0px',
    margin: '20px 0px'
  }
}));

const PageManagementHistory = (props: any) => {
  const classes = useStyles();
  const { id } = props;
  const [idAction, setIdAction] = useState<any>(null);
  const [idOptionAdmin, setIdOptionAdmin] = useState<any>(null);
  const [idOptionTime, setIdOptionTime] = useState<any>('desc');
  const [activities, setActivities] = useState<any>(null);
  const [listAdmin, setListAdmin] = useState<any>([]);
  const [loading, setLoading] = useState<any>(true);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const optionActions = [
    {
      id: null,
      label: 'Tất cả hành động',

      action: () => setIdAction(null),
      checkbox: true
    },
    {
      id: 'page_info',
      label: 'Thông tin Trang',
      action: () => setIdAction('page_info'),
      checkbox: true
    },
    {
      id: 'page_role',
      label: 'Vai trò trên Trang',
      action: () => setIdAction('page_role'),
      checkbox: true
    },
    {
      id: 'page_group',
      label: 'Nhóm',
      action: () => setIdAction('page_group'),
      checkbox: true
    }
  ];

  const optionAdminPage = [
    {
      id: null,
      label: 'Mọi người',

      action: () => setIdOptionAdmin(null),
      checkbox: true
    },
    ...listAdmin
  ];

  const fetchListAdminPage = async () => {
    let res = await getListAdminPage(id);
    if (res.status === 200 && res.data?.length) {
      let newData = res.data?.map(el => ({
        id: el.target_account?.id,
        label: el.target_account?.display_name,
        action: () => setIdOptionAdmin(el.target_account?.id)
      }));
      setListAdmin(newData);
    }
  };

  useEffect(() => {
    if (id) {
      fetchListAdminPage();
    }
  }, [id]);

  const handleFilterHistoryManagement = async () => {
    try {
      let response: any = await getPageManagementHistory(id, {
        account_id: idOptionAdmin,
        activity_type: idAction,
        sort_direction: idOptionTime
      });

      if (response.status === 200) {
        setLoading(false);
        setActivities(response.data);
      }
    } catch (e: any) {
      setOpenSnackbar(true);
      setNoti({
        code: e.response.status,
        message: 'Có lỗi xảy ra trong quá trình tải.Vui lòng thử lại sau!'
      });
    }
  };

  useEffect(() => {
    if (id) {
      setActivities([]);
      setLoading(true);
      handleFilterHistoryManagement();
    }
  }, [idAction, idOptionAdmin, idOptionTime, id]);

  const optionFilterTime = [
    {
      id: 'desc',
      label: 'Mới nhất',

      action: () => setIdOptionTime('desc'),
      checkbox: true
    },
    {
      id: 'asc',
      label: 'Cũ nhất',
      action: () => setIdOptionTime('asc'),
      checkbox: true
    }
  ];

  const getLink = item => {
    if (item.type === 'account') {
      return `/user/${item.id}`;
    } else if (item.type === 'post') {
      return 'https://vnanet.vn/';
    }
  };

  const replaceText = (includeObjects, text) => {
    let newText = text;

    for (let item of includeObjects) {
      newText = limitText(newText.replaceAll(
        `[${item.id}]`,
        `<a target="_blank" href=${getLink(item)}>${item.title}</a>`
      ),200);
    }

    return parse(newText);
  };

  return (
    <Box className={classes.root}>
      <Grid container xs={12} spacing={1}>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            margin: '0px 0px 15px 15px',
            backgroundColor: 'background.default'
          }}
        >
          <Typography variant="h6" fontWeight={700}>
            Lịch sử quản lý trang
          </Typography>
          <Typography variant="body1">
            Phần lịch sử này gồm các hành động quản lý do những người quản lý
            Trang thực hiện.
          </Typography>
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            width: '100%',
            borderRadius: '10px',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'background.primary'
          }}
          style={{ ...boxShadow }}
        >
          <Typography fontWeight={600} sx={{ margin: '12px' }}>
            Bộ lọc
          </Typography>
          <IconButtonOptions
            name={optionActions.find((el: any) => el.id === idAction)?.label}
            icon={
              <i
                style={{ fontSize: '16px' }}
                className="fa-solid fa-caret-down"
              ></i>
            }
            openPopup={true}
            style={{
              display: 'flex',
              justifyContent: 'space-between'
            }}
            options={[optionActions]}
            styleListMenu={{ minWidth: '350px' }}
            styleNameButton={{ fontSize: '14px', color: 'text.primary' }}
            optionCheckDefault={1}
          />
          <IconButtonOptions
            name={
              optionAdminPage.find((el: any) => el.id === idOptionAdmin)?.label
            }
            icon={
              <i
                style={{ fontSize: '16px' }}
                className="fa-solid fa-caret-down"
              ></i>
            }
            openPopup={true}
            style={{
              display: 'flex',
              justifyContent: 'space-between'
            }}
            options={[optionAdminPage]}
            styleListMenu={{ minWidth: '350px' }}
            styleNameButton={{ fontSize: '14px', color: 'text.primary' }}
            optionCheckDefault={'all'}
          />
          <IconButtonOptions
            name={
              optionFilterTime.find((el: any) => el.id === idOptionTime)?.label
            }
            icon={
              <i
                style={{ fontSize: '16px' }}
                className="fa-solid fa-caret-down"
              ></i>
            }
            openPopup={true}
            style={{
              display: 'flex',
              justifyContent: 'space-between'
            }}
            options={[optionFilterTime]}
            styleListMenu={{ minWidth: '350px' }}
            styleNameButton={{ fontSize: '14px', color: 'text.primary' }}
            optionCheckDefault={'new'}
          />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            width: '100%',
            borderRadius: '10px',
            padding: '0px'
          }}
        >
          <Box
            className={classes.divCreateRule}
            sx={{ backgroundColor: 'background.primary' }}
          >
            {loading ? (
              <Loading />
            ) : activities?.length ? (
              activities?.map((el: any, index) => (
                <ListItem key={index}>
                  <div
                    style={{
                      width: 'calc(100% - 175px)',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    <ListItemAvatar style={{ marginBottom: 3 }}>
                      <Avatar src={el?.includes[0]?.avatar} />
                    </ListItemAvatar>
                    <ListItemText
                      id="switch-list-label-wifi"
                      primary={
                        <Typography className={classes.text}>
                          {replaceText(el.includes, el?.description)}
                        </Typography>
                      }
                      secondary={
                        <>
                          <Typography style={{ fontSize: 15 }}>
                            {convertISO8086toLTime(el.created_at)},{' '}
                            {formatDateTimeToStringDateTime(
                              el.created_at,
                              false
                            )}
                          </Typography>
                          <div
                            style={{
                              borderLeft: 'solid 3px #CED0D4',
                              paddingLeft: 20,
                              // width: '70%',
                              marginTop: 5,
                              fontStyle: 'italic',
                              fontSize: 16,
                              wordBreak: 'break-all'
                            }}
                          >
                            {el.note}
                          </div>
                        </>
                      }
                    />
                  </div>
                </ListItem>
              ))
            ) : (
              <div
                style={{
                  margin: '20px auto',
                  width: '80%',
                  display: 'flex',
                  alignItems: 'center',
                  flexDirection: 'column'
                }}
              >
                <Typography
                  style={{
                    margin: '20px 0px',
                    marginBottom: 0,
                    color: '#65676b',
                    fontSize: 20,
                    fontWeight: 700,
                    textAlign: 'center'
                  }}
                >
                  Không có hoạt động của quản trị viên
                </Typography>
                <Typography
                  style={{
                    margin: '10px 0px',
                    marginBottom: 0,
                    color: '#65676b',
                    fontSize: 16,
                    textAlign: 'center',
                    maxWidth: '500px'
                  }}
                >
                  Không có hoạt động nào trong các bộ lọc bạn chọn. Hãy thử thay
                  đổi bộ lọc tìm kiếm rồi thử lại.
                </Typography>
              </div>
            )}
          </Box>
        </Grid>
      </Grid>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default PageManagementHistory;
