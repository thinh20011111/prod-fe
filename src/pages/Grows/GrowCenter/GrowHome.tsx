import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useHistory } from 'react-router-dom';
import {
  getCalendarGrowApi,
  getSuggestionGrowApi
} from 'src/apis/socialGrow.api';
import ButtonCustom from 'src/components/Button/Button';
import DialogVerificationUser from 'src/components/Dialog/DialogVerificationUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import InfinityScrollv2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { resetGrow } from 'src/store/action/socialGrowAction';
import { resetPageTarget } from 'src/store/action/socialPageAction';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    border: '1px solid rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px !important',
    margin: '10px',
    padding: '0 10px 12px 10px',
    width: '100%',
    minWidth: '400px',
    maxWidth: '1200px',
    ...boxShadow
  }
}));

const GrowHome = props => {
  const classes = useStyles();
  const {
    growList,
    renderListGrow,
    optionsButtonMoreAction,
    renderCardGrow,
    optionShare,
    type,
    category_id,
    categories,
    noti,
    openSnackbar,
    setOpenSnackbar,
    renderNoGrow,
    setNoti
  } = props;

  const history = useHistory();
  const dispatch = useDispatch();
  const [dimensions, setDimensions] = React.useState<any>(0);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const mySectionRef = React.useRef<any>(null);
  const [confirmIdentity_verifications, setConfirmIdentity_verifications] =
    React.useState<any>(false);
  const [openDialogVerificationUser, setOpenDialogVerificationUser] =
    React.useState<any>(false);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1200) {
        setDimensions(4);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setDimensions(3);
      } else if (window.innerWidth > 600 && window.innerWidth < 900) {
        setDimensions(2);
      } else if (window.innerWidth < 600) {
        setDimensions(1);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = () => {
    if (mySectionRef.current) {
      mySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'start',
        alignItems: 'center',
        flexDirection: 'column',
        height: '90vh'
      }}
    >
      {growList?.length > 0 && !type && (
        <div className={classes.rootDiv}>
          <div
            style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ margin: '12px 10px' }}
            >
              Dự án nổi bật
            </Typography>
            <ButtonCustom
              label="Xem tất cả"
              style={{
                width: '130px',
                color: buttonColor.backgroundColor
              }}
              action={() => scrollToSection()}
            />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              border: 'solid 1px #bebebe',
              borderRadius: '12px'
            }}
          >
            {growList?.length
              ? growList.map((el: any) =>
                  renderListGrow(el, true, {
                    options: optionsButtonMoreAction(el),
                    styleListMenu: { width: '328px' }
                  })
                )
              : null}
          </div>
        </div>
      )}
      <div className={classes.rootDiv} ref={mySectionRef}>
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ margin: '12px 10px' }}
          >
            {type === 'categories'
              ? categories?.filter(item => item?.id === category_id)[0]?.text
              : 'Khám phá dự án gọi vốn cộng đồng'}
          </Typography>
        </div>

        <InfinityScrollv2
          renderItem={(grow: any) =>
            renderCardGrow(
              grow,
              { style: { width: '68%', margin: '0px 8px' } },
              {
                options: optionShare(grow),
                styleListMenu: { width: '328px' }
              }
            )
          }
          typeLoadMore="maxId"
          limit={10}
          apiGetData={getSuggestionGrowApi}
          noData={
            renderNoGrow &&
            renderNoGrow({
              labelButton: 'Tạo dự án mới',
              text: 'Không có dữ liệu!',
              action: () => {
                if (meInfo.identity_verification) {
                  dispatch(resetGrow());
                  dispatch(resetPageTarget());
                  history.push('/grows/create/offline');
                } else {
                  setConfirmIdentity_verifications(true);
                }
              }
            })
          }
          params={{
            status: 'approved',
            exclude_current_user: 'true',
            category_id: type === 'categories' ? category_id : null,
            time: 'now'
          }}
          sm={6}
          md={4}
          lg={3}
          xl={3}
          styleRoot={{ boxSizing: 'border-box' }}
        />
      </div>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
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

export default GrowHome;
