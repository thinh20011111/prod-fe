import React, { useEffect, useState } from 'react';
import { Typography, Theme, Stack, Switch, Divider, Box } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { boxShadow, buttonColor } from 'src/constants/styles';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import { useFormik } from 'formik';

import {
  getSettingNotification,
  updateSettingNotification
} from 'src/apis/socialPages.api';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20,
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '0px 20px 0px 20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'start',
    margin: 30,
    width: '100%'
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  },
  noOptionsText: {
    fontSize: '15px',
    margin: '5px',
    display: 'flex',
    justifyContent: 'center',
    color: '#8a8d91'
  },
  fieldSetting: {
    display: 'flex',
    flexDirection: 'column',
    margin: '10px',
    width: '100%',
    padding: '20px',
    borderRadius: '12px',
    ...boxShadow
  }
}));

const PageSettingNotification = (props: any) => {
  const classes = useStyles();
  const { id } = props;
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [handle, setHandle] = useState(false);
  const formik = useFormik({
    initialValues: {
      global_notifications: false,
      allow_notifications: false,
      allow_email_notifications: false,
      allow_sms_notifications: false,
      new_message: false,
      new_page_checkin: false,
      new_page_mention: false,
      new_page_review: false,
      new_post_comment: false,
      new_like: false,
      new_like_on_page_post: false,
      new_subscribers_to_event: false,
      new_followers_of_page: false
    },
    onSubmit: values => {}
  });

  const getSettingNotifications = async () => {
    let response = await getSettingNotification(id);
    if (response.status === 200) {
      let { data } = response;
      let keysFormik: any = Object.keys(formik.values);
      keysFormik.map((el: any) => formik.setFieldValue(el, data[el]));
    }
  };
  useEffect(() => {
    if (id) {
      getSettingNotifications();
    }
  }, [id]);

  const handleUpdateSettingNotification = async () => {
    let response = await updateSettingNotification(id, formik.values);
    if (response.status === 200) {
      console.log('success');
    } else {
      console.log('error');
    }
    setHandle(false);
    setLoading(false);
  };

  useEffect(() => {
    if (formik.values && handle === true) {
      handleUpdateSettingNotification();
    }
  }, [JSON.stringify(formik.values)]);

  const listNotificationSettingPage = [
    {
      name: 'allow_email_notifications',
      title: 'Cho phép thông báo qua email',
      icon: 'fa-light fa-envelope'
    },
    {
      name: 'allow_sms_notifications',
      title: 'Cho phép thông báo qua sms',
      icon: 'fa-light fa-message-sms'
    },
    {
      name: 'new_page_checkin',
      title: 'Thông báo khi người check in page',
      icon: 'fa-light fa-box-circle-check'
    },
    {
      name: 'new_page_mention',
      title: 'Thông báo khi được nhắc tới',
      icon: 'fa-light fa-tag'
    },
    {
      name: 'new_page_review',
      title: 'Thông báo khi có review mới',
      icon: 'fa-light fa-star-sharp'
    },
    {
      name: 'new_post_comment',
      title: 'Thông báo khi có comment',
      icon: 'fa-light fa-comments'
    },
    {
      name: 'new_like',
      title: 'Thông báo khi like mới',
      icon: 'fa-light fa-thumbs-up'
    }
  ];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (
      event.target.name === 'allow_notifications' &&
      formik.values.allow_notifications === true
    ) {
      setOpenDialog(true);
    } else {
      formik.setFieldValue(event.target.name, event.target.checked);
    }
    setHandle(true);
  };

  const handleClose = () => {
    setOpenDialog(false);
  };

  return (
    <div className={classes.root}>
      <Box
        className={classes.wrapHeader}
        sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
      >
        <div
          style={{
            width: '100%',
            marginTop: '10px'
          }}
        >
          <Typography
            variant="h6"
            fontSize={20}
            sx={{
              margin: '20px 0px 10px',
              width: '100%',
              display: 'flex'
            }}
          >
            <b>Cài đặt thông báo trên Trang</b>
          </Typography>
        </div>
        <Box sx={{ marginTop: '0px', marginBottom: '20px', width: '100%' }}>
          <Box
            className={classes.fieldSetting}
            sx={{ backgroundColor: 'background.hover' }}
          >
            <Typography variant="h6" fontWeight={600}>
              <i
                className="fa-light fa-list-radio"
                style={{ margin: '5px 15px 5px 5px', fontSize: 25 }}
              ></i>
              Cài đặt thông báo toàn cầu
            </Typography>
            <Typography variant="caption" sx={{ marginLeft: '45px' }}>
              Bạn có thể tắt mọi thông báo hoặc giới hạn những thông báo mà bạn
              muốn nhận.
            </Typography>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              style={{ padding: '0px 10px' }}
            >
              <Typography variant="body1" fontWeight={600}>
                <i
                  className="fa-light fa-bells"
                  style={{ margin: '10px', fontSize: 22 }}
                ></i>
                Cho phép thông báo toàn cầu
              </Typography>
              <Switch
                name="global_notifications"
                checked={formik.values.global_notifications}
                onChange={handleChange}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    backgroundColor: buttonColor.backgroundColor,
                    opacity: 1,
                    border: 0
                  },
                  '& .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb': {
                    backgroundColor: buttonColor.backgroundColor,
                    opacity: 1,
                    border: 0
                  }
                }}
              />
            </Stack>
          </Box>
          <Box
            className={classes.fieldSetting}
            sx={{ backgroundColor: 'background.hover' }}
          >
            <Typography variant="h6" fontWeight={600}>
              <i
                className="fa-light fa-thumbs-up"
                style={{ margin: '5px 15px 5px 5px', fontSize: 25 }}
              ></i>
              Tương tác với trang
            </Typography>
            <Typography variant="caption" sx={{ marginLeft: '45px' }}>
              Đây là những thông báo bạn nhận được khi có người tương tác với
              Trang của bạn.
            </Typography>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              style={{ padding: '0px 10px' }}
            >
              <Typography variant="body1" fontWeight={600}>
                <i
                  className="fa-light fa-bells"
                  style={{ margin: '10px', fontSize: 22 }}
                ></i>
                Cho phép thông báo
              </Typography>
              <Switch
                name="allow_notifications"
                checked={formik.values.allow_notifications}
                onChange={handleChange}
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                    backgroundColor: buttonColor.backgroundColor,
                    opacity: 1,
                    border: 0
                  },
                  '& .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb': {
                    backgroundColor: buttonColor.backgroundColor,
                    opacity: 1,
                    border: 0
                  }
                }}
              />
            </Stack>
            {formik.values.allow_notifications && <Divider variant="middle" />}
            <div style={{ margin: ' 10px 10px 10px 30px' }}>
              {formik.values.allow_notifications
                ? listNotificationSettingPage.map((el: any) => (
                    <>
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        style={{ padding: '8px 0px' }}
                      >
                        <Typography variant="body1" fontWeight={600}>
                          {el.icon && (
                            <i
                              className={el.icon}
                              style={{ margin: '8px 10px', fontSize: 22 }}
                            ></i>
                          )}
                          {el.title}
                        </Typography>
                        <Switch
                          name={el.name}
                          checked={formik.values[el.name]}
                          onChange={handleChange}
                          sx={{
                            '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track':
                              {
                                backgroundColor: buttonColor.backgroundColor,
                                opacity: 1,
                                border: 0
                              },
                            '& .MuiSwitch-switchBase.Mui-checked .MuiSwitch-thumb':
                              {
                                backgroundColor: buttonColor.backgroundColor,
                                opacity: 1,
                                border: 0
                              }
                          }}
                        />
                      </Stack>
                      <Divider variant="middle" />
                    </>
                  ))
                : null}
            </div>
          </Box>
        </Box>
        <DialogConfirm
          open={openDialog}
          handleClose={handleClose}
          title={'Bạn có chắc chắn không?'}
          text={
            'Bạn có thể bỏ lỡ các thông báo quan trọng khi mọi người tương tác với Trang. Bạn vẫn sẽ nhìn thấy mọi thông báo trên EMSO khi truy cập vào Trang này.'
          }
          action={() => {
            setLoading(true);
            formik.setFieldValue('allow_notifications', false);
            setOpenDialog(false);
          }}
          labelButton="Xác nhận"
          loading={loading}
        />
      </Box>
    </div>
  );
};

export default PageSettingNotification;
