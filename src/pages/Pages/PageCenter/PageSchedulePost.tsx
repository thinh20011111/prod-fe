import { Box, Menu, MenuItem, Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteSchedulePostPageApi,
  publicScheduledPostPage,
  updateScheduledPostPage
} from 'src/apis/socialPages.api';
import files_state from 'src/assets/images/group/files_state.svg';
import { useMatchMedia } from 'src/common/useMatchMedia';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogSchedulePost from 'src/components/Dialog/DialogSchedulePost';
import Loading from 'src/components/Loading/Loading';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialContent from 'src/components/SocialPost/SocialContent';
import SocialPostInformation from 'src/components/SocialPost/SocialPostInformartion';
import { buttonColor } from 'src/constants/styles';
import {
  getSchedulePostReq,
  loadingPostScheduled,
  schedulePostSuccess,
  schedulePostUpdateSuccess
} from 'src/store/action/socialPostAction';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'start',
    alignItems: 'start',
    margin: 20,
    width: '100%'
  },
  postWaiting: {
    width: '100%',
    marginBottom: 20,
    marginTop: 20,
    borderRadius: 10,
    padding: '-20px 0px'
    // ...boxShadow,
    // [theme.breakpoints.down('xl')]: {
    //   width: '60%'
    // }
  }
}));

const PageSchedulePost = (props: any) => {
  const classes = useStyles();
  const { pageInfo } = props;
  const dispatch = useDispatch();
  const [openSchedulePost, setOpenSchedulePost] = React.useState(false);
  const [postSelected, setPostSelected] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const isDesktopResolution = useMatchMedia('(min-width:1400px)', true);
  let scheduledPost = useSelector(
    (state: any) => state.socialPostReducer.scheduledPost
  );
  let loadingSchedule = useSelector(
    (state: any) => state.socialPostReducer.loadingSchedule
  );
  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  const handleCloseSchedulePost = () => {
    setOpenSchedulePost(false);
  };

  const handleClose = () => {
    setOpenDialogDelete(false);
    setPostSelected(null);
  };

  const handleAction = async (type, item, post) => {
    try {
      let text;
      let res: any;
      if (type === 'delete') {
        res = await deleteSchedulePostPageApi(pageInfo.id, {
          scheduled_status_id: item.id
        });
      } else if (type === 'update') {
        res = await updateScheduledPostPage(pageInfo.id, item.id, {
          scheduled_at: item.scheduled_at
        });
      } else if (type === 'public') {
        res = await publicScheduledPostPage(pageInfo.id, item.id);
      }
      if (res.status === 200) {
        if (type === 'delete') {
          handleClose();
        }
        if (type === 'public') {
          text = 'Đăng bài viết thành công.';
        } else if (type === 'delete') {
          text = 'Xóa bài viết thành công.';
        } else {
          text = 'Chỉnh sửa bài viết thành công.';
        }
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: text
        });
        if (post?.id) {
          dispatch(schedulePostSuccess(post.id));
        }
        if (type === 'update') {
          dispatch(schedulePostUpdateSuccess(item.id, res.data));
        }
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };

  const listMoreAction = [
    {
      id: 1,
      value: 'Xóa bài viết',
      action: () => {
        handleCloseMenu();
        setOpenDialogDelete(true);
      }
    }
  ];

  React.useEffect(() => {
    dispatch(getSchedulePostReq(pageInfo?.id, 'page'));
    dispatch(loadingPostScheduled('loading'));
  }, []);

  return (
    <Box className={classes.root}>
      <Box
        className={classes.wrapHeader}
        style={{
          width: isDesktopResolution ? '900px' : '100%'
        }}
      >
        <Typography
          variant="h6"
          sx={{
            margin: '0px 0px 5px',
            width: '100%',
            display: 'flex'
          }}
        >
          <b>Bài viết đã lên lịch</b>
        </Typography>

        <>
          {loadingSchedule ? (
            <Loading />
          ) : scheduledPost?.length > 0 ? (
            scheduledPost?.map((item: any, index) => (
              <Box
                key={index}
                className={classes.postWaiting}
                sx={{ backgroundColor: 'background.primary' }}
              >
                <SocialPostInformation
                  key={item?.id}
                  post={{
                    ...item?.status,
                    id_scheduled_post: item?.id,
                    scheduled_at: item?.scheduled_at
                  }}
                  type={'scheduled_action'}
                  typeAction={'scheduled_action'}
                />
                <SocialContent
                  key={`${item?.id}-socialContent`}
                  post={item?.status}
                  type="scheduled_action"
                />

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    marginBottom: 20,
                    marginTop: 10
                  }}
                >
                  <div style={{ width: 150, marginRight: 20 }}>
                    <ButtonInherit
                      fullWidth
                      label="Đổi lịch"
                      action={() => {
                        setOpenSchedulePost(true);
                        setPostSelected(item);
                      }}
                    />
                  </div>
                  <div style={{ width: 150, marginRight: 20 }}>
                    <ButtonInherit
                      label="Đăng ngay"
                      color={buttonColor.backgroundColor}
                      fullWidth
                      action={() => handleAction('public', item, item?.status)}
                    />
                  </div>
                </div>
              </Box>
            ))
          ) : (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                width: '100%',
                height: '100%'
              }}
            >
              <img
                src={files_state}
                alt="files_state"
                style={{ width: '112px', height: ' 112px' }}
              />
              <Typography
                style={{
                  margin: 20,
                  marginBottom: 0,
                  color: '#65676b',
                  fontSize: 20,
                  fontWeight: 700
                }}
              >
                Chưa lên lịch bài viết nào
              </Typography>
            </Box>
          )}
          <Menu
            id="simple-menu"
            anchorEl={anchorEl}
            keepMounted
            open={Boolean(anchorEl)}
            onClose={handleCloseMenu}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left'
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right'
            }}
          >
            {listMoreAction?.map((el: any) => (
              <MenuItem
                key={el.id}
                onClick={() => {
                  el.action();
                }}
              >
                <Typography variant="body1">{el.value}</Typography>
              </MenuItem>
            ))}
          </Menu>

          <DialogConfirmDelete
            open={openDialogDelete}
            handleClose={handleClose}
            title="Xóa bài viết?"
            text="Bạn có chắc chắn muốn xóa bài viết này không? Nếu xóa thì bạn không thể hoàn tác nữa."
            action={() => handleAction('delete', postSelected, null)}
          />

          <DialogSchedulePost
            minDay={new Date()}
            open={openSchedulePost}
            postSelected={postSelected}
            handleActionUpdate={handleAction}
            handleClose={handleCloseSchedulePost}
          />
        </>
        {/* <>
            <img
              src={files_state}
              alt="files_state"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                marginBottom: 0,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Chưa lên lịch bài viết nào
            </p>
            <p
              style={{
                color: '#65676b',
                fontSize: 20,
                width: 500,
                textAlign: 'center'
              }}
            >
              Bạn có thể lên lịch bài viết để chia sẻ với nhóm vào thời điểm
              mình chọn.
            </p>
          </> */}

        {/* <Box
          sx={{
            display: 'flex',
            flexDirection: isDesktopResolution ? 'row' : 'column',
            margin: '15px 0px'
          }}
        >
          <Box
            sx={{
              borderRadius: '12px',
              padding: '20px 16px',
              backgroundColor: 'background.primary'
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '20px 16px !important'
              }}
            >
              <Typography sx={{ fontSize: 17, fontWeight: 600 }}>
                Các nội dung vi phạm Tiêu chuẩn cộng đồng
              </Typography>
              <Typography sx={{ fontSize: 15 }}>
                Nếu nội dung trên một Trang vi phạm Tiêu chuẩn cộng đồng của
                chúng tôi, Trang đó có nguy cơ phải chịu các hình thức hạn chế.
              </Typography>
            </div>
            <div
              style={{ width: '100%', display: 'flex', alignItems: 'center' }}
            >
              <i
                className="fa-solid fa-circle-check"
                style={{
                  fontSize: 20,
                  backgroundColor: '#e4e6eb',
                  padding: '10px',
                  borderRadius: '50%',
                  color: '#929195',
                  margin: '6px'
                }}
              ></i>
              <Typography
                sx={{
                  color: '#929195',
                  fontSize: 15,
                  fontWeight: 500,
                  padding: '6px'
                }}
              >
                Tin vui: không có trường hợp vi phạm để hiển thị
              </Typography>
            </div>
          </Box>
          <Box
            sx={{
              borderRadius: '12px',
              minWidth: '360px',
              backgroundColor: 'background.primary',
              padding: '20px 16px',
              margin: isDesktopResolution
                ? '0px 0px 0px 18px '
                : '18px 0px 0px 0px',
              height: '118px'
            }}
          >
            <div
              style={{
                width: '100%',
                padding: '20px 16px !important'
              }}
            >
              <Typography sx={{ fontSize: 17, fontWeight: 600 }}>
                Trang này
              </Typography>
            </div>
            <IconButtonOptions
              name="Quản lý quản trị viên"
              action={() => {
                history.push(
                  `/page/${
                    pageInfo?.username ? pageInfo.username : pageInfo.id
                  }/settings/admin_roles`
                );
              }}
              styleNameButton={{
                color: 'text.primary'
              }}
              style={{
                margin: '0px 0px',
                width: '100%',
                minHeight: '64px',
                display: 'flex',
                justifyContent: 'space-between',
                borderRadius: '12px'
              }}
              icon={
                <i
                  style={{ fontSize: '16px' }}
                  className="fa-solid fa-angle-right"
                ></i>
              }
              startIcon="fa-solid fa-shield-halved"
              startIconStyle={{
                fontSize: 20,
                backgroundColor: '#e4e6eb',
                padding: '10px',
                borderRadius: '50%',
                color: '#929195',
                margin: '6px'
              }}
            />
          </Box>
        </Box> */}
      </Box>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti.code}
          message={noti.message}
        />
      )}
    </Box>
  );
};

export default PageSchedulePost;
