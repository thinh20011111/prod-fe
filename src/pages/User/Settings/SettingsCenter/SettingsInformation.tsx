import Button from '@mui/material/Button';import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import * as React from 'react';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import DialogDisable from 'src/components/Dialog/DialogDisable';
import { useHistory } from 'react-router-dom';
import { checkPasswordUser } from 'src/apis/socialUser';
import { useDispatch } from 'react-redux';
import { loginPayment } from 'src/store/action/socialPaymentAction';
import DialogVerifiedPass from 'src/components/Dialog/DialogVerifiedPass';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import DialogReasonDisable from 'src/components/Dialog/DialogDisableUser/DialogReasonDisable';
import DialogPauseUse from 'src/components/Dialog/DialogDisableUser/DialogPauseUse';
import DialogRecommendDisable from 'src/components/Dialog/DialogDisableUser/DialogRecommendDisable';
import DialogConfirmDisable from 'src/components/Dialog/DialogDisableUser/DialogConfirmDisable';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    backgroundColor: '#fff',
    marginBottom: 30,
    borderRadius: 10,
    width: '100%',
    border: 0,
    display: 'flex',
    justifyContent: 'center'
  },
  tableInfo: {
    fontFamily:
      'Segoe UI, Roboto, Tahoma, Geneva, Verdana, sans-serif !important',
    fontSize: '15px !important'
  },
  editButton: {
    fontFamily:
      'Segoe UI, Roboto, Tahoma, Geneva, Verdana, sans-serif !important',
    fontSize: '15px !important'
  }
}));
interface TypeNoti {
  code: number;
  message: string;
}
const SettingsInformation = () => {
  const classes = useStyles();
  const history = useHistory();
  const [openConfirm, setOpenConfirm] = React.useState<any>(false);
  const [openConfirmDisabled, setOpenConfirmDisabled] =
    React.useState<any>(false);
  const [openVerifiedPass, setOpenVerifiedPass] = React.useState(false);
  const [loadingAction, setLoadingAction] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [noti, setNoti] = React.useState<TypeNoti>({
    code: 200,
    message: ''
  });
  const [openDialogReasonDisable, setOpenDialogReasonDisable] =
    React.useState<boolean>(false);
  const [openDialogPause, setOpenDialogPauseUse] =
    React.useState<boolean>(false);
  const [openDialogRecommendDisable, setOpenDialogRecommendDisable] =
    React.useState<boolean>(false);
  const [openDialogConfirmDisable, setOpenDialogConfirmDisable] =
    React.useState<boolean>(false);
  const [dataReasonDisable, setDataReasonDisable] = React.useState<string>('1');
  const [dataReceiveDay, setDataReceiveDay] = React.useState<number>(0);
  const dispatch = useDispatch();
  const handleCheckLoginUser = async () => {
    try {
      let response = await checkPasswordUser({ current_password: password });
      if (response.status === 200) {
        setOpenVerifiedPass(false);
        setLoadingAction(false);
        dispatch(loginPayment('success'));
        setOpenDialogReasonDisable(true);
      }
    } catch (err: any) {
      dispatch(loginPayment('faild'));
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message:
          err.response.status === 422
            ? 'Mật khẩu hiện tại không đúng.Vui lòng nhập lại mật khẩu của bạn!'
            : 'Xảy lỗi trong quá trình truy cập.Vui lòng thử lại sau!'
      });
      setLoadingAction(false);
    }
  };
  const ListItemInformation = [
    // tính năng chưa phát triển
    // {
    //   id: '1',
    //   title: 'Truy cập thông tin của bạn',
    //   content: 'Xem thông tin của bạn theo hạng mục.',
    //   action: () => {
    //     setOpenConfirm(true);
    //   }
    // },
    // {
    //   id: '2',
    //   title: 'Chuyển bản sao thông tin của bạn',
    //   content:
    //     'Sao chép ảnh, video, bài viết hoặc thông tin khác sang dịch vụn khác.'
    // },
    // {
    //   id: '3',
    //   title: 'Tải thông tin của bạn xuống',
    //   content:
    //     'Tải bản sao thông tin của bạn để lưu giữ hoặc chuyển sang dịch vụ khác.'
    // },
    {
      id: '4',
      title: 'Nhật ký hoạt động',
      content: 'Xem và quản lý thông tin của bạn như một số cài đặt.',
      action: () => {
        history.push('/diary/common');
      }
    },
    // {
    //   id: '5',
    //   title: 'Hoạt động bên ngoài Emso',
    //   content:
    //     'Xem hoặc xóa hoạt động từ doanh nghiệp và tổ chức mà bạn truy cập ngoài Emso.'
    // },
    // {
    //   id: '6',
    //   title: 'Quản lý thông tin của bạn',
    //   content: 'Tìm hiểu về cách quản lý thông tin của bạn.'
    // },
    {
      id: '7',
      title: 'Vô hiệu hóa tài khoản',
      content: 'Vô hiệu hóa tạm thời Tài khoản của bạn',
      action: () => {
        setOpenConfirmDisabled(true);
      }
    },
    {
      id: '8',
      title: 'Quản lý thông tin của bạn',
      content: 'Xem và quản lý thông tin của bạn',
      action: () => {
        history.push('/help');
      }
    }
  ];
  const receiveDataReasonDisable = data => {
    setDataReasonDisable(data);
  };
  const receiveDay = data => {
    setDataReceiveDay(data);
  };
  const renderBody = (el: any, title: string, content: string) => {
    return (
      <TableRow>
        <TableCell
          className={classes.tableInfo}
          sx={{ width: 280 }}
          component="th"
          scope="row"
        >
          <b>{title}</b>
        </TableCell>
        <TableCell className={classes.tableInfo} align="left">
          {content}
        </TableCell>
        <TableCell align="right">
          <Button
            className={classes.editButton}
            variant="text"
            sx={{ textTransform: 'inherit' }}
            onClick={el.action}
          >
            Xem
          </Button>
        </TableCell>
      </TableRow>
    );
  };
  return (
    <div style={{ marginTop: 10 }}>
      <TableContainer component={Paper} style={{ borderRadius: 10 }}>
        <Table
          sx={{ minWidth: 550 }}
          aria-label="simple table collapsible table"
        >
          <TableBody>
            {ListItemInformation.map(el =>
              renderBody(el, el.title, el.content)
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {openConfirm && (
        <DialogConfirm
          title={`Thông báo`}
          text="Tính năng đang phát triển.Vui lòng thử lại sau!!"
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          alignText="center"
          lableButton="OK"
        />
      )}
      {openConfirmDisabled && (
        <DialogDisable
          open={openConfirmDisabled}
          setOpenVerifiedPass={setOpenVerifiedPass}
          handleClose={() => setOpenConfirmDisabled(false)}
        />
      )}
      {openVerifiedPass && (
        <DialogVerifiedPass
          open={openVerifiedPass}
          handleClose={() => {
            setOpenVerifiedPass(false);
            setOpenSnackbar(false);
          }}
          action={() => {
            setLoadingAction(true);
            handleCheckLoginUser();
          }}
          setPassword={setPassword}
          loading={loadingAction}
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
      {openDialogReasonDisable && (
        <DialogReasonDisable
          open={openDialogReasonDisable}
          handleClose={() => {
            setOpenDialogReasonDisable(false);
            setOpenSnackbar(false);
          }}
          setOpenVerifiedPass={setOpenVerifiedPass}
          setOpenDialogPauseUse={setOpenDialogPauseUse}
          setOpenDialogRecommendDisable={setOpenDialogRecommendDisable}
          receiveDataReasonDisable={receiveDataReasonDisable}
          dataReasonDisable={dataReasonDisable}
          sendDayToParent={receiveDay}
        />
      )}
      {openDialogPause && (
        <DialogPauseUse
          open={openDialogPause}
          handleClose={() => {
            setOpenDialogPauseUse(false);
            setOpenSnackbar(false);
          }}
          setOpenDialogReasonDisable={setOpenDialogReasonDisable}
          setOpenDialogRecommendDisable={setOpenDialogRecommendDisable}
          sendDayToParent={receiveDay}
        />
      )}
      {openDialogRecommendDisable && (
        <DialogRecommendDisable
          open={openDialogRecommendDisable}
          handleClose={() => {
            setOpenDialogRecommendDisable(false);
            setOpenSnackbar(false);
          }}
          setOpenDialogReasonDisable={setOpenDialogReasonDisable}
          setOpenDialogConfirmDisable={setOpenDialogConfirmDisable}
        />
      )}
      {openDialogConfirmDisable && (
        <DialogConfirmDisable
          open={openDialogConfirmDisable}
          handleClose={() => {
            setOpenDialogConfirmDisable(false);
            setOpenSnackbar(false);
          }}
          setOpenDialogRecommendDisable={setOpenDialogRecommendDisable}
          dataReceiveDay={dataReceiveDay}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      )}
    </div>
  );
};
export default SettingsInformation;
