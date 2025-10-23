import { Box, Divider, Theme, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  deleteGroupApi,
  deleteMemberGroupApi,
  getMediaGroupApi
} from 'src/apis/socialGroup';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogCUMoment from 'src/components/Dialog/DialogCUMoment';
import DialogConfirmation from 'src/components/Dialog/DialogConfirmDelete';
import DialogReport from 'src/components/Dialog/DialogReport';
import DialogSearch from 'src/components/Dialog/DialogSearch';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import DialogShareToMessenger from 'src/components/Dialog/DialogShare/DialogShareToMessenger';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import { buttonColor } from 'src/constants/styles';
import { getColorGradient } from 'src/helpers/common';
import { resetRequest } from 'src/store/action/settingAction';
import {
  getGroupAccountReq,
  getRemoveAccountReq,
  groupRelationShipReq,
  setIdDeleteGroup
} from 'src/store/action/socialGroupAction';
import {
  resetNotiGroup,
  resetNotiScheduledPostGroup
} from 'src/store/action/socialPostAction';
import GroupSetting from '../GroupCenter/GroupSetting';
import GroupAdminInviation from './GroupAdminInviation';
import GroupPause from './GroupPause';
import NotFound from './NotFound';
import ProfileBody from './ProfileBody';
import ProfileHeader from './ProfileHeader';
import logoMoment from 'src/assets/images/iconMoment/logoMoment.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
const useStyles = makeStyles(
  (themes: Theme) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        marginTop: '-10px',
        alignItems: 'center'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      },
      profileHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        width: '95%',
        maxWidth: 1200
      },
      createMoment: {
        display: 'flex',
        alignItems: 'center',
        padding: '6px',
        backgroundColor: buttonColor.backgroundColor,
        cursor: 'pointer',
        borderRadius: '6px',
        color: '#fff'
      }
    }),
  { index: 1 }
);

export default function Group(props) {
  const { refScroll } = props;

  const history = useHistory();
  const classes = useStyles();
  const theme = useTheme();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();

  const rolePreviewEdit = useSelector(
    (state: any) => state.groupReducer.groupRelationShip?.admin
  );
  const listGroupReport = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const membersGroup =
    useSelector((state: any) => state?.groupReducer.membersGroup.members) ?? {};
  const adminsGroup =
    useSelector((state: any) => state?.groupReducer.adminsGroup.admins) ?? {};

  const friendsGroup =
    useSelector((state: any) => state?.groupReducer.friendsGroup.friends) ?? {};
  const moderatorsGroup =
    useSelector(
      (state: any) => state?.groupReducer.moderatorsGroup.moderators
    ) ?? {};
  const meInfo = useSelector((state: any) => state.meReducer.info);

  const postInfo = useSelector((state: any) => state.socialPostReducer);
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};

  const [keyTab, setKeyTab] = React.useState<any>({ id: 'post' });
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const [idPostDetail, setIdPostDetail] = React.useState<any>(null);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const [openDialogSearch, setOpenDialogSearch] =
    React.useState<boolean>(false);
  const [openDialogShare, setOpenDialogShare] = React.useState<boolean>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    React.useState<boolean>(false);
  const [openMoment, setOpenMoment] = React.useState<any>(false);
  const [openDialogShareToMessenger, setOpenDialogShareToMessenger] =
    React.useState<boolean>(false);
  const [shareTo, setShareTo] = React.useState<any>('');
  const [mediaFiles, setMediaFiles] = React.useState<any>([]);

  const [openDialogReport, setOpenDialogReport] = React.useState(false);
  const [isLoadingFile, setIsLoadingFile] = React.useState<any>(true);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [openDialogOutGroup, setOpenDialogOutGroup] =
    React.useState<boolean>(false);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    // get list member for list avatar in profileHeader group
    if (groupSelected.id) {
      getVideoGroup('');
      if (!adminsGroup.length) {
        funcLoad('admin');
      }
      if (!moderatorsGroup.length) {
        funcLoad('moderator');
      }
      if (!friendsGroup.length) {
        funcLoad('friend');
      }
      if (!membersGroup.length) {
        funcLoad('member');
      }
    }
    if (
      groupSelected.id &&
      (groupRelationShip.admin || groupRelationShip.moderator)
    )
      dispatch(getRemoveAccountReq(groupSelected.id));
  }, [JSON.stringify(groupSelected), match.params.id]);

  React.useEffect(() => {
    if (Object.keys(groupSelected).length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : groupSelected.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(groupSelected),
    JSON.stringify(imageUpload),
    JSON.stringify(theme)
  ]);

  React.useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [imageUpload?.hrefCurrent]);

  React.useEffect(() => {
    let { params } = match;

    if (match && match.path) {
      if (params.id && params.groupId) {
        setIdPostDetail(params.id);
        document
          .getElementById('scroll-top')
          ?.scrollIntoView({ behavior: 'smooth' });
      } else if (params?.key === 'post' && params?.tab) {
        setIdPostDetail(params.tab);
      } else {
        setIdPostDetail(null);
      }
    }
  }, [match?.params]);

  React.useEffect(() => {
    let { id, key, groupId } = match.params;
    setKeyTab({ id: key ?? 'post' });
    setParamsPath({
      id,
      key,
      groupId
    });
  }, [match.path, JSON.stringify(match.params)]);

  React.useEffect(() => {
    if (
      postInfo.notiGroup &&
      groupSelected?.post_permission_setting === 'ADMIN_ONLY' &&
      !groupSelected?.group_relationship?.admin &&
      !groupSelected?.group_relationship?.moderator
    ) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message:
          'Cảm ơn bạn đã đăng bài! Hệ thống đã gửi bài viết cho quản trị viên nhóm phê duyệt.'
      });
      dispatch(resetNotiGroup());
    } else if (postInfo.notiScheduledPostGroup) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Đã lên lịch bài viết của bạn.'
      });
      dispatch(resetNotiScheduledPostGroup());
    }
  }, [postInfo.notiGroup, postInfo.notiScheduledPostGroup]);

  const { admin_invitation, moderator_invitation } =
    groupSelected.group_relationship;

  const otherAction = [
    [
      {
        id: 'search',
        label: 'Tìm kiếm',
        icon: 'fal fa-magnifying-glass',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogSearch(true);
        }
      },
      {
        id: 'share',
        label: 'Chia sẻ',
        isFather: true,
        options: [
          [
            {
              id: null,
              title: 'Chia sẻ nhóm'
            }
          ],
          [
            {
              id: 0,
              key: 'share_now',
              label: 'Chia sẻ ngay',
              icon: 'fal fa-share',
              styleIcon: { fontSize: '20px' },
              action: () => {
                handleShareGroupNow();
              }
            },
            {
              id: 1,
              key: 'share',
              label: 'Chia sẻ lên bảng tin',
              icon: 'fal fa-edit',
              styleIcon: { fontSize: '20px' },
              action: () => {
                setOpenDialogShare(true);
              }
            },
            {
              id: 2,
              key: 'sendMessenger',
              label: 'Gửi bằng Emso chat',
              icon: 'fal fa-comment',
              styleIcon: { fontSize: '20px' },
              action: () => {
                setOpenDialogShareToMessenger(true);
              }
            },
            {
              id: 3,
              key: 'shareToGroup',
              label: 'Chia sẻ lên nhóm',
              icon: 'fal fa-users',
              styleIcon: { fontSize: '20px' },
              action: () => {
                setShareTo('group');
                setOpenDialogShareToGroup(true);
              }
            },
            {
              id: 4,
              key: 'shareToFriend',
              label: 'Chia sẻ lên trang cá nhân của bạn bè',
              icon: 'fal fa-user-friends',
              styleIcon: { fontSize: '20px' },
              action: () => {
                setShareTo('friend');

                setOpenDialogShareToGroup(true);
              }
            },
            {
              id: 5,
              key: 'copyLink',
              label: 'Sao chép liên kết',
              icon: 'fal fa-link',
              styleIcon: { fontSize: '20px' },
              action: () => {
                let currentLink = window.location.href;
                navigator.clipboard.writeText(currentLink);
              }
            }
          ]
        ],
        icon: 'fa-light fa-share',
        styleIcon: { fontSize: '20px' },
        visiable:
          groupSelected.is_private && groupSelected.is_visible
            ? 'hidden'
            : 'show'
      },
      {
        id: 'report',
        label: 'Báo cáo nhóm',
        icon: 'fal fa-exclamation-triangle',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogReport(true);
        },
        visiable: groupSelected.group_relationship?.admin ? 'hidden' : 'show'
      },
      {
        id: 'out_group',
        label: 'Rời khỏi nhóm',
        icon: 'fal fa-arrow-right-from-bracket',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogOutGroup(true);
        },
        visiable: groupRelationShip?.member ? 'show' : 'hidden'
      }
    ]
  ];

  const listButton: any = [
    {
      id: 'post',
      label: 'Thảo luận',
      action: () => {
        setKeyTab({ id: 'post' });
        history.push(`/group/${match.params?.id}`);
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:900px)' : '(min-width:540px)',
        true
      )
    },
    {
      id: 'intro',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab({ id: 'intro' });
        history.push(`/group/${match.params?.id}/intro`);
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1000px)' : '(min-width:640px)',
        true
      )
    },
    {
      id: 'member',
      label: 'Thành viên',
      action: () => {
        setKeyTab({ id: 'member' });
        history.push(`/group/${match.params?.id}/member`);
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1100px)' : '(min-width:740px)',
        true
      )
    },
    {
      id: 'file',
      label: 'File phương tiện',
      action: () => {
        setKeyTab({ id: 'file' });
        history.push(`/group/${match.params?.id}/file/photos`);
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit ? '(min-width:1300px)' : '(min-width:940px)',
        true
      )
    },

    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: !useMatchMedia(
        rolePreviewEdit ? '(min-width:1300px)' : '(min-width:940px)',
        true
      )
    }
  ];

  const getVideoGroup = async type => {
    try {
      let params = {
        media_type: '',
        limit: 4
      };
      let response = await getMediaGroupApi(groupSelected?.id, params);
      if (response.status === 200) setMediaFiles(response.data);
    } catch (e) {
    } finally {
      setIsLoadingFile(false);
    }
  };

  const getMemberGroup = useCallback(
    (id, params, type) => {
      dispatch(getGroupAccountReq(id, params, type));
    },
    [dispatch]
  );

  const funcLoad = type => {
    let params = {
      role: type
    } as any;

    if (type === 'friend') {
      params.role = 'member';
      params.include_friend = true;
    } else if (type === 'member') {
      params.exclude_friend = true;
    }

    getMemberGroup(
      groupSelected.id,
      {
        ...params
      },
      type
    );
  };

  const handleDeleteGroup = async () => {
    try {
      setIsLoading(true);
      let response = await deleteGroupApi(groupSelected.id);
      if (response.status === 200) {
        dispatch(setIdDeleteGroup(groupSelected.id));
        setIsLoading(false);
        setOpenDialogOutGroup(false);
        history.push('/groups/timeline');
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình gửi.Vui lòng thử lại sau!'
      });
    }
  };

  const handleOutGroup = async () => {
    try {
      setIsLoading(true);
      let response = await deleteMemberGroupApi(groupSelected?.id);
      if (response.status === 200) {
        dispatch(groupRelationShipReq([response.data]));
        setIsLoading(false);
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

  const handleShareGroupNow = async () => {
    try {
      let dataShareGroup = {
        visibility: 'public',
        extra_body: {},
        life_event: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_group_id: groupSelected.id
      };
      const response = await createUpdatePostApi(dataShareGroup, null);

      if (response.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Đã chia sẻ lên trang cá nhân của bạn.'
        });
      }
    } catch (error) {
      console.log('error share group now', error);
    }
  };

  const renderTextConfirm = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      adminsGroup.length < 2 &&
      !moderatorsGroup.length &&
      !membersGroup.length &&
      !friendsGroup.length
    ) {
      return 'Xóa nhóm bằng cách rời đi?';
    } else {
      return 'Rời khỏi nhóm ?';
    }
  };

  const renderSubText = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      !membersGroup.length &&
      adminsGroup.length < 2 &&
      !moderatorsGroup.length &&
      !friendsGroup.length
    ) {
      return `Bạn có chắn chắn muốn rời khỏi nhóm ${groupSelected?.title} không?
       Vì bạn là thành viên cuối cùng nên nếu rời khỏi bây giờ thì nhóm cũng sẽ bị xóa.`;
    } else if (
      groupSelected?.group_relationship?.admin &&
      (membersGroup.length || moderatorsGroup.length || friendsGroup.length) &&
      adminsGroup.length < 2
    ) {
      return 'Bạn là Quản trị viên cuối cùng, hãy mời thành viên khác trong nhóm và được họ chấp nhận làm Quản trị viên trước khi bạn rời nhóm.';
    } else {
      return `Bạn có muốn rời khỏi ${groupSelected?.title} không ?
      Bạn sẽ không thể quản lý hoặc tương tác với nhóm này nữa.`;
    }
  };

  const renderLabelButton = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      adminsGroup.length < 2 &&
      !moderatorsGroup.length &&
      !membersGroup.length &&
      !friendsGroup.length
    ) {
      return 'Xóa nhóm ';
    } else if (
      groupSelected?.group_relationship?.admin &&
      (membersGroup.length || moderatorsGroup.length || friendsGroup.length) &&
      adminsGroup.length < 2
    ) {
      return 'Đồng ý';
    } else {
      return 'Rời khỏi nhóm';
    }
  };

  const renderButtonSearchGroup = () => (
    <IconButtonOptions
      icon={
        <i
          style={{ fontSize: '16px', fontWeight: '500' }}
          className="fa-light fa-magnifying-glass"
        ></i>
      }
      style={{
        margin: '0px 0px 0px 7px'
      }}
      action={() => {
        setOpenDialogSearch(true);
      }}
    />
  );

  const renderButtonOptionsGroup = () => (
    <IconButtonOptions
      icon={
        <i
          style={{ fontSize: '16px', fontWeight: '500' }}
          className="fa-solid fa-ellipsis"
        ></i>
      }
      openPopup={true}
      style={{
        margin: '0px 0px 0px 7px'
      }}
      options={otherAction.map(item =>
        item.filter((el: any) => el.visiable !== 'hidden')
      )}
      styleListMenu={{ width: '328px' }}
      stylePopup={{ marginTop: '5px' }}
      horizontalAnchor="center"
      horizontalTransform="center"
    />
  );

  const renderButtonAddNew = () => {
    return (
      <ButtonInherit
        label={'Khoảnh khắc'}
        style={{
          width: '150px',
          backgroundColor: buttonColor.backgroundColor,
          color: '#fff',
          '&:hover': {
            backgroundColor: '#766bde'
          },
          padding: '0 10px',
          height: '36px',
          marginLeft: '5px'
        }}
        icon={
          <i
            style={{
              fontSize: 17,
              color: '#fff'
            }}
            className="fa-solid fa-circle-plus"
          ></i>
        }
        styleText={{
          [theme.breakpoints.down('lg')]: {
            fontSize: '15px'
          }
        }}
        action={() => setOpenMoment(true)}
      />
    );
  };

  const renderContentGroupDetail = () => {
    if (!groupSelected) return;

    if (
      paramsPath?.id &&
      paramsPath?.key &&
      groupSelected?.is_private &&
      !groupRelationShip?.admin &&
      !groupRelationShip?.member &&
      !groupRelationShip?.moderator
    ) {
      return (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Trang này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
        />
      );
    }

    if (
      (paramsPath?.id && !paramsPath?.key) ||
      (paramsPath?.id &&
        listButton.map(el => el.id).includes(paramsPath?.key)) ||
      (paramsPath?.id && paramsPath?.groupId)
    ) {
      return (
        <Box className={classes.root}>
          <Box
            className={classes.wrapHeader}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <ProfileHeader
              setKeyTab={setKeyTab}
              renderButtonSearchGroup={renderButtonSearchGroup}
              renderButtonOptionsGroup={renderButtonOptionsGroup}
              renderButtonAddNew={renderButtonAddNew}
              bgColor={bgColor}
            />
            <Divider />
            {(admin_invitation || moderator_invitation) && (
              <GroupAdminInviation groupId={groupSelected.id} />
            )}
            {groupSelected.inactivate_reason ? <GroupPause /> : null}
            {(groupRelationShip?.member ||
              !groupSelected.is_private ||
              groupRelationShip?.invited) && (
              <Box className={classes.profileHeader}>
                <SocialHeaderTab
                  keyTab={keyTab}
                  setKeyTab={setKeyTab}
                  listButton={listButton}
                />
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    alignItems: 'center'
                  }}
                >
                  {groupRelationShip?.follow ? (
                    <Box
                      className={classes.createMoment}
                      onClick={() => setOpenMoment(true)}
                    >
                      <img src={logoMoment} width="24px" alt="logo moment" />
                      <Typography sx={{ fontWeight: 500, marginLeft: '5px' }}>
                        Khoảnh khắc
                      </Typography>
                    </Box>
                  ) : null}
                  {renderButtonOptionsGroup()}
                </div>
              </Box>
            )}
          </Box>
          <ProfileBody
            isLoadingFile={isLoadingFile}
            keyTab={keyTab}
            refScroll={refScroll}
            idPostDetail={idPostDetail}
            mediaFiles={mediaFiles}
          />
        </Box>
      );
    } else if (paramsPath?.id && paramsPath?.key) {
      return <GroupSetting refScroll={refScroll} />;
    } else {
      return <NotFound />;
    }
  };

  return (
    <React.Fragment>
      {!groupSelected?.is_visible &&
      groupRelationShip &&
      Object.keys(groupRelationShip).length &&
      !groupRelationShip?.member &&
      !groupRelationShip?.invited ? ( //check xem người đó có lời mời không?
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Nhóm này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
          bạn đang cố mở có chính xác không."
        />
      ) : (
        <>
          {renderContentGroupDetail()}
          {openDialogSearch && (
            <DialogSearch
              open={openDialogSearch}
              setOpen={setOpenDialogSearch}
              userDisplayName={groupSelected?.title}
              type="group"
            />
          )}
          <CUPost
            type="header-post"
            group={groupSelected}
            openCUPost={openDialogShare}
            setOpenCUPost={setOpenDialogShare}
            share={'yes'}
          />

          {openDialogShareToGroup && (
            <DialogShareToGroup
              shareTo={shareTo}
              open={openDialogShareToGroup}
              handleClose={() => setOpenDialogShareToGroup(false)}
              isSharePost={true}
            />
          )}
          {openMoment && (
            <DialogCUMoment
              groupId={groupSelected?.id}
              open={openMoment}
              setOpen={setOpenMoment}
              handleClose={() => setOpenMoment(false)}
            />
          )}
          {openDialogShareToMessenger && (
            <DialogShareToMessenger
              open={openDialogShareToMessenger}
              handleClose={() => setOpenDialogShareToMessenger(false)}
              meInfo={meInfo}
              post={groupSelected}
              type="group"
            />
          )}
          {openDialogReport && (
            <DialogReport
              open={openDialogReport}
              handleClose={() => setOpenDialogReport(false)}
              title={'Báo cáo'}
              headerText={'Có vấn đề gì vậy'}
              headerSubText={'Tôi lo ngại về nhóm này.'}
              listCategoriesReport={listGroupReport}
              typeReport="reportGroup"
              groupId={groupSelected?.id}
            />
          )}
          {openDialogOutGroup && (
            <DialogConfirmation
              title={renderTextConfirm()}
              text={renderSubText()}
              open={openDialogOutGroup}
              handleClose={() => {
                setOpenDialogOutGroup(false);
                setIsLoading(false);
              }}
              action={() => {
                if (
                  groupSelected?.group_relationship?.admin &&
                  !membersGroup.length &&
                  adminsGroup.length < 2 &&
                  !moderatorsGroup.length &&
                  !friendsGroup.length
                ) {
                  handleDeleteGroup();
                } else if (
                  groupSelected?.group_relationship?.admin &&
                  (membersGroup.length ||
                    moderatorsGroup.length ||
                    friendsGroup.length) &&
                  adminsGroup.length < 2
                ) {
                  setOpenDialogOutGroup(false);
                  history.push(`/group/${groupSelected?.id}/member`);
                } else {
                  handleOutGroup();
                }
              }}
              alignText={'center'}
              labelButton={renderLabelButton()}
              loading={isLoading}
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
        </>
      )}
    </React.Fragment>
  );
}
