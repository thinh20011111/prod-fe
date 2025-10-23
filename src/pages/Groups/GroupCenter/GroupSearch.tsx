import {
  Avatar,
  Box,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { addMemberGroupApi, deleteMemberGroupApi } from 'src/apis/socialGroup';
import { addUserSearchHistory } from 'src/apis/socialSearch.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogQuestionGroup from 'src/components/Dialog/DialogQuestionGroup';
import Loading from 'src/components/Loading/Loading';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialPost from 'src/components/SocialPost';
import {
  getMemberQuestionReq,
  resetMemberQuestion,
  updateGroupSearch
} from 'src/store/action/socialGroupAction';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '50%',
    [theme.breakpoints.down('xl')]: {
      width: '70%'
    }
  },
  groupComponent: {
    backgroundColor: theme.palette.background.primary,
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',

    margin: '20px 0px',
    borderRadius: 10,
    padding: 10
  },
  wrapButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  wrapIcon: {
    width: 36,
    height: 36,
    borderRadius: '50%',
    backgroundColor: theme.palette.button.primary.background,

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& i': {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: '#dcdcdc'
    }
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapContent: {
    width: '100%',
    borderRadius: '8px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    padding: '15px',
    marginBottom: '10px',
    border: theme.palette.borderColor.color
  }
}));
const renderItemPost = (item: any, key: any) => {
  if (!item.id) return;
  return (
    <div key={key}>
      <SocialPost key={item.id} post={item} type={'all_group'} />
    </div>
  );
};
const GroupCategory = () => {
  const classes = useStyles();
  const listGroupResult = useSelector(
    (state: any) => state.groupReducer.groupSearch
  );
  const listSearchPostInGroup = useSelector(
    (state: any) => state.groupReducer.statuses
  );
  const memberQuestions = useSelector(
    (state: any) => state.groupReducer.memberQuestions
  );

  const loadingSearchGroup = useSelector(
    (state: any) => state.groupReducer.loadingSearchGroup
  );
  const history = useHistory();
  const dispatch = useDispatch();
  const [openQuestion, setOpenQuestion] = React.useState(false);
  const [groupSelected, setGroupSelected] = React.useState<any>(null);
  const [flag, setFlag] = React.useState(1);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const handleAddUserSearchHistory = async params => {
    await addUserSearchHistory(params);
  };

  const handleRequestMember = async data => {
    try {
      let response = await addMemberGroupApi(groupSelected.id, data);
      const isPrivateGroup = groupSelected?.is_private;
      if (response.status === 200) {
        setOpenQuestion(false);
        dispatch(updateGroupSearch(response.data));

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
        dispatch(resetMemberQuestion());
        setGroupSelected(null);
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message: error.response.data.error
      });
      setOpenSnackbar(true);
    }
  };

  const handleGroup = async (type, id) => {
    try {
      let checkCallApi;
      if (type === 'add_group') {
        checkCallApi = addMemberGroupApi(id, {});
      } else {
        checkCallApi = deleteMemberGroupApi(id);
      }
      let response: any;
      response = await checkCallApi;
      if (response.status === 200) {
        let data = response.data;
        dispatch(updateGroupSearch(data));
        setGroupSelected(null);
        setFlag(1);
      }
    } catch (err: any) {
      console.log(err.response);
    }
  };

  const handleButtonGroup = () => {
    if (groupSelected.group_relationship.requested) {
      return handleGroup('destroy', groupSelected.id);
    } else {
      return handleGroup('add_group', groupSelected.id);
    }
  };

  React.useEffect(() => {
    if (memberQuestions.length) {
      setOpenQuestion(true);
    } else {
      setFlag(1);
      setOpenQuestion(false);
    }
  }, [memberQuestions]);

  React.useEffect(() => {
    if (flag === 1 && groupSelected && !memberQuestions.length) {
      setOpenQuestion(false);
      setGroupSelected(null);
      handleButtonGroup();
    }
  }, [groupSelected, flag]);
  const renderGroup = group => {
    let labelGroup = 'Truy cập';
    // if (group.group_relationship?.member) {
    //   labelGroup = 'Truy cập';
    // } else if (group.group_relationship?.requested) {
    //   labelGroup = 'Đang chờ';
    // } else {
    //   labelGroup = 'Tham gia';
    // }

    return (
      <div key={group.id} className={classes.groupComponent}>
        <div className={classes.wrapButton}>
          <ListItem alignItems="center">
            <ListItemAvatar style={{ marginRight: 20 }}>
              <Avatar
                style={{ width: 60, height: 60 }}
                alt={group?.title}
                src={group?.banner?.show_url ?? group?.banner?.preview_url}
              />
            </ListItemAvatar>
            <ListItemText
              primary={
                <Typography>
                  <NameSocial
                    name={group?.title}
                    isPopup
                    object={group}
                    style={{ fontSize: '18px' }}
                    action={() => {
                      handleAddUserSearchHistory({
                        keyword: group.title,
                        entity_id: group.id,
                        entity_type: 'Group'
                      });
                    }}
                  />
                </Typography>
              }
              secondary={
                <React.Fragment>
                  <Typography
                    sx={{ display: 'inline', fontSize: 13 }}
                    component="span"
                    variant="body2"
                    color="text.primary"
                  >
                    {group?.is_private ? 'Nhóm Riêng tư' : 'Nhóm Công khai'}
                  </Typography>
                  &nbsp; - {group?.member_count} thành viên
                  <Typography
                    className={classes.lineClamp}
                    sx={{
                      marginTop: '10px',
                      wordBreak: 'break-word'
                    }}
                  >
                    {group?.description}
                  </Typography>
                </React.Fragment>
              }
            />
            <ButtonInherit
              label={labelGroup}
              style={{ minWidth: '120px', whiteSpace: 'nowrap' }}
              action={() => {
                setGroupSelected(group);
                history.push(`/group/${group.id}`);
                //code cũ
                // if (
                //   !group.group_relationship.requested &&
                //   !group.group_relationship.member
                // ) {
                //   dispatch(getMemberQuestionReq('get', group.id));
                //   setFlag(2);
                // } else
                //   if (group.group_relationship.member) {
                //   history.push(`/group/${group.id}`);
                //   setFlag(3);
                // }
              }}
            />
          </ListItem>
        </div>
      </div>
    );
  };

  const renderBody = () => {
    if (loadingSearchGroup) {
      return <Loading />;
    } else if (listGroupResult?.data?.length) {
      return listGroupResult?.data?.map((el: any) => renderGroup(el));
    } else if (listSearchPostInGroup.length) {
      return (
        <Box className={classes.wrapContent}>
          <Typography fontSize="20px" fontWeight="600">
            Bài viết
          </Typography>
          <div
            style={{
              width: '100%',
              paddingRight: '0 15px 0 0'
            }}
          >
            {listSearchPostInGroup.map((el: any, index: any) =>
              renderItemPost(el, el.id)
            )}
          </div>
        </Box>
      );
    } else {
      return (
        <p
          className={classes.groupComponent}
          style={{ textAlign: 'center', padding: '20px 0px' }}
        >
          Không có dữ liệu được tìm thấy
        </p>
      );
    }
  };

  return (
    <div className={classes.root}>
      {renderBody()}{' '}
      {/* {openQuestion && (
        <DialogQuestionGroup
          open={openQuestion}
          handleClose={() => {
            setOpenQuestion(false);
            setGroupSelected(null);
            dispatch(resetMemberQuestion());
          }}
          dataGroup={groupSelected}
          action={data => handleRequestMember(data)}
        />
      )} */}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </div>
  );
};

export default GroupCategory;
