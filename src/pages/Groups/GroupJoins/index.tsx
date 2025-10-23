import React from 'react';
import {
  Avatar,
  Box,
  Menu,
  MenuItem,
  Skeleton,
  Typography
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

import { useHistory, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import user_banner from 'src/assets/images/user_banner.png';
import { buttonColor } from 'src/constants/styles';

import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirmation from 'src/components/Dialog/DialogConfirmDelete';
import DialogReport from 'src/components/Dialog/DialogReport';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

import { deleteMemberGroupApi, getListGroupApi } from 'src/apis/socialGroup';
import { groupRelationShipReq } from 'src/store/action/socialGroupAction';
import { useTheme } from '@mui/material/styles';

const GroupJoins = () => {
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const role = searchParams.get('role');

  const history = useHistory();

  const dispatch = useDispatch();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const dataReport = useSelector((state: any) => state.socialReportReducer);
  const { listReport: ReportInfo } = dataReport;

  const [groupSelect, setGroupSelect] = React.useState<any>({
    id: '',
    titile: ''
  });
  const [timeFilter, setTimeFilter] = React.useState<'newest' | 'oldest'>(
    'newest'
  );
  const [openDialogInvite, setOpenDialogInvite] =
    React.useState<boolean>(false);
  const [openDialogReport, setOpenDialogReport] =
    React.useState<boolean>(false);
  const [openDialogOutGroup, setOpenDialogOutGroup] =
    React.useState<boolean>(false);

  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const count = useSelector(
    (state: any) => state.pageReducer.totalCensorshipDiary
  );

  const listGroupOptions = group => {
    return [
      [
        {
          id: 'invite_friend',
          label: 'Mời bạn bè',
          icon: 'fas fa-plus',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setOpenDialogInvite(true);
          }
        },
        {
          id: 'help-report',
          label: 'Tìm hỗ trợ hoặc báo cáo',
          icon: 'fa-light fa-square-info',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setOpenDialogReport(true);
          },
          hidden: true
        },
        {
          id: 'leave_group',
          label: 'Rời nhóm',
          icon: 'fa-solid fa-arrow-right-from-bracket',
          styleIcon: { fontSize: '20px' },
          action: () => {
            setOpenDialogOutGroup(true);
          },
          hidden:
            //Ở đây chỉ dành cho member rời nhóm
            !(
              group?.group_relationship?.member &&
              !group?.group_relationship?.admin &&
              !group?.group_relationship?.moderator
            )
        }
      ]
    ];
  };
  const theme = useTheme();
  const renderItem = group => {
    return (
      <Box
        sx={{
          backgroundColor: theme.palette.mode === 'light' ? '#fff' : '#181818',
          padding: '25px 13px 25px 20px',
          borderRadius: '8px'
        }}
      >
        <Box
          id="info_group"
          sx={{ display: 'flex', alignItems: 'center', paddingBottom: '10px' }}
        >
          <Box id="banner_group">
            <Avatar
              variant="rounded"
              sx={{
                width: '56px !important',
                height: '56px !important'
              }}
              src={group.banner ? group?.banner?.url : user_banner}
            ></Avatar>
          </Box>
          <Box
            marginLeft={'15px'}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              minHeight: '82px'
            }}
          >
            <Typography
              id="title_group"
              fontSize={'1.2rem'}
              fontWeight={'600'}
              sx={{
                color: theme.palette.mode === 'light' ? '#000' : '#fff',
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2,
                wordBreak: 'break-word',
                textOverflow: 'ellipsis'
              }}
            >
              {group?.title}
            </Typography>
            <Typography
              id="count_member"
              sx={{ color: theme.palette.mode === 'light' ? '#000' : '#fff' }}
            >
              {`${group?.member_count} thành viên`}
            </Typography>
          </Box>
        </Box>
        <Box id="action_group" sx={{ display: 'flex' }}>
          <ButtonCustom
            label={'Truy cập vào nhóm'}
            style={{
              // backgroundColor: '#e7f3ff',
              // color: buttonColor.backgroundColor,
              width: '100%',
              fontWeight: '600'
            }}
            action={() => {
              history.push(`/group/${group.id}`);
            }}
          />
          <IconButtonOptions
            icon={
              <i
                style={{
                  fontSize: '16px',
                  fontWeight: '500',
                  marginLeft: '0px!important'
                }}
                className="fa-solid fa-ellipsis"
              ></i>
            }
            openPopup={true}
            options={listGroupOptions(group)}
            typePopup="popover"
            action={() => setGroupSelect({ id: group.id, title: group.title })}
          />
        </Box>
      </Box>
    );
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClickMore = (event: any) => {
    setAnchorEl(event.currentTarget);
    return;
  };

  const renderSubText = () => {
    return `Bạn có muốn rời khỏi nhóm này không ?
      Bạn sẽ không thể tương tác với nhóm này nữa.`;
  };

  const handleOutGroup = async () => {
    try {
      let response = await deleteMemberGroupApi(groupSelect.id);
      if (response.status === 200) {
        dispatch(groupRelationShipReq([response.data]));
        setOpenDialogOutGroup(false);
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình gửi.Vui lòng thử lại sau!'
      });
    }
  };

  return (
    <Box sx={{ width: '95%' }}>
      <Box
        id="header_group_role"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography variant="h5">
          {role === 'admin'
            ? `Tất cả các nhóm bạn đang quản lý (${count})`
            : `Tất cả các nhóm bạn đã tham gia (${count})`}
        </Typography>
        {role === 'member' && (
          <Box
            sx={{ color: '#9360f7', cursor: 'pointer' }}
            onClick={handleClickMore}
          >
            Sắp xếp
          </Box>
        )}
      </Box>

      <Box id="body_group_role">
        <SocialInfinityScroll
          renderItem={(group: any) => renderItem(group)}
          typeLoadMore="page"
          limit={20}
          apiGetData={getListGroupApi}
          params={{
            tab: role,
            time: timeFilter
          }}
          sm={6}
          lg={4}
          xl={4}
          md={12}
          styleRoot={{
            backgroundColor: theme.palette.mode === 'light' ? '#f1f2f5' : '',
            border: 'none',
            boxShadow: 'none !important',
            boxSizing: 'border-box',
            paddingLeft: 0,
            paddingRight: 0
          }}
          loader={
            <Skeleton
              animation="wave"
              height={50}
              width="100%"
              // sx={{ bgcolor: '#f0f0f0' }}
            />
          }
        />
      </Box>

      <Menu
        // classes={{ paper: classes.paperMenu }}
        id="simple-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
        sx={{ borderRadius: '8px' }}
      >
        <MenuItem
          // key={item.id}
          onClick={() => {
            setTimeFilter('newest');
          }}
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Typography variant="body1" minWidth={'226px'} paddingRight={'15px'}>
            Mới tham gia sớm nhất trước
          </Typography>
          {timeFilter === 'newest' && <CheckIcon />}
        </MenuItem>
        <MenuItem
          // key={item.id}
          onClick={() => {
            setTimeFilter('oldest');
          }}
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          <Typography variant="body1" minWidth={'226px'} paddingRight={'15px'}>
            Tham gia lâu nhất trước
          </Typography>
          {timeFilter === 'oldest' && <CheckIcon />}
        </MenuItem>
      </Menu>

      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo nhóm'}
          headerSubText={'Bạn có thể báo cáo nhóm sau khi chọn vấn đề.'}
          listCategoriesReport={ReportInfo}
          typeReport={'reportGroup'}
          groupId={groupSelect.id}
        />
      )}

      {openDialogOutGroup && (
        <DialogConfirmation
          title={'Rời khỏi nhóm ?'}
          text={renderSubText()}
          open={openDialogOutGroup}
          handleClose={() => {
            setOpenDialogOutGroup(false);
          }}
          action={() => {
            handleOutGroup();
            history.push(`/group/${groupSelect.id}`);
          }}
          alignText={'center'}
          labelButton={'Rời khỏi nhóm'}
        />
      )}

      {openDialogInvite && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          groupId={groupSelect.id}
          title={groupSelect.title}
        />
      )}

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default GroupJoins;
