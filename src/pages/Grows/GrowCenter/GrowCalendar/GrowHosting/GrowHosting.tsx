// vẫn còn responsive với màn hình mobile
import React, { memo, useState, useMemo, useCallback, useEffect } from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import {
  Box,
  Typography,
  Skeleton,
  Hidden,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions
} from '@mui/material';

import { getCalendarGrowApi } from 'src/apis/socialGrow.api';

import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { useHistory, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import DialogVerificationUser from 'src/components/Dialog/DialogVerificationUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

enum FilterTime {
  now = 'now',
  upcoming = 'upcoming',
  past = 'past'
}

export interface Grow {
  [key: string]: any;
}

interface ParamsFnNoGrow {
  labelButton: string;
  text: string;
  action: () => void;
}

interface props {
  renderListGrowHosting: (grow: Grow, buttonMoreAction: any) => JSX.Element;
  optionsButtonMoreAction: (growAction: Grow, reject?: any) => Array<any>;
  renderNoGrow: (params: ParamsFnNoGrow) => JSX.Element;
  listDeleteGrow: any;
}

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: '0px 8px',
    width: '100%',
    height: '100%'
  }
}));

const GrowHosting = (props: props) => {
  //styles
  const classes = useStyles();
  const theme: any = useTheme();

  //react-router-dome
  const history = useHistory();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const time = searchParams.get('time') as FilterTime;
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [confirmIdentity_verifications, setConfirmIdentity_verifications] =
    React.useState<any>(false);
  const [openDialogVerificationUser, setOpenDialogVerificationUser] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  //props
  const {
    renderListGrowHosting,
    optionsButtonMoreAction,
    renderNoGrow,
    listDeleteGrow
  } = props;

  //state
  const [filterTime, setFilterTime] = useState<FilterTime>(
    time ?? FilterTime.now
  );

  const arrayStateTime: FilterTime[] = useMemo(
    () => Object.values(FilterTime),
    []
  );

  // Trùng lặp khá nhiều. Có thể đưa ra làm component cho infinityLoader riêng cho từng phân hệ
  const loadingComponent: () => JSX.Element = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
          padding: '18px'
        }}
      >
        <Box sx={{ display: 'flex', width: '90%' }}>
          <Skeleton
            variant="rectangular"
            width={200}
            height={118}
            sx={{ borderRadius: '6px' }}
          />
          <Box
            sx={{
              marginLeft: 2,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Skeleton width="60%" />
            <Skeleton width="40%" />
            <Skeleton width="20%" />
            <Skeleton width="15%" />
          </Box>
        </Box>
        <Box
          sx={{
            width: '10%',
            display: 'flex',
            justifyContent: 'end',
            paddingRight: '10px'
          }}
        >
          {' '}
          <Hidden smDown>
            <Skeleton width="50px" height="60px" />
          </Hidden>
        </Box>
      </Box>
    );
  }, []);

  useEffect(() => {
    if (time) setFilterTime(time);
  }, [time]);

  return (
    <div className={classes.rootDiv}>
      <div style={{ width: '100%' }}>
        <Box
          sx={{
            backgroundColor: 'background.primary',
            width: '100%',
            padding: '18px',
            marginBottom: '8px',
            borderRadius: '10px',
            ...boxShadow
          }}
        >
          <Typography
            sx={{ fontWeight: 700, fontSize: 20, margin: '0px 0px 8px' }}
          >
            Dự án bạn tổ chức
          </Typography>
          <div style={{ display: 'flex', maxWidth: '375px' }}>
            {arrayStateTime.map((stateTime: FilterTime, index: number) => {
              return (
                <ButtonCustom
                  key={index}
                  style={{
                    marginRight: index !== arrayStateTime.length ? '10px' : 0,
                    backgroundColor:
                      theme.palette.mode === 'dark'
                        ? filterTime !== stateTime
                          ? '#4B4B4B'
                          : '#263951'
                        : filterTime !== stateTime
                        ? '#E4E6EB'
                        : '#E7F3FF',
                    color:
                      filterTime !== stateTime
                        ? theme.palette.mode === 'dark'
                          ? '#fff'
                          : '#050505'
                        : buttonColor.backgroundColor
                  }}
                  label={(() => {
                    switch (stateTime) {
                      case FilterTime.now:
                        return 'Đang diễn ra';
                      case FilterTime.upcoming:
                        return 'Sắp diễn ra';
                      case FilterTime.past:
                        return 'Đã diễn ra';
                      default:
                        return 'Trạng thái không tồn tại';
                    }
                  })()}
                  action={() => {
                    history.push(`/grows/hosting?time=${stateTime}`);
                    setFilterTime(stateTime);
                  }}
                ></ButtonCustom>
              );
            })}
          </div>
        </Box>
        {/* <Box
          sx={{ backgroundColor: 'background.primary', borderRadius: '10px' }}
        >
          <Grid
            container
            padding={'0px 18px'}
            flexWrap={'nowrap'}
            minWidth={'602px'}
          >
            <Grid
              container
              item
              sm={6}
              sx={{
                paddingLeft: '18px',
                display: 'flex',
                flexWrap: 'nowrap',
                alignItems: 'center'
              }}
            >
              <Typography>Danh sách dự án</Typography>
            </Grid>
            <Grid
              item
              sm={1.5}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '10px'
              }}
            >
              <Typography align="center">Trạng thái</Typography>
            </Grid>
            <Grid
              item
              sm={1.5}
              sx={{
                padding: '10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Typography sx={{ fontSize: '14px' }}>Ngày thêm</Typography>
            </Grid>
            <Grid
              item
              sm={1.5}
              sx={{
                padding: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Typography sx={{ fontSize: '14px' }}>Giá tiền</Typography>
            </Grid>
            <Grid
              item
              sm={1.5}
              sx={{
                padding: '3px',
                display: 'flex',
                justifyContent: 'end',
                alignItems: 'center'
              }}
            ></Grid>
          </Grid>
        </Box> */}
        <SocialInfinityScroll
          firstLoad={true}
          renderItem={(grow: any) =>
            renderListGrowHosting(grow, {
              options: optionsButtonMoreAction(grow),
              styleListMenu: { width: '328px' }
            })
          }
          typeLoadMore="maxId"
          apiGetData={getCalendarGrowApi}
          params={{
            only_current_user: true,
            time: filterTime
          }}
          limit={10}
          sm={12}
          loader={loadingComponent()}
          listDelete={listDeleteGrow}
          noData={renderNoGrow({
            labelButton: 'Tạo dự án mới',
            text:
              filterTime === 'now'
                ? 'Dự án đang diễn ra sẽ hiển thị ở đây'
                : filterTime === 'upcoming'
                ? 'Dự án sắp diễn ra sẽ hiển thị ở đây'
                : 'Dự án trước đây sẽ hiển thị ở đây',
            action: () => {
              if (meInfo.identity_verification) {
                history.push('/grows/create/offline');
              } else {
                setConfirmIdentity_verifications(true);
              }
            }
          })}
          isListDeleteOnlyIds
        />
      </div>
      <SnackbarNotification
        style={{ marginLeft: '20px' }}
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
      {openDialogVerificationUser && (
        <DialogVerificationUser
          open={openDialogVerificationUser}
          setOpen={setOpenDialogVerificationUser}
          type="VerificationUserGrow"
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
          itemSelected={''}
        />
      )}
      {confirmIdentity_verifications && (
        <Box>
          <Dialog
            open={confirmIdentity_verifications}
            onClose={() => {
              setConfirmIdentity_verifications(false);
            }}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogContent sx={{ padding: '20px 0px 0px 0px' }}>
              <DialogTitle id="alert-dialog-title">
                Bạn cần xác minh danh tính để tạo dự án gọi vốn mới.
              </DialogTitle>
            </DialogContent>
            <DialogActions>
              <ButtonInherit
                label="Huỷ"
                action={() => {
                  setConfirmIdentity_verifications(false);
                }}
              ></ButtonInherit>
              <ButtonInherit
                label="Xác minh danh tính"
                variant="contained"
                action={() => {
                  setConfirmIdentity_verifications(false);
                  setOpenDialogVerificationUser(true);
                }}
              ></ButtonInherit>
            </DialogActions>
          </Dialog>
        </Box>
      )}
    </div>
  );
};

export default memo(GrowHosting);
