import React, { useEffect, useState } from 'react';
import { makeStyles, createStyles, useTheme } from '@mui/styles';
import {
  Theme,
  Typography,
  IconButton,
  Box,
  LinearProgress,
  LinearProgressProps,
  Divider
} from '@mui/material';
import { useRouteMatch } from 'react-router-dom';
import ProfileHeader from './ProfileHeader';
import ProfileBody from './ProfileBody';
import { useDispatch, useSelector } from 'react-redux';
import { getColorGradient } from 'src/helpers/common';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogUpdateGrow from './ProfileBody/GrowDetailTab/DetailGrowIntro/DialogUpdateGrow';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import CUPost from 'src/components/CUPost';
import { searchFriendUser } from 'src/apis/socialUser';
import {
  createInviteGrow,
  interesteGrowApi,
  noInteresteGrowApi
} from 'src/apis/socialGrow.api';
import { getListGroupApi } from 'src/apis/socialGroup';
import { updateGrow } from 'src/store/action/socialGrowAction';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import { buttonColor } from 'src/constants/styles';
import {} from 'src/store/action/socialScrollAction';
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
  (themes: Theme) =>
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
      }
    }),
  { index: 1 }
);

interface Props {
  refScroll?: any;
  grow?: any;
}

export default function GrowDetail(props: Props) {
  const { refScroll, grow } = props;
  const classes = useStyles();
  const [keyTab, setKeyTab] = React.useState({ id: 'about' });
  const dispatch = useDispatch();
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: 'background.primary'
  });
  const theme = useTheme();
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
  const [openSnackbar, setOpenSnackbar] = useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    useState<any>(false);
  const [openDialogShareToFriend, setOpenDialogShareToFriend] =
    React.useState<any>(false);
  const [shareTo, setShareTo] = useState<any>('');
  React.useEffect(() => {
    fetchGroup({ tab: 'join' });
  }, []);
  let timeNow: any = new Date();
  let timeEndGrow: any = new Date(grow?.info.due_date);
  const fetchGroup = async params => {
    let response = await getListGroupApi(params);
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
    if (grow?.info && Object.keys(grow?.info)?.length) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : grow?.info.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [
    JSON.stringify(grow?.info),
    JSON.stringify(imageUpload),
    JSON.stringify(theme)
  ]);

  const handleJoinGrow = async (typeJoin: any) => {
    let response;
    if (typeJoin === 'interested' && grow?.info?.id) {
      response = await interesteGrowApi(grow?.info.id);
    } else if (typeJoin === 'no_interested' && grow?.info?.id) {
      response = await noInteresteGrowApi(grow?.info.id);
    }
    if (response.status === 200) {
      // dispatch(getGrowDetailRequest(grow?.info?.id));
      dispatch(updateGrow(typeJoin === 'interested' ? true : false));
    }
  };

  const renderContentGrowDetail = () => {
    if (
      (paramsPath?.id && !paramsPath?.key) ||
      (paramsPath?.id && paramsPath?.key)
    ) {
      if (
        !paramsPath.key ||
        ['discussion', 'about', 'faq', 'file', 'video', 'backer'].includes(
          paramsPath.key
        )
      ) {
        if (paramsPath.id !== 'search') {
          return (
            <div className={classes.root}>
              <Box sx={bgColor} className={classes.wrapHeader}>
                {grow?.info && (
                  <ProfileHeader
                    keyTab={keyTab}
                    setKeyTab={setKeyTab}
                    id={paramsPath.id}
                    growInfo={grow?.info}
                    setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                    setOpenDialogShareToFriend={setOpenDialogShareToFriend}
                    handleJoinGrow={handleJoinGrow}
                    setOpenDialogShare={setOpenDialogShare}
                    meInfo={meInfo}
                    setShareTo={setShareTo}
                    setOpenSnackbar={setOpenSnackbar}
                    setNoti={setNoti}
                  />
                )}
              </Box>
              {grow?.info && (
                <ProfileBody
                  keyTab={keyTab}
                  refScroll={refScroll}
                  idPostDetail={paramsPath.id}
                  growInfo={grow}
                  renderDescription={renderDescription}
                  renderIntroVideo={renderIntroVideo}
                  renderAddInfoGrow={
                    optionUpdate.filter((el: any) => el?.disabled)?.length ==
                      optionUpdate.length ||
                    hiddenAddInfo ||
                    !grow?.info?.project_relationship?.host_project
                      ? undefined
                      : renderAddInfoGrow
                  }
                  setOpenDialogShareToGroup={setOpenDialogShareToGroup}
                  listUserSuggest={listUserSuggest}
                  listGroup={listGroup}
                  setShareTo={setShareTo}
                />
              )}
            </div>
          );
        } else {
          return (
            <Box
              className={classes.root}
              sx={{
                minHeight: '100vh'
              }}
            >
              <div>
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
      description: 'Giới thiệu về dự án cho các thành viên',
      icon: grow?.info?.description_project ? (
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
      disabled: grow?.info?.description_project ? true : false,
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
      icon: grow?.info?.banner ? (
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
      disabled: grow?.info?.banner ? true : false,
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
      icon: grow?.info?.statuses_count ? (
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
      disabled: grow?.info?.statuses_count ? true : false,
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    },
    {
      id: 'share_group',
      field_type: 'button',
      startIcon: 'fa-light fa-users',
      title: 'Chia sẻ trong nhóm',
      description: 'Đăng dự án lên nhóm liên quan để tăng mức độ nhận biết',
      icon:
        grow?.info?.shares_count > 0 ? (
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
      openDialogUpdate: true,
      disabled: grow?.info?.shares_count ? true : false,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?'
    }
  ];

  const renderAddInfoGrow = () => {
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
          Khi bạn hoàn tất danh sách này, dự án có thể thu hút nhiều khách mời
          hơn.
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
              height: '100%',
              margin: '4px 0px',
              backgroundColor: 'background.primary'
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
              color: theme.palette.mode === 'dark' ? '#e2e2e2' : '#717171'
            }}
            description={el.description}
            action={() => el.action()}
          />
        ))}
      </Box>
    );
  };

  const renderIntroVideo = video => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          margin: '20px 6px 12px 6px',
          width: '100%'
        }}
      >
        <Typography className={classes.typography} variant="h6">
          <b>Video giới thiệu</b>
        </Typography>
        <div style={{ width: '100%', padding: '12px' }}>
          {grow?.info?.introduction_video?.remote_url === 'pending' ? (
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
            <WatchPlayer type="video" video={video} autoPlay={false} />
          )}
        </div>
      </Box>
    );
  };

  const renderDescription = (title, content: any) => {
    return (
      <Box
        sx={{
          backgroundColor: 'background.primary',
          borderRadius: '10px',
          padding: '12px',
          margin: '20px 0px 6px 6px',
          width: '100%'
        }}
      >
        <Typography className={classes.typography} variant="h6">
          <b>{title}</b>
        </Typography>
        <div style={{ width: '100%', padding: '12px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Typography sx={{ fontSize: 15, wordBreak: 'break-word' }}>
              {content}
            </Typography>
          </div>
        </div>
      </Box>
    );
  };

  const handleCloseDialogUpdate = () => {
    setOpenDialogUpdate(false);
  };

  const handleSearchUser = async (keyword: any, limit: any) => {
    try {
      let response: any = await searchFriendUser(
        meInfo?.id,
        keyword === ''
          ? {
              limit: limit,
              excluded_invitation_project: grow?.info.id
            }
          : { keyword: keyword, excluded_page: grow?.info.id, limit: limit }
      );
      if (response.status === 200) {
        let newDataSearch: any = response.data?.data?.map((el: any) => ({
          id: el.id,
          title: el.display_name,
          avatar_icon: el?.avatar_media
            ? el?.avatar_media.show_url ?? el?.avatar_media?.preview_url
            : el?.avatar_static,
          button: {
            label: 'Mời',
            style: { width: '50px' },
            inherit: true,
            action: () => {
              handleInviteUser(el.id);
            },
            disabled: timeNow - timeEndGrow > 0 ? true : false,
            loading: idsInvited.includes(el.id) ? true : false
          },
          styleAvatar: { height: 40, width: 40 },
          styleImgAvatar: { height: 39, width: 39 },
          styleButton: { padding: 0 }
        }));
        setListUserSuggest(newDataSearch);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleInviteUser = async (idUser: any) => {
    let tempListInvited: any = idsInvited.concat([idUser]);

    let response: any = await createInviteGrow(grow?.info.id, [idUser]);
    if (response.status === 200) {
      setIdsInvited(tempListInvited);
    }
  };

  React.useEffect(() => {
    if (grow?.info?.id) {
      handleSearchUser('', 3);
    }
  }, [JSON.stringify(grow?.info?.id), JSON.stringify(idsInvited)]);

  // 28-06-2024
  // Grow tạo bởi page và có cả người đồng tổ chức. Hành động của người đồng tổ chức bởi side effect này
  // bị coi là admin của page. Tại thời điểm cmt này, select role tương tác đã bị xóa. Các tương tác với
  // dự án tạo bởi page được coi là các hành đồng của page tạo
  // React.useEffect(() => {
  //   if (grow?.info?.page_owner && Object.keys(grow?.info).length) {
  //     dispatch(
  //       roleEditPreviewDetailPage({
  //         role: 'admin',
  //         idPage: grow?.info?.page_owner?.id,
  //         avatar_media: grow?.info?.page_owner?.avatar_media,
  //         title: grow?.info?.page_owner?.title
  //       })
  //     );
  //   }
  // }, [JSON.stringify(grow?.info)]);
  return (
    <React.Fragment>
      {renderContentGrowDetail()}
      <DialogUpdateGrow
        title="Bổ sung thông tin Dự án"
        open={openDialogUpdate}
        handleClose={handleCloseDialogUpdate}
        buttonUpdate={true}
        infoUpdate={fieldUpdate}
        growInfo={grow?.info}
      />
      <CUPost
        type={'project'}
        typePost={'only-post'}
        openCUPost={openCUPost}
        setOpenCUPost={setOpenCUPost}
        projectInfo={grow?.info}
        placeCreatePost={true}
      />
      {(openDialogShareToFriend || openDialogShareToGroup) && (
        <DialogShareToGroup
          shareTo={shareTo}
          placeCreatePost={true}
          projectShared={grow?.info}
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
        project={grow?.info}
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
    </React.Fragment>
  );
}
