import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Skeleton,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as React from 'react';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { CalendarPicker } from '@mui/x-date-pickers/CalendarPicker';
import moment from 'moment';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import { getListCampaignsApi } from 'src/apis/socialMarketplace.api';
import { WebkitScrollbarRGB } from 'src/constants/styles';
import noProduct from 'src/assets/images/marketPlace/box.png';

const useStyles = makeStyles((theme: any) => ({
  dateFlashSale: {
    border: '1px solid #ccc',
    height: '500px'
  },
  calendarFlashSale: {
    height: '100%',
    width: '100% !important',
    maxHeight: '450px !important',
    '& .PrivatePickersFadeTransitionGroup-root': {
      height: '100%'
    },
    '& .PrivatePickersSlideTransition-root': {
      height: '100%',
      minHeight: '325px',
      '& .MuiButtonBase-root.MuiPickersDay-root': {
        margin: '0 7px'
      },
      '& .MuiPickersDay-root.MuiPickersDay-dayWithMargin.MuiPickersDay-hiddenDaySpacingFiller':
        {
          margin: '0px 7px'
        }
    },
    '& .MuiTypography-root': {
      width: '50px',
      margin: '1px 0',
      textAlign: 'center'
    }
  },
  timeFlashSale: {
    width: '100% !important',
    border: '1px solid #ccc',
    height: '500px'
  },
  noProduct: {
    marginTop: '30px',
    textAlign: 'center'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiPaper-root': {
    width: '875px',
    height: '650px',
    minWidth: '875px !important'
  },
  '& .MuiDialogContent-root': {
    padding: '0px 25px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialogTitle-root': {
    padding: '16px 16px 0px'
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogDatePickerFlashSale(props) {
  const { open, handleClose, value, setValue } = props;
  const classes = useStyles();
  const [loading, setLoading] = React.useState(false);
  const [listCampaigns, setListCampaigns] = React.useState<any>();
  const [listTime, setListTime] = React.useState<any>();
  const [currentValue, setCurrentValue] = React.useState<any>();
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const shouldDisableDate = date => {
    const dateSelected = moment(date);
    const currentDate = moment();
    const yesterday = currentDate.subtract(1, 'day');
    return dateSelected < yesterday;
  };

  const renderDay = (day, selectedDate, pickersDayProps) => {
    const startOfDay = moment(day, 'ddd MMM DD YYYY HH:mm:ss ZZ');
    const endOfDay = startOfDay.clone().endOf('day');
    const startOfDayUnix = startOfDay.unix();
    const endOfDayUnix = endOfDay.unix();
    const totalListCampaignsOfDay = listCampaigns?.reduce(
      (total, campaigns) => {
        if (
          moment(campaigns?.start_date)?.unix() >= startOfDayUnix &&
          moment(campaigns?.start_date)?.unix() < endOfDayUnix
        ) {
          return total + 1;
        }
        return total;
      },
      0
    );
    return (
      <div>
        <PickersDay
          {...pickersDayProps}
          sx={{
            color: totalListCampaignsOfDay > 0 && '#1976d2'
          }}
        />
        {totalListCampaignsOfDay > 0 && !pickersDayProps.outsideCurrentMonth && (
          <Typography fontSize={7} marginTop={'5px'} color={'#1976d2'}>
            {`${totalListCampaignsOfDay} khung giờ`}
          </Typography>
        )}
      </div>
    );
  };
  const renderTableTime = () => (
    <TableContainer
      sx={{
        ...WebkitScrollbarRGB(null),
        maxHeight: '500px'
      }}
    >
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            <TableCell padding="checkbox"></TableCell>
            <TableCell>
              <Typography>Khung giờ</Typography>
            </TableCell>
            <TableCell>
              <Typography>Sản phẩm</Typography>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {listTime?.length > 0 ? (
            [...listTime]
              .sort((a, b) => moment(a.start_date).diff(moment(b.start_date)))
              .map(time => (
                <TableRow key={time?.id}>
                  <TableCell padding="checkbox">
                    <Radio
                      size="small"
                      checked={time?.id === currentValue?.id}
                      onChange={() => setCurrentValue(time)}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography fontSize={13}>{`
   ${moment(time.start_date).format('HH:mm:ss')} - ${moment(
                      time.due_date
                    ).format('HH:mm:ss')}
   `}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography fontSize={13}>
                      Số sản phẩm tham gia 10
                    </Typography>
                  </TableCell>
                </TableRow>
              ))
          ) : (
            <TableRow>
              <TableCell colSpan={10}>
                <Box className={classes.noProduct}>
                  <img src={noProduct} alt="noProduct" />
                  <Typography sx={{ fontSize: '14px', color: '#ccc' }}>
                    Không có khung giờ nào khả dụng trong ngày đã chọn.
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
  const [date, setDate] = React.useState<any>(new Date('1-1-2023'));

  const fetchListCampaigns = async () => {
    try {
      setLoading(true);
      const res = await getListCampaignsApi({
        campaign_type: 'flash_sale'
      });
      if (res.status === 200) {
        setListCampaigns(() =>
          res.data?.data?.filter(
            item => moment().unix() < moment(item.start_date).unix()
          )
        );
      }
    } catch (error) {
      setNoti({
        code: 400,
        message: 'Vui lòng thử lại!'
      });
      setOpenSnackbar(true);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchListCampaigns();
  }, []);

  React.useEffect(() => {
    if (listCampaigns?.length > 0) {
      const day = moment(date, 'ddd MMM DD YYYY HH:mm:ss ZZ');
      const startOfDay = day.clone().startOf('day');
      const endOfDay = startOfDay.clone().endOf('day');
      const startOfDayUnix = startOfDay.unix();
      const endOfDayUnix = endOfDay.unix();
      const _listTime = listCampaigns.filter(
        campaign =>
          moment(campaign?.start_date)?.unix() >= startOfDayUnix &&
          moment(campaign?.start_date)?.unix() < endOfDayUnix
      );
      setListTime(_listTime);
    }
  }, [date]);
  React.useEffect(() => {
    if (value) {
      setCurrentValue(value);
    }
  }, [value]);

  const renderLoading = () => (
    <Grid container>
      <Grid item sm={12} marginTop={2}>
        <Grid container>
          <Grid item sm={6}>
            <Skeleton variant="text" sx={{ fontSize: '1rem', width: '50%' }} />
          </Grid>
          <Grid item sm={6}>
            <Skeleton variant="text" sx={{ fontSize: '1rem', width: '50%' }} />
          </Grid>
        </Grid>
      </Grid>
      <Grid item sm={12} marginTop={2}>
        <Grid container>
          <Grid item sm={6}>
            <Skeleton variant="rectangular" width={'90%'} height={'490px'} />
          </Grid>
          <Grid item sm={6}>
            <Skeleton variant="rectangular" width={'90%'} height={'490px'} />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography style={{ fontWeight: 'bold', fontSize: '18px' }}>
            Chọn khung giờ Flash sale Của Shop
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent>
          {loading ? (
            renderLoading()
          ) : (
            <Grid container height={'100%'}>
              <Grid
                item
                sm={12}
                display={'flex'}
                alignItems={'center'}
                marginLeft={'8px'}
                height={'50px'}
              >
                <Grid container>
                  <Grid item sm={6}>
                    <Typography>Ngày</Typography>
                  </Grid>
                  <Grid item sm={6}>
                    <Typography>Khung giờ</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item sm={6} className={classes.dateFlashSale}>
                <CalendarPicker
                  date={date}
                  onChange={newDate => setDate(newDate)}
                  shouldDisableDate={shouldDisableDate}
                  renderDay={renderDay}
                  className={classes.calendarFlashSale}
                />
              </Grid>
              <Grid item sm={6} className={classes.timeFlashSale}>
                {renderTableTime()}
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={handleClose}
            color={'#ccc'}
            style={{ fontSize: '14px', color: '#000' }}
            label={'Hủy'}
          />

          <ButtonInherit
            action={() => {
              setValue(currentValue);
              handleClose();
            }}
            color={'#1b74e4'}
            disabled={!currentValue}
            style={{ fontSize: '14px' }}
            label={'Xác nhận'}
          />
        </DialogActions>
      </BootstrapDialog>
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </div>
  );
}
