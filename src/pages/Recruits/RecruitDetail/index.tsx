import React, { useEffect, useState } from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import {
  Theme,
  Typography,
  IconButton,
  Box,
  LinearProgress,
  LinearProgressProps,
  Divider,
  ListItem,
  ListItemText,
  ListItemAvatar
} from '@mui/material';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';

import { useRouteMatch } from 'react-router-dom';
import ProfileHeader from './ProfileHeader';
import ProfileBody from './ProfileBody';
import { useDispatch, useSelector } from 'react-redux';
import { getColorGradient } from 'src/helpers/common';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogUpdateRecruit from './ProfileBody/RecruitDetailTab/DetailRecruitIntro/DialogUpdateRecruit';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import CUPost from 'src/components/CUPost';
import { searchFriendUser } from 'src/apis/socialUser';
import {
  createInviteRecruit,
  getListUserApplyRecruit,
  interesteRecruitApi,
  noInteresteRecruitApi
} from 'src/apis/socialRecruit.api';
import { useTheme } from '@mui/material/styles';
import { getListGroupApi } from 'src/apis/socialGroup';
import {
  notiMobileCvRecruit,
  updateFollowRecruit
} from 'src/store/action/socialRecruitAction';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
// import { roleEditPreviewDetailPage } from 'src/store/action/socialPageAction';
import levelImg from 'src/assets/images/cap bac.svg';
import genderImg from 'src/assets/images/gioi tinh.svg';
import workImg from 'src/assets/images/hinhthuclamviec.svg';
import expImg from 'src/assets/images/Kinh nghiem.svg';
import wageImg from 'src/assets/images/Mucluong.svg';
import numberImg from 'src/assets/images/so luong.svg';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import { convertMoney } from 'src/helpers/string';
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
const useStyles = makeStyles(
  (theme: Theme) =>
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
      }
    }),
  { index: 1 }
);

interface TypeNoti {
  code: number;
  message: string;
}

export default function RecruitDetail(props) {
  const { refScroll, recruit } = props;
  const classes = useStyles();
  const [keyTab, setKeyTab] = React.useState({ id: 'about' });
  const dispatch = useDispatch();
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const match: any = useRouteMatch();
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
  const [cvSelect, setCVSelect] = useState<any>(null);
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [openDialogShareToFriend, setOpenDialogShareToFriend] =
    React.useState<any>(false);
  const [shareTo, setShareTo] = useState<any>('');
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [listData, setListData] = useState<any>([]);
  const [openAl, setOpenAl] = React.useState({
    text: '',
    boolean: false,
    code: 0
  });
  const [noti, setNoti] = React.useState<TypeNoti>({
    code: 200,
    message: ''
  });
  const notiMobile = useSelector(state => state.recruitReducer.notiMobile);
  const handleNotiMobileSuccess = React.useCallback(() => {
    if (notiMobile === true) {
      setOpenAl({
        text: 'Nộp cv thành công',
        boolean: true,
        code: 200
      });
      setTimeout(() => {
        dispatch(notiMobileCvRecruit(null));
      }, 1000);
    }
  }, [notiMobile, dispatch]);
  const handleNotiMobileNotSuccess = React.useCallback(() => {
    if (notiMobile === false) {
      setOpenAl({
        text: 'Nộp cv không thành công',
        boolean: true,
        code: 500
      });
      setTimeout(() => {
        dispatch(notiMobileCvRecruit(null));
      }, 1000);
    }
  }, [notiMobile, dispatch]);

  React.useEffect(() => {
    fetchGroup({ tab: 'join' });
    handleNotiMobileSuccess();
    handleNotiMobileNotSuccess();
  }, [handleNotiMobileSuccess, handleNotiMobileNotSuccess]);

  const fetchData = async (id: any) => {
    let response = await getListUserApplyRecruit(id, 'GET');
    if (response.status === 200) {
      setListData(response.data);
    }
  };

  useEffect(() => {
    if (match.params.key === 'about' || match.params.key === 'listUser') {
      fetchData(match.params.id);
    }
  }, [match.params.key]);
  const handleRenderWorkExperience = work_experience => {
    switch (work_experience) {
      case 'less_than_one':
        return 'Dưới 1 năm kinh nghiệm';
      case 'one':
        return '1 năm kinh nghiệm';
      case 'two':
        return '2 năm kinh nghiệm';
      case 'three':
        return '3 năm kinh nghiệm';
      case 'four':
        return '4 năm kinh nghiệm';
      case 'five':
        return '5 năm kinh nghiệm';
      case 'more_than_five':
        return 'Trên 5 năm kinh nghiệm';
      default:
        return '';
    }
  };
  const fetchGroup = async params => {
    let response = await getListGroupApi(params);
    if (response.status === 200) {
      let tempData: any = response.data.data.map((el: any) => ({
        id: el.id,
        avatar_icon: el?.banner
          ? el?.banner?.url
          : 'https://scontent.fhan5-7.fna.fbcdn.net/v/t39.30808-1/259797092_614511726407650_6406416760740572815_n.jpg?stp=c0.1.40.40a_cp0_dst-jpg_p40x40&_nc_cat=103&ccb=1-7&_nc_sid=7206a8&_nc_ohc=P7f3ToSfvSMAX8672DC&_nc_ht=scontent.fhan5-7.fna&oh=00_AT-cZIQSunRNRthbec35QK3h_dM03YHOEOIuEfU-9hYLxw&oe=62EEF21B',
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

  const handleJoinRecruit = async (typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && recruit?.info?.id) {
      response = await interesteRecruitApi(recruit?.info.id);
    } else if (typeJoin === 'no_interested' && recruit?.info?.id) {
      response = await noInteresteRecruitApi(recruit?.info.id);
    }
    if (response.status === 200) {
      // dispatch(getRecruitDetailRequest(recruit?.info?.id));
      dispatch(updateFollowRecruit(typeJoin === 'interested' ? true : false));
    }
  };

  const renderContentRecruitDetail = () => {
    if (
      (paramsPath?.id && !paramsPath?.key) ||
      (paramsPath?.id && paramsPath?.key)
    ) {
      if (!paramsPath.key || ['listUser', 'about'].includes(paramsPath.key)) {
        if (paramsPath.id !== 'search') {
          return (
            <Box className={classes.root}>
              <Box
                className={classes.wrapHeader}
                sx={{ backgroundColor: 'background.primary' }}
              >
                {recruit?.info && (
                  <ProfileHeader
                    keyTab={keyTab}
                    setKeyTab={setKeyTab}
                    id={paramsPath.id}
                    recruitInfo={recruit?.info}
                    setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                    setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                    handleJoinRecruit={handleJoinRecruit}
                    setOpenDialogShare={setOpenDialogShare}
                    meInfo={meInfo}
                    setShareTo={setShareTo}
                    setCVSelect={setCVSelect}
                    cvSelect={cvSelect}
                    openSnackbar={openSnackbar}
                    setOpenSnackbar={setOpenSnackbar}
                    setListData={setListData}
                    listData={listData}
                    setOpenAl={setOpenAl}
                    setNoti={setNoti}
                    openAl={openAl}
                  />
                )}
              </Box>
              {recruit?.info && (
                <ProfileBody
                  keyTab={keyTab}
                  refScroll={refScroll}
                  idPostDetail={paramsPath.id}
                  recruitInfo={recruit}
                  renderDetailRecruit={renderDetailRecruit}
                  renderInforCommon={renderInforCommon}
                  renderAddInfoRecruit={
                    optionUpdate.filter((el: any) => el?.disabled)?.length ==
                      optionUpdate.length || hiddenAddInfo
                      ? undefined
                      : renderAddInfoRecruit
                  }
                  setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                  listUserSuggest={listUserSuggest}
                  listGroup={listGroup}
                  setShareTo={setShareTo}
                  setCVSelect={setCVSelect}
                  cvSelect={cvSelect}
                  openSnackbar={openSnackbar}
                  setOpenSnackbar={setOpenSnackbar}
                  setListData={setListData}
                  listData={listData}
                />
              )}
            </Box>
          );
        } else {
          return (
            <Box
              className={classes.root}
              sx={{
                height: 'calc(100vh)'
              }}
            >
              <div style={{ minWidth: '780px' }}>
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
      description: 'Giới thiệu về tuyển dụng cho các thành viên',
      icon: recruit?.info?.job_description ? (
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
      disabled: recruit?.info?.job_description ? true : false,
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
      icon: recruit?.info?.banner ? (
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
      disabled: recruit?.info?.banner ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'start_discussion',
      field_type: 'button',
      startIcon: 'fa-light fa-pen-to-square',
      title: 'Bắt đầu cuộc thảo luận',
      description: 'Bắt đầu cuộc trò chuyện để tạo sự phấn khích',
      icon: recruit?.info?.statuses_count ? (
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
        setOpenCUPost(true);
      },
      disabled: recruit?.info?.statuses_count ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'share_group',
      field_type: 'button',
      startIcon: 'fa-light fa-users',
      title: 'Chia sẻ trong nhóm',
      description:
        'Đăng tuyển dụng lên nhóm liên quan để tăng mức độ nhận biết',
      icon: (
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
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    }
  ];

  const renderAddInfoRecruit = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          margin: '6px',
          width: '100%'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Thêm vài chi tiết cuối cùng</b>
          </Typography>
          <IconButton
            aria-label="upload picture"
            component="label"
            sx={{
              color: '#323232',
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
          Khi bạn hoàn tất danh sách này, tuyển dụng có thể thu hút nhiều khách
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
        <Divider sx={{ margin: '16px 5px 0px' }} />
        {optionUpdate.map((el: any) => (
          <IconButtonOptions
            startIcon={el.startIcon}
            name={el.title}
            style={{
              width: '100%',
              justifyContent: 'space-between',
              height: 56,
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
      contentTopPrev: 'Mức lương',
      contentBottomPrev: `Từ ${convertMoney(
        recruit?.info?.salary_min ? recruit?.info?.salary_min : 0
      )} đến ${convertMoney(
        recruit?.info?.salary_max ? recruit?.info?.salary_max : 0
      )}`,
      iconBefore: numberImg,
      contentTopBefore: 'Số lượng tuyển',
      contentBottomBefore: recruit?.info?.recruitments_count
    },
    {
      id: 2,
      iconPrev: workImg,
      contentTopPrev: 'Hình thức làm việc',
      contentBottomPrev:
        recruit?.info?.working_form === 'fulltime'
          ? 'Toàn thời gian'
          : recruit?.info?.working_form === 'parttime'
          ? 'Bán thời gian'
          : recruit?.info?.working_form === 'internship'
          ? 'Thực tập'
          : recruit?.info?.working_form === 'remote'
          ? 'Làm từ xa'
          : '',
      iconBefore: levelImg,
      contentTopBefore: 'Cấp bậc',
      contentBottomBefore:
        recruit?.info?.level === 'staff'
          ? 'Nhân viên'
          : recruit?.info?.level === 'leader'
          ? 'Trưởng phòng'
          : recruit?.info?.level === 'internship'
          ? 'Thực tập sinh'
          : recruit?.info?.level === 'manager'
          ? 'Quản lý'
          : ''
    },
    {
      id: 3,
      iconPrev: genderImg,
      contentTopPrev: 'Giới tính',
      contentBottomPrev:
        recruit?.info?.gender === 'all'
          ? 'Không yêu cầu'
          : recruit?.info?.gender === 'men'
          ? 'Nam'
          : recruit?.info?.gender === 'women'
          ? 'Nữ'
          : '',
      iconBefore: expImg,
      contentTopBefore: 'Kinh nghiệm',
      contentBottomBefore: handleRenderWorkExperience(
        recruit?.info?.work_experience
      )
    }
  ];
  const renderItem = (iconImg: any, contentTop: any, contentBottom: any) => {
    return (
      <ListItem
        style={{
          borderRadius: 10,
          paddingLeft: 5,
          marginLeft: 5
        }}
      >
        <ListItemAvatar
          className={classes.icon}
          style={{
            width: 31,
            minWidth: 31,
            height: 31
          }}
        >
          <img
            style={{
              height: 30,
              width: 30,
              borderRadius: '50%',
              objectFit: 'cover'
            }}
            src={iconImg}
            alt="icons"
          />
        </ListItemAvatar>
        <div>
          <ListItemText
            style={{ marginLeft: 10 }}
            primary={
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 600
                }}
              >
                {contentTop}
              </Typography>
            }
            secondary={
              <Typography
                sx={{
                  fontSize: 12
                }}
              >
                {contentBottom}
              </Typography>
            }
          />
        </div>
      </ListItem>
    );
  };
  const renderInforCommon = () => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          margin: '6px',
          borderRadius: '10px',
          padding: '0px 8px 8px 8px',
          width: '100%'
        }}
      >
        <div
          style={{
            width: '100%',
            // display: 'flex',
            // justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography className={classes.typography} variant="h6">
            <b>Thông tin chung</b>
          </Typography>
          {listInformationCommon.map((el: any, index) => (
            <div
              key={index + ' '}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center'
                // padding: '20px'
              }}
            >
              {renderItem(el.iconPrev, el.contentTopPrev, el.contentBottomPrev)}
              {renderItem(
                el.iconBefore,
                el.contentTopBefore,
                el.contentBottomBefore
              )}
            </div>
          ))}
        </div>
      </Box>
    );
  };

  const renderDetailRecruit = (title: any, content: any) => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          margin: '6px',
          width: '100%'
        }}
      >
        <Typography className={classes.typography} variant="h6">
          {title}
        </Typography>
        <div
          style={{
            width: '100%',
            padding: '12px'
          }}
        >
          {[{ type: 'private', label: '1 người đã phản hồi' }].map(el => (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '12px'
              }}
            >
              {/* <i
                className="fa-solid fa-user-group"
                aria-hidden="true"
                style={{ color: '#717171', marginRight: '8px' }}
              ></i> */}

              <div
                style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
                dangerouslySetInnerHTML={{
                  __html: content
                }}
              ></div>
            </div>
          ))}
        </div>
      </Box>
    );
  };

  const handleCloseDialogUpdate = () => {
    setOpenDialogUpdate(false);
  };

  const handleSearchUser = async (keyword: any, limit: any) => {
    let response: any = await searchFriendUser(
      meInfo?.id,
      keyword === ''
        ? {
            limit: limit,
            excluded_invitation_recruit: recruit?.info.id
          }
        : { keyword: keyword, excluded_page: recruit?.info.id, limit: limit }
    );
    if (response.status === 200) {
      let newDataSearch: any = response.data?.data?.map((el: any) => ({
        id: el.id,
        title: el.display_name,
        avatar_icon: el?.avatar_media
          ? el?.avatar_media?.show_url ?? el?.avatar_media?.preview_url
          : el?.avatar_static,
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
        styleButton: { padding: 0 }
      }));
      setListUserSuggest(newDataSearch);
    }
  };

  const handleInviteUser = async (idUser: any) => {
    let tempListInvited: any = idsInvited.concat([idUser]);
    let response: any = await createInviteRecruit(recruit?.info.id, [idUser]);
    if (response.status === 200) {
      setIdsInvited(tempListInvited);
    }
  };

  React.useEffect(() => {
    if (recruit?.info?.id) {
      handleSearchUser('', 3);
    }
  }, [JSON.stringify(recruit?.info?.id), JSON.stringify(idsInvited)]);

  // Chọn role trong tuyển dụng đã bị xóa. Mặc định vào tuyển dụng được tạo bởi page,
  // các hành động sẽ được tính là hành động của page
  // Lỗi người đồng tổ chức vào , không phải admin của page nhưng do side effect này thành admin page tạo
  // React.useEffect(() => {
  //   if (recruit?.info?.page_owner && Object.keys(recruit?.info).length) {
  //     dispatch(
  //       roleEditPreviewDetailPage({
  //         role: 'admin',
  //         page_owner_id: recruit?.info?.page_owner?.id,
  //         avatar_media: recruit?.info?.page_owner?.avatar_media,
  //         title: recruit?.info?.page_owner?.title
  //       })
  //     );
  //   }
  // }, [JSON.stringify(recruit?.info)]);

  return (
    <React.Fragment>
      {renderContentRecruitDetail()}
      <DialogUpdateRecruit
        title="Bổ sung thông tin Tuyển dụng"
        open={openDialogUpdate}
        handleClose={handleCloseDialogUpdate}
        buttonUpdate={true}
        infoUpdate={fieldUpdate}
        recruitInfo={recruit?.info}
      />
      <CUPost
        type="recruit"
        typePost={'only-post'}
        openCUPost={openCUPost}
        setOpenCUPost={setOpenCUPost}
        recruitInfo={recruit?.info}
      />
      {(openDialogShareToFriend || openDialogShareToGroup) && (
        <DialogShareToGroup
          shareTo={shareTo}
          recruitShared={recruit?.info}
          setOpenAl={setOpenAl}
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
        recruit={recruit?.info}
        openCUPost={openDialogShare}
        setOpenCUPost={setOpenDialogShare}
        handleFinal={() => setOpenDialogShare(false)}
        setOpenAl={setOpenAl}
      />
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={200}
          message={noti.message}
        />
      )}
      {openAl?.boolean && (
        <SnackbarNotification
          open={openAl?.boolean}
          setOpen={setOpenAl}
          code={openAl?.code}
          message={openAl?.text}
        />
      )}
    </React.Fragment>
  );
}
