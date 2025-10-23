import { Box, Divider, Grid, IconButton, Typography } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
import DialogCreateAccountBank from './DialogCreateAccountBank';
import calendar from 'src/assets/images/calendar.png';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { deleteBankAccount, getBankAccount } from 'src/apis/socialPayment.api';
import MenuAction from 'src/components/Menu';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import Loading from 'src/components/Loading/Loading';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        overflowY: 'auto',
        maxWidth: '1100px',
        width: '100%',
        // maxHeight: '300px',
        borderRadius: '4px',
        backgroundColor: theme.palette.background.primary,
        margin: '0px auto',
        '&::-webkit-scrollbar': {
          width: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
        },
        '&::-webkit-scrollbar-thumb': {
          background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
          borderRadius: '100px'
        },
        '&::-webkit-scrollbar-thumb:hover': {
          backgroundImage: 'linear-gradient(to bottom,#ffa400,#00aefd)'
        }
      },
      title: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px'
      },
      textBold: {
        fontSize: '16px !important',
        fontWeight: '500 !important',
        color: theme.palette.text.customColor
      },
      listItem: {
        width: '100%',
        padding: '10px',
        overflow: 'hidden auto',
        height: '750px'
      },
      listInfoBank: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center'
      },
      textLight: {
        opacity: '0.6',
        color: theme.palette.text.customColor
      },
      infoBank: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 10px'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        overflowWrap: 'break-word'
      }
    }),
  { index: 1 }
);

const AccountBanks = () => {
  const classes = useStyles();
  const theme: any = useTheme();
  const [openDialog, setOpenDialog] = React.useState(false);
  const [listBankAccounts, setListBankAccounts] = React.useState<any>([]);
  const [accountBankSelected, setAccountBankSelected] = React.useState<any>('');
  const [isLoading, setIsLoading] = React.useState(true);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [openDelete, setOpenDelete] = React.useState(false);
  const [isLoadingAction, setIsLoadingAction] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const getListBanksAccount = async () => {
    let res = await getBankAccount();
    if (res.status === 200) {
      setListBankAccounts(res.data.data);
      setIsLoading(false);
    }
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setOpenPopper(false);
  };

  const handleDelete = async () => {
    try {
      let res = await deleteBankAccount(accountBankSelected?.id);
      if (res.status === 200) {
        setIsLoadingAction(false);
        setOpenDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa tài khoản thành công.'
        });
        setListBankAccounts(prev =>
          prev.filter(item => item.id !== accountBankSelected?.id)
        );
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message:
          err.response.status === 422
            ? err.response.data.error
            : 'Xóa tài khoản thất bại.Vui lòng thử lại sau!'
      });
    }
  };

  const listOptionAction = [
    {
      key: 'show_bank',
      icon: 'fa-light fa-eye',
      label: 'Xem chi tiết thông tin ',
      action: () => {
        setOpenConfirm(true);
        handleCloseMenu();
      }
    },
    {
      key: 'update_bank',
      icon: 'fa-light fa-building-columns',
      label: 'Chọn chế độ mặc định',
      action: () => {
        setOpenDialog(true);
        handleCloseMenu();
      }
    },
    {
      key: 'delete_bank',
      icon: 'fa-light fa-trash-can',
      label: 'Xóa tài khoản',
      action: () => {
        setOpenDelete(true);
        handleCloseMenu();
      }
    }
  ];

  const listInfoBank = [
    {
      id: 'name',
      title: 'Tên Ngân Hàng',
      textInfo: accountBankSelected?.bank?.bank_name
    },
    {
      id: 'name_bank',
      title: 'Tên Chi Nhánh Ngân Hàng',
      textInfo: accountBankSelected?.bank_branch?.branch_name
    },
    {
      id: 'number_account',
      title: 'Số Tài Khoản',
      textInfo: accountBankSelected?.bank_account_number
    },
    {
      id: 'full_name',
      title: 'Tên Đầy Đủ(Viết In Hoa, Không Dấu)',
      textInfo: accountBankSelected?.full_name_in_bank
    }
  ];

  React.useEffect(() => {
    getListBanksAccount();
  }, []);

  const renderVerifiedInfo = () => (
    <Box>
      {listInfoBank.map((item, index) => (
        <Grid container key={index} className={classes.infoBank}>
          <Grid item xs={6}>
            <Typography className={classes.lineClamp}>{item.title}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography className={classes.lineClamp}>
              {item.textInfo}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </Box>
  );

  const renderNoAccountBank = () => {
    return (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          marginBottom: '20px'
        }}
      >
        <img
          src={calendar}
          style={{ height: '150px', width: '150px' }}
          alt="img"
        />
        <Typography sx={{ color: '#717171', margin: '8px' }}>
          Tài khoản ngân hàng của bạn sẽ hiển thị ở đây
        </Typography>
        {renderButtonAdd()}
      </div>
    );
  };

  const renderButtonAdd = () => (
    <ButtonInherit
      label={
        <Typography className={classes.textBold} sx={{ color: '#fff' }}>
          <i className="fa-solid fa-plus"></i> Thêm Tài Khoản Ngân Hàng
        </Typography>
      }
      style={{
        color: '#e7f3ff',
        backgroundColor: buttonColor.backgroundColor
      }}
      action={() => {
        setOpenDialog(true);
        setAccountBankSelected('');
      }}
    />
  );

  const renderListAccountBanks = (item, index) => {
    return (
      <Box key={index}>
        <Box className={classes.listInfoBank}>
          <Box className={classes.itemFlex}>
            <i
              className="fa-thin fa-building-columns"
              style={{
                width: '35px',
                height: '35px',
                fontSize: '25px',
                backgroundColor: '#eee',
                borderRadius: '2px',
                textAlign: 'center',
                paddingTop: '4px',
                marginRight: '14px',
                color: '#000'
              }}
            ></i>
            <Box>
              <Typography className={classes.textBold}>
                {item.bank.bank_name}
              </Typography>
              <Typography className={classes.textLight}>
                Đã kiểm tra{item.default ? '[MẶC ĐỊNH]' : null}
              </Typography>
            </Box>
          </Box>
          <IconButton
            aria-label="settings"
            onClick={e => {
              handleClick(e);
              setAccountBankSelected(item);
            }}
          >
            <Box className={classes.itemFlex} sx={{ cursor: 'pointer' }}>
              <i
                className="fa-solid fa-star-of-life"
                style={{
                  fontSize: '10px',
                  color: theme.palette.text.customColor
                }}
              ></i>
              <Typography
                className={classes.textBold}
                sx={{ paddingRight: '10px' }}
              >
                {item.bank_account_number.slice(-5)}
              </Typography>
              <i
                className="fa-solid fa-chevron-right"
                style={{ color: theme.palette.text.customColor }}
              ></i>
            </Box>
          </IconButton>
        </Box>
        <Divider sx={{ margin: '10px 0px' }} />
      </Box>
    );
  };

  return (
    <Box className={classes.root}>
      <Box className={classes.title}>
        <Typography className={classes.textBold}>
          Tài khoản ngân hàng({listBankAccounts.length})
        </Typography>
        {renderButtonAdd()}
      </Box>
      <Divider />
      <Box className={classes.listItem}>
        {isLoading ? (
          <Loading />
        ) : listBankAccounts.length ? (
          listBankAccounts.map((item, index) =>
            renderListAccountBanks(item, index)
          )
        ) : (
          renderNoAccountBank()
        )}
      </Box>
      {openDialog && (
        <DialogCreateAccountBank
          open={openDialog}
          handleClose={() => {
            setOpenDialog(false);
          }}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          itemSelected={accountBankSelected}
          listBankAccounts={listBankAccounts}
          setListBankAccounts={setListBankAccounts}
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
      {openConfirm && (
        <DialogConfirm
          title={`Thông tin chi tiết tài khoản ngân hàng`}
          type="box_confirm"
          text={renderVerifiedInfo()}
          open={openConfirm}
          handleClose={() => setOpenConfirm(false)}
          alignText="center"
          lableButton="OK"
        />
      )}

      {openDelete && (
        <DialogConfirmDelete
          title={`Xóa ngân hàng ${accountBankSelected?.bank?.bank_name}`}
          text="Bạn có chắc chắn muốn xóa tài khoản ngân hàng  này không?"
          open={openDelete}
          handleClose={() => {
            setOpenDelete(false);
            setIsLoadingAction(false);
          }}
          action={() => {
            handleDelete();
            setIsLoadingAction(true);
          }}
          labelButton="Xóa"
          loading={isLoadingAction}
          setLoading={setIsLoadingAction}
        />
      )}
      <MenuAction
        anchorEl={anchorEl}
        openPopper={openPopper}
        setOpenPopper={setOpenPopper}
        handleCloseMenu={handleCloseMenu}
        listMenu={
          accountBankSelected.default
            ? listOptionAction.slice(0, 2)
            : listOptionAction
        }
      />
    </Box>
  );
};

export default AccountBanks;
