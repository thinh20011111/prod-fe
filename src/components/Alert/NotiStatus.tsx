import React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { useHistory } from 'react-router-dom';
import { AlertTitle, Link, Theme, Alert, Box, Tooltip } from '@mui/material';

const useStyles = makeStyles((theme: Theme) => ({
  linkEdit: {
    color: '#FF3000 !important',
    fontSize: '16px !important',
    fontWeight: '600 !important',
    textDecoration: 'none !important',
    paddingBottom: '4px'
  },
  boxNoti: {
    backgroundColor:
      theme.palette.mode === 'dark' ? '#242526 !important' : '#fff !important',
    '& .css-acap47-MuiAlert-message': {
      width: '100%'
    },
    borderRadius: '8px !important',
    margin: '20px -6px 6px 0px',
    width: '100%'
  },
  iconClose: {
    borderRadius: '50%',
    width: 28,
    height: 28,
    backgroundColor: theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  notiSuccess: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}));

const NotiStatus = (props: any) => {
  const { data, type, typeShow, nameTitle } = props;
  const reasonLock = data?.report_violation
    ? data?.report_violation?.report_category?.text
    : '';
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const [openNoti, setOpenNoti] = React.useState(true);

  const handleClose = () => {
    setOpenNoti(false);
  };

  return (
    <Box>
      {data?.status === 'rejected' && openNoti && typeShow ? (
        <Alert severity="error" className={classes.boxNoti}>
          <AlertTitle
            sx={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              wordBreak: 'break-word'
            }}
          >
            {data?.note
              ? `Bị từ chối phê duyệt vì ${data?.note}.`
              : 'Bị từ chối phê duyệt.'}
          </AlertTitle>
          <Link
            component="button"
            onClick={() => history.push(`/${type}/${data?.id}/edit`)}
            className={classes.linkEdit}
          >
            Vui lòng chỉnh sửa lại!!
          </Link>
        </Alert>
      ) : data?.status === 'approved' && openNoti && typeShow ? (
        <Alert severity="success" className={classes.boxNoti}>
          <div className={classes.notiSuccess}>
            <AlertTitle
              sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#000' }}
            >
              {nameTitle} của bạn đã được phê duyệt
            </AlertTitle>
          </div>
        </Alert>
      ) : data?.status === 'locked' && openNoti && typeShow ? (
        <Alert severity="error" className={classes.boxNoti}>
          <div className={classes.notiSuccess}>
            <AlertTitle
              sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#000' }}
            >
              {nameTitle} của bạn đã bị khóa {reasonLock && `do ${reasonLock}`}
            </AlertTitle>
          </div>
        </Alert>
      ) : type === 'grow' && typeShow ? (
        <Alert severity="error" className={classes.boxNoti}>
          <div className={classes.notiSuccess}>
            <AlertTitle
              sx={{ color: theme.palette.mode === 'dark' ? '#fff' : '#000' }}
            >
              {nameTitle} của bạn chưa được phê duyệt
            </AlertTitle>
          </div>
        </Alert>
      ) : null}
    </Box>
  );
};

export default NotiStatus;
