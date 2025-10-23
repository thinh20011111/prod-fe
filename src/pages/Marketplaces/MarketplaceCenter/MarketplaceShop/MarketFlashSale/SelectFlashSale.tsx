import {
  Box,
  FormControl,
  FormControlLabel,
  List,
  ListItemText,
  Radio,
  RadioGroup,
  Skeleton,
  Typography
} from '@mui/material';
import * as React from 'react';
import { CalendarPicker } from '@mui/x-date-pickers/CalendarPicker';
import moment from 'moment';
import { PickersDay } from '@mui/x-date-pickers/PickersDay';
import { makeStyles, styled } from '@mui/styles';
import { useTheme } from '@mui/material/styles';
import {
  getChildCampaignsShopFlashSaleApi,
  getTotalFramesTimeFlashSale
} from 'src/apis/socialMarketplace.api';
import { WebkitScrollbarRGB } from 'src/constants/styles';
import { useLocation } from 'react-router-dom';
const CustomRadio = styled(Radio)({
  '&.Mui-checked': {
    color: '#7165e0 !important'
  }
});
const useStyles = makeStyles((theme: any) => ({
  wrapCalendar: {
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: '8px'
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
    },
    '& .Mui-selected ': {
      backgroundColor: '#7165e0 !important'
    }
  }
}));

interface SelectFlashSaleProps {
  childCampaignId: any;
  setChildCampaignId: (value?: any) => void;
  date: any;
  setDate: (value?: any) => void;
  listChildCampaigns: any;
  setListChildCampaigns: React.Dispatch<any>;
}

const SelectFlashSale: React.FC<SelectFlashSaleProps> = ({
  childCampaignId,
  setChildCampaignId,
  date,
  setDate,
  listChildCampaigns,
  setListChildCampaigns
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const [dateMonth, setDateMonth] = React.useState<any>({
    month: moment(date).format('M'),
    date: new Date()
  });
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const query = useQuery();
  const paramStartDate = query.get('start_date');
  const paramDueDate = query.get('due_date');
  const [listTotalFrames, setListTotalFrames] = React.useState<any>([]);
  const [isLoadingListChildCampaign, setIsLoadingListChildCampaign] =
    React.useState(false);
  const [isLoadingCalendar, setIsLoadingCalendar] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChildCampaignId(() => (event.target as HTMLInputElement).value);
  };
  const handleChangeDate = newDate => {
    setDate(newDate);
  };

  const handleChangeMonth = newMonth => {
    const selectedMonth = moment(newMonth).format('M'); //lấy tháng của ngày
    setDateMonth({
      month: selectedMonth,
      date: newMonth
    });
  };
  const shouldDisableDate = date => {
    const dateSelected = moment(date);
    const currentDate = moment();
    const yesterday = currentDate.subtract(1, 'day');
    return dateSelected < yesterday;
  };
  const renderDay = (day, selectedDate, pickersDayProps) => {
    const foundDate = listTotalFrames.find(item => {
      // Chuyển đổi chuỗi ngày trong mảng thành đối tượng Date
      const itemDate = new Date(item.date);
      // So sánh ngày
      return day.toDateString() === itemDate.toDateString();
    });
    const totalListCampaignsOfDay = foundDate ? foundDate?.count : 0;
    return (
      <div style={{ height: '48.5px' }}>
        <PickersDay
          {...pickersDayProps}
          sx={{
            color:
              totalListCampaignsOfDay > 0 && theme.palette.mode === 'dark'
                ? '#fff'
                : '#7165E0'
          }}
        />
        {totalListCampaignsOfDay > 0 &&
          moment(day).isAfter(moment().subtract(1, 'days')) &&
          !pickersDayProps.outsideCurrentMonth && (
            <Typography
              fontSize={7}
              marginTop={'5px'}
              color={theme.palette.mode === 'dark' ? '#fff' : '#7165E0'}
            >
              {`${totalListCampaignsOfDay} khung giờ`}
            </Typography>
          )}
      </div>
    );
  };

  const fetchListChildCampaign = async date => {
    try {
      setIsLoadingListChildCampaign(true);
      const res = await getChildCampaignsShopFlashSaleApi({
        date: moment(date).format('YYYY-MM-DD')
      });
      if (res.status === 200) {
        setListChildCampaigns(() => res.data);

        if (
          moment(paramStartDate, 'DD-MM-YYYY HH:mm').isValid() &&
          moment(paramDueDate, 'DD-MM-YYYY HH:mm').isValid()
        ) {
          const resultItem = res.data?.find(
            item =>
              moment(item.start_date).isSame(
                moment(paramStartDate, 'DD-MM-YYYY HH:mm')
              ) &&
              moment(item.due_date).isSame(
                moment(paramDueDate, 'DD-MM-YYYY HH:mm')
              )
          );
          if (resultItem) {
            setChildCampaignId(() => resultItem.id);
          }
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingListChildCampaign(false);
    }
  };

  const fetchTotal = async newDate => {
    try {
      setIsLoadingCalendar(true);
      const res = await getTotalFramesTimeFlashSale({
        date: moment(newDate).format('YYYY-MM-DD')
      });
      if (res.status === 200) {
        setListTotalFrames(() => res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoadingCalendar(false);
    }
  };
  React.useEffect(() => {
    if (date) {
      fetchListChildCampaign(date);
    }
  }, [date]);

  React.useEffect(() => {
    if (dateMonth.month) {
      fetchTotal(dateMonth.date);
    }
  }, [dateMonth.month]);

  React.useEffect(() => {
    if (moment(paramStartDate, 'DD-MM-YYYY HH:mm').isValid()) {
      setDate(moment(paramStartDate, 'DD-MM-YYYY HH:mm').toDate());
    }
  }, []);

  return (
    <Box width={'385px'}>
      <Box className={classes.wrapCalendar}>
        <CalendarPicker
          date={date}
          onMonthChange={handleChangeMonth}
          onChange={handleChangeDate}
          shouldDisableDate={shouldDisableDate}
          renderDay={renderDay}
          className={classes.calendarFlashSale}
          // loading={isLoadingCalendar}
        />
      </Box>

      <Box
        className={classes.wrapCalendar}
        sx={{
          marginTop: '16px',
          padding: '10px 20px',
          maxHeight: '300px',
          overflowY: 'auto',
          ...WebkitScrollbarRGB(null)
        }}
      >
        <Typography fontSize={20} fontWeight={600}>
          Khung giờ
        </Typography>
        <FormControl fullWidth>
          <RadioGroup
            sx={{ width: '100%' }}
            onChange={handleChange}
            value={childCampaignId}
          >
            {isLoadingListChildCampaign ? (
              Array.from(Array(5))?.map((_, index) => (
                <Skeleton
                  variant="rectangular"
                  width={'100%'}
                  height={40}
                  sx={{
                    marginY: '10px'
                  }}
                />
              ))
            ) : listChildCampaigns?.length > 0 ? (
              listChildCampaigns?.map((childCampaign, index) => (
                <FormControlLabel
                  key={index}
                  value={childCampaign?.id}
                  control={
                    <CustomRadio
                      checked={childCampaign?.id === childCampaignId}
                    />
                  }
                  disabled={moment().isAfter(
                    moment(childCampaign.start_date).format('YYYY-MM-DD HH:mm')
                  )}
                  // defaultChecked={childCampaign?.id === childCampaignId}
                  label={
                    <List>
                      <ListItemText
                        primary={
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <Typography>{`${moment(
                              childCampaign.start_date
                            ).format('HH:mm')} - ${moment(
                              childCampaign.due_date
                            ).format('HH:mm')}`}</Typography>
                            <Typography>{`Sản phẩm tham gia ${childCampaign?.count_product_register}`}</Typography>
                          </Box>
                        }
                      />
                    </List>
                  }
                  sx={{
                    '& .MuiTypography-root.MuiTypography-body1.MuiFormControlLabel-label':
                      {
                        flex: 1,
                        paddingRight: '10px'
                      },
                    margin: '10px 0',
                    border: '1px solid #ccc',
                    borderRadius: '8px'
                  }}
                />
              ))
            ) : (
              <Typography fontSize={16} fontWeight={400}>
                Không có khung giờ phù hợp
              </Typography>
            )}
          </RadioGroup>
        </FormControl>
      </Box>
    </Box>
  );
};

export default SelectFlashSale;
