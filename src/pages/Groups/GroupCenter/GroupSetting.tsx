import {
  Box,
  Card,
  CardActions,
  CardHeader,
  Grid,
  Skeleton,
  Typography
} from '@mui/material';
import Button from '@mui/material/Button';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import {
  getWaitingPostApi,
  searchGroupAccountApi,
  searchMemberJoinedGroup,
  updateWaitingMemberApi,
  updateWaitingPostApi
} from 'src/apis/socialGroup';
import bell from 'src/assets/images/group/bell_content.svg';
import file from 'src/assets/images/group/file.svg';
import files_state from 'src/assets/images/group/files_state.svg';
import people from 'src/assets/images/group/people.svg';
import rule from 'src/assets/images/group/rule.svg';
import ButtonCustom from 'src/components/Button/Button';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOption from 'src/components/Button/ButtonOption';
import DialogCreateUpdateRule from 'src/components/Dialog/DialogCreateUpdateRule';
import DialogMemberQuestion from 'src/components/Dialog/DialogMemberQuestion';
import DialogReportCensorship from 'src/components/Dialog/DialogReportCensorship';
import InputSearch from 'src/components/Input/SocialInput/InputSearch';
import { boxShadow, buttonColor, buttonColorHover } from 'src/constants/styles';
import GroupEdit from 'src/pages/Groups/GroupCenter/GroupEdit';
import GroupMemberRequest from './GroupMemberRequest';
import GroupActivitylog from './GroupSettingPage/GroupActivitylog';
import GroupCensorship from './GroupSettingPage/GroupCensorship';
import GroupMemberQuestion from './GroupSettingPage/GroupMemberQuestion';
import GroupPostReport from './GroupSettingPage/GroupPostReport';
import GroupRule from './GroupSettingPage/GroupRule';
import GroupSchedulePost from './GroupSettingPage/GroupSchedulePost';

import { useTheme } from '@mui/material/styles';
import _, { cloneDeep } from 'lodash';
import InfiniteScroll from 'react-infinite-scroll-component';
import Loading from 'src/components/Loading/Loading';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SocialContent from 'src/components/SocialPost/SocialContent';
import SocialPostInformation from 'src/components/SocialPost/SocialPostInformartion';
import {
  activityTypeOptions,
  genderOptions,
  hasAvatarOptions,
  joiningDateOptions,
  timeRequestOptions
} from 'src/constants/groupFilterType';
import {
  getActivityLogReq,
  getMemberQuestionReq,
  getReportPostReq,
  getWaitingMemberReq,
  getWaitingPostReq,
  loadingActivityLogGroup,
  updateWaitingMember
} from 'src/store/action/socialGroupAction';
import { ResponseApi } from 'src/@types/api';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    marginTop: '-20px'
  },
  header: {
    marginLeft: 'auto',
    marginRight: 'auto',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    boxShadow: '0px 1px 2px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: '10'
  },
  inputSearch: {
    width: '100%'
  },
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
    },
    '& fieldset': {
      display: 'none'
    },
    '&:hover': {
      backgroundColor: theme.palette.mode === 'light' ? '#F0F2F5' : '#3A3B3C'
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
  headerWrap: {
    // width: '70%',
    [theme.breakpoints.down('xl')]: {
      width: '90%'
    }
  },
  postWait: {
    width: '700px',
    [theme.breakpoints.down('md')]: {
      width: '500px'
    },
    marginBottom: 20,
    borderRadius: 10,
    padding: '15px',
    ...boxShadow
  },
  content: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    width: '50%',
    ...boxShadow,
    [theme.breakpoints.down('xl')]: {
      width: '70%'
    },
    marginBottom: 20
  },
  groupEdit: {
    width: '50%',
    marginTop: '-30px',
    [theme.breakpoints.down('xl')]: {
      width: '70%'
    }
  },
  postWaiting: {
    width: '40%',
    marginBottom: 20,
    borderRadius: 10,
    padding: '-20px 0px',
    ...boxShadow,
    [theme.breakpoints.down('xl')]: {
      width: '88%'
    }
  },
  wrapLoading: {
    borderRadius: '10px !important',
    width: '700px',
    [theme.breakpoints.down('md')]: {
      width: '500px'
    },
    marginBottom: '30px',
    alignSelf: 'center',
    ...boxShadow
  },
  wrapMediaLoading: {
    height: '160px !important'
  }
}));

const GroupSetting = ({ refScroll }) => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const dispatch = useDispatch();
  const [key, setKey] = React.useState<any>(null);
  const [accountsSearch, setAccountsSearch] = React.useState<any>([]);
  const [adminsSearch, setAdminsSearch] = React.useState<any>([]);
  const [buttonDisplay, setButtonDisplay] = React.useState<any>('');
  const [hasMore, setHasMore] = React.useState(true);
  const [optionSelected, setOptionSelected] = React.useState<any>({
    dateRange: null,
    time: null,
    setAccountsSearch: null,
    date: null,
    account_id: null,
    user_name: null,
    partner_id: null,
    partner_name: null,
    gender: null,
    avatar: null,
    activity_type: null
  });

  const [optionMemberRequest, setOptionMemberRequest] = React.useState<any>({
    gender: null,
    avatar: null,
    timeRequest: null,
    timeJoin: null
  });

  const groupReducer = useSelector((state: any) => state.groupReducer);
  const {
    adminsGroup,
    moderatorsGroup,
    membersGroup,
    groupSelected,
    friendsGroup,
    waitingPost,
    waitingMember,
    reportPosts,
    ruleGroups,
    memberQuestions,
    schedulePosts,
    censorShipReports,
    activities,
    loadingActivityLog,
    loadingSchedule
  } = groupReducer;

  const membersFriendsGroup = [
    ...membersGroup.members,
    ...friendsGroup.friends
  ];

  const [openMemberQuestion, setOpenMemberQuestion] = React.useState(false);
  const [openDialogRule, setOpenDialogRule] = React.useState(false);
  const [openCensorship, setOpenCensorship] = React.useState(false);
  const [dataPostWait, setDataPostWait] = React.useState<any>([]);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [keyword, setKeyword] = React.useState<any>('');
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [checkSearchSuccessfully, setCheckSearchSuccessfully] =
    React.useState<boolean>(false);
  const theme = useTheme();
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [isLoadingSearch, setIsLoadingSearch] = React.useState<boolean>(false);

  const handleSearch = _.debounce(async function (q, role) {
    setKeyword(q);
    let response = await searchGroupAccountApi(groupSelected.id, {
      q,
      role
    });
    if (response.status === 200) {
      setCheckSearchSuccessfully(true);
      role === 'member'
        ? setAccountsSearch(response.data)
        : setAdminsSearch(response.data);
    }
  }, 1000);

  const handleSearchUser = (q, role) => {
    handleSearch(q, role);
  };

  const handleUpdateWaitingPost = async (params, data) => {
    let response = await updateWaitingPostApi(groupSelected.id, params, data);

    if (response.status === 200) {
      dispatch(getWaitingPostReq(groupSelected.id, {}));
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: `Đã ${
          data.visibility === 'public' ? 'phê duyệt' : 'từ chối'
        } bài viết thành công`
      });
      let dataWaiting = dataPostWait.filter(
        item => item.id !== params.status_id
      );
      setDataPostWait(dataWaiting);
    }
  };

  const handleResetOptions = () => {
    setKeyword('');
    setAccountsSearch([]);
    setAdminsSearch([]);
    setOptionSelected({
      dateRange: null,
      time: null,
      setAccountsSearch: null,
      date: null,
      account_id: null,
      partner_id: null,
      gender: null,
      avatar: null,
      activity_type: null
    });
    setOptionMemberRequest({
      gender: null,
      avatar: null,
      timeRequest: null,
      timeJoin: null
    });
  };

  async function fetchPostWait(maxId = null) {
    let response: ResponseApi = await getWaitingPostApi(groupSelected.id, {
      limit: 6,
      max_id: maxId
    });

    if (response.status === 200) {
      setDataPostWait(prev => _.uniqBy([...prev, ...response.data.data], 'id'));
      if (response.data.data.length < 6) setHasMore(false);
    }
  }

  const handleUpdateWaitingMember = async data => {
    try {
      let response = await updateWaitingMemberApi(groupSelected.id, data);
      if (response.status === 200) {
        let newData = waitingMember.filter(
          item => item.account.id !== data.account_id
        );
        dispatch(updateWaitingMember(newData));
        setIsLoading(false);
      }
    } catch (error) {}
  };

  const handleSearchMemberJoined = React.useCallback(
    _.debounce(async params => {
      try {
        let response: ResponseApi = await searchMemberJoinedGroup(
          groupSelected.id,
          params
        );
        if (response.status === 200) {
          setIsLoadingSearch(false);
          dispatch(updateWaitingMember(response.data));
        }
      } catch (error) {
        console.log(error);
      }
    }, 300),
    []
  );

  const funcLoad = () => {
    let mediaLast = [...dataPostWait].pop();
    let maxId = mediaLast?.id;

    if (dataPostWait.length) {
      fetchPostWait(maxId);
    }
  };

  React.useEffect(() => {
    dispatch(getReportPostReq(groupSelected.id, {}));
  }, []);

  React.useEffect(() => {
    const { gender, avatar, timeRequest, timeJoin } = optionMemberRequest || {};

    const params = {
      gender: gender?.id,
      avatar_media: avatar?.id,
      start_date: timeRequest?.start_date,
      end_date: timeRequest?.end_date,
      start_date_join: timeJoin?.start_date_join,
      end_date_join: timeJoin?.end_date_join
    };

    if (keyword && groupSelected?.id) {
      setIsLoadingSearch(true);
      handleSearchMemberJoined({
        name: keyword
      });
    } else {
      setIsLoadingSearch(false);
      if (groupSelected?.id) {
        dispatch(getWaitingMemberReq(groupSelected.id, params));
        dispatch(getMemberQuestionReq('get', groupSelected.id));
      }
    }
  }, [keyword, groupSelected?.id, JSON.stringify(optionMemberRequest)]);

  React.useEffect(() => {
    const { account_id, partner_id, activity_type } = optionSelected || {};

    if (groupSelected?.id) {
      dispatch(loadingActivityLogGroup(true));
      dispatch(
        getActivityLogReq(groupSelected.id, {
          account_id,
          partner_id,
          activity_type
        })
      );
    }
  }, [groupSelected?.id, JSON.stringify(optionSelected)]);

  const renderSkeleton = () => {
    return (
      <Card className={classes.wrapLoading}>
        <CardHeader
          avatar={
            <Skeleton
              animation="wave"
              variant="circular"
              width={40}
              height={40}
            />
          }
          title={<Skeleton animation="wave" height={20} width="80%" />}
          subheader={<Skeleton animation="wave" height={20} width="40%" />}
        />
        <Skeleton
          className={classes.wrapMediaLoading}
          animation="wave"
          variant="rectangular"
        />
        <CardActions
          sx={{ display: 'flex', justifyContent: 'end', mr: '20px', gap: 2 }}
        >
          <Skeleton animation="wave" height={60} width={80} />
          <Skeleton animation="wave" height={60} width={80} />
        </CardActions>
      </Card>
    );
  };

  const renderInfinityScrollPost = () => {
    return (
      <InfiniteScroll
        dataLength={dataPostWait?.length}
        next={funcLoad}
        hasMore={hasMore}
        loader={renderSkeleton()}
        style={{ width: '100%' }}
        scrollThreshold={0.6}
      >
        {dataPostWait.length ? (
          <Grid
            sx={{
              display: 'flex',
              justifyContent: 'center !important',
              flexDirection: 'column',
              alignItems: 'center'
            }}
            container
            xs={12}
          >
            {dataPostWait?.map((item: any, index) => (
              <Box
                key={index}
                className={classes.postWait}
                sx={{ backgroundColor: 'background.primary' }}
              >
                <SocialPostInformation
                  key={`${item.id}-postInformation`}
                  post={item}
                  isWaitingPost
                />
                <SocialContent key={`${item.id}-socialContent`} post={item} />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    margin: '22px 0 10px'
                  }}
                >
                  <div style={{ width: 150, marginRight: '10px' }}>
                    <ButtonInherit
                      label="Phê duyệt"
                      action={() => {
                        handleUpdateWaitingPost(
                          {
                            status_id: item.id
                          },
                          {
                            note: '',
                            visibility: 'public'
                          }
                        );
                      }}
                      style={{
                        backgroundColor: buttonColor.backgroundColor,
                        '&:hover': {
                          backgroundColor: buttonColorHover.backgroundColor
                        },
                        color: '#fff'
                      }}
                      fullWidth
                    />
                  </div>
                  <div style={{ width: 150 }}>
                    <ButtonInherit
                      fullWidth
                      label="Từ chối"
                      action={() =>
                        handleUpdateWaitingPost(
                          {
                            status_id: item.id
                          },
                          {
                            note: '',
                            visibility: 'rejected'
                          }
                        )
                      }
                    />
                  </div>
                </div>
              </Box>
            ))}
          </Grid>
        ) : !hasMore && !dataPostWait.length ? (
          <Box textAlign="center">
            <img
              src={file}
              alt="file"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              {dataPostWait.length <= 0
                ? 'Không có bài viết đang chờ nào'
                : 'Không còn dữ liệu cho bài viết đang chờ'}
            </p>
          </Box>
        ) : null}
      </InfiniteScroll>
    );
  };

  const renderHeader = () => {
    const disableButtonClearFilterActivityLog =
      !optionSelected?.activity_type &&
      !optionSelected?.account_id &&
      !optionSelected?.partner_id &&
      !optionSelected?.date;
    if (!key) return;
    switch (key) {
      case 'request_member':
        return (
          <>
            <Typography variant="h5">
              <b>Yêu cầu làm thành viên ({waitingMember?.length})</b>
            </Typography>
            <div
              style={{
                marginTop: 20,
                display: 'flex',
                justifyContent: 'space-between'
              }}
            >
              <InputSearch
                label="Tìm kiếm theo tên"
                keyword={keyword}
                setKeyword={setKeyword}
              />
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 10,
                justifyContent: 'spaceAround'
              }}
            >
              {!optionMemberRequest.gender &&
              !optionMemberRequest.timeJoin &&
              !optionMemberRequest.timeRequest &&
              !optionMemberRequest.avatar ? (
                <Button
                  disabled
                  variant="contained"
                  style={{
                    textTransform: 'none',
                    fontWeight: '600',
                    // fontFamily: 'Segoe UI',
                    fontSize: 16,
                    padding: '4px 12px',
                    marginRight: 7
                  }}
                >
                  Xóa bộ lọc
                </Button>
              ) : (
                <ButtonInherit label="Xóa bộ lọc" action={handleResetOptions} />
              )}
              <ButtonOption
                type="default"
                label="Ngày tham gia"
                options={joiningDateOptions}
                optionSelected={optionMemberRequest.timeJoin}
                setOptionSelected={item => {
                  setOptionMemberRequest(pre => {
                    let temp = cloneDeep(pre);
                    temp.timeJoin = item;
                    return temp;
                  });
                }}
                buttonDisplay={optionMemberRequest.timeJoin?.label}
                setButtonDisplay={setButtonDisplay}
              />
              <ButtonOption
                type="default"
                label="Thời gian yêu cầu"
                options={timeRequestOptions}
                optionSelected={optionMemberRequest.timeRequest}
                setOptionSelected={item => {
                  setOptionMemberRequest(pre => {
                    let temp = cloneDeep(pre);
                    temp.timeRequest = item;
                    return temp;
                  });
                }}
                buttonDisplay={optionMemberRequest.timeRequest?.label}
                setButtonDisplay={setButtonDisplay}
              />
              <ButtonOption
                type="default"
                label="Giới tính"
                options={genderOptions}
                optionSelected={optionMemberRequest.gender}
                setOptionSelected={item => {
                  setOptionMemberRequest(pre => {
                    let temp = cloneDeep(pre);
                    temp.gender = item;
                    return temp;
                  });
                }}
                buttonDisplay={optionMemberRequest.gender?.label}
                setButtonDisplay={setButtonDisplay}
              />
              <ButtonOption
                type="default"
                label="Ảnh đại diện"
                options={hasAvatarOptions}
                optionSelected={optionMemberRequest.avatar}
                setOptionSelected={item => {
                  setOptionMemberRequest(pre => {
                    let temp = cloneDeep(pre);
                    temp.avatar = item;
                    return temp;
                  });
                }}
                buttonDisplay={optionMemberRequest.avatar?.label}
                setButtonDisplay={setButtonDisplay}
              />
            </div>
          </>
        );

      case 'waiting_post':
        return (
          <>
            <Typography variant="h5">
              <b>Bài viết đang chờ ({waitingPost?.meta?.total})</b>
            </Typography>
          </>
        );

      case 'schedule_post':
        return (
          <>
            <Typography variant="h5">
              <b>Bài viết đã lên lịch ({schedulePosts?.length})</b>
            </Typography>
          </>
        );

      case 'activity_log':
        return (
          <>
            <Typography variant="h5">
              <b>Nhật ký hoạt động</b>
            </Typography>
            <div
              style={{
                display: 'flex',
                marginTop: 10,
                flexWrap: 'wrap',
                gap: 7
              }}
            >
              <Button
                disabled={disableButtonClearFilterActivityLog}
                variant="contained"
                style={{
                  textTransform: 'none',
                  fontWeight: '600',
                  fontSize: '.875rem',
                  padding: '4px 12px',
                  height: '36px',
                  backgroundColor: disableButtonClearFilterActivityLog
                    ? 'none'
                    : theme.palette.mode === 'dark'
                    ? 'rgb(75, 75, 75)'
                    : 'rgb(228, 230, 235)',
                  color: disableButtonClearFilterActivityLog
                    ? 'none'
                    : theme.palette.mode === 'dark'
                    ? 'rgb(228, 230, 234)'
                    : 'rgb(11, 11, 11)'
                }}
                onClick={handleResetOptions}
              >
                Xóa bộ lọc
              </Button>
              <ButtonOption
                label="Quản trị viên và người kiểm duyệt"
                type="search"
                group={groupSelected}
                options={[
                  ...adminsGroup.admins.map(el => el.account),
                  ...moderatorsGroup.moderators.map(el => el.account)
                ]}
                accountsSearch={adminsSearch}
                checkSearchSuccessfully={checkSearchSuccessfully}
                keyword={keyword}
                setKeyword={setKeyword}
                optionSelected={optionSelected.user_name}
                setOptionSelected={member => {
                  setOptionSelected(pre => {
                    let temp = cloneDeep(pre);
                    temp.account_id = member.id;
                    temp.user_name = member.display_name;
                    return temp;
                  });
                }}
                buttonDisplay={buttonDisplay}
                setButtonDisplay={setButtonDisplay}
                width={'310px'}
                role={['admin', 'moderator']}
                handleSearch={handleSearchUser}
                style={{
                  marginRight: 0
                }}
                styleListData={{
                  overflowY: 'auto',
                  height: '300px'
                }}
                stylePopper={{ maxWidth: '258px' }}
              />
              <ButtonOption
                label="Thành viên"
                group={groupSelected}
                type="search"
                options={membersFriendsGroup.map(el => el.account)}
                accountsSearch={accountsSearch}
                checkSearchSuccessfully={checkSearchSuccessfully}
                keyword={keyword}
                setKeyword={setKeyword}
                optionSelected={optionSelected.partner_name}
                setOptionSelected={member => {
                  setOptionSelected(pre => {
                    let temp = cloneDeep(pre);
                    temp.partner_id = member.id;
                    temp.partner_name = member.display_name;
                    return temp;
                  });
                }}
                buttonDisplay={buttonDisplay}
                setButtonDisplay={setButtonDisplay}
                role="member"
                handleSearch={handleSearchUser}
                style={{
                  marginRight: 0
                }}
                stylePopper={{ maxWidth: '258px' }}
                styleListData={{
                  overflowY: 'auto',
                  height: '300px'
                }}
              />
              <ButtonOption
                type="multiOption"
                label="Khác"
                options={activityTypeOptions}
                optionSelected={optionSelected.activity_type}
                setOptionSelected={item => {
                  setOptionSelected({
                    ...optionSelected,
                    activity_type: item.key
                  });
                }}
                buttonDisplay={buttonDisplay}
                setButtonDisplay={setButtonDisplay}
                style={{
                  marginRight: 0
                }}
                hasClosePoper={true}
              />
            </div>
          </>
        );

      case 'rule_group':
        return (
          <>
            <Typography variant="h5">
              <b>Quy tắc nhóm</b>
            </Typography>
          </>
        );

      case 'content_report':
        return (
          <>
            <Typography variant="h5">
              <b>Nội dung thành viên báo cáo ({reportPosts?.length})</b>
            </Typography>
          </>
        );

      case 'report_censorship':
        return (
          <>
            <Typography variant="h5">
              <b>Thông báo kiểm duyệt ({censorShipReports?.length})</b>
            </Typography>
          </>
        );

      case 'member_question':
        return (
          <>
            <Typography variant="h5">
              <b>Câu hỏi chọn thành viên</b>
            </Typography>
          </>
        );

      case 'setting_group':
        return (
          <>
            <Typography variant="h5">
              <b>Thiết lập cài đặt nhóm</b>
            </Typography>
          </>
        );
    }
  };

  const renderBody = () => {
    if (!key) return;

    switch (key) {
      case 'request_member':
        return isLoadingSearch ? (
          <Loading />
        ) : !waitingMember?.length ? (
          <>
            <img
              src={people}
              alt="people"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Không có thành viên đang chờ nào
            </p>
          </>
        ) : (
          <Box
            className={classes.content}
            sx={{ backgroundColor: 'background.primary' }}
          >
            <GroupMemberRequest
              action={handleUpdateWaitingMember}
              memberRequest={waitingMember}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          </Box>
        );

      case 'waiting_post': {
        return renderInfinityScrollPost();
      }

      case 'schedule_post': {
        return loadingSchedule ? (
          <Loading />
        ) : !schedulePosts.length ? (
          <>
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
          </>
        ) : (
          <GroupSchedulePost
            setOpenSnackbar={setOpenSnackbar}
            setNoti={setNoti}
          />
        );
      }

      case 'rule_group':
        return !ruleGroups?.length ? (
          <>
            <img
              src={rule}
              alt="rule"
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
              Chưa thiết lập quy tắc nào
            </p>
            <p
              style={{
                color: '#65676b',
                fontSize: 20,
                width: 500,
                textAlign: 'center'
              }}
            >
              Quy tắc sẽ góp phần xây dựng tinh thần chung của nhóm và ngăn mâu
              thuẫn giữa các thành viên. Hãy viết tối đa 10 quy tắc về nhóm của
              mình.
            </p>
            <div style={{ width: 150 }}>
              <ButtonCustom
                action={() => setOpenDialogRule(true)}
                style={{
                  backgroundColor: buttonColor.backgroundColor,
                  color: '#fff',
                  fontWeight: '600',
                  marginTop: 20
                }}
                label="Bắt đầu"
              />
            </div>
          </>
        ) : (
          <GroupRule
            rulePosts={ruleGroups}
            openDialogRule={openDialogRule}
            setOpenDialogRule={setOpenDialogRule}
          />
        );

      case 'content_report': {
        return reportPosts.length ? (
          <GroupPostReport reportPosts={reportPosts} />
        ) : (
          <>
            <img
              src={file}
              alt="file"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Không có nội dung nào bị thành viên báo cáo
            </p>
            <p
              style={{
                color: '#65676b',
                fontSize: 20,
                width: 500,
                textAlign: 'center'
              }}
            >
              Bạn có thể xem xét nội dung mà thành viên báo cáo cho quản trị
              viên nhóm tại đây.
            </p>
          </>
        );
      }

      case 'report_censorship': {
        return censorShipReports?.length ? (
          <GroupCensorship censorShipReports={censorShipReports} />
        ) : (
          <>
            <img
              src={bell}
              alt="file"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Không có thông báo kiểm duyệt nào
            </p>
            <p
              style={{
                color: '#65676b',
                fontSize: 20,
                width: 500,
                textAlign: 'center'
              }}
            >
              Không có bài viết hoặc bình luận nào kích hoạt thông báo mà bạn đã
              thiết lập.
            </p>
            <div style={{ width: 200 }}>
              <ButtonCustom
                style={{
                  backgroundColor: buttonColor.backgroundColor,
                  color: '#fff',
                  fontWeight: '600',
                  marginTop: 20
                }}
                label="Chỉnh sửa thông báo"
                action={() => setOpenCensorship(true)}
              />
            </div>
          </>
        );
      }

      case 'member_question': {
        return !memberQuestions.length ? (
          <>
            <img
              src={rule}
              alt="question"
              style={{ width: '112px', height: ' 112px' }}
            />
            <p
              style={{
                margin: 20,
                color: '#65676b',
                fontSize: 20,
                fontWeight: 700
              }}
            >
              Chưa thiết lập câu hỏi chọn thành viên
            </p>
            <p
              style={{
                color: '#65676b',
                fontSize: 20,
                width: 500,
                textAlign: 'center'
              }}
            >
              Đặt tối đa 3 câu hỏi chọn thành viên cho người muốn tham gia nhóm.
              Chỉ quản trị viên và người kiểm duyệt mới xem được câu trả lời.
            </p>
            <div style={{ width: 150 }}>
              <ButtonCustom
                style={{
                  backgroundColor: buttonColor.backgroundColor,
                  color: '#fff',
                  fontWeight: '600',
                  marginTop: 20
                }}
                label="Thêm câu hỏi"
                action={() => setOpenMemberQuestion(true)}
              />
            </div>
          </>
        ) : (
          <GroupMemberQuestion memberQuestions={memberQuestions} />
        );
      }

      case 'setting_group': {
        return (
          <Box className={classes.groupEdit}>
            <GroupEdit />
          </Box>
        );
      }
      case 'activity_log': {
        return loadingActivityLog ? (
          <Loading />
        ) : activities?.length ? (
          <GroupActivitylog idGroup={groupSelected?.id} />
        ) : (
          <>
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
              Chưa có hoạt động nào
            </p>
          </>
        );
      }

      default:
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
          />
        );
    }
  };

  React.useEffect(() => {
    let { key } = match.params;
    if (key) {
      setKey(key);
    }
    if (key === 'waiting_post') {
      fetchPostWait();
    }
  }, [JSON.stringify(match.params), match.path]);

  return (
    <Box className={classes.root}>
      <Box
        className={classes.header}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div className={classes.headerWrap}>{renderHeader()}</div>
      </Box>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          marginTop: '50px'
        }}
      >
        {groupSelected?.group_relationship?.admin ||
        groupSelected?.group_relationship?.moderator ? (
          renderBody()
        ) : (
          <SocialEmptyLayout
            icon="fa-light fa-file-lock"
            primaryText="Bạn hiện không xem được nội dung này"
            secondaryText="Lỗi này thường do chủ sở hữu chỉ chia sẻ nội dung với một nhóm nhỏ,
            thay đổi người được xem hoặc đã xóa nội dung."
          />
        )}
      </Box>

      <DialogCreateUpdateRule
        open={openDialogRule}
        setOpen={setOpenDialogRule}
      />

      <DialogMemberQuestion
        open={openMemberQuestion}
        setOpen={setOpenMemberQuestion}
      />

      <DialogReportCensorship
        open={openCensorship}
        setOpen={setOpenCensorship}
      />

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default GroupSetting;
