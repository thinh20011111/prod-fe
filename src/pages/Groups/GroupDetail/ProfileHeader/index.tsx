/* eslint-disable @typescript-eslint/no-unused-vars */ /* eslint-disable react-hooks/exhaustive-deps */ import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Avatar, Box, Divider, Link, Theme, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useState } from 'react';
import {
  addMemberGroupApi,
  deleteGroupApi,
  deleteMemberGroupApi,
  responseRequestListAccountGroupApi
} from 'src/apis/socialGroup';
import group_cover from 'src/assets/images/group_cover.png';
import user_banner from 'src/assets/images/user_banner.png';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import DialogConfirmation from 'src/components/Dialog/DialogConfirmDelete';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogQuestionGroup from 'src/components/Dialog/DialogQuestionGroup';
import HeaderFixed from 'src/components/Header/HeaderFixed';
import HeaderUploadBanner from 'src/components/Header/HeaderUploadBanner';
import Invitation from 'src/components/Invitation/Index';
import PopupInformation from 'src/components/Popup/PopupInformation';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import {
  getMemberQuestionReq,
  groupRelationShipReq,
  resetGroup,
  resetMemberQuestion,
  updateGroupRealationShip
} from 'src/store/action/socialGroupAction';

import { uniqBy } from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { useMatchMedia } from 'src/common/useMatchMedia';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor, buttonColorHover } from 'src/constants/styles';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        width: '95%',
        display: 'block',
        backgroundColor:
          theme.palette.mode === 'light' ? '#fff' : '#242526 !important'
      },
      header_profile_detail: {
        width: '95%',
        maxWidth: 1200,
        paddingTop: 10
      },
      gridItem: {
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        maxWidth: '80% !important'
      },
      grid: {
        display: 'flex',
        height: '100%',
        width: '100%',
        [theme.breakpoints.down('lg')]: {
          flexDirection: 'column !important',
          gap: 16
        }
      },
      nameGroup: { fontWeight: 'bold !important', wordBreak: 'break-word' },
      divInformation: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        margin: '8px 0px'
      },
      iconAvatarMore: {
        height: 37,
        width: 37,
        borderRadius: '50%',
        marginLeft: -6,
        '&:hover': {
          cursor: 'pointer'
        },
        position: 'absolute',
        zIndex: 1000,
        top: 1.5,
        left: 1.5,
        backgroundColor: 'rgba(0,0,0,0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        wordBreak: 'break-word'
      },
      countMemberGr: {
        '&:hover': {
          cursor: 'pointer',
          textDecoration: 'underline'
        },
        fontSize: 17,
        color: '#65676B !important',
        fontWeight: 500
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center'
      },
      textTitleInvite: {
        fontWeight: '500 !important',
        overflow: 'hidden',
        display: '-webkit-box',
        WebkitLineClamp: '2',
        WebkitBoxOrient: 'vertical',
        wordBreak: 'break-word'
      },
      boxInvited: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px',
        borderRadius: '4px',
        backgroundColor: theme.palette.background.default,
        // width: '85%',
        margin: 'auto',
        maxWidth: '1250px'
      }
    }),
  { index: 1 }
);

export default function Index(props) {
  const {
    setKeyTab,
    renderButtonSearchGroup,
    renderButtonOptionsGroup,
    renderButtonAddNew,
    type,
    bgColor
  } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const theme = useTheme();
  const history = useHistory();
  const [openInvite, setOpenInvite] = useState(false);
  const [openQuestion, setOpenQuestion] = React.useState(false);
  const group = useSelector((state: any) =>
    type === 'preview'
      ? state?.groupReducer?.groupPreview
      : state?.groupReducer?.groupSelected
  );
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const [openDialogInvite, setOpenDialogInvite] = useState(false);
  const [displayHeader, setDisplayHeader] = React.useState(false);
  const [listAvatarMember, setlistAvatarMember] = useState<any>([]);
  const [openDialogOutGroup, setOpenDialogOutGroup] = useState<boolean>(false);
  const memberQuestions = useSelector(
    (state: any) => state.groupReducer.memberQuestions
  );
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );

  const isPrivateGroup = groupSelected?.is_private;

  const membersGroup =
    useSelector((state: any) => state.groupReducer.membersGroup) ?? {};
  const adminsGroup =
    useSelector((state: any) => state.groupReducer.adminsGroup) ?? {};
  const friendsGroup =
    useSelector((state: any) => state.groupReducer.friendsGroup) ?? {};
  const moderatorsGroup =
    useSelector((state: any) => state.groupReducer.moderatorsGroup) ?? {};

  const meInfo = useSelector((state: any) => state.meReducer.info) || {};
  const isDesktopResolution = useMatchMedia(
    groupRelationShip?.admin ? '(min-width:1000px)' : '(min-width:947px)',
    true
  );
  const isMobile = useMatchMedia('(min-width:500px)', true);

  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const responsiveRedux = useSelector((state: any) => state?.scrollReducer);
  const { marginRight, widthHeaderGroup } = responsiveRedux || {};
  const [isLoading, setIsLoading] = React.useState(false);
  const matches = useMediaQuery('(max-width:768px)');
  const handleRequestMember = async data => {
    try {
      let response = await addMemberGroupApi(groupSelected.id, data);
      if (response.status === 200) {
        setOpenQuestion(false);
        dispatch(groupRelationShipReq([response.data]));

        const notiMessage = Object.keys(data).length
          ? 'Câu trả lời của bạn đã được gửi thành công'
          : isPrivateGroup
          ? 'Yêu cầu của bạn đã được gửi thành công'
          : 'Bạn đã tham gia nhóm thành công';
        setNoti({
          code: 200,
          message: notiMessage
        });
        setOpenSnackbar(true);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response.data.error
      });
      setOpenSnackbar(true);
    }
  };
  const [rejectInvite, setRejectInvite] = useState<boolean>(false);
  const handleRequestInvitation = async type => {
    try {
      let response = await responseRequestListAccountGroupApi(group?.id, {
        type: type
      });
      if (response.status === 200) {
        dispatch(updateGroupRealationShip(type));
        if (type === 'rejected') {
          setRejectInvite(true);
          if (groupSelected?.is_private && !groupSelected?.is_visible) {
            history.push('/groups/timeline');
          }
        }
      }
    } catch (error: any) {
      console.log(error);
    }
  };
  // delete request join group and out group
  const handleDeleteRequest = async () => {
    let response = await deleteMemberGroupApi(groupSelected.id);
    if (response.status === 200) {
      dispatch(groupRelationShipReq([response.data]));
      setOpenDialogOutGroup(false);
    }
  };

  const handleDeleteGroup = async () => {
    try {
      let response = await deleteGroupApi(groupSelected.id);
      if (response.status === 200) {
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
      let response = await deleteMemberGroupApi(group?.id);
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

  const renderTextConfirm = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      adminsGroup.admins.length < 2 &&
      !moderatorsGroup.moderators.length &&
      !membersGroup.members.length &&
      !friendsGroup.friends.length
    ) {
      return 'Xóa nhóm bằng cách rời đi?';
    } else {
      return 'Rời khỏi nhóm ?';
    }
  };
  const renderSubText = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      !membersGroup.members.length &&
      adminsGroup.admins.length < 2 &&
      !moderatorsGroup.moderators.length &&
      !friendsGroup.friends.length
    ) {
      return `Bạn có chắn chắn muốn rời khỏi nhóm ${groupSelected?.title} không?
       Vì bạn là thành viên cuối cùng nên nếu rời khỏi bây giờ thì nhóm cũng sẽ bị xóa.`;
    } else if (
      groupSelected?.group_relationship?.admin &&
      (membersGroup.members.length ||
        moderatorsGroup.moderators.length ||
        friendsGroup.friends.length) &&
      adminsGroup.admins.length < 2
    ) {
      return 'Bạn là quản trị viên cuối cùng, hãy trao quyền quản trị viên cho thành viên khác trước khi rời nhóm.';
    } else {
      return `Bạn có muốn rời khỏi ${groupSelected?.title} không ?
      Bạn sẽ không thể quản lý hoặc tương tác với nhóm này nữa.`;
    }
  };

  const renderLabelButton = () => {
    if (
      groupSelected?.group_relationship?.admin &&
      adminsGroup.admins.length < 2 &&
      !moderatorsGroup.moderators.length &&
      !membersGroup.members.length &&
      !friendsGroup.friends.length
    ) {
      return 'Xóa nhóm';
    } else {
      return 'Rời khỏi nhóm';
    }
  };

  const handleCloseInvite = () => {
    setOpenInvite(false);
  };

  const handleInvite = listUserChecked => {};

  // show type and count members of group
  const renderTypeGroup = type => {
    return (
      <div
        style={{
          color: '#65676B',
          fontWeight: 400,
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <i className={type ? 'fas fa-lock' : 'far fa-globe-asia'}></i>
        <Typography
          fontWeight={400}
          fontSize={'16px'}
          // fontFamily={'Segoe UI, Helvetica, Arial, sans-serif'}
          sx={{ marginLeft: '5px' }}
        >
          {type ? 'Nhóm đóng' : 'Nhóm công khai'}
        </Typography>
        &nbsp;-&nbsp;
        {groupRelationShip.member || !groupSelected.is_private ? (
          <Link
            onClick={() => {
              setKeyTab({ id: 'member' });
            }}
            className={classes.countMemberGr}
            underline="none"
          >
            <Typography
              fontWeight={600}
              fontSize={'16px'}
              // fontFamily={'Segoe UI, Helvetica, Arial, sans-serif'}
              sx={{ marginLeft: '5px' }}
            >
              {group.member_count} thành viên
            </Typography>
          </Link>
        ) : (
          <Typography
            fontWeight={600}
            fontSize={'16px'}
            // fontFamily={'Segoe UI, Helvetica, Arial, sans-serif'}
            sx={{ marginLeft: '5px' }}
          >
            {group.member_count} thành viên
          </Typography>
        )}
      </div>
    );
  };

  // show button relationship current user with group
  const renderButtonRelationshipGroup = () => {
    const actionMember = [
      {
        id: 'leaveGroup',
        label: 'Rời khỏi nhóm',
        icon: 'fal fa-sign-out-alt',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogOutGroup(true);
        }
      }
    ];

    const renderButton = () => {
      if (groupRelationShip.requested && !groupRelationShip.member) {
        return (
          <ButtonOptions
            action={handleDeleteRequest}
            startIcon={
              <i style={{ fontSize: '15px' }} className="fas fa-user-clock"></i>
            }
            label="Hủy Yêu cầu"
            style={{
              '&:hover': {
                backgroundColor: '#caccd3'
              },
              width: '174px'
            }}
          />
        );
      } else if (groupRelationShip.member) {
        return (
          <>
            <ButtonOptions
              options={actionMember}
              endIcon={<ArrowDropDownIcon style={{ fontSize: '25px' }} />}
              startIcon={
                <i
                  style={{ fontSize: '15px' }}
                  className="fas fa-user-check"
                ></i>
              }
              label="Đã tham gia"
              style={{
                '&:hover': {
                  backgroundColor: 'button.inherit.hover'
                },
                backgroundColor: 'button.inherit.background',
                width: '174px',
                marginRight: '8px'
              }}
            />
          </>
        );
      } else if (!groupRelationShip.invited && type !== 'preview') {
        return (
          <ButtonOptions
            action={() => {
              if (memberQuestions.length) {
                setOpenQuestion(true);
              } else if (!memberQuestions.length) {
                handleRequestMember({});
              }
            }}
            startIcon={
              <i
                style={{ fontSize: '15px', color: 'white' }}
                className="fas fa-user-plus"
              ></i>
            }
            label="Tham gia nhóm"
            color={buttonColor.backgroundColor}
            style={{
              '&:hover': {
                backgroundColor: '#c4c6cd'
              },
              width: '174px'
            }}
            labelStyle={{ color: 'white' }}
          />
        );
      }
    };

    return (
      <>
        {renderButton()}

        {groupRelationShip.member && (
          <ButtonOptions
            action={() => setOpenDialogInvite(true)}
            startIcon={
              <i style={{ fontSize: '15px' }} className="fas fa-plus"></i>
            }
            label="Mời"
            style={{
              backgroundColor: buttonColor.backgroundColor,
              color: 'white',
              margin: 0,
              '&:hover': {
                backgroundColor: buttonColorHover.backgroundColor
              }
            }}
          />
        )}

        {openInvite && (
          <Invitation
            openInvite={openInvite}
            handleInvite={listUserChecked => handleInvite(listUserChecked)}
            handleCloseInvite={handleCloseInvite}
            entityType={'group'}
            entity={group}
          />
        )}

        {openQuestion && (
          <DialogQuestionGroup
            open={openQuestion}
            handleClose={() => setOpenQuestion(false)}
            action={data => handleRequestMember(data)}
          />
        )}
      </>
    );
  };

  // render list avatar members of group
  const renderListAvatarMemberGroup = () => {
    const listAvatar = listAvatarMember?.map((el: any, index) => (
      <PopupInformation
        object={el}
        onClick={() => {
          if (group?.member_count > 6 && index === 5) {
            setKeyTab({ id: 'member' });
          } else {
            history.push(`/user/${el.id}`);
          }
        }}
      >
        {(popupState, bindHover) => {
          return (
            <div
              {...bindHover(popupState)}
              style={{
                display: 'inline-block',
                position: 'relative'
              }}
            >
              <AvatarSocial
                type="feed"
                avatarObj={el?.avatar_media ?? meInfo?.avatar_static}
                style={{ height: 40, width: 40, marginLeft: -6 }}
                object={el}
              />

              {group?.member_count > 6 && index === 5 ? (
                <div
                  className={classes.iconAvatarMore}
                  onClick={() => setKeyTab({ id: 'member' })}
                >
                  <i
                    style={{ color: '#fff' }}
                    className="fa-light fa-ellipsis fa-lg"
                    onClick={() => setKeyTab({ id: 'member' })}
                  ></i>
                </div>
              ) : null}
            </div>
          );
        }}
      </PopupInformation>
    ));
    return listAvatar;
  };

  React.useEffect(() => {
    if (groupSelected.id) {
      dispatch(getMemberQuestionReq('get', groupSelected.id));
    }
  }, [groupSelected.id]);

  React.useEffect(() => {
    return () => {
      dispatch(resetMemberQuestion());
    };
  }, []);

  React.useEffect(() => {
    if (type === 'preview') {
      setlistAvatarMember([meInfo]);
    } else if (
      friendsGroup.friends.length &&
      adminsGroup.admins.length &&
      moderatorsGroup.moderators.length &&
      membersGroup.members.length
    ) {
      setlistAvatarMember(
        uniqBy(
          [
            ...friendsGroup.friends,
            ...adminsGroup.admins,
            ...moderatorsGroup.moderators,
            ...membersGroup.members
          ],
          'account.id'
        )
          .slice(0, 6)
          .map(el => el.account)
      );
    }
  }, [
    JSON.stringify(friendsGroup),
    JSON.stringify(membersGroup),
    JSON.stringify(adminsGroup),
    JSON.stringify(moderatorsGroup),
    JSON.stringify(meInfo),
    groupSelected.id
  ]);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 600) {
        setDisplayHeader(true);
      } else if (currentScrollY <= 600) {
        setDisplayHeader(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <Box
        className={classes.root}
        sx={{
          width: type === 'preview' ? '100%' : undefined
        }}
        style={bgColor}
        id="scroll-top"
      >
        {Object.keys(imageUpload).length && imageUpload?.id ? (
          <HeaderUploadBanner />
        ) : null}
        <Box sx={{ width: '100%', backgroundColor: 'background.primary' }}>
          <ProfileCardImage
            profile={
              type !== 'preview'
                ? group
                : {
                    banner: {
                      show_url: group?.cover_image?.show_url ?? user_banner
                    }
                  }
            }
            typeCheck={type}
            page={'group'}
            bgColor={bgColor}
            loadingCard={imageUpload?.loading ? true : false}
            disabled={group?.inactivate_reason}
          />
          <Box style={{ display: 'flex', justifyContent: 'space-around' }}>
            <Box
              className={classes.header_profile_detail}
              sx={{ width: '100%' }}
            >
              <Box
                className={classes.grid}
                style={{
                  flexDirection: useMatchMedia('(min-width:678px)', true)
                    ? 'row'
                    : 'column',
                  justifyContent: useMatchMedia(
                    groupRelationShip?.admin
                      ? '(min-width:800px)'
                      : '(min-width:800px)',
                    true
                  )
                    ? 'space-between'
                    : 'start'
                }}
              >
                <Box
                  className={classes.gridItem}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    paddingLeft: type === 'preview' ? '20px' : undefined
                  }}
                >
                  <Typography variant="h4" className={classes.nameGroup}>
                    {(group.title?.length === 0 || group.title === undefined) &&
                    type === 'preview'
                      ? 'Tên nhóm'
                      : group.title}
                  </Typography>
                  <div className={classes.divInformation}>
                    {renderTypeGroup(group.is_private)}
                  </div>
                  <div style={{ display: 'flex', marginLeft: '5px' }}>
                    {(groupRelationShip?.member || !groupSelected.is_private) &&
                      renderListAvatarMemberGroup()}
                  </div>
                </Box>

                <Box
                  style={{
                    display: 'flex',
                    flexDirection: 'column-reverse',
                    padding: '0 0 15px 20px'
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-start',
                      width: '100%',
                      paddingRight: type === 'preview' ? '20px' : undefined
                    }}
                  >
                    {renderButtonRelationshipGroup()}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        {groupRelationShip.invited &&
        !groupRelationShip.member &&
        !rejectInvite ? (
          <Box
            className={classes.boxInvited}
            style={{ flexDirection: matches ? 'column' : 'row' }}
          >
            <Box className={classes.itemFlex}>
              <Box
                className={classes.itemFlex}
                // style={{
                //   width: matches ? '100%' : '50%'
                // }}
              >
                <Avatar alt="" src={group.banner?.preview_url} />
              </Box>
              <Box
                sx={{
                  marginLeft: '10px'
                }}
              >
                <Typography className={classes.textTitleInvite}>
                  {group.title} đã gửi lời mời tham gia nhóm này
                </Typography>
                <Typography sx={{ fontSize: '14px' }}>
                  Lời mời sẽ hết hạn sau 28 ngày nữa.
                </Typography>
              </Box>
            </Box>

            <Box
              className={classes.itemFlex}
              // style={{
              //   justifyContent: matches ? 'center' : 'end',
              //   width: matches ? '100%' : '50%'
              // }}
            >
              <ButtonOptions
                action={() => {
                  handleRequestInvitation('approved');
                }}
                startIcon={
                  <i
                    style={{ fontSize: '15px', color: 'white' }}
                    className="fas fa-user-plus"
                  ></i>
                }
                label="Tham gia nhóm"
                color={buttonColor.backgroundColor}
                style={{
                  '&:hover': {
                    backgroundColor: '#7165e0'
                  }
                }}
                labelStyle={{ color: 'white', whiteSpace: 'nowrap' }}
              />
              <ButtonOptions
                action={() => {
                  handleRequestInvitation('rejected');
                }}
                startIcon={
                  <i
                    style={{ fontSize: '15px', color: '#050505' }}
                    className="fas fa-users-slash"
                  ></i>
                }
                label="Từ chối lời mời"
                color={'#ddd'}
                style={{
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.2)'
                  }
                }}
                labelStyle={{ color: '#050505', whiteSpace: 'nowrap' }}
              />
            </Box>
          </Box>
        ) : null}
      </Box>
      <Divider />
      {openDialogInvite && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          groupId={group.id}
          title={group.title}
        />
      )}
      {displayHeader && (
        <HeaderFixed
          type="group"
          renderOptions={
            <>
              {renderButtonRelationshipGroup()}
              {renderButtonAddNew()}
              {renderButtonSearchGroup()}
              {renderButtonOptionsGroup()}
            </>
          }
          style={{
            // marginRight: marginRight,
            width:
              // widthHeaderGroup ||
              !isMobile
                ? '100%'
                : groupRelationShip.admin
                ? isDesktopResolution
                  ? 'calc(100% - 360px)'
                  : '100%'
                : 'calc(100% - 50px)'
          }}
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
              !membersGroup.members.length &&
              adminsGroup.admins.length < 2 &&
              !moderatorsGroup.moderators.length &&
              !friendsGroup.friends.length
            ) {
              handleDeleteGroup();
            } else {
              handleOutGroup();
            }

            setIsLoading(true);
          }}
          alignText={'center'}
          labelButton={renderLabelButton()}
          loading={isLoading}
        />
      )}

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </>
  );
}
