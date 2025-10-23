import { Box, Popover, TextField, Typography } from '@mui/material';
import * as React from 'react';
import Button from '@mui/material/Button';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import { CalendarPicker } from '@mui/x-date-pickers';
import { makeStyles } from '@mui/styles';
import moment from 'moment';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useTheme } from '@mui/material/styles';
interface DateTimePickerComponentProps {
  field: string;
  formik: any;
  dateTime: string;
  error?: boolean;
  styleButton?: any;
  disabled?: boolean;
}
const useStyles = makeStyles((theme: any) => ({
  calendar: {
    borderRight: '1px #ccc solid',
    '& .Mui-selected': {
      backgroundColor: '#7165e0 !important'
    }
  },
  button: {
    width: '100%',
    height: '100%',
    color: theme.palette.mode === 'dark' ? '#fff' : '#333',
    '&.MuiButton-root.MuiButton-outlined.MuiButton-outlinedPrimary': {
      borderColor: theme.palette.mode === 'dark' ? '#fff' : '#0000003b',
      '&:hover': {
        backgroundColor: 'transparent',
        borderColor: theme.palette.mode === 'dark' ? '#fffff6' : '#050505'
      }
    }
  },
  titleButton: {
    color: theme.palette.mode === 'dark' ? '#fff' : '#333'
  }
}));
const DateTimePickerComponent: React.FC<DateTimePickerComponentProps> = ({
  dateTime,
  field,
  formik,
  error,
  disabled = false,
  styleButton
}) => {
  const theme = useTheme();
  const [date, setDate] = React.useState<any>(new Date(dateTime || '1-1-2023'));
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  const hourRef: any = React.useRef(null);
  const minRef: any = React.useRef(null);
  const menuHourRef: any = React.useRef(null);
  const [selectedHour, setSelectedHour] = React.useState(
    Number(moment(dateTime).format('HH'))
  );
  const [selectedMin, setSelectedMin] = React.useState(
    Number(moment(dateTime).format('mm'))
  );
  const handleToggle = () => {
    setOpen(prevOpen => !prevOpen);
  };
  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLElement>,
    index: number
  ) => {
    setSelectedHour(index);
  };
  const shouldDisableDate = date => {
    const dateSelected = moment(date);
    const currentDate = moment();
    const yesterday = currentDate.subtract(1, 'day');
    return dateSelected < yesterday;
  };
  const handleMenuItemClick2 = (
    event: React.MouseEvent<HTMLElement>,
    index: number
  ) => {
    setSelectedMin(index);
  };
  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }
    prevOpen.current = open;
  }, [open]);

  //khi thay đổi giờ, tính toán để hourRef scroll giờ mới đứng giữa component cha
  React.useEffect(() => {
    if (hourRef.current) {
      const menuItem = hourRef.current.children[selectedHour + 1];
      if (menuItem) {
        hourRef.current.scrollTo({
          top: 4 + selectedHour * menuItem.clientHeight,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedHour]);

  //khi thay đổi phút, tính toán để minRef scroll phút mới đứng giữa component cha
  React.useEffect(() => {
    if (minRef.current) {
      const menuItem = minRef.current.children[selectedMin + 1];
      if (menuItem) {
        minRef.current.scrollTo({
          top: 4 + selectedMin * menuItem.clientHeight,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedMin]);

  //lúc mở popup, sẽ tự động để giờ và phút đứng giữa component cha
  React.useEffect(() => {
    if (hourRef.current || hourRef.current) {
      const menuItemHour = hourRef.current?.children?.[selectedHour + 1];
      const menuItemMin = minRef.current?.children?.[selectedMin + 1];

      if (menuItemHour) {
        menuItemHour.scrollIntoView({ behavior: 'auto', block: 'center' });
      }
      if (menuItemMin) {
        menuItemMin.scrollIntoView({ behavior: 'auto', block: 'center' });
      }
    }
  }, [open]);

  return (
    <>
      <Button
        ref={anchorRef}
        id="composition-button"
        aria-controls={open ? 'composition-menu' : undefined}
        aria-expanded={open ? 'true' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
        disabled={disabled}
        variant="outlined"
        startIcon={
          <>
            <i
              className={`fa-regular fa-calendar-days ${classes.titleButton}`}
            ></i>
          </>
        }
        className={classes.button}
        sx={{ ...styleButton }}
        color={error ? 'error' : 'primary'}
      >
        <Typography className={classes.titleButton}>
          {moment(dateTime).format('DD-MM-YYYY HH:mm')}
        </Typography>
      </Button>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        disablePortal
        style={{ zIndex: 10 }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom-start' ? 'left top' : 'left bottom'
            }}
          >
            <Paper
              sx={{
                height: '395px',
                paddingRight: '5px',
                background: theme.palette.mode === 'dark' ? '#333' : '#fff'
              }}
            >
              <ClickAwayListener onClickAway={handleClose}>
                <Box
                  style={{
                    height: '100%'
                  }}
                >
                  <Box
                    style={{
                      display: 'flex',
                      height: '350px',
                      marginTop: '10px'
                    }}
                  >
                    <CalendarPicker
                      date={date}
                      onChange={newDate => setDate(newDate)}
                      shouldDisableDate={shouldDisableDate}
                      className={classes.calendar}
                    />
                    <MenuList
                      ref={hourRef}
                      id="composition-menu"
                      aria-labelledby="composition-button"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        overflowY: 'scroll',
                        height: '100%',
                        margin: '0 5px'
                      }}
                      sx={{
                        '&::-webkit-scrollbar': {
                          display: 'none'
                        }
                      }}
                    >
                      <MenuItem disabled={true}>
                        <div style={{ height: '140px' }}></div>
                      </MenuItem>
                      {Array.from(Array(24)).map((_, index) => (
                        <MenuItem
                          key={index}
                          selected={index === selectedHour}
                          onClick={event => handleMenuItemClick(event, index)}
                        >
                          {index.toString().padStart(2, '0')}
                        </MenuItem>
                      ))}
                      <MenuItem disabled={true}>
                        <div style={{ height: '200px' }}></div>
                      </MenuItem>
                    </MenuList>
                    <MenuList
                      ref={minRef}
                      id="composition-menu1"
                      aria-labelledby="composition-button1"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        overflowY: 'scroll',
                        height: '100%'
                      }}
                      sx={{
                        '&::-webkit-scrollbar': {
                          display: 'none'
                        }
                      }}
                    >
                      <MenuItem disabled={true}>
                        <div style={{ height: '140px' }}></div>
                      </MenuItem>
                      {Array.from(Array(60)).map((_, index) => (
                        <MenuItem
                          selected={index === selectedMin}
                          onClick={event => handleMenuItemClick2(event, index)}
                          key={index}
                        >
                          {index.toString().padStart(2, '0')}
                        </MenuItem>
                      ))}
                      <MenuItem disabled={true}>
                        <div style={{ height: '200px' }}></div>
                      </MenuItem>
                    </MenuList>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px #ccc solid',
                      padding: '8px 5px',
                      height: '45px'
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 500,
                        marginLeft: '5px'
                      }}
                    >
                      {`${moment(date).format('DD-MM-YYYY')} ${selectedHour
                        .toString()
                        .padStart(2, '0')}:${selectedMin
                        .toString()
                        .padStart(2, '0')}`}
                    </Typography>
                    <ButtonInherit
                      label="Xác nhận"
                      color={'#7165e0'}
                      style={{
                        fontSize: '12px',
                        color: '#fff',
                        padding: '2px 10px'
                      }}
                      styleHover={{
                        background: '#7165e0'
                      }}
                      action={() => {
                        if (field && formik) {
                          formik.setFieldValue(
                            field,
                            `${moment(date).format('YYYY-MM-DD')}T${selectedHour
                              .toString()
                              .padStart(2, '0')}:${selectedMin
                              .toString()
                              .padStart(2, '0')}`
                          );
                        }
                        handleToggle();
                      }}
                    />
                  </Box>
                </Box>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default DateTimePickerComponent;
