import {
  Box,
  Divider,
  IconButton,
  LinearProgress,
  LinearProgressProps,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Rating,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import ButtonCustom from 'src/components/Button/Button';
import ListButton from 'src/components/List/ListButton';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';

import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import { searchFriendUser } from 'src/apis/socialUser';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import { getColorGradient } from 'src/helpers/common';
import ProfileBody from './ProfileBody';
import DialogUpdateCourse from './ProfileBody/CourseDetailTab/DetailCourseIntro/DialogUpdateCourse';
import ProfileHeader from './ProfileHeader';

import { useTheme } from '@mui/material/styles';
import { ResponseApi } from 'src/@types/api';
import {
  createInviteCourse,
  interesteCourseApi,
  noInteresteCourseApi,
  paymentCourse
} from 'src/apis/socialCourse.api';
import { getListGroupApi } from 'src/apis/socialGroup';
import wageImg from 'src/assets/images/Mucluong.svg';
import levelImg from 'src/assets/images/cap bac.svg';
import avatar_default from 'src/assets/images/group_cover.png';
import workImg from 'src/assets/images/hinhthuclamviec.svg';
import numberImg from 'src/assets/images/so luong.svg';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import { buttonColor } from 'src/constants/styles';
import { convertMoney } from 'src/helpers/string';
import { updateFollowCourse } from 'src/store/action/socialCourseAction';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        height: '100%',
        width: '100%',

        display: 'flex',
        flexDirection: 'column',
        marginTop: '-20px',
        alignItems: 'center'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      },
      typography: {
        padding: '8px 12px 6px',
        fontWeight: 'bold'
      },
      icon: {
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        marginRight: '3px'
      },
      wrapVideoIntro: {
        width: '100%',
        padding: '12px'
      },
      wrapIntro: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        padding: '0px 8px 8px 8px',
        margin: '6px',
        width: '100%'
      },
      divFlexCenter: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center'
      },
      wrapInfo: {
        backgroundColor: theme.palette.background.primary,
        margin: '6px',
        borderRadius: '10px',
        padding: '0px 8px 8px 8px',
        width: '100%'
      },
      wrapSearch: {
        width: '100%',
        minWidth: '566px'
      },
      wrapProgress: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        padding: '12px',
        margin: '6px',
        width: '100%'
      },
      titleProgress: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      divider: {
        margin: '16px 5px 0px'
      },
      listItem: {
        borderRadius: '10px',
        paddingLeft: '5px',
        marginLeft: '5px'
      },
      image: {
        height: '30px',
        width: '30px',
        borderRadius: '50%',
        objectFit: 'cover'
      },
      listItemText: {
        marginLeft: '10px'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '3',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }
    }),
  { index: 1 }
);

function LinearProgressWithLabel(
  props: LinearProgressProps & { value: number } & { total: number } & {
    completed: number;
  }
) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'start',
        padding: '0px 5px'
      }}
    >
      <Box sx={{ margin: '8px 0px' }}>
        <Typography variant="caption">
          <b>Đã hoàn tất được {`${props.completed}/${props.total}`}</b>
        </Typography>
      </Box>
      <Box sx={{ width: '100%', mr: 1 }}>
        <LinearProgress
          sx={{
            borderRadius: '15px',
            height: '10px',
            backgroundColor: '#aba2ff',
            '& .MuiLinearProgress-bar': {
              backgroundColor: buttonColor.backgroundColor
            }
          }}
          variant="determinate"
          {...props}
        />
      </Box>
    </Box>
  );
}

export default function CourseDetail(props) {
  const { refScroll, course } = props;
  const theme = useTheme();
  const classes = useStyles();
  const [keyTab, setKeyTab] = React.useState({ id: 'about' });
  const dispatch = useDispatch();
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });
  const [openDialogInvite, setOpenDialogInvite] = useState<any>(false);

  const match: any = useRouteMatch();
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [listUserSuggest, setListUserSuggest] = useState<any>([]);
  const [idsInvited, setIdsInvited] = useState<any>([]);
  const [listGroup, setListGroup] = React.useState<any>([]);
  const [groupSelected, setGroupSelected] = React.useState<any>({});
  const [openDialogShare, setOpenDialogShare] = React.useState<boolean>(false);
  const [openDialogUpdate, setOpenDialogUpdate] = useState(false);
  const [fieldUpdate, setFieldUpdate] = useState<any>(null);
  const [openCUPost, setOpenCUPost] = useState<any>(false);
  const [hiddenAddInfo, setHiddenAddInfo] = useState<any>(false);
  const [loadingRegisterCourse, setLoadingRegisterCourse] =
    useState<any>(false);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [openDialogShareToFriend, setOpenDialogShareToFriend] =
    React.useState<any>(false);
  const [shareTo, setShareTo] = useState<any>('');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const [openDialogConfirmRegister, setOpenDialogConfirmRegister] =
    useState<any>(false);
  React.useEffect(() => {
    fetchGroup({ tab: 'join' });
  }, []);

  const history = useHistory();
  const fetchGroup = async params => {
    let response: ResponseApi = await getListGroupApi(params);
    if (response.status === 200) {
      let tempData: any = response.data.data.map((el: any) => ({
        id: el.id,
        avatar_icon: el?.banner ? el?.banner?.url : avatar_default,
        title: el?.title,
        expandInfo: `${el.is_private ? 'Nhóm bí mật' : 'Nhóm công khai'} • ${
          el?.member_count
        } thành viên`,
        button: {
          label: 'Chia sẻ',
          style: { width: '80px' },
          inherit: true,
          action: () => {
            setOpenDialogShare(true);
            setGroupSelected(el);
          }
        },
        styleAvatar: { height: 40, width: 40 },
        styleImgAvatar: { height: 39, width: 39 },
        styleParentListButton: { width: '200px' },
        styleButton: { padding: 0 }
      }));
      setListGroup(
        tempData.map((el: any) => ({
          ...el,
          button: {
            ...el.button,
            action: () => {
              setOpenDialogShare(true);
              setGroupSelected(
                response.data?.data?.find((item: any) => item.id === el.id)
              );
            }
          }
        }))
      );
    }
  };
  React.useEffect(() => {
    if (course?.info && Object.keys(course?.info)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : course?.info.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(course?.info),
    JSON.stringify(imageUpload),
    JSON.stringify(theme)
  ]);

  const handleJoinCourse = async (typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && course?.info?.id) {
      response = await interesteCourseApi(course?.info.id);
    } else if (typeJoin === 'no_interested' && course?.info?.id) {
      response = await noInteresteCourseApi(course?.info.id);
    }
    if (response.status === 200) {
      // dispatch(getCourseDetailRequest(course?.info?.id));
      if (typeJoin === 'interested') {
        dispatch(
          updateFollowCourse({
            follow_course: true,
            participant_course:
              course?.info?.course_relationships?.participant_course
          })
        );
      } else {
        dispatch(
          updateFollowCourse({
            follow_course: false,
            participant_course:
              course?.info?.course_relationships?.participant_course
          })
        );
      }
    }
  };

  const handlePaymentCourse = async () => {
    setLoadingRegisterCourse(true);

    try {
      let response = await paymentCourse(course?.info?.id);
      if (response.status === 200) {
        // dispatch(dispatch(getCourseDetailRequest(course?.info?.id)));
        dispatch(
          updateFollowCourse({
            follow_course: course?.info?.course_relationships?.follow_course,
            participant_course: true
          })
        );
        setLoadingRegisterCourse(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            course?.info?.price !== 0
              ? 'Mua khóa học thành công'
              : 'Tham gia khóa học thành công'
        });
        setOpenDialogConfirmRegister(false);
      }
    } catch (error: any) {
      setOpenDialogConfirmRegister(false);
      setLoadingRegisterCourse(false);

      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
    }
  };
  const renderGuest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '6px',
          borderRadius: '10px',
          padding: '12px 8px',
          width: '100%'
        }}
      >
        {/* <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center'
          }}
        >
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => setOpenDialogInvite(true)}
          >
            Xem tất cả
          </Typography>
        </div> */}
        {/* <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
              {course.backers_count}
            </Typography>
            <Typography sx={{ color: '#717171', fontSize: 14 }}>
              ỦNG HỘ
            </Typography>
          </div>
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Typography sx={{ fontSize: 19, fontWeight: 'bold' }}>
              {course.followers_count}
            </Typography>
            <Typography sx={{ color: '#717171', fontSize: 14 }}>
              QUAN TÂM
            </Typography>
          </div>
        </div> */}
        <div style={{ width: '100%' }}>
          <Typography className={classes.typography} variant="h6">
            <b>Đi cùng bạn bè</b>
          </Typography>
          <div style={{ padding: '0px 6px' }}>
            <ListButton
              item={listUserSuggest.filter(
                (el: any, index: any) => index < 3 && el
              )}
              typeAction={'action'}
            />
            <ButtonCustom
              label="Nhắn tin cho bạn bè"
              action={() => {
                history.push(`/messages/`);
              }}
            />
          </div>
        </div>
      </Box>
    );
  };
  const renderGroupSuggest = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          margin: '6px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Chia sẻ với nhóm</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
            onClick={() => {
              setShareTo('group');
              setOpenDialogShareToGroup(true);
            }}
          >
            Xem tất cả
          </Typography>
        </div>
        <div style={{ padding: '0px 6px' }}>
          <ListButton
            item={listGroup.filter((el: any, index: any) => index < 3 && el)}
            typeAction={'action'}
            styleTitle={{
              display: '-webkit-box',
              wordBreak: 'break-word',
              WebkitLineClamp: 1
            }}
          />
        </div>
      </Box>
    );
  };
  const renderContentCourseDetail = () => {
    if (
      (paramsPath?.id && !paramsPath?.key) ||
      (paramsPath?.id && paramsPath?.key)
    ) {
      if (
        !paramsPath.key ||
        ['discussion', 'about', 'lessons', 'faq', 'rating', 'paid'].includes(
          paramsPath.key
        )
      ) {
        if (paramsPath.id !== 'search') {
          return (
            <Box className={classes.root}>
              <Box
                className={classes.wrapHeader}
                sx={{ backgroundColor: 'background.primary' }}
              >
                {course?.info && (
                  <ProfileHeader
                    keyTab={keyTab}
                    setKeyTab={setKeyTab}
                    id={paramsPath.id}
                    courseInfo={course?.info}
                    setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                    setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                    setOpenDialogConfirmRegister={setOpenDialogConfirmRegister}
                    openDialogConfirmRegister={openDialogConfirmRegister}
                    handleJoinCourse={handleJoinCourse}
                    handlePaymentCourse={handlePaymentCourse}
                    loadingRegisterCourse={loadingRegisterCourse}
                    setOpenDialogShare={setOpenDialogShare}
                    meInfo={meInfo}
                    setShareTo={setShareTo}
                    openSnackbar={openSnackbar}
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                    noti={noti}
                  />
                )}
              </Box>
              {course?.info && (
                <ProfileBody
                  keyTab={keyTab}
                  refScroll={refScroll}
                  idPostDetail={paramsPath.id}
                  courseInfo={course}
                  renderIntroVideo={renderIntroVideo}
                  renderInforCommon={renderInforCommon}
                  renderAddInfoCourse={
                    hiddenAddInfo ? undefined : renderAddInfoCourse
                  }
                  renderGuest={hiddenAddInfo ? renderGuest : undefined}
                  setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                  listUserSuggest={listUserSuggest}
                  listGroup={listGroup}
                  setShareTo={setShareTo}
                  renderGroupSuggest={
                    hiddenAddInfo ? renderGroupSuggest : undefined
                  }
                  openSnackbar={openSnackbar}
                  setNoti={setNoti}
                  setOpenSnackbar={setOpenSnackbar}
                />
              )}
            </Box>
          );
        } else {
          return (
            <Box
              className={classes.root}
              sx={{
                // backgroundColor: 'background.primary',
                height: 'calc(100vh)'
              }}
            >
              <div className={classes.wrapSearch}>
                <SearchGlobalCenter />
              </div>
            </Box>
          );
        }
      } else {
        return (
          <SocialEmptyLayout
            icon="fa-light fa-link"
            primaryText="Trang này không hiển thị"
            secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
          />
        );
      }
    }
  };

  React.useEffect(() => {
    let { id, key } = match.params;

    setKeyTab({ id: key });
    setParamsPath({
      id,
      key
    });
  }, [match.params]);

  const optionUpdate = [
    {
      id: 'description',
      field_type: 'button',
      startIcon: 'fa-light fa-pen',
      title: 'Thêm phần mô tả',
      description: 'Giới thiệu về khóa học cho các thành viên',
      icon: course?.info?.description_course ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogUpdate(true);
        setFieldUpdate('description');
      },
      disabled: course?.info?.description_course ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'banner',
      field_type: 'button',
      startIcon: 'fa-light fa-image',
      title: 'Thêm ảnh bìa',
      description: 'Chọn ảnh riêng hoặc có sẵn',
      icon: course?.info?.banner ? (
        <i
          className="fa-solid fa-circle-check"
          style={{ color: buttonColor.backgroundColor }}
        ></i>
      ) : (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => {
        setOpenDialogUpdate(true);
        setFieldUpdate('banner');
      },
      disabled: course?.info?.banner ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'share_group',
      field_type: 'button',
      startIcon: 'fa-light fa-users',
      title: 'Chia sẻ trong nhóm',
      description: 'Đăng khóa học lên nhóm liên quan để tăng mức độ nhận biết',
      icon:
        course?.info?.shares_count > 0 ? (
          <i
            className="fa-solid fa-circle-check"
            style={{ color: buttonColor.backgroundColor }}
          ></i>
        ) : (
          <i
            className="fa-solid fa-angle-right"
            style={{
              marginRight: '4px'
            }}
          ></i>
        ),

      action: (value: any) => {
        setOpenDialogShareToGroup(true);
        setShareTo('group');
      },
      disabled: course?.info?.shares_count > 0 ? true : false,

      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    }
  ];
  useEffect(() => {
    const completed = optionUpdate.filter((el: any) => el?.disabled)?.length;
    const total = optionUpdate?.length;
    if (completed === total) {
      setHiddenAddInfo(true);
    }
  }, [optionUpdate]);

  useEffect(() => {
    if (Object.keys(course.info).length) {
      if (
        // !course.info?.course_relationships?.host_course &&
        course.info?.status === 'approved'
      ) {
        setHiddenAddInfo(true);
      }
    }
  }, [course]);
  const renderAddInfoCourse = () => {
    return (
      <Box className={classes.wrapProgress}>
        <div className={classes.titleProgress}>
          <Typography className={classes.typography} variant="h6">
            <b>Thêm vài chi tiết cuối cùng</b>
          </Typography>
          <IconButton
            aria-label="remove"
            component="label"
            sx={{
              width: '38px',
              height: '38px',
              padding: '12px'
            }}
            onClick={() => setHiddenAddInfo(true)}
          >
            <i className="fa-solid fa-xmark-large" style={{ fontSize: 21 }}></i>
          </IconButton>
        </div>
        <Typography
          className={classes.typography}
          variant="body1"
          fontSize={17}
          sx={{ marginTop: '-12px', color: '#65676b' }}
        >
          Khi bạn hoàn tất danh sách này, khóa học có thể thu hút nhiều khách
          mời hơn.
        </Typography>
        <LinearProgressWithLabel
          value={
            (optionUpdate.filter((el: any) => el?.disabled)?.length /
              optionUpdate?.length) *
            100
          }
          completed={optionUpdate.filter((el: any) => el?.disabled)?.length}
          total={optionUpdate?.length}
        />
        <Divider className={classes.divider} />
        {optionUpdate.map((el: any) => (
          <IconButtonOptions
            startIcon={el.startIcon}
            name={el.title}
            style={{
              width: '100%',
              justifyContent: 'space-between',
              height: 'max-content',
              margin: '2px 0px',
              backgroundColor: 'button.default.background'
            }}
            disabled={el.disabled}
            icon={el.icon}
            startIconStyle={{
              fontSize: 18,
              margin: '0px 10px 0px 0px',
              padding: '8px',
              display: 'flex',
              justifyContent: 'center',
              height: '36px',
              width: '36px',
              borderRadius: '50%',
              border: '1px solid #e2e2e2',
              backgroundColor: 'button.primary.background'
            }}
            description={el.description}
            action={() => el.action()}
          />
        ))}
      </Box>
    );
  };

  const listInformationCommon = [
    {
      id: 1,
      iconPrev: wageImg,
      contentTopPrev: 'Học phí',
      contentBottomPrev: `${convertMoney(course?.info?.price)}`,
      iconBefore: numberImg,
      contentTopBefore: 'Số người quan tâm',
      contentBottomBefore: course?.info?.followers_count
    },
    {
      id: 2,
      iconPrev: workImg,
      contentTopPrev: 'Đối tượng',
      contentBottomPrev:
        course?.info?.age_restrictions === 'all'
          ? 'Trẻ em và người lớn'
          : course?.info?.age_restrictions === 'adult'
          ? 'Người lớn'
          : 'Trẻ em',
      iconBefore: levelImg,
      contentTopBefore: 'Đánh giá',
      contentBottomBefore: (
        <Rating
          name="read-only"
          value={course?.info?.rating}
          readOnly
          size="small"
        />
      )
    }
    // {
    //   id: 3,
    //   iconPrev: genderImg,
    //   contentTopPrev: 'Giới tính',
    //   contentBottomPrev:
    //     course?.info?.gender === 'all'
    //       ? 'Không yêu cầu'
    //       : course?.info?.gender === 'men'
    //       ? 'Nam'
    //       : course?.info?.gender === 'women'
    //       ? 'Nữ'
    //       : '',
    //   iconBefore: expImg,
    //   contentTopBefore: 'Kinh nghiệm',
    //   contentBottomBefore: course?.info?.work_experience
    // }
  ];

  const renderItem = (iconImg: any, contentTop: any, contentBottom: any) => {
    if (!iconImg && !contentTop && !contentBottom) {
      return null; // Không render gì nếu tất cả đều rỗng
    }
    return (
      <ListItem className={classes.listItem}>
        <ListItemAvatar
          className={classes.icon}
          sx={{
            width: '31px',
            minWidth: '31px',
            height: '31px'
          }}
        >
          <img className={classes.image} src={iconImg} alt="icons" />
        </ListItemAvatar>
        <div>
          <ListItemText
            className={classes.listItemText}
            primary={
              <Typography fontSize="15px" fontWeight="600">
                {contentTop}
              </Typography>
            }
            secondary={
              <Typography fontSize="12px" className={classes.lineClamp}>
                {contentTop === 'Học phí' && contentBottom === '0'
                  ? 'Miễn phí'
                  : contentBottom}
              </Typography>
            }
          />
        </div>
      </ListItem>
    );
  };
  const renderInforCommon = () => {
    return (
      <Box className={classes.wrapInfo}>
        <Typography className={classes.typography} variant="h6">
          <b>Thông tin chung</b>
        </Typography>
        {listInformationCommon.map((el: any, index) => (
          <div className={classes.divFlexCenter} key={el?.id}>
            {renderItem(el.iconPrev, el.contentTopPrev, el.contentBottomPrev)}
            {renderItem(
              el.iconBefore || '',
              el.contentTopBefore || '',
              el.contentBottomBefore !== undefined ? el.contentBottomBefore : ''
            )}
          </div>
        ))}
      </Box>
    );
  };
  const renderIntroVideo = video => {
    return (
      <Box className={classes.wrapIntro}>
        <Typography className={classes.typography} variant="h6">
          <b>Video giới thiệu</b>
        </Typography>
        <div className={classes.wrapVideoIntro}>
          {course?.info?.introduction_video?.remote_url === 'pending' ? (
            <Box
              style={{
                width: '100%',
                height: '200px',
                backgroundColor: '#000'
              }}
            >
              <Box
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%'
                }}
              >
                <i
                  className="fa-solid fa-circle-exclamation"
                  style={{
                    color: '#fff',
                    fontSize: '35px',
                    marginLeft: '7px'
                  }}
                ></i>
                <Typography
                  style={{
                    color: '#fff',
                    margin: '0px 10px'
                  }}
                >
                  Chúng tôi đang xử lý video này.
                </Typography>
              </Box>
            </Box>
          ) : (
            <WatchPlayer
              style={{ maxHeight: '300px' }}
              type="video"
              video={video}
            />
          )}
        </div>
      </Box>
    );
  };

  const handleCloseDialogUpdate = () => {
    setOpenDialogUpdate(false);
  };

  const renderAvatar = (item: any) => {
    if (item?.avatar_media) {
      return item?.avatar_media.show_url
        ? item?.avatar_media.show_url
        : item?.avatar_media.preview_url;
    }
    return item?.avatar_static;
  };

  const handleSearchUser = async (keyword: any, limit: any) => {
    let response: any = await searchFriendUser(
      meInfo?.id,
      keyword === ''
        ? {
            limit: limit,
            excluded_invitation_course: course?.info.id
          }
        : { keyword: keyword, excluded_page: course?.info.id, limit: limit }
    );
    if (response.status === 200) {
      let newDataSearch: any = response.data?.data?.map((el: any) => ({
        id: el.id,
        title: el.display_name,
        avatar_icon: renderAvatar(el),
        button: {
          label: 'Mời',
          style: { width: '50px' },
          inherit: true,
          action: () => {
            handleInviteUser(el.id);
          },
          loading: idsInvited.includes(el.id) ? true : false
        },
        styleAvatar: { height: 40, width: 40 },
        styleImgAvatar: { height: 39, width: 39 },
        styleButton: { padding: '3px' }
      }));
      setListUserSuggest(newDataSearch);
    }
  };

  const handleInviteUser = async (idUser: any) => {
    let tempListInvited: any = idsInvited.concat([idUser]);
    let response: any = await createInviteCourse(course?.info.id, [idUser]);
    if (response.status === 200) {
      setIdsInvited(tempListInvited);
    }
  };

  React.useEffect(() => {
    if (course?.info?.id) {
      handleSearchUser('', 3);
    }
  }, [JSON.stringify(course?.info?.id), JSON.stringify(idsInvited)]);

  // Chọn role trong khóa học đã bị xóa. Mặc định vào khóa học được tạo bởi page,
  // các bài post trong thảo luận sẽ là của page
  // Lỗi người đồng tổ chức vào khóa học, không phải admin của page nhưng do side effect này thành admin page tạo
  // React.useEffect(() => {
  //   if (course?.info?.page_owner && Object.keys(course?.info).length) {
  //     dispatch(
  //       roleEditPreviewDetailPage({
  //         role: 'admin',
  //         page_owner_id: course?.info?.page_owner?.id,
  //         avatar_media: course?.info?.page_owner?.avatar_media,
  //         title: course?.info?.page_owner?.title
  //       })
  //     );
  //   }
  // }, [JSON.stringify(course?.info)]);

  return (
    <React.Fragment>
      {course?.info?.status === 'locked' ? (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Nhóm này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
        />
      ) : (
        <>
          {renderContentCourseDetail()}
          <DialogUpdateCourse
            title="Bổ sung thông tin Khóa học"
            open={openDialogUpdate}
            handleClose={handleCloseDialogUpdate}
            buttonUpdate={true}
            infoUpdate={fieldUpdate}
            courseInfo={course?.info}
          />
          <CUPost
            type={'course'}
            typePost={'only-post'}
            openCUPost={openCUPost}
            setOpenCUPost={setOpenCUPost}
            courseInfo={course?.info}
          />
          {(openDialogShareToFriend || openDialogShareToGroup) && (
            <DialogShareToGroup
              shareTo={shareTo}
              courseShared={course?.info}
              placeCreatePost={true}
              open={
                shareTo === 'group' || shareTo === 'page'
                  ? openDialogShareToGroup
                  : openDialogShareToFriend
              }
              handleClose={() => {
                setOpenDialogShareToFriend(false);
                setOpenDialogShareToGroup(false);
              }}
              isSharePost={true}
            />
          )}
          <CUPost
            type="header-post"
            group={null}
            groupShared={groupSelected}
            course={course?.info}
            openCUPost={openDialogShare}
            setOpenCUPost={setOpenDialogShare}
            handleFinal={() => setOpenDialogShare(false)}
            share={true}
          />
          {openSnackbar && (
            <SnackbarNotification
              open={openSnackbar}
              setOpen={setOpenSnackbar}
              code={noti?.code}
              message={noti?.message}
            />
          )}
          {openDialogInvite && course?.id && (
            <DialogInvite
              open={openDialogInvite}
              setOpen={setOpenDialogInvite}
              title="Mời tham gia dự án"
              growId={course?.id}
            />
          )}
        </>
      )}
    </React.Fragment>
  );
}
