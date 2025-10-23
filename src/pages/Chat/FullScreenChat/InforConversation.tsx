import { Box, CircularProgress, Grid, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import React, { useState, useCallback, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import { useHistory, useRouteMatch } from 'react-router-dom';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import {
  addMemberAdminGroupChat,
  changedRoleGroupConversation,
  findOrCreateInviteLink,
  getListFiles,
  getListFilesGroup,
  getListMemberGroupChat,
  handleToggleRoleChatGroup,
  hideConversation,
  removeMemberAdminGroupChat,
  removeMemberGroupChat,
  saveInfoGroupChat
} from 'src/apis/socialChat.apis';
import { resetListPopupChat } from 'src/store/action/socialChatAction';
import { buttonColor, scrollStyle } from 'src/constants/styles';
import { urlRocketChat } from 'src/util/config';
import Logo from 'src/assets/images/logoemsoDL.svg';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import ListButton from 'src/components/List/ListButton';
import MenuAction from 'src/components/Menu';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import TabSocial from 'src/components/Tabs/TabSocial';
import PreviewFile from 'src/pages/Chat/BoxChat/DetailMessage/PreviewFile';
import DialogMemberGroupChat from 'src/pages/Chat/BoxChat/DialogFunctionChat//DialogMemberChatGroup';
import DialogAddMemberGroupChat from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogAddMemberGroup';
import DialogBlockMember from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogBlockUser';
import DialogChangeNameGroupChat from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogChangeNameGroup';
import DialogChangedEmoticon from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogChangedEmoticon';
import DialogChangedNickNameMemberGr from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogChangedNickNameMemberGr';
import DialogChangedTopic from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogChangedTopic';
import DialogCreateInviteLink from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogCreateInviteLink';
import DialogDeleteConversation from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogDeleteConversation';
import DialogLeaveGroup from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogLeaveGroup';
import DialogSkipConversation from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogSkipConversation';
import DialogViewPinMessage from 'src/pages/Chat/BoxChat/DialogFunctionChat/DialogViewPinMessage';
import CustomizedSnackBars from 'src/components/Snackbar/SnackbarSocial';
import {
  fetchListAdmin,
  handleLinkToUserPage,
  handleSelectedChatUser,
  handleSettingNotification
} from 'src/pages/Chat/functionChat';
import { shouldExcludeLink } from 'src/pages/Chat/BoxChat/chatCommon';

const useStyles = makeStyles((theme: any) => ({
  root: {
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    borderTop: '1px solid rgba(0,0,0,0.10)',
    width: '100%',
    maxWidth: '360px',
    minWidth: '300px',
    margin: '0 auto',
    padding: '12px',
    overflow: 'hidden auto',
    backgroundColor: theme.palette.background.primary,
    ...scrollStyle
  },
  left: {
    width: 360,
    maxWidth: '360px'
  },
  wrapImage: {
    height: 112,
    width: 112,
    backgroundColor: '#E4E6EB',
    display: 'flex',
    alignItems: 'center',
    justifyContent: ' center',
    border: '1px solid rgba(0,0,0,0.1)',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  styleIcon_item: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 4px'
  },
  styleRelationshipAvatar: {
    position: 'relative'
  },
  styleTypography_item: {
    textAlign: 'center',
    fontSize: '18px !important',
    fontWeight: '500 !important'
  },
  styleBox_item: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    justifyContent: 'center',
    paddingTop: 10
  },
  styleBox: {
    display: 'flex',
    justifyContent: 'center',
    padding: '20px 0px 12px 0px'
  },

  styleRootMedia: {
    display: 'flex',
    justifyContent: 'start',
    marginTop: 10,
    alignItems: 'center'
  },
  styleTypography_item_1: {
    fontWeight: '500 !important',
    fontSize: '17px !important',
    marginLeft: '10px !important',
    textAlign: 'center'
  },
  styleTabSocial: { marginBottom: 20 }
}));
const styleIconRender = {
  color: '#1d1f23',
  fontSize: 20,
  margin: '0px 4px 0px 4px'
};
const imgGroup = {
  width: 53,
  height: 53,
  position: 'absolute',
  right: '-5px',
  bottom: '0px',
  top: '-15px',
  zIndex: 0
};
const imgUser = {
  width: '80px',
  height: '80px',
  margin: '3px 10px 0px 10px',
  borderRadius: '50%'
};
const styleIcon = {
  width: '30px',
  height: '30px',
  borderRadius: '15px',
  alignItems: 'center',
  backgroundColor: '#e4e6eb',
  right: '5px',
  margin: 0
};
const styleAvatar_item_1 = {
  width: 53,
  height: 53,
  zIndex: 1
};
const styleAccordionDetail = { padding: '3px' };
const styleIconArrow = { fontSize: 17, padding: '6px 10px 6px 10px' };

function InforConversation(props) {
  const {
    conversation,
    setOpenDialogSearchConversation,
    idSubRocket,
    setNoti,
    setOpenSnackbar
  } = props;
  const rocketId = useSelector((state: any) => state.meReducer.info).id || '';
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );
  const [mediaSelected, setMediaSelected] = React.useState<any>();
  const [openPreview, setOpenPreview] = React.useState(false);
  const [openDialogDelete, setOpenDialogDelete] = useState<any>(false);
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null
  );
  const [userSelected, setUserSelected] = React.useState<any>({});
  const classes = useStyles();
  const history = useHistory();
  const theme: any = useTheme();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [openDialogChangeNameGroup, setOpenDialogChangeNameGroup] =
    React.useState<boolean>(false);
  const [openDialogChangedNickName, setOpenDialogChangedNickName] =
    React.useState<boolean>(false);
  const [openDialogChangedTopic, setOpenDialogChangedTopic] =
    React.useState<boolean>(false);
  const [openDialogChangedEmoticon, setOpenDialogChangedEmoticon] =
    React.useState<boolean>(false);
  const [openDialogSkipMessage, setOpenDialogSkipMessage] =
    React.useState<boolean>(false);
  const [openDialogDeleteConversation, setOpenDialogDeleteConversation] =
    React.useState<boolean>(false);
  const [openDialogViewPinMessage, setOpenDialogViewPinMessage] =
    React.useState<boolean>(false);
  const [currentRole, setCurrentRole] = React.useState<'member' | 'admin'>(
    'member'
  );
  const [isToastMessage, setIsToastMessage] = React.useState<boolean>(false);
  const [titleToastMessage, setTitleToastMessage] = React.useState<string>('');
  const [anchorElMenu, setAnchorElMenu] =
    React.useState<HTMLButtonElement | null>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [keyTab, setKeyTab] = React.useState('image');
  const [hasMore, setHasMore] = React.useState(true);
  const [dataMedia, setDataMedia] = React.useState<any>([]);
  const [dataMediaGroup, setDataMediaGroup] = React.useState<any>([]);

  const [openInforMedia, setOpenInforMedia] = React.useState<any>(false);
  const [checkedSwitch, setCheckedSwitch] = React.useState<boolean>(true);
  const [toggleSwitchRoleChat, setToggleSwitchRoleChat] =
    React.useState<boolean>(false);
  const [listAdmin, setListAdmin] = React.useState<any>([]);
  const [listMember, setListMember] = React.useState<any>([]);
  const [openDialogMember, setOpenDialogMember] = React.useState<any>(false);
  const [openDialogAddMember, setOpenDialogAddMember] =
    React.useState<any>(false);
  const [openDialogInviteLink, setOpenDialogInviteLink] =
    React.useState<any>(false);
  const [openDialogBlockUser, setOpenDialogBlockUser] =
    React.useState<boolean>(false);
  const [openDialogLeaveGroup, setOpenDialogLeaveGroup] =
    React.useState<boolean>(false);
  const [inviteData, setInviteData] = React.useState<any>({});
  const [members, setMembers] = useState([]);
  const match: any = useRouteMatch();
  const dispatch = useDispatch();

  // All hooks must be called at the top level - no conditional calls
  const { getRootProps, getInputProps, open } = useDropzone({
    accept: 'image/*',
    maxFiles: 1,
    noClick: true,
    onDrop: (acceptedFiles: any) => {
      // handle update avatar
      handleSaveInfoGroupChat(acceptedFiles);
    }
  });

  const handleRemoveAdmin = React.useCallback(async (conversation, userSelected) => {
    const roomId = conversation.rid;
    const memberId = userSelected._id;

    if (roomId && memberId) {
      try {
        const response = await removeMemberAdminGroupChat(roomId, memberId);

        if (response.status === 200) {
          fetchListAdmin(conversation, setCurrentRole, setListAdmin, rocketId);
        }
      } catch (error) {
        setIsToastMessage(true);
        setTitleToastMessage(
          'Vui lòng chỉ định một chủ sở hữu mới trước khi loại bỏ chủ sở hữu hiện tại.'
        );
      }
    }
  }, [rocketId]);

  const handleAddAdmin = React.useCallback(async (conversation, userSelected) => {
    const roomId = conversation.rid;
    const memberId = userSelected._id;

    if (roomId && memberId) {
      try {
        const response = await addMemberAdminGroupChat(roomId, memberId);

        if (response.status === 200) {
          fetchListAdmin(conversation, setCurrentRole, setListAdmin, rocketId);
        }

        setOpenDialogDelete(false);
      } catch (error) {}
    }
  }, [rocketId]);

  const fetchListMember = React.useCallback(async () => {
    try {
      const count: number = 30;
      const offset: number = 0;
      const roomId: string = conversation.rid;

      let response;
      if (
        conversation.t === 'p' ||
        (conversation.t === 'c' &&
          conversation?.RoomsList?.length > 0 &&
          conversation?.RoomsList[0].description !== 'socialChat') ||
        !conversation?.RoomsList
      ) {
        response = await getListMemberGroupChat(count, offset, roomId);
      }
      if (response?.status === 200) {
        setMembers(response.data.members);
        let tempData: any = response.data.members.map((el: any) => ({
          status: el.status,
          username: el.username,
          _id: el._id,
          title: el.name,
          styleTitle: { fontWeight: '600' },
          styleButton: { backgroundColor: 'inherit' },
          styleAvatar_social: {
            width: '36px',
            height: '36px',
            marginRight: '5px',
            minWidth: '36px'
          },
          styleParentListButton: {
            position: 'absolute',
            right: '5px'
          },
          avatar_social: {
            show_url: `${urlRocketChat}/avatar/${el.username}`
          },
          button: {
            label: <i className="fa-solid fa-ellipsis"></i>,
            style: {
              width: '36px',
              height: '36px',
              minWidth: '36px',
              borderRadius: '50%'
            },
            inherit: true,
            action: e => {
              setUserSelected({
                username: el.username,
                _id: el._id,
                displayName: el.name
              });
              handleClick(e);
            }
          },
          action: () => {}
        }));
        setListMember(tempData);
      }
    } catch (error) {
      console.log('error', error);
    }
  }, [conversation.rid, conversation.t, conversation?.RoomsList]);

  const handleClosePreview = React.useCallback(() => {
    setOpenPreview(false);
  }, []);

  // All useEffect hooks must always be called
  useEffect(() => {
    if (conversation && conversation.t) {
      if (conversation.t === 'c') {
        setCheckedSwitch(false);
      } else {
        setCheckedSwitch(true);
      }
    }
  }, [conversation, conversation.t]);

  useEffect(() => {
    if (conversation && conversation?.RoomsList) {
      conversation.RoomsList[0].ro === true
        ? setToggleSwitchRoleChat(true)
        : setToggleSwitchRoleChat(false);
    }
  }, [conversation, conversation?.RoomsList, conversation?.RoomsList?.[0]?.ro]);

  useEffect(() => {
    if (conversation.t === 'p' || conversation.t === 'c') {
      fetchListMember();
    }
  }, [conversation?.type, conversation.rid, fetchListMember]);

  useEffect(() => {
    if (conversation.t === 'p' || conversation.t === 'c') {
      fetchListAdmin(conversation, setCurrentRole, setListAdmin, rocketId);
    }
  }, [conversation, rocketId]);

  useEffect(() => {
    funcLoad();
  }, [keyTab]);

  const listSwitch = [
    { id: 'adminAddNewMember', checked: checkedSwitch },
    { id: 'adminOnlyChat', checked: toggleSwitchRoleChat }
  ];

  const mainTopic = conversation.topic
    ? conversation?.topic?.colors
    : conversation?.RoomsList?.[0]?.topic?.colors || [
        buttonColor.backgroundColor,
        buttonColor.backgroundColor
      ];

  const listMenu = [
    { text: 'Ảnh', id: 'image', type: 'image' },
    { text: 'Video', id: 'video', type: 'video' },
    { text: 'File', id: 'file', type: 'file' },
    { text: 'Liên kết', id: 'link', type: 'link' }
  ];

  const handleChange = (event: React.ChangeEvent<{}>, newValue: number) => {
    let newKeyValue = listMenu[newValue].id;
    setKeyTab(newKeyValue);
  };

  const isAdmin = listAdmin.find((el: any) => el.u._id === meInfo.id);
  const isUserAdmin = listAdmin.find(
    (el: any) => el.u._id === userSelected?._id
  );

  const isMeInfo = meInfo.id === userSelected?._id;




  const handleHideConversation = async () => {
    const roomId = conversation.rid;

    try {
      const response = await hideConversation(roomId);
      if (response.status === 200) {
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGetMedia = async () => {
    try {
      let response = await getListFiles(conversation.rid, 25, 0, keyTab);
      if (response.status === 200) {
        if (response.data.files.length < 25) {
          setHasMore(false);
        } else setHasMore(true);
        console.log(response.data.files);
        setDataMedia(response.data.files);
      }
    } catch (error) {}
  };

  const handleGetMediaGroup = async () => {
    try {
      const response = await getListFilesGroup(
        conversation?.rid,
        25,
        0,
        keyTab
      );
      if (response.status === 200) {
        if (response.data.files.length < 25) {
          setHasMore(false);
        } else setHasMore(true);
        setDataMediaGroup(response.data.files);
      }
    } catch (error) {
      // console.log('[getMediaGr]', error)
    }
  };

  const funcLoad = async () => {
    conversation?.type !== 'group'
      ? await handleGetMedia()
      : await handleGetMediaGroup();
  };

  const handleCreateInviteLink = async () => {
    try {
      const rid = conversation?.rid;
      const response = await findOrCreateInviteLink({ rid });
      if (response.status === 200) {
        await setInviteData(response.data);
      }
    } catch (error) {}
  };

  const handleOpenDialogCreateInviteLink = () => {
    handleCreateInviteLink();
    setOpenDialogInviteLink(true);
  };
  function formatFileSize(bytes) {
    if (bytes < 1024) {
      return bytes + ' B';
    } else if (bytes < 1024 * 1024) {
      return (bytes / 1024).toFixed(2) + ' KB';
    } else if (bytes < 1024 * 1024 * 1024) {
      return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    } else {
      return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
    }
  }

  const convertFileToBase64 = file =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file); //path of the file
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleSaveInfoGroupChat = async files => {
    const base64 = await convertFileToBase64(files[0]);
    const form = {
      roomAvatar: base64
    };
    const response = await saveInfoGroupChat(conversation.rid, form);
    try {
      if (response.status === 200) {
      }
    } catch (error) {
      console.log('[changedAvatar]', error);
    }
  };

  const handleClick = (event: any) => {
    setAnchorElMenu(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorElMenu(null);
  };

  const handleDeleteMember = async () => {
    const roomId = conversation.rid;
    try {
      const response = await removeMemberGroupChat(roomId, userSelected._id);
      if (response.status === 200) {
        handleCloseMenu();
        fetchListMember();
      }
    } catch (error) {
      console.log('[ERROR]', error);
    }
  };

  const listMenuAction = [
    {
      key: 'chat',
      icon: 'fa-light fa-message-lines',
      label: 'Nhắn tin',
      action: () => {
        const existsPopup = listPopupChat.find(el =>
          el.conversation.rid.includes(userSelected.id)
        );
        if (!existsPopup) {
          handleSelectedChatUser(
            userSelected,
            match,
            history,
            dispatch,
            setIsToastMessage
          );
        }
        handleCloseMenu();
      },
      render: isMeInfo ? 'no' : 'yes'
    },
    {
      key: 'viewProfilePage',
      icon: 'fa-light fa-user',
      label: 'Xem trang cá nhân',
      action: () => {
        history.push(`/user/${userSelected?.username}`);
        dispatch(resetListPopupChat());
        handleCloseMenu();
      },
      render: 'yes'
    },
    {
      key: 'blockUser',
      icon: conversation.blocker
        ? 'fa-light fa-user'
        : 'fa-light fa-user-xmark',
      label: conversation.blocker ? 'Bỏ chặn' : 'Chặn',
      action: () => {
        // handleBlockRoom(conversation);
        setOpenDialogBlockUser(true);
      },
      render: !isMeInfo && 'yes'
    },
    !isUserAdmin
      ? {
          key: 'editAdminGroup',
          icon: 'fa-light fa-circle-star',
          label: 'Chỉ định làm quản trị viên',
          action: () => {
            setOpenDialogDelete(true);
          },
          render: isAdmin ? 'yes' : 'no'
        }
      : {
          key: 'editAdminGroup',
          icon: 'fa-light fa-user-minus',
          label: 'Xóa quản trị viên',
          action: () => {
            handleRemoveAdmin(conversation, userSelected);
          },
          render: isAdmin && !isMeInfo ? 'yes' : 'no'
        },
    {
      key: 'deleteMember',
      icon: 'fa-light fa-user-xmark',
      label: 'Xóa khỏi nhóm',
      action: () => {
        handleDeleteMember();
      },
      render: isAdmin && !isMeInfo ? 'yes' : 'no' ?? 'yes'
    }
  ];
  const buttonAdd = {
    title: 'Thêm người',
    styleTitle: { fontWeight: '600' },
    styleButton: { backgroundColor: 'inherit' },
    style: {
      backgroundColor: theme.palette.background.secondary,
      borderRadius: '50%'
    },
    icon: (
      <i
        style={{
          fontSize: 16
        }}
        className="fa-solid fa-plus"
      ></i>
    ),
    action: () => {
      setOpenDialogAddMember(true);
    }
  };

  const buttonCreateInviteLink = {
    title: 'Link tham gia nhóm',
    styleTitle: { fontWeight: '600' },
    styleButton: { backgroundColor: 'inherit' },
    style: {
      backgroundColor: theme.palette.background.secondary,
      borderRadius: '50%'
    },
    icon: (
      <i
        style={{
          fontSize: 16
        }}
        className="fa-solid fa-link"
      ></i>
    ),
    action: () => {
      handleOpenDialogCreateInviteLink();
    }
  };

  const nonDisplayButton = {
    styleButton: {
      display: 'none'
    }
  };

  const listMenuEvent = [
    {
      title: 'Thông tin về đoạn chat',
      id: 'infoMessage',
      styleTitle: { fontWeight: '600' },
      action: () => {},
      accordion: true,
      style: { height: 36, width: 36 },
      position: 'top',
      styleButton: { backgroundColor: 'inherit' },
      itemChildren: [
        {
          title: 'Xem tin nhắn đã ghim',
          id: 'pinMessage',
          styleTitle: { fontWeight: '400' },
          styleButton: { backgroundColor: 'inherit' },
          icon: (
            <i
              style={{
                fontSize: 20,
                color: mainTopic ? mainTopic[1] : buttonColor.backgroundColor
              }}
              className="fa-regular fa-thumbtack"
            ></i>
          ),
          action: () => {
            setOpenDialogViewPinMessage(true);
          }
        }
      ]
    },
    conversation && conversation.type !== 'chat_page'
      ? {
          title: 'Tùy chỉnh đoạn chat',
          id: 'customChat',
          styleTitle: { fontWeight: '600' },
          action: () => {},
          accordion: true,
          style: { height: 36, width: 36 },
          position: 'top',
          styleButton: { backgroundColor: 'inherit' },
          itemChildren: [
            !conversation?.blocker && !conversation?.blocked
              ? {
                  title: 'Đổi chủ đề',
                  id: 'changeTheme',
                  styleTitle: { fontWeight: '400' },
                  styleButton: { backgroundColor: 'inherit' },
                  icon: (
                    <i
                      style={{
                        fontSize: 20,
                        color: mainTopic
                          ? mainTopic[1]
                          : buttonColor.backgroundColor
                      }}
                      className="fa-solid fa-circle-o"
                    ></i>
                  ),
                  action: () => {
                    setOpenDialogChangedTopic(true);
                  }
                }
              : {
                  styleChildren: { display: 'none !important' }
                },

            ['p', 'c'].includes(conversation?.t)
              ? {
                  title: 'Thay đổi ảnh',
                  id: 'changePicture',
                  icon: (
                    <i
                      style={{
                        fontSize: 20,
                        color: mainTopic
                          ? mainTopic[1]
                          : buttonColor.backgroundColor
                      }}
                      className="fa-light fa-image"
                    ></i>
                  ),
                  styleTitle: { fontWeight: '400' },
                  styleButton: { backgroundColor: 'inherit' },
                  action: () => {
                    open();
                  }
                }
              : {
                  styleChildren: { display: 'none !important' }
                },

            !conversation?.blocker && !conversation?.blocked
              ? {
                  title: 'Thay đổi biểu tượng cảm xúc',
                  id: 'changeIconEmoticon',
                  styleTitle: { fontWeight: '400' },
                  styleButton: { backgroundColor: 'inherit' },
                  icon:
                    conversation &&
                    conversation.customFields &&
                    conversation.customFields.icon ? (
                      conversation.customFields.icon
                    ) : (
                      <i
                        style={{
                          fontSize: 20,
                          color: mainTopic
                            ? mainTopic[1]
                            : buttonColor.backgroundColor
                        }}
                        className="fa-solid fa-thumbs-up"
                      ></i>
                    ),
                  action: () => {
                    setOpenDialogChangedEmoticon(true);
                  }
                }
              : {
                  styleChildren: { display: 'none !important' }
                },
            // {
            //   title: 'Chỉnh sửa biệt danh',
            //   styleTitle: { fontWeight: '400' },
            //   styleButton: { backgroundColor: 'inherit' },
            //   icon: (
            //     <i
            //       style={{ fontSize: 20, color: mainTopic ? mainTopic : buttonColor.backgroundColor }}
            //       className="fa-light fa-a"
            //     ></i>
            //   ),
            //   action: () => {
            //     setOpenDialogChangedNickName(true);
            //   }
            // },
            {
              title: 'Tìm kiếm trong cuộc trò chuyện',
              id: 'searchMessage',
              styleTitle: { fontWeight: '400' },
              styleButton: { backgroundColor: 'inherit' },
              icon: (
                <i
                  style={{
                    fontSize: 20,
                    color: mainTopic
                      ? mainTopic[1]
                      : buttonColor.backgroundColor
                  }}
                  className="fa-light fa-magnifying-glass"
                ></i>
              ),
              action: () => {
                setOpenDialogSearchConversation(true);
              }
            },
            ['p', 'c'].includes(conversation?.t)
              ? {
                  title: 'Tên cuộc trò chuyện',
                  id: 'nameRoom',
                  styleTitle: { fontWeight: '400' },
                  icon: (
                    <i
                      style={{
                        fontSize: 20,
                        color: mainTopic
                          ? mainTopic[1]
                          : buttonColor.backgroundColor
                      }}
                      className="fa-light fa-pen"
                    ></i>
                  ),
                  styleButton: { backgroundColor: 'inherit' },
                  action: () => {
                    setOpenDialogChangeNameGroup(true);
                  },
                  render: isAdmin ? 'yes' : 'no'
                }
              : {
                  styleChildren: { display: 'none !important' }
                }
          ]
        }
      : {
          styleButton: { display: 'none !important' }
        },

    ['p', 'c'].includes(conversation?.t) && isAdmin
      ? {
          title: 'Tùy chọn nhóm',
          id: 'groupOption',
          styleTitle: { fontWeight: '600' },
          action: () => {},
          accordion: true,

          style: { height: 36, width: 36 },
          position: 'top',
          styleButton: { backgroundColor: 'inherit' },
          itemChildren: [
            {
              title: 'Chỉ quản trị viên thêm thành viên mới',
              id: 'adminAddNewMember',
              styleTitle: { fontWeight: '500', fontSize: '12px' },
              styleButton: { backgroundColor: 'inherit' },
              checkedSwitch: checkedSwitch,
              setCheckedSwitch: setCheckedSwitch,
              switch: true,
              action: () => {
                handleSetTypeGroup();
              }
            },
            {
              title: 'Chỉ quản trị viên có thể nhắn tin',
              id: 'adminOnlyChat',
              styleTitle: { fontWeight: '500', fontSize: '12px' },
              styleButton: { backgroundColor: 'inherit' },
              checkedSwitch: toggleSwitchRoleChat,
              setCheckedSwitch: setToggleSwitchRoleChat,
              switch: true,
              action: () => {
                handleSetRoleSendMessageGroup();
              }
            }
          ]
        }
      : {
          style: { display: 'none' }
        },
    {
      title: 'Thành viên trong đoạn chat',
      id: 'memberChat',
      styleTitle: { fontWeight: '600' },
      accordion: true,
      style: { height: 36, width: 36 },
      position:
        conversation.t === 'p' || conversation.t === 'c' ? 'top' : 'bottom',
      styleButton: { backgroundColor: 'inherit' },
      itemChildren:
        listMember && listMember.length > 5
          ? [
              ...listMember.slice(0, 5),
              {
                title: 'Xem tất cả',
                id: 'showAll',
                styleTitle: { fontWeight: '600' },
                styleButton: { backgroundColor: 'inherit' },
                style: {
                  backgroundColor: theme.palette.background.secondary,
                  borderRadius: '50%'
                },
                icon: (
                  <i
                    style={{
                      fontSize: 16
                    }}
                    className="fa-solid fa-user-group"
                  ></i>
                ),
                action: () => {
                  setOpenDialogMember(true);
                }
              },
              conversation.t === 'c' || isAdmin ? buttonAdd : nonDisplayButton,
              conversation.t === 'c' || isAdmin
                ? buttonCreateInviteLink
                : nonDisplayButton
            ]
          : listMember && listMember.length <= 5 && conversation.t === 'c'
          ? [...listMember, buttonAdd, buttonCreateInviteLink]
          : listMember && isAdmin
          ? [
              ...listMember,
              buttonAdd,
              conversation.t === 'c' ? buttonCreateInviteLink : null
            ]
          : [...listMember]
    },
    {
      title: 'File phương tiện, file và liên kết',
      id: 'fileOrLink',
      styleTitle: { fontWeight: '600' },
      action: () => {},
      accordion: true,
      style: { height: 36, width: 36 },
      styleButton: { backgroundColor: 'inherit' },
      position: 'top',
      itemChildren: [
        {
          title: 'File phương tiện',
          id: 'fileMedia',
          styleTitle: { fontWeight: '400' },
          styleButton: { backgroundColor: 'inherit' },
          icon: (
            <i
              style={{
                fontSize: 20,
                color: mainTopic ? mainTopic[1] : buttonColor.backgroundColor
              }}
              className="fa-light fa-photo-film"
            ></i>
          ),
          action: () => {
            setOpenInforMedia(true);
            setKeyTab('image');
          }
        },
        {
          title: 'File',
          id: 'file',
          styleTitle: { fontWeight: '400' },
          styleButton: { backgroundColor: 'inherit' },
          icon: (
            <i
              style={{
                fontSize: 20,
                color: mainTopic ? mainTopic[1] : buttonColor.backgroundColor
              }}
              className="fa-light fa-file-lines"
            ></i>
          ),
          action: () => {
            setOpenInforMedia(true);
            setKeyTab('file');
          }
        },

        {
          title: 'Liên kết',
          id: 'link',
          styleTitle: { fontWeight: '400' },
          styleButton: { backgroundColor: 'inherit' },
          icon: (
            <i
              style={{
                fontSize: 20,
                color: mainTopic ? mainTopic[1] : buttonColor.backgroundColor
              }}
              className="fa-light fa-link"
            ></i>
          ),
          action: () => {
            setOpenInforMedia(true);
            setKeyTab('link');
          }
        }
      ]
    },
    {
      title: 'Quyền riêng tư & hỗ trợ',
      id: 'privacy',
      styleTitle: { fontWeight: '600' },
      action: () => {},
      accordion: true,
      style: { height: 36, width: 36 },
      styleButton: { backgroundColor: 'inherit' },
      position: 'top',

      itemChildren: [
        {
          title: conversation?.disableNotifications
            ? 'Bật thông báo'
            : 'Tắt thông báo',
          id: 'noti',
          styleTitle: { fontWeight: '400' },
          styleButton: { backgroundColor: 'inherit' },
          icon: (
            <i
              style={{
                fontSize: 20,
                color: mainTopic ? mainTopic[1] : buttonColor.backgroundColor
              }}
              className={
                conversation?.disableNotifications
                  ? 'fa-solid fa-bell-slash'
                  : 'fa-solid fa-bell'
              }
            ></i>
          ),
          action: () => {
            handleSettingNotification(
              conversation,
              setIsToastMessage,
              rocketId
            );
          }
        },
        // {
        //   title: 'Bỏ qua tin nhắn',
        //   styleTitle: { fontWeight: '400' },
        //   styleButton: { backgroundColor: 'inherit' },
        //   icon: (
        //     <i
        //       style={{ fontSize: 20, color: mainTopic ? mainTopic : buttonColor.backgroundColor }}
        //       className="fa-light fa-message-xmark"
        //     ></i>
        //   ),
        //   action: () => {
        //     setOpenDialogSkipMessage(true);
        //   }
        // },

        conversation?.type !== 'group'
          ? conversation?.t === 'd' && conversation?.usersCount === 1
            ? ''
            : {
                title:
                  conversation.blocker ||
                  (conversation.t == 'cp' &&
                    (conversation.userBlock || conversation.pageBlock))
                    ? 'Bỏ chặn'
                    : 'Chặn',
                id: 'block',
                styleTitle: { fontWeight: '400' },
                styleButton: { backgroundColor: 'inherit' },
                icon: (
                  <i
                    style={{
                      fontSize: 20,
                      color: mainTopic
                        ? mainTopic[1]
                        : buttonColor.backgroundColor
                    }}
                    className={
                      conversation.blocker
                        ? 'fa-light fa-user'
                        : 'fa-light fa-user-xmark'
                    }
                  ></i>
                ),
                action: () => {
                  setOpenDialogBlockUser(true);
                }
              }
          : {
              title: 'Rời khỏi nhóm',
              id: 'outGroup',
              styleTitle: { fontWeight: '400' },
              styleButton: { backgroundColor: 'inherit' },
              icon: (
                <i
                  style={{
                    fontSize: 20,
                    color: mainTopic
                      ? mainTopic[1]
                      : buttonColor.backgroundColor
                  }}
                  className="fa-light fa-arrow-right-from-bracket"
                ></i>
              ),
              action: () => {
                setOpenDialogLeaveGroup(true);
              }
            },

        isAdmin
          ? {
              title: 'Xóa cuộc trò chuyện',
              id: 'removeChat',
              styleTitle: { fontWeight: '400' },
              styleButton: { backgroundColor: 'inherit' },
              icon: (
                <i
                  style={{
                    fontSize: 20,
                    color: mainTopic
                      ? mainTopic[1]
                      : buttonColor.backgroundColor
                  }}
                  className="fa-light fa-trash-can"
                ></i>
              ),
              action: () => {
                setOpenDialogDeleteConversation(true);
              }
            }
          : {
              styleButton: { display: 'none' }
            }

        // {
        //   title: 'Báo cáo',
        //   styleTitle: { fontWeight: '400' },
        //   styleButton: { backgroundColor: 'inherit' },
        //   icon: (
        //     <i
        //       style={{ fontSize: 20, color: mainTopic ? mainTopic : buttonColor.backgroundColor }}
        //       className="fa-light fa-triangle-exclamation"
        //     ></i>
        //   ),
        //   action: () => {}
        // }
      ]
    }
  ];

  const handleSetTypeGroup = async () => {
    try {
      const roomId = conversation?.rid;
      const roomType = conversation.t === 'p' ? 'c' : 'p';
      const response = await changedRoleGroupConversation(roomId, roomType);
      if (response.status === 200) {
      }
    } catch (error) {}
  };

  const handleSetRoleSendMessageGroup = async () => {
    try {
      const roomId = conversation.rid;
      const roleGroup =
        conversation?.RoomsList?.[0]?.ro === false ? true : false;
      const response = await handleToggleRoleChatGroup(roomId, roleGroup);
      if (response.status === 200) {
      }
    } catch (error) {}
  };

  const renderIcon = (nameIcon: any, action: any, textIcon: string) => {
    return (
      <div className={classes.styleIcon_item}>
        <IconButtonOptions
          icon={
            nameIcon ? (
              <i
                className={nameIcon}
                style={{
                  ...styleIconRender,
                  color: theme.palette.mode === 'light' ? '#050505' : '#fff'
                }}
              ></i>
            ) : (
              <SocialCutImage
                image={Logo}
                item={{
                  positionX: -2,
                  positionY: theme.palette.mode === 'dark' ? 3 : -33
                }}
                zoom={0.7}
                widthImage="49px"
                heightImage="67px"
                style={{
                  height: '67px !important',
                  width: '49px !important',
                  paddingLeft: '5px'
                }}
              />
            )
          }
          // src={Logo}
          style={{
            ...styleIcon,
            backgroundColor:
              theme.palette.mode === 'light' ? '#e4e6eb' : '#3a3b3c'
          }}
          action={() => {
            action();
          }}
        ></IconButtonOptions>
        <Typography>{textIcon}</Typography>
        <Box
          sx={{
            height: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            padding: 0
          }}
          {...getRootProps({ className: 'dropzone' })}
        >
          <input {...getInputProps()} id="files" name="files" />
        </Box>
      </div>
    );
  };
  const isRenderAvatarGroupChat = conversation?.avatarETag
    ? `${urlRocketChat}/avatar/room/${conversation?.rid}?etag=${conversation?.avatarETag}`
    : `${urlRocketChat}/avatar/room/${conversation?.rid}?etag=${conversation?.RoomsList?.[0]?.avatarETag}`;

  const renderNameLink = (data: any) => {
    if (data && data.length > 0) {
      const firstDataItem = data[0];

      if (
        firstDataItem?.meta &&
        typeof firstDataItem?.meta === 'object' &&
        Object.keys(firstDataItem?.meta).length > 0
      ) {
        return firstDataItem?.meta?.pageTitle;
      }

      if (
        firstDataItem?.parsedUrl &&
        typeof firstDataItem?.parsedUrl === 'object' &&
        Object.keys(firstDataItem?.parsedUrl).length > 0
      ) {
        return firstDataItem?.parsedUrl?.host;
      }

      return firstDataItem?.url;
    }
  };

  return (
    <div className={classes.root}>
      {!openInforMedia ? (
        <>
          <Box className={classes.styleBox}>
            {conversation.t === 'p' || conversation.t === 'c' ? (
              conversation?.RoomsList?.[0]?.avatarETag ? (
                <AvatarSocial
                  type="feed"
                  style={imgUser}
                  avatarObj={isRenderAvatarGroupChat}
                />
              ) : conversation &&
                conversation.uids &&
                conversation.uids.length === 1 ? (
                <AvatarSocial
                  type="feed"
                  style={imgUser}
                  avatarObj={isRenderAvatarGroupChat}
                />
              ) : (
                <Box sx={{ position: 'relative' }}>
                  <AvatarSocial
                    avatarObj={conversation.avatar_media?.avatar_top}
                    style={styleAvatar_item_1}
                    isAvatarGroupChat={'yes'}
                  />
                  <AvatarSocial
                    type="feed"
                    avatarObj={conversation.avatar_media?.avatar_bottom}
                    style={imgGroup}
                  />
                </Box>
              )
            ) : conversation?.type === 'user' || conversation.t === 'cp' ? (
              <AvatarSocial
                type="feed"
                style={imgUser}
                avatarObj={conversation?.avatar_media}
              />
            ) : (
              <AvatarSocial
                type="feed"
                style={imgUser}
                avatarObj={conversation?.avatar_media?.show_url}
              />
            )}
          </Box>
          <div>
            <Typography className={classes.styleTypography_item}>
              {conversation?.fname}
            </Typography>
          </div>
          <Box
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${
                ['p', 'c'].includes(conversation?.t) ||
                conversation?.usersCount > 1
                  ? 2
                  : 3
              }, 1fr)`,
              justifyContent: 'center',
              paddingTop: 20
            }}
          >
            {['p', 'c'].includes(conversation?.t) ||
            conversation?.usersCount > 1
              ? null
              : renderIcon(
                  null,
                  () => handleLinkToUserPage(conversation, history, match),
                  'Trang cá nhân'
                )}
            {renderIcon(
              conversation && conversation.disableNotifications
                ? 'fa-solid fa-bell-slash'
                : 'fa-solid fa-bell',
              () =>
                handleSettingNotification(
                  conversation,
                  setIsToastMessage,
                  rocketId
                ),
              conversation && conversation.disableNotifications
                ? 'Bật thông báo'
                : 'Tắt thông báo'
            )}
            {renderIcon(
              'fa-solid fa-magnifying-glass',
              () => setOpenDialogSearchConversation(true),
              'Tìm kiếm'
            )}
          </Box>
          <ListButton
            item={listMenuEvent.filter(el => el.position === 'top')}
            styleAccordionDetail={styleAccordionDetail}
            type="chatFullScreen"
            typeAction={'action'}
            listSwitch={listSwitch}
            // checkedSwitch={checkedSwitch}
          />
        </>
      ) : (
        <>
          <Box className={classes.styleRootMedia}>
            <IconButtonOptions
              icon={
                <i
                  className="fa-regular fa-arrow-left-long"
                  style={styleIconArrow}
                ></i>
              }
              style={{
                ...styleIcon,
                backgroundColor:
                  theme.palette.mode === 'dark' ? '#4B4B4B' : '#E4E6EB'
              }}
              // className={classes.styleIcon}
              action={() => {
                // action();

                setOpenInforMedia(false);
              }}
            ></IconButtonOptions>

            <Typography className={classes.styleTypography_item_1}>
              {'File phương tiện, file và liên kết'}
            </Typography>
          </Box>
          <Box className={classes.styleTabSocial}>
            <TabSocial
              value={['image', 'video', 'file', 'link'].findIndex(
                el => el === keyTab
              )}
              style={{
                borderBottom: `3px solid ${buttonColor.backgroundColor}`
              }}
              listTabs={listMenu?.map((el: any) => ({
                ...el,
                text: (
                  <Typography
                    style={
                      keyTab === el.id
                        ? {
                            fontSize: 15,
                            color: buttonColor.backgroundColor,
                            fontWeight: 500
                          }
                        : { fontSize: 15, color: '#65676B', fontWeight: 500 }
                    }
                  >
                    {el.text}
                  </Typography>
                )
              }))}
              handleChange={handleChange}
            />
          </Box>
          <div
            id="scrollableDiv"
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <InfiniteScroll
              dataLength={
                conversation?.type === 'user'
                  ? dataMedia.length
                  : dataMediaGroup.length
              }
              next={funcLoad}
              hasMore={hasMore}
              loader={
                (dataMedia.length === 0 ?? dataMediaGroup.length === 0) && (
                  <Box
                    sx={{
                      padding: '40px 0',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                  >
                    <CircularProgress />
                  </Box>
                )
              }
              style={{ overflow: 'hidden' }}
              scrollableTarget="scrollableDiv"
              scrollThreshold={0.8}
            >
              <Grid container spacing={1} sx={{ height: '100%' }}>
                {(['user', 'chat_page'].includes(conversation?.type)
                  ? dataMedia
                  : dataMediaGroup
                )
                ?.filter((el: any) => {
                  // Lọc bỏ các link từ domain không mong muốn khi đang ở tab "link"
                  if (keyTab === 'link' && el?.urls?.[0]?.url) {
                    return !shouldExcludeLink(el.urls[0].url);
                  }
                  return true;
                })
                ?.map((el: any, index) => {
                  return (
                    <Grid
                      key={index}
                      item
                      xs={12}
                      sm={keyTab === 'file' || keyTab === 'link' ? 12 : 4}
                    >
                      {keyTab === 'image' ? (
                        <Box
                          onClick={() => {
                            setMediaSelected(el);

                            setOpenPreview(true);
                          }}
                        >
                          <img
                            src={el.url}
                            alt=""
                            style={{
                              width: '100%',
                              height: '110px',
                              cursor: 'pointer',
                              objectFit: 'cover'
                            }}
                          />
                        </Box>
                      ) : keyTab === 'video' ? (
                        // <video
                        //   onClick={() => {
                        //     setMediaSelected(el);
                        //     setOpenPreview(true);
                        //   }}
                        //   style={{ width: '100%', objectFit: 'cover' }}
                        //   className={classes.wrapImage}
                        //   src={el?.url}
                        // />

                        <Box
                          onClick={() => {
                            setMediaSelected(el);
                            setOpenPreview(true);
                          }}
                          sx={{
                            backgroundColor: 'black',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative',
                            borderRadius: 2
                          }}
                          className={classes.wrapImage}
                        >
                          <PlayCircleOutlineIcon
                            sx={{
                              color: 'white',
                              fontSize: 48 // Adjust the size of the play icon
                            }}
                          />
                        </Box>
                      ) : keyTab === 'file' ? (
                        <Box>
                          <a
                            download
                            href={el?.url}
                            style={{
                              color: 'unset',
                              textDecoration: 'unset'
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Box
                                sx={{
                                  background:
                                    theme.palette.mode === 'dark'
                                      ? '#323436'
                                      : '#F7F8FA',
                                  padding: '14px',
                                  borderRadius: '8px'
                                }}
                              >
                                <i
                                  className="fa-solid fa-file-lines"
                                  style={{
                                    fontSize: '20px',
                                    width: '24px',
                                    height: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}
                                ></i>
                              </Box>
                              <Box
                                sx={{
                                  marginLeft: '12px'
                                }}
                              >
                                <Typography
                                  variant="subtitle1"
                                  sx={{ fontWeight: 500 }}
                                >
                                  {el?.name}
                                </Typography>

                                <Typography
                                  variant="caption"
                                  display="block"
                                  sx={{ fontWeight: 300 }}
                                >
                                  {formatFileSize(el?.size)}
                                </Typography>
                              </Box>
                            </Box>
                          </a>
                        </Box>
                      ) : keyTab === 'link' ? (
                        <Box>
                          <a
                            target="_blank"
                            href={el?.urls?.[0]?.url}
                            style={{
                              color: 'unset',
                              textDecoration: 'unset'
                            }}
                            rel="noreferrer"
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Box
                                sx={{
                                  background:
                                    theme.palette.mode === 'dark'
                                      ? '#323436'
                                      : '#F7F8FA',
                                  padding: '14px',
                                  borderRadius: '8px'
                                }}
                              >
                                <i
                                  className="fa-regular fa-link"
                                  style={{
                                    fontSize: '20px',
                                    width: '24px',
                                    height: '24px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                  }}
                                ></i>
                              </Box>
                              <Box
                                sx={{
                                  marginLeft: '12px'
                                }}
                              >
                                <Typography
                                  variant="subtitle2"
                                  sx={{ fontWeight: 500 }}
                                >
                                  {renderNameLink(el?.urls)}
                                </Typography>
                              </Box>
                            </Box>
                          </a>
                        </Box>
                      ) : null}
                    </Grid>
                  );
                })}
              </Grid>
            </InfiniteScroll>
          </div>
        </>
      )}
      {openPreview ? (
        <PreviewFile
          open={openPreview}
          handleClose={handleClosePreview}
          file={mediaSelected}
          type={keyTab}
          mainTopic={mainTopic}
          conversation={conversation}
          previewInforConversation={true}
        />
      ) : null}
      {openDialogMember ? (
        <DialogMemberGroupChat
          open={openDialogMember}
          setOpen={setOpenDialogMember}
          conversation={conversation}
          listMemberGrChat={listMember}
          handleChatNow={handleSelectedChatUser}
          handleRemoveAdmin={handleRemoveAdmin}
          handleAddAdmin={handleAddAdmin}
          userSelected={userSelected}
          listAdmin={listAdmin}
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
        />
      ) : null}
      {openDialogAddMember ? (
        <DialogAddMemberGroupChat
          open={openDialogAddMember}
          setOpen={setOpenDialogAddMember}
          conversation={conversation}
          fetchListMember={fetchListMember}
          members={members}
          setMembers={setMembers}
        />
      ) : null}
      {anchorElMenu && (
        <MenuAction
          anchorEl={anchorElMenu}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={listMenuAction.filter(el => el.render === 'yes')}
        />
      )}
      {openDialogChangeNameGroup ? (
        <DialogChangeNameGroupChat
          open={openDialogChangeNameGroup}
          setOpen={setOpenDialogChangeNameGroup}
          name={conversation.fname}
          conversation={conversation}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      ) : null}
      {openDialogChangedNickName ? (
        <DialogChangedNickNameMemberGr
          open={openDialogChangedNickName}
          setOpen={setOpenDialogChangedNickName}
          conversation={conversation}
          listMemberGrChat={listMember}
        />
      ) : null}
      {openDialogChangedTopic ? (
        <DialogChangedTopic
          open={openDialogChangedTopic}
          setOpen={setOpenDialogChangedTopic}
          conversation={conversation}
        />
      ) : null}
      {openDialogSkipMessage ? (
        <DialogSkipConversation
          open={openDialogSkipMessage}
          setOpen={setOpenDialogSkipMessage}
          handleHideConversation={handleHideConversation}
          conversation={conversation}
          setIsToastMessage={setIsToastMessage}
        />
      ) : null}
      {/* {anchorEl ? (
        <EmojiPopup anchorEl={anchorEl} handleCloseEmoji={handleCloseEmoji} />
      ) : null} */}
      {openDialogDeleteConversation ? (
        <DialogDeleteConversation
          open={openDialogDeleteConversation}
          setOpen={setOpenDialogDeleteConversation}
          // handleActionCleanHistory={handleActionCleanHistory}
          conversation={conversation}
        />
      ) : null}
      {openDialogBlockUser ? (
        <DialogBlockMember
          open={openDialogBlockUser}
          setOpen={setOpenDialogBlockUser}
          conversation={conversation}
          userSelected={userSelected}
          setIsToastMessage={setIsToastMessage}
          dispatch={dispatch}
        />
      ) : null}
      {openDialogChangedEmoticon ? (
        <DialogChangedEmoticon
          open={openDialogChangedEmoticon}
          setOpen={setOpenDialogChangedEmoticon}
          conversation={conversation}
        />
      ) : null}
      {openDialogLeaveGroup ? (
        <DialogLeaveGroup
          open={openDialogLeaveGroup}
          setOpen={setOpenDialogLeaveGroup}
          conversation={conversation}
          setIsToastMessage={setIsToastMessage}
          idSubRocket={idSubRocket}
          setTitleToastMessage={setTitleToastMessage}
          listAdmin={listAdmin}
        />
      ) : null}
      {openDialogViewPinMessage ? (
        <DialogViewPinMessage
          open={openDialogViewPinMessage}
          setOpen={setOpenDialogViewPinMessage}
          conversation={conversation}
        />
      ) : null}
      {openDialogInviteLink ? (
        <DialogCreateInviteLink
          open={openDialogInviteLink}
          setOpen={setOpenDialogInviteLink}
          conversation={conversation}
          inviteData={inviteData}
        />
      ) : null}

      {openDialogDelete && (
        <DialogConfirmDelete
          title="Thêm quản trị viên nhóm?"
          text={`Là quản trị viên nhóm.${userSelected?.displayName} có thể quyết định ai có thể tham gia và tuỳ chỉnh cuộc trò truyện này.`}
          open={openDialogDelete}
          handleClose={() => setOpenDialogDelete(false)}
          action={() => {
            handleAddAdmin(conversation, userSelected);
          }}
          labelButton="Chỉ định làm quản trị viên"
        />
      )}
      {isToastMessage && (
        <CustomizedSnackBars
          open={isToastMessage}
          setOpen={setIsToastMessage}
          message={
            titleToastMessage ||
            'Chúng tôi đã ghi nhận lỗi này. Vui lòng tải lại trang.'
          }
        />
      )}
    </div>
  );
}

export default React.memo(InforConversation);