import {
  Box,
  ClickAwayListener,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Popper,
  Skeleton,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import _ from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroller';
import { useDispatch, useSelector } from 'react-redux';
import {
  createInviteGroup,
  deleteGroupApi,
  deleteInvitationGroupApi,
  deleteMemberGroupApi,
  removeAccountGroupApi,
  removeGroupAdmin,
  searchGroupAccountApi
} from 'src/apis/socialGroup';
import people from 'src/assets/images/group/people.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirmation from 'src/components/Dialog/DialogConfirmDelete';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { handleTimeShow } from 'src/helpers/string';
import {
  deleteMemberSuccess,
  getGroupAccountReq,
  getRemoveAccountReq,
  groupInvitationReq,
  groupRelationShipReq
} from 'src/store/action/socialGroupAction';
import AccountRemove from './AccountRemove';
import { useHistory } from 'react-router-dom';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      wrapRoot: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center'
      },
      root: {
        width: '80%',
        padding: 10,
        borderRadius: 10,
        marginTop: 20,
        ...boxShadow
      },
      title: {
        fontSize: '17px !important',
        fontWeight: '500 !important',

        marginBottom: '10px !important'
      },

      paper: {
        position: 'absolute',
        width: 700,
        backgroundColor: theme.palette.background.paper,
        padding: theme.spacing(2, 4, 3)
      },

      icon: {
        opacity: '0.5'
      },
      coverText: {
        marginTop: '20px'
      },
      textTitle: {
        fontWeight: 'bold',
        opacity: '.7'
      },

      coverMembers: {
        margin: '0px 10px ',
        paddingTop: '10px',
        listStyleType: 'none'
      },
      cssOutlinedInput: {
        '&$cssFocused $notchedOutline': {
          borderColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
        },
        '& fieldset': {
          display: 'none'
        },
        '&:hover': {
          backgroundColor:
            theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
        },
        backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C',
        borderRadius: '30px !important',
        height: 35,
        padding: '7px !important',
        margin: 'auto'
      },
      notchedOutline: {
        border: `1px solid ${theme.palette.myBackgroundColor?.main} !important`
      },
      multilineColor: {
        fontSize: 13
      },
      textBlock: {
        fontSize: '15px !important',
        fontWeight: '500 !important'
      },
      textTimeJoin: {
        color: '#65676b',
        fontSize: '.875rem'
      }
    }),
  { index: 1 }
);

function Index(props) {
  const { refScroll } = props;
  const classes = useStyles();

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [selectedMember, setSelectedMember] = useState<any>();
  const [isLoading, setIsLoading] = useState<any>(false);
  const [openDialogActionMember, setOpenDialogActionMember] = useState({
    open: false,
    description: '',
    action: null,
    type: ''
  });
  const [accountsSearch, setAccountsSearch] = useState<any>([]);
  const [typeMemberRender, setTypeMemberRender] = useState<
    '' | 'Admin' | 'Friend' | 'Member' | 'invitation'
  >('');
  const [keyword, setKeyword] = useState<string>('');
  const group =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const membersGroup =
    useSelector((state: any) => state.groupReducer.membersGroup) ?? {};
  const adminsGroup =
    useSelector((state: any) => state.groupReducer.adminsGroup) ?? {};
  const friendsGroup =
    useSelector((state: any) => state.groupReducer.friendsGroup) ?? {};
  const moderatorsGroup =
    useSelector((state: any) => state.groupReducer.moderatorsGroup) ?? {};
  const listAccountRemove =
    useSelector((state: any) => state.groupReducer.accountsRemove) || [];
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const info = useSelector((state: any) => state.meReducer.info) || {};
  const invitationGroup =
    useSelector((state: any) => state.groupReducer.invitations) || {};
  const isLoadingMember = useSelector(
    (state: any) => state.groupReducer.isLoadingMember
  );
  const groupSelected = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const history = useHistory();
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (
      !adminsGroup.admins.length &&
      !membersGroup.members.length &&
      !friendsGroup.friends.length &&
      !moderatorsGroup.moderators.length &&
      group.id
    ) {
      funcLoad(adminsGroup.loaded, 'admin');
      funcLoad(friendsGroup.loaded, 'friend');
      funcLoad(membersGroup.loaded, 'member');
      funcLoad(membersGroup.loaded, 'moderator');
    }
    if (group.id && (groupRelationShip.admin || groupRelationShip.moderator)) {
      dispatch(getRemoveAccountReq(group.id));
      dispatch(groupInvitationReq(group.id, { role: 'admin' }));
      dispatch(groupInvitationReq(group.id, { role: 'moderator' }));
    }
  }, [group.id, groupRelationShip.admin, groupRelationShip.moderator]);

  useEffect(() => {
    if (keyword) {
      setIsLoading(true);
      debounceSearchGlobal(keyword);
    } else {
      setAccountsSearch([]);
      setIsLoading(false);
    }
  }, [keyword]);

  const getMemberGroup = useCallback(
    (id, params, type) => {
      dispatch(getGroupAccountReq(id, params, type));
    },
    [dispatch]
  );
  const checkRole = (member, index) => {
    const listAdmin = [...adminsGroup.admins, ...moderatorsGroup.moderators];
    const roleMember =
      listAdmin.find(item => item.account.id === member.id) ?? null;

    if (index === -1) {
      return 'me';
    } else if (member.status) {
      if (member.role === 'admin') {
        return 'pendingAdmin';
      } else {
        return 'pendingModerator';
      }
    } else if (member?.role || roleMember?.role) {
      return member.role ?? roleMember.role;
    } else {
      return 'member';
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
      (membersGroup.length ||
        moderatorsGroup.length ||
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
  // render list member group
  const renderMemberGroup = () => {
    const buttonViewAll = type => (
      <ButtonInherit
        fullWidth
        sx={{
          backgroundColor: '#e4e6eb',
          color: 'black',
          '&:hover': { backgroundColor: '#c8cad1' }
        }}
        action={() => {
          setTypeMemberRender(type);
        }}
        label="Xem tất cả"
      />
    );

    const renderEmptyListMember = title => (
      <div style={{ textAlign: 'center', padding: '40px 0' }}>
        <img
          src={people}
          alt="people"
          style={{ width: '112px', height: ' 112px' }}
        />
        <div className={classes.coverText}>
          <Typography className={classes.title}>
            {`Không có ${title ?? 'thành viên'} nào`}
          </Typography>
        </div>
      </div>
    );

    switch (typeMemberRender) {
      case '': {
        return (
          <>
            {/* render current user if joined group */}
            <Divider />
            {groupRelationShip.member && (
              <div className={classes.coverMembers}>
                {memberInfo({ account: info }, -1)}
                <Divider />
              </div>
            )}
            {/* render admins & moderators */}
            <div className={classes.coverMembers}>
              <Typography className={classes.textBlock}>
                Quản trị viên & người kiểm duyệt (
                {
                  [...adminsGroup?.admins, ...moderatorsGroup?.moderators]
                    ?.length
                }
                )
              </Typography>
              <List>
                {renderMember(
                  [
                    ...adminsGroup?.admins,
                    ...moderatorsGroup?.moderators
                  ].slice(0, 3)
                )}
              </List>
              {[...adminsGroup?.admins, ...moderatorsGroup?.moderators].length >
              3
                ? buttonViewAll('Admin')
                : null}
              <Divider />
            </div>
            {/* render admins & moderators invited*/}
            {groupRelationShip.admin && (
              <div className={classes.coverMembers}>
                <Typography className={classes.textBlock}>
                  Quản trị viên & người kiểm duyệt đã mời (
                  {
                    [
                      ...invitationGroup.invitationsAdmin,
                      ...invitationGroup.invitationsModerator
                    ].filter(el => el.status !== 'approved')?.length
                  }
                  )
                </Typography>
                <Typography style={{ fontSize: '12px', fontWeight: 400 }}>
                  Những người này đã được mời làm quản trị viên hoặc người kiểm
                  duyệt của nhóm nhưng họ chưa chấp nhận.
                </Typography>
                <List>
                  {renderMember(
                    [
                      ...invitationGroup.invitationsAdmin,
                      ...invitationGroup.invitationsModerator
                    ]
                      .map(el => {
                        const inviter = el.account;
                        const invitee = el.target_account;
                        return {
                          account: invitee,
                          inviter: inviter,
                          created_at: el.created_at,
                          role: el.role,
                          id: el.id,
                          status: el.status
                        };
                      })
                      .filter(el => el.status !== 'approved')
                      .slice(0, 3)
                  )}
                </List>
                {[
                  ...invitationGroup.invitationsAdmin,
                  ...invitationGroup.invitationsModerator
                ].filter(el => el.status !== 'approved').length > 3
                  ? buttonViewAll('invitation')
                  : null}
                <Divider />
              </div>
            )}
            {/* render friends */}
            <div className={classes.coverMembers}>
              <Typography className={classes.textBlock}>
                Bạn bè ({friendsGroup.friends.length})
              </Typography>
              {friendsGroup.friends.length > 0 ? (
                <List>{renderMember(friendsGroup.friends?.slice(0, 3))}</List>
              ) : (
                renderEmptyListMember('Bạn bè')
              )}
              {friendsGroup.friends.length > 3 ? buttonViewAll('Friend') : null}
              <Divider />
            </div>
            {/* render remain member */}
            <div className={classes.coverMembers}>
              <Typography className={classes.textBlock}>
                Thành viên ({membersGroup.members.length})
              </Typography>
              {membersGroup.members.length > 0 ? (
                <List>{renderMember(membersGroup.members.slice(0, 3))}</List>
              ) : (
                renderEmptyListMember('Thành viên')
              )}
              {membersGroup.members.length > 3 ? buttonViewAll('Member') : null}
            </div>
          </>
        );
      }

      case 'Admin': {
        return (
          <div className={classes.coverMembers}>
            <Typography className={classes.textBlock}>
              Quản trị viên & người kiểm duyệt (
              {[...adminsGroup?.admins, ...moderatorsGroup?.moderators].length})
            </Typography>

            <InfiniteScroll
              initialLoad={false}
              pageStart={0}
              loadMore={() => {
                funcLoad(adminsGroup.loadAdmin, ['admin', 'moderator']);
              }}
              hasMore={adminsGroup.loadAdmin}
              threshold={50}
              useWindow={false}
              getScrollParent={() => refScroll.current}
            >
              <List>
                {adminsGroup.admins.length && moderatorsGroup.moderators.length
                  ? renderMember([
                      ...adminsGroup.admins,
                      ...moderatorsGroup.moderators
                    ])
                  : null}
              </List>
            </InfiniteScroll>
          </div>
        );
      }

      case 'Friend': {
        return (
          <div className={classes.coverMembers}>
            <Typography className={classes.textBlock}>
              Bạn bè ({friendsGroup.friends.length})
            </Typography>

            <InfiniteScroll
              initialLoad={false}
              pageStart={0}
              loadMore={() => {
                funcLoad(friendsGroup.loaded, 'friend');
              }}
              hasMore={friendsGroup.loaded}
              threshold={50}
              useWindow={false}
              getScrollParent={() => refScroll.current}
            >
              <List>{renderMember(friendsGroup.friends)}</List>
            </InfiniteScroll>
          </div>
        );
      }

      case 'Member': {
        return (
          <div className={classes.coverMembers}>
            <Typography className={classes.textBlock}>
              Thành viên ({membersGroup.members.length})
            </Typography>

            <InfiniteScroll
              initialLoad={false}
              pageStart={0}
              loadMore={() => {
                funcLoad(membersGroup.loaded, 'member');
              }}
              hasMore={membersGroup.loaded}
              threshold={50}
              useWindow={false}
              getScrollParent={() => refScroll.current}
            >
              <List>{renderMember(membersGroup.members)}</List>
            </InfiniteScroll>
          </div>
        );
      }

      case 'invitation': {
        return (
          <div className={classes.coverMembers}>
            <Typography className={classes.textBlock}>
              Quản trị viên & người kiểm duyệt đã mời (
              {
                [
                  ...invitationGroup.invitationsAdmin,
                  ...invitationGroup.invitationsModerator
                ]?.filter(el => el.status !== 'approved')?.length
              }
              )
            </Typography>

            <InfiniteScroll
              initialLoad={false}
              pageStart={0}
              loadMore={() => {
                // funcLoad(invitationGroup?.loaded, 'invitation');
              }}
              hasMore={invitationGroup?.loaded}
              threshold={50}
              useWindow={false}
              getScrollParent={() => refScroll.current}
            >
              <List>
                {renderMember(
                  [
                    ...invitationGroup.invitationsAdmin,
                    ...invitationGroup.invitationsModerator
                  ]
                    ?.filter(el => el.status !== 'approved')
                    .map(el => {
                      const inviter = el.account;
                      const invitee = el.target_account;
                      return {
                        account: invitee,
                        inviter: inviter,
                        created_at: el.created_at,
                        role: el.role,
                        id: el.id,
                        status: el.status
                      };
                    })
                )}
              </List>
            </InfiniteScroll>
          </div>
        );
      }
    }
  };

  // map to render info member
  const renderMember = members => {
    if (members?.length > 0) {
      return members.map((member: any, index: number) =>
        memberInfo(member, index)
      );
    }
  };

  // render info member
  const memberInfo = (member, index) => {
    const renderRoleMember = role => {
      switch (role) {
        case 'admin':
        case 'moderator': {
          return (
            <>
              <Typography
                sx={{
                  color: buttonColor.backgroundColor,
                  backgroundColor: 'background.secondary',
                  padding: '1px 5px',
                  borderRadius: '5px',
                  fontSize: '12px'
                }}
              >
                {role === 'admin' ? 'Quản trị viên' : 'Người kiểm duyệt'}
              </Typography>
              &nbsp;
            </>
          );
        }

        default:
          return;
      }
    };

    const renderDescriptionMember = member => {
      if (member.status && member.inviter?.display_name && member.created_at) {
        return `Được ${member.inviter.display_name} mời làm ${
          member.role === 'admin' ? 'Quản trị viên' : 'Người kiểm duyệt'
        }`;
      } else if (member.updated_at && member.added_by?.display_name) {
        return `Được ${member.added_by.display_name} mời vào ${handleTimeShow(
          member.updated_at
        )}`;
      } else if (member.created_at) {
        return `Đã tham gia nhóm vào ${handleTimeShow(member.created_at)}`;
      } else {
        return;
      }
    };

    return (
      <>
        <ListItem key={member.account?.id}>
          <ListItemAvatar>
            <AvatarSocial
              type="feed"
              avatarObj={member.account?.avatar_media}
              style={{ width: 60, height: 60, marginRight: '15px' }}
              userId={member?.account?.id}
              isPopup
              object={member?.account}
            />
          </ListItemAvatar>
          <ListItemText
            primary={
              <>
                <NameSocial
                  isPopup
                  name={member.account?.display_name}
                  object={member?.account}
                />
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  {/* <div> */}
                  {member.role &&
                    !member.status &&
                    renderRoleMember(member.role)}
                  {/* </div> */}
                  <Typography className={classes.textTimeJoin}>
                    {renderDescriptionMember(member)}
                  </Typography>
                </div>
              </>
            }
          />
          {groupRelationShip.admin && (
            <ListItemSecondaryAction>
              <IconButton
                edge="end"
                size="small"
                aria-describedby={member?.uuid}
                onClick={e => {
                  handleOpenPopover(e, member, checkRole(member, index));
                }}
              >
                <i className="fa-regular fa-ellipsis"></i>
              </IconButton>
            </ListItemSecondaryAction>
          )}
        </ListItem>
      </>
    );
  };

  // render popup action member
  const renderPopupActionMember = () => {
    const inviteeList = [
      ...invitationGroup.invitationsAdmin,
      ...invitationGroup.invitationsModerator
    ];

    const inviteeIndex = inviteeList?.findIndex(
      user => user.target_account.id === selectedMember.member.id
    );

    const listActions = {
      me: [
        {
          label: 'Rời khỏi nhóm ',
          action: () => {
            setIsLoading(true);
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
          },
          descriptionDialog: 'Bạn chắc chắn muốn rời khỏi nhóm chứ ?',
          isShow: 'display',
          type: 'out_group'
        }
      ],
      member: [
        {
          label: 'Thêm làm Quản trị viên',
          action: () => {
            handleSendInvite('admin');
            setIsLoading(true);
          },
          descriptionDialog: `Mời ${selectedMember?.member?.display_name} làm quản trị viên ? Nếu ${selectedMember?.member?.display_name} chấp nhận lời mời, anh ấy sẽ có thể thêm hoặc xóa quản trị viên và người kiểm duyệt, chỉnh sửa cài đặt nhóm cũng như làm nhiều việc khác.`,
          isShow: inviteeIndex,
          type: 'add_admin'
        },
        {
          label: 'Thêm làm Người kiểm duyệt',
          action: () => {
            handleSendInvite('moderator');
            setIsLoading(true);
          },
          descriptionDialog: `Mời ${selectedMember?.member?.display_name} làm người kiểm duyệt ? Nếu ${selectedMember?.member?.display_name} chấp nhận lời mời, anh ấy sẽ có thể phê duyệt hoặc từ chối yêu cầu làm thành viên, gỡ bài viết và bình luận, xóa thành viên khỏi nhóm cũng như làm nhiều việc khác.`,
          isShow: inviteeIndex,
          type: 'add_moderator'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {
            handleDeleteMember('member');
            setIsLoading(true);
          },
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          isShow: 'display',
          type: 'delete_group'
        }
      ],
      admin: [
        {
          label: 'Gỡ vai trò Quản trị viên',
          action: () => {
            handleRemoveAdmin('removeAdmin');
            setIsLoading(true);
          },
          descriptionDialog: `Bạn sắp gỡ vai trò quản trị viên nhóm của ${selectedMember?.member?.display_name} trong ${group?.title}.`,
          isShow: 'display'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {
            handleDeleteMember(null);
            setIsLoading(true);
          },
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          isShow: 'display',
          type: 'remove_admin'
        }
      ],
      moderator: [
        {
          label: 'Thêm làm Quản trị viên',
          action: () => {
            handleSendInvite('admin');
            setIsLoading(true);
          },
          descriptionDialog: `Mời ${selectedMember?.member?.display_name} làm quản trị viên ? Nếu ${selectedMember?.member?.display_name} chấp nhận lời mời, anh ấy sẽ có thể thêm hoặc xóa quản trị viên và người kiểm duyệt, chỉnh sửa cài đặt nhóm cũng như làm nhiều việc khác.`,
          isShow: inviteeIndex,
          type: 'add_admin'
        },
        {
          label: 'Gỡ vai trò Người kiểm duyệt',
          action: () => {
            handleRemoveAdmin('removeModerator');
            setIsLoading(true);
          },
          descriptionDialog: `Bạn sắp gỡ vai trò người kiểm duyệt nhóm của ${selectedMember?.member?.display_name} trong ${group?.title}.`,
          isShow: 'display',
          type: 'remove_admin'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {
            handleDeleteMember(null);
            setIsLoading(true);
          },
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          isShow: 'display',
          type: 'delete_group'
        }
      ],
      pendingAdmin: [
        {
          label: 'Hủy lời mời làm Quản trị viên',
          action: () => {
            handleCancelInvite('admin');
            setIsLoading(true);
          },
          descriptionDialog: `${selectedMember?.member?.display_name} sẽ không được mời làm Quản trị viên trong nhóm nữa.`,
          isShow: 'display',
          type: 'destroy_invite'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {
            handleDeleteMember(null);
            setIsLoading(true);
          },
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          isShow: 'display',
          type: 'delete_group'
        }
      ],
      pendingModerator: [
        {
          label: 'Hủy lời mời làm Người kiểm duyệt',
          action: () => {
            handleCancelInvite('moderator');
            setIsLoading(true);
          },
          descriptionDialog: `${selectedMember?.member?.display_name} sẽ không được mời làm Người kiểm duyệt trong nhóm nữa.`,
          isShow: 'display',
          type: 'destroy_invite'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {
            handleDeleteMember(null);
            setIsLoading(true);
          },
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          isShow: 'display',
          type: 'delete_group'
        }
      ],
      experts: [
        {
          label: 'Thêm làm Quản trị viên',
          action: () => {},
          descriptionDialog: `Mời ${selectedMember?.member?.display_name} làm quản trị viên ? Nếu ${selectedMember?.member?.display_name} chấp nhận lời mời, anh ấy sẽ có thể thêm hoặc xóa quản trị viên và người kiểm duyệt, chỉnh sửa cài đặt nhóm cũng như làm nhiều việc khác.`,
          type: 'add_admin'
        },
        {
          label: 'Thêm Người kiểm duyệt',
          action: () => {},
          descriptionDialog: `Mời ${selectedMember?.member?.display_name} làm người kiểm duyệt ? Nếu ${selectedMember?.member?.display_name} chấp nhận lời mời, anh ấy sẽ có thể thêm hoặc xóa quản trị viên và người kiểm duyệt, chỉnh sửa cài đặt nhóm cũng như làm nhiều việc khác.`,

          type: 'add_morderator'
        },
        {
          label: 'Xóa Chuyên gia',
          action: () => {},
          descriptionDialog: `Bạn sắp gỡ vai trò chuyên gia nhóm của ${selectedMember?.member?.display_name} trong ${group?.title}.`,

          type: 'delete'
        },
        {
          label: 'Xoá khỏi nhóm',
          action: () => {},
          descriptionDialog: `Bạn chắc chắn muốn xóa ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          type: 'delete_group'
        },
        {
          label: 'Chặn khỏi nhóm',
          action: () => {},
          descriptionDialog: `Bạn chắc chắn muốn chặn ${selectedMember?.member?.display_name} khỏi nhóm chứ ?`,
          type: 'block_group'
        }
      ]
    };

    const renderActions = () => {
      const actions = listActions[selectedMember?.memberRole]
        .filter(item => item.isShow < 0 || item.isShow === 'display')
        ?.map((el: any, index) => (
          <ListItem
            key={index}
            onClick={() => {
              handleOpenDialogActionMember(
                el.descriptionDialog,
                el.action,
                el.type
              );
            }}
            sx={{ padding: '0px' }}
          >
            <ListItemButton>
              <ListItemText
                primary={
                  <Typography
                    style={{
                      fontSize: 15,
                      fontWeight: 500
                    }}
                  >
                    {el.label}
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        ));
      return actions;
    };

    return (
      <List sx={{ padding: 0 }} aria-label="main mailbox folders">
        {renderActions()}
      </List>
    );
  };

  const handleOpenPopover = (
    event: React.MouseEvent<HTMLButtonElement>,
    member: any,
    memberRole
  ) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
    if (member.account.id === info?.id) {
      setSelectedMember({
        member: member.account,
        memberRole: 'me',
        invitationId: member.id
      });
    } else {
      setSelectedMember({
        member: member.account,
        memberRole,
        invitationId: member.id
      });
    }
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  const handleOpenDialogActionMember = (description, action, type) => {
    setOpenDialogActionMember({
      open: true,
      description,
      action,
      type
    });
    handleClosePopover();
  };

  // add account to list remove account of group
  const handleDeleteMember = async (typeUser: string | null) => {
    if (!selectedMember?.member?.id || !group?.id) {
      return;
    }

    const response = await removeAccountGroupApi(group.id, {
      account_id: selectedMember.member.id
    });

    if (response.status === 200) {
      if (typeUser === 'member') {
        dispatch(deleteMemberSuccess(selectedMember.member.id));
      }
      dispatch(getRemoveAccountReq(group.id));
      setOpenDialogActionMember({
        open: false,
        description: '',
        action: null,
        type: ''
      });
      setIsLoading(false);
    }
  };

  // funcload infinityScroll list member
  const funcLoad = (loaded: boolean, type) => {
    let params = {
      max_id:
        type === 'admin' || type === 'moderator'
          ? adminsGroup.admins[adminsGroup.admins.length - 1]?.id
          : type === 'friend'
          ? friendsGroup.friends[friendsGroup.friends.length - 1]?.id
          : type === 'moderator'
          ? moderatorsGroup.moderators[moderatorsGroup.moderators.length - 1]
              ?.id
          : membersGroup.members[membersGroup.members.length - 1]?.id,
      role: type
    } as any;

    if (type === 'friend') {
      params.role = 'member';
      params.include_friend = true;
    } else if (type === 'member') {
      params.exclude_friend = true;
    }

    if (loaded) {
      getMemberGroup(
        group.id,
        {
          ...params
        },
        type
      );
    }
  };

  // debounce search member
  const debounceSearchGlobal = useCallback(
    _.debounce(async function (q) {
      let response = await searchGroupAccountApi(group.id, {
        q
      });
      if (response.status === 200) {
        setAccountsSearch(response.data);
        setIsLoading(false);
      }
    }, 500),
    []
  );
  const handleSendInvite = async role => {
    try {
      const listIdInviteChoose = [selectedMember?.member?.id];
      let res = await createInviteGroup(group.id, {
        target_account_ids: listIdInviteChoose,
        role
      });

      if (res.status === 200) {
        dispatch(groupInvitationReq(group.id, { role }));
        setOpenDialogActionMember({
          open: false,
          description: '',
          action: null,
          type: ''
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.log('error send invitation', error);
    }
  };

  const handleCancelInvite = async role => {
    try {
      if (selectedMember.invitationId) {
        let res = await deleteInvitationGroupApi(
          group.id,
          selectedMember.invitationId
        );

        if (res.status === 200) {
          dispatch(groupInvitationReq(group.id, { role }));
          setOpenDialogActionMember({
            open: false,
            description: '',
            action: null,
            type: ''
          });
          setIsLoading(false);
        }
      }
    } catch (error) {
      console.log('error delete invitation', error);
    }
  };

  const handleOutGroup = async () => {
    try {
      let response = await deleteMemberGroupApi(group?.id);
      if (response.status === 200) {
        dispatch(groupRelationShipReq([response.data]));
        setAnchorEl(null);
        setIsLoading(false);
        setOpenDialogActionMember({
          open: false,
          description: '',
          action: null,
          type: ''
        });
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setNoti({
        code: err.response.status,
        message: 'Có lỗi xảy ra trong quá trình gửi.Vui lòng thử lại sau!'
      });
    }
  };

  const handleDeleteGroup = async () => {
    try {
      let response = await deleteGroupApi(groupSelected.id);
      if (response.status === 200) {
        setIsLoading(false);
        setOpenDialogActionMember({
          open: false,
          description: '',
          action: null,
          type: ''
        });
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

  const handleRemoveAdmin = async (type: 'removeAdmin' | 'removeModerator') => {
    try {
      let response = await removeGroupAdmin(
        group?.id,
        selectedMember?.member?.id
      );

      if (response.status === 200) {
        dispatch(getGroupAccountReq(group?.id, '', type));
        setOpenDialogActionMember({
          open: false,
          description: '',
          action: null,
          type: ''
        });
        setIsLoading(false);
      }
    } catch (error) {
      console.log('🚀 ~ handleRemoveAdmin ~ error:', error);
    }
  };
  const changeKeyword = e => {
    setKeyword(e.target.value);
    setIsLoading(true);
  };

  const renderMemberSearch = () => {
    if (!keyword) {
      return <>{renderMemberGroup()}</>;
    } else if (isLoading) {
      return (
        <Box
          sx={{
            backgroundColor: 'background.primary',
            width: '100%',

            borderRadius: 10,
            marginTop: '10px'
          }}
        >
          {Array.from(new Array(3)).map((item: any, index) => (
            <Box
              key={index + ' '}
              sx={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                padding: '10px 0'
              }}
            >
              <Box>
                <Skeleton
                  variant="text"
                  sx={{ width: '600px', height: '25px' }}
                />
                <Skeleton
                  variant="text"
                  sx={{ width: '400px', height: '25px' }}
                />
              </Box>
            </Box>
          ))}
        </Box>
      );
    } else if (accountsSearch.length) {
      return (
        <div className={classes.coverMembers}>
          <Typography variant="body1" display="inline">
            Kết quả tìm kiếm
          </Typography>
          <Typography variant="body1" display="inline">
            ({accountsSearch.length})
          </Typography>

          <List>
            {renderMember(
              accountsSearch.map(el => {
                el.created_at = undefined;
                return (el.account = el);
              })
            )}
          </List>
        </div>
      );
    } else {
      return (
        <Typography variant="body1" display="inline">
          Không có kết quả cho "{keyword}"
        </Typography>
      );
    }
  };

  return (
    <>
      {openPopper && (
        <ClickAwayListener onClickAway={() => setOpenPopper(false)}>
          <Popper
            id="simple_menu"
            anchorEl={anchorEl}
            open={openPopper}
            placement="bottom-end"
            disablePortal
            style={{
              padding: '5px 0px',
              zIndex: 1001
            }}
          >
            <Paper>{renderPopupActionMember()}</Paper>
          </Popper>
        </ClickAwayListener>
      )}
      <div className={classes.wrapRoot}>
        {isLoadingMember ? (
          <Box
            className={classes.root}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            {Array.from(new Array(3)).map((item: any, index) => (
              <Box
                key={index + ' '}
                sx={{
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'center',
                  padding: '10px 0'
                }}
              >
                <Skeleton variant="circular" width={40} height={40} />
                <Box>
                  <Skeleton
                    variant="text"
                    sx={{ width: '400px', height: '25px' }}
                  />
                  <Skeleton
                    variant="text"
                    sx={{ width: '300px', height: '25px' }}
                  />
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <>
            <Box
              className={classes.root}
              sx={{ backgroundColor: 'background.primary' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  width: '100%'
                }}
              >
                <Typography className={classes.title}>Thành viên</Typography>
                {typeMemberRender !== '' && (
                  <ButtonInherit
                    label={<i className="fas fa-arrow-left"></i>}
                    style={{ height: '30px' }}
                    action={() => setTypeMemberRender('')}
                  />
                )}
              </div>
              <Divider />

              {typeMemberRender === '' && (
                <div style={{ margin: '10px 10px 20px 10px' }}>
                  <TextField
                    size="small"
                    fullWidth
                    variant="outlined"
                    placeholder="Tìm kiếm thành viên"
                    InputLabelProps={{ shrink: false }}
                    InputProps={{
                      startAdornment: (
                        <i
                          style={{ marginRight: 5, padding: 5 }}
                          className="fas fa-search"
                        ></i>
                      ),
                      classes: {
                        root: classes.cssOutlinedInput,
                        notchedOutline: classes.notchedOutline
                      },
                      className: classes.multilineColor
                    }}
                    onChange={e => changeKeyword(e)}
                  />
                </div>
              )}
              {renderMemberSearch()}
            </Box>

            {listAccountRemove.length ? <AccountRemove /> : null}
          </>
        )}
      </div>
      {openDialogActionMember.open && (
        <DialogConfirmation
          title={
            openDialogActionMember.type === 'out_group' ? (
              renderTextConfirm()
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  marginBottom: 10
                }}
              >
                <AvatarSocial
                  type="feed"
                  avatarObj={selectedMember?.member?.avatar_media}
                  style={{ width: 50, height: 50 }}
                  userId={selectedMember?.member?.id}
                  isPopup
                  object={selectedMember?.member}
                />
                <NameSocial
                  style={{ fontSize: '20px', fontWeight: 700 }}
                  name={selectedMember?.member?.display_name}
                  isPopup
                  object={selectedMember?.member}
                />
              </div>
            )
          }
          text={
            openDialogActionMember.type === 'out_group' ? (
              renderSubText()
            ) : (
              <Typography style={{ fontSize: '17px', color: '#65676B' }}>
                {openDialogActionMember.description}
              </Typography>
            )
          }
          open={openDialogActionMember.open}
          handleClose={() => {
            setOpenDialogActionMember({
              open: false,
              description: '',
              action: null,
              type: ''
            });
            setIsLoading(false);
          }}
          action={openDialogActionMember.action}
          labelButton={
            openDialogActionMember.type === 'out_group'
              ? renderLabelButton()
              : 'Xác nhận'
          }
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

export default Index;
