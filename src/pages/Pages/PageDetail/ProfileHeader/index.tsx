import VerifiedIcon from '@mui/icons-material/Verified';
import {
  Box,
  Divider,
  IconButton,
  Link,
  Theme,
  Tooltip,
  TooltipProps,
  Typography,
  tooltipClasses
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  useHistory,
  useLocation,
  useParams,
  useRouteMatch
} from 'react-router-dom';
import noti from 'src/assets/images/Noti.svg';
import avatar_default from 'src/assets/images/avatar_default.jpg';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { PATHS } from 'src/constants/paths';
import {
  boxShadow,
  buttonColor,
  buttonColorHover,
  lineClamp
} from 'src/constants/styles';
import {
  createRoomChatPage,
  getSubscriptionRoom
} from 'src/apis/socialChat.apis';
import { likeFollowPage, updatePageApi } from 'src/apis/socialPages.api';
import { crudBookmarkApi } from 'src/apis/socialPost.api';
import { blockPages, unBlockPages } from 'src/apis/socialUser';
import {
  getMessageAutomatic,
  selectedUserBoxChat
} from 'src/store/action/socialChatAction';
import {
  getPageDetailReq,
  roleEditPreviewDetailPage,
  roleEditPreviewDetailUser
} from 'src/store/action/socialPageAction';
import ButtonCustom from 'src/components/Button/Button';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import CUPost from 'src/components/CUPost';
import DialogCUMoment from 'src/components/Dialog/DialogCUMoment';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import DialogCreateCollectionSaved from 'src/components/Dialog/DialogCreateCollectionSaved';
import AvatarBanner from 'src/components/Dialog/DialogEditProfile/AvatarBanner';
import DialogLayoutProfile from 'src/components/Dialog/DialogEditProfile/DialogLayoutProfile';
import DialogInvite from 'src/components/Dialog/DialogInvite';
import DialogReport from 'src/components/Dialog/DialogReport';
import DialogSearch from 'src/components/Dialog/DialogSearch';
import DialogUpdatePage from 'src/components/Dialog/DialogUpdatePage';
import HeaderFixed from 'src/components/Header/HeaderFixed';
import HeaderUploadBanner from 'src/components/Header/HeaderUploadBanner';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import ProfileCardImage from 'src/components/ProfileCardImage/Index';
import SocialCutImage from 'src/components/SocialCutImage/SocialCutImage';
import SocialHeaderTab from 'src/components/SocialHeaderTab';
import DialogUpdateInfoPage from '../ProfileBody/Intro/DialogUpdatePage';

import Dexie from 'dexie';
import DialogShopReport from 'src/components/Dialog/DialogShopReport';
import { getShopReportListReasons } from 'src/apis/socialMarketplace.api';
// import { urlRocketChat } from 'src/util/config';
import { limitText } from 'src/common/limitText';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center'
      },
      headerProfile: {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center'
      },
      banner: {
        width: '100%',
        minHeight: 358,
        display: 'flex',
        justifyContent: 'center',
        paddingBottom: 20
      },
      avatar: {
        marginTop: -100,
        zIndex: 15,
        border: '5px solid #fff',
        cursor: 'pointer',
        backgroundColor: '#bdbdbd'
      },
      cardContent: {
        backgroundColor: 'transparent'
      },
      headerProfileDetail: {
        display: 'flex',
        alignItems: 'flex-end',
        width: '100%'
      },
      textName: {
        fontWeight: 'bold !important',
        wordBreak: 'break-word',
        ...lineClamp(2)
      } as any,
      textAction: {
        color: '#65676b',
        fontFamily: 'inherit',
        fontWeight: 600
      },
      typography: {
        fontSize: '17px !important'
      },
      wrapAvatarEdit: {
        position: 'absolute',
        bottom: '10%',
        left: '70%',
        zIndex: 10,
        backgroundColor: theme.palette.button.primary.hover,
        borderRadius: '50%'
      },
      textValue: {
        fontSize: 12,
        maxWidth: '270px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      },
      boxHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '0px 22px',
        width: '100%',
        maxWidth: '1200px'
      }
    }),
  { index: 1 }
);

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 14,

    ...boxShadow
  }
}));

interface Props {
  pageInfo?: any;
  keyTab?: any;
  setKeyTab?: React.Dispatch<React.SetStateAction<any>> | any;
  meInfo?: any;
  bgColor?: any;
  setOpenSnackbar?: React.Dispatch<React.SetStateAction<any>> | any;
  setNoti?: React.Dispatch<React.SetStateAction<any>> | any;
  type?: string | any;
}

export default function Index(props: Props) {
  const {
    pageInfo,
    keyTab,
    setKeyTab,
    meInfo,
    bgColor,
    setOpenSnackbar,
    setNoti,
    type
  } = props;
  const history = useHistory();
  const match = useRouteMatch();
  let dataParams = useParams() as any;
  let id: any;
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  let query = useQuery();
  if (type === 'marketplace') id = query.get('page_id');
  else id = dataParams.id;
  const dispatch = useDispatch();
  const theme: Theme = useTheme();
  const [openAvatarEdit, setOpenAvatarEdit] = useState(false);
  const [openDialogSearch, setOpenDialogSearch] = useState(false);
  const [openMoment, setOpenMoment] = useState<any>(false);
  const [openDialogInvite, setOpenDialogInvite] = useState(false);
  const [openDialogCreateUsername, setOpenDialogCreateUsername] =
    useState(false);
  const [openDialogActionButton, setOpenDialogActionButton] =
    useState<any>(null);
  const [openDialogReport, setOpenDialogReport] = React.useState(false);
  const [openShopReportDialog, setOpenShopReportDialog] = React.useState(false);
  const [keyTabAvatar, setKeyTabAvatar] = React.useState('');
  const [files, setFiles] = React.useState<any>([]);
  const listReport = useSelector(
    (state: any) => state.socialReportReducer.listReport
  );
  const rolePreviewEdit: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );

  const [openDialogBlock, setOpenDialogBlock] = useState<any>(null);
  const [frameAvatar, setFrameAvatar] = React.useState<any>(null);

  const classes = useStyles();

  const isButtonResolution = useMatchMedia(
    rolePreviewEdit?.role ? '(min-width:1001px)' : '(min-width:947px)',
    true
  );
  const responsiveHeader = useSelector(
    (state: any) => state.headerReducer.width
  );
  const isResponsive = useMatchMedia('(max-width:999px)', true);
  const isShopResponsive = useMatchMedia('(max-width:1300px)', true);
  const isMobile = useMatchMedia('(min-width:500px)', true);
  const [buttonUpdate, setButtonUpdate] = useState<any>(null);
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const [displayHeader, setDisplayHeader] = React.useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [openDialogShare, setOpenDialogShare] = React.useState<boolean>(false);
  const [listReasons, setListReasons] = React.useState<any>([]);
  const [openDialogCreateCollection, setOpenDialogCreateCollection] =
    React.useState<any>(null);
  const responsiveRedux = useSelector((state: any) => state?.scrollReducer);
  const { marginRight } = responsiveRedux || {};
  const [initialScrollTop, setInitialScrollTop] = React.useState(0);
  const scrollBody = useSelector((state: any) => state.scrollReducer.position);

  useEffect(() => {
    const heightScroll = window.scrollY;
    if (heightScroll > 0) {
      setInitialScrollTop(heightScroll);
    }
  }, [window.scrollY]);

  React.useEffect(() => {
    if (scrollBody) {
      if (['hidden', 'auto'].includes(scrollBody)) {
        if (scrollBody == 'hidden') {
          document.body.style.paddingRight = '0px';
        }
      } else {
        document.body.style.position = scrollBody;
        window.scrollTo(0, initialScrollTop);
      }
    }
  }, [scrollBody]);
  useEffect(() => {
    if (buttonUpdate?.key && !buttonUpdate?.value) {
      updateButtonActionPage(buttonUpdate);
    }
  }, [buttonUpdate?.key]);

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

  const fetchListReasons = async () => {
    try {
      const res = await getShopReportListReasons();
      if (res.status === 200) {
        const data = res.data;
        setListReasons(data);
      }
    } catch (error) {}
  };

  React.useEffect(() => {
    fetchListReasons();
  }, []);

  const handleUpdateProfile = async data => {
    let response = await updatePageApi(id, data);
    if (response.status === 200) {
      dispatch(getPageDetailReq(id));
    }
  };
  const handleCreateChatPage = async (pageInfo: any) => {
    try {
      const userId = localStorage.getItem('userId');
      let response = await createRoomChatPage({ prid: pageInfo.id });
      const db: any = await new Dexie(`chat_emso_db_${userId}`);
      db.version(1).stores({
        conversations: '++rid',
        conversations_pinned: '++rid'
      });
      if (response.status === 200) {
        const roomId = response.data.discussion?._id;

        dispatch(getMessageAutomatic(response.data.automatic_reply));

        const res = await getSubscriptionRoom(roomId);
        dispatch(selectedUserBoxChat(res.data.subscription));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUnbookmark = async (data: any) => {
    try {
      let res = await crudBookmarkApi('DELETE', null, data, '1', null);
      if (res.status === 200) {
        dispatch(getPageDetailReq(id));
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Bỏ lưu thành công.'
        });
      }
    } catch (e) {
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Bỏ lưu thất bại.Vui lòng thử lại sau!'
      });
    }
  };

  const listButton: any = [
    {
      id: 'home',
      label: 'Trang chủ',
      action: () => {
        setKeyTab({ id: 'home' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home?page_id=${id}`);
        } else {
          history.push(`/page/${id}`);
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1100px)' : '(min-width:700px)',
        true
      ),
      disabled: false
    },
    {
      id: 'about',
      label: 'Giới thiệu',
      action: () => {
        setKeyTab({ id: 'about' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/about`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/about?page_id=${id}`);
        } else {
          history.push(`/page/${id}/about`);
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1200px)' : '(min-width:800px)',
        true
      ),
      disabled: false
    },
    {
      id: 'file',
      label: 'Ảnh',
      action: () => {
        setKeyTab({ id: 'file' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/file/photos`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/file?page_id=${id}`);
        } else {
          history.push(`/page/${id}/file/photos`);
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1300px)' : '(min-width:900px)',
        true
      ),
      disabled: false
    },
    {
      id: 'music',
      label: 'Music',
      action: () => {
        setKeyTab({ id: 'music' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/music`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/music?page_id=${id}`);
        } else {
          history.push(`/page/${id}/music`); //ẩn nếu không phải music
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1400px)' : '(min-width:1000px)',
        true
      ),
      disabled: false
    },
    {
      id: 'video',
      label: 'Video',
      action: () => {
        setKeyTab({ id: 'video' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/video`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/video?page_id=${id}`);
        } else {
          history.push(`/page/${id}/video`);
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1400px)' : '(min-width:1000px)',
        true
      ),
      disabled: pageInfo?.place_id ? true : false
    },
    {
      id: 'courses',
      label: 'Khóa học',
      action: () => {
        setKeyTab({ id: 'courses' });
        history.push(`/page/${id}/courses`);
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1500px)' : '(min-width:1100px)',
        true
      ),
      disabled: pageInfo?.page_purpose !== 'sell_courses'
    },
    {
      id: 'store',
      label: 'Cửa hàng',
      action: () => {
        setKeyTab({ id: 'store' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/store`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/store?page_id=${id}`);
        } else {
          history.push(`/page/${id}/store`);
        }
      },
      minWidthShowTab: useMatchMedia(
        rolePreviewEdit?.role ? '(min-width:1500px)' : '(min-width:1100px)',
        true
      ),
      disabled:
        pageInfo?.place_id ||
        pageInfo?.page_purpose === 'page_content' ||
        pageInfo?.page_purpose === 'sell_courses'
          ? true
          : false
    },
    {
      id: 'event',
      label: 'Sự kiện',
      action: () => {
        setKeyTab({ id: 'event' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/event`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/event?page_id=${id}`);
        } else {
          history.push(`/page/${id}/event`);
        }
      },
      minWidthShowTab: false,
      disabled: pageInfo?.place_id ? true : false
    },
    {
      id: 'group',
      label: 'Nhóm',
      action: () => {
        setKeyTab({ id: 'group' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/group`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/group?page_id=${id}`);
        } else {
          history.push(`/page/${id}/group`);
        }
      },
      minWidthShowTab: false,
      disabled: pageInfo?.place_id ? true : false
    },
    {
      id: 'review',
      label: 'Đánh giá',
      action: () => {
        setKeyTab({ id: 'review' });
        if (type === 'musicSpace') {
          history.push(`/music_space/detail_artist/${id}/review`);
        }
        if (type === 'marketplace') {
          history.push(`/marketplace/shop/home/review?page_id=${id}`);
        } else {
          history.push(`/page/${id}/review`);
        }
      },
      minWidthShowTab: false,
      disabled: pageInfo?.place_id ? true : false
    },
    // {
    //   id: 'community',
    //   label: 'Cộng đồng',
    //   action: () => {
    //     setKeyTab({ id: 'community' });
    //     if (type === 'musicSpace') {
    //       history.push(`/music_space/detail_artist/${id}/community`);
    //     }
    //     if (type === 'marketplace') {
    //       history.push(`/marketplace/shop/home/community?page_id=${id}`);
    //     } else {
    //       history.push(`/page/${id}/community`);
    //     }
    //   },
    //   minWidthShowTab: false,
    //   disabled: pageInfo?.place_id ? true : false
    // },
    // {
    //   id: 'deal',
    //   label: 'Ưu đãi',
    //   action: () => {
    //     setKeyTab({ id: 'deal' });
    //     if (type === 'musicSpace') {
    //       history.push(`/music_space/detail_artist/${id}/deal`);
    //     }
    //     if (type === 'marketplace') {
    //       history.push(`/marketplace/shop/home/deal?page_id=${id}`);
    //     } else {
    //       history.push(`/page/${id}/deal`);
    //     }
    //   },
    //   minWidthShowTab: false,
    //   disabled: pageInfo?.place_id ? true : false
    // },
    // {
    //   id: 'service',
    //   label: 'Dịch vụ',
    //   action: () => {
    //     setKeyTab({ id: 'service' });
    //     history.push(`/page/${id}/service`);
    //   },
    //   minWidthShowTab: useMatchMedia('(min-width:2400px)', true)
    // },
    // {
    //   id: 'live',
    //   label: 'Trực tiếp',
    //   action: () => {
    //     setKeyTab({ id: 'live' });
    //     history.push(`/page/${id}/live`);
    //   },
    //   minWidthShowTab: useMatchMedia('(min-width:2600px)', true)
    // },
    {
      id: 'more',
      label: 'Xem thêm',
      icon: (
        <i className="fa-solid fa-caret-down" style={{ color: '#65676b' }}></i>
      ),
      minWidthShowTab: true,
      disabled: pageInfo?.place_id ? true : false
    }
  ];

  const typeInteract = [
    [
      {
        id: 'interact',
        title: 'Chọn cách tương tác',
        description:
          'Đăng bài, bình luận và bày tỏ cảm xúc dưới tên trang cá nhân hoặc Trang của bạn'
      }
    ],
    [
      {
        id: pageInfo?.id,
        label: limitText(pageInfo?.title, 29),
        avatar_social: {
          type: 'avatar',
          avatarObj: pageInfo?.avatar_media ?? {
            ...meInfo?.avatar_media,
            frame: null,
            show_url: meInfo?.avatar_static
          },
          style: {
            width: 30,
            height: 30,
            margin: '0px 15px 0px 0px',
            border: '1px solid #fff'
          }
        },
        checkbox: true,
        action: () =>
          dispatch(
            roleEditPreviewDetailPage({
              role: pageInfo?.page_relationship?.role,
              page_owner_id: pageInfo?.id,
              avatar_media: pageInfo?.avatar_media,
              title: pageInfo?.title
            })
          )
      },
      {
        id: meInfo?.id,
        label: meInfo?.display_name,
        avatar_social: {
          type: 'avatar',
          avatarObj: meInfo?.avatar_media,
          style: {
            width: 30,
            height: 30,
            margin: '0px 15px 0px 0px',
            border: '1px solid #fff'
          }
        },
        checkbox: true,
        action: () =>
          dispatch(
            roleEditPreviewDetailUser({
              role: '',
              page_owner_id: null,
              avatar_media: meInfo?.avatar_media,
              title: null
            })
          )
      }
    ]
  ];
  const otherAction = [
    [
      {
        id: 'community',
        title: 'Hành động khác',
        description: `Bạn có thể dùng trang cá nhân chính của mình là ${meInfo?.display_name} để thích, theo dõi hoặc làm những việc khác với Trang này`
      }
    ],
    [
      // {
      //   id: pageInfo?.page_relationship?.like ? 'like' : 'unlikes',
      //   label: pageInfo?.page_relationship?.like ? 'Đã thích' : 'Thích',
      //   icon: 'fa-light fa-thumbs-up',
      //   styleIcon: {
      //     fontSize: '20px',
      //     color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      //   },
      //   action: () => {
      //     handleLikeFollowPage(
      //       !pageInfo?.page_relationship?.like ? 'likes' : 'unlikes'
      //     );
      //   }
      // },
      // {
      //   id: pageInfo?.page_relationship?.following ? 'follow' : 'unfollows',
      //   label: pageInfo?.page_relationship?.following
      //     ? 'Đã theo dõi'
      //     : 'Theo dõi',
      //   icon: 'fa-light fa-calendar-plus',
      //   styleIcon: {
      //     fontSize: '20px',
      //     color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      //   },
      //   action: () => {
      //     handleLikeFollowPage(
      //       !pageInfo?.page_relationship?.following ? 'follows' : 'unfollows'
      //     );
      //   }
      // },
      rolePreviewEdit?.role !== 'admin' && {
        id: 'save_page',
        label: pageInfo?.bookmarked ? 'Bỏ lưu trang' : 'Lưu trang',
        icon: 'fa-light fa-flag-swallowtail',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          if (!pageInfo?.bookmarked) {
            setOpenDialogCreateCollection(2);
          } else {
            handleUnbookmark({ bookmark_id: pageInfo?.id });
          }
        }
      },
      rolePreviewEdit?.role !== 'admin' && {
        id: 'share',
        label: 'Chia sẻ',
        icon: 'fa-light fa-share',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setOpenDialogShare(true);
        }
      },
      // {
      //   id: 'create_page',
      //   label: 'Tạo trang',
      //   icon: 'fa-light fa-flag-swallowtail',
      //   styleIcon: {
      //     fontSize: '20px',
      //     color: theme.palette.mode === 'dark' ? '#fff' : '#000'
      //   },
      //   action: () => {
      //     history.push(PATHS.PAGE_CREATE);
      //   }
      // },
      {
        id: 'search',
        label: 'Tìm kiếm',
        icon: 'fa-light fa-magnifying-glass',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => setOpenDialogSearch(true)
      },
      {
        id: 'invite',
        label: 'Mời bạn bè',
        icon: 'fa-light fa-envelope-open-text',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        action: () => {
          setOpenDialogInvite(true);
        }
      },
      {
        id: !pageInfo?.page_relationship?.block_page ? 'block' : 'unblock',
        label: !pageInfo?.page_relationship?.block_page
          ? 'Chặn trang'
          : 'Bỏ chặn trang',
        icon: 'fa-light fa-ban',
        styleIcon: {
          fontSize: '20px',
          color: theme.palette.mode === 'dark' ? '#fff' : '#000'
        },
        hidden: rolePreviewEdit?.role,
        action: () => {
          !pageInfo?.page_relationship?.block_page
            ? setOpenDialogBlock(pageInfo)
            : handleUnBlockPage(pageInfo?.id);
        }
      },
      rolePreviewEdit?.role !== 'admin' &&
        rolePreviewEdit?.role !== 'owner' && {
          id: 'report',
          label:
            pageInfo.page_purpose === 'sell_products'
              ? 'Báo cáo shop'
              : 'Báo cáo trang',
          icon: 'fa-light fa-triangle-exclamation',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#000'
          },
          action: () => {
            pageInfo.page_purpose === 'sell_products'
              ? setOpenShopReportDialog(true)
              : setOpenDialogReport(true);
          }
        }
    ]
  ];

  const otherActionAdmin = otherAction.map((subArr: any) =>
    subArr.filter(obj => !['block', 'unblock', 'report'].includes(obj?.id))
  );

  const optionUpdate: any = [
    {
      id: 'follow',
      field_type: 'button',
      startIcon: 'fa-solid fa-calendar-plus',
      title: 'Theo dõi',
      description: 'Giúp mọi người dễ dàng theo dõi trang của bạn',
      icon:
        pageInfo?.button_key === 'follow' ? (
          <i
            className="fa-solid fa-check"
            style={{
              height: 21,
              width: 21,
              fontSize: 12,
              color: '#fff',
              backgroundColor: buttonColor.backgroundColor,
              borderRadius: '50%',
              padding: '5px'
            }}
          ></i>
        ) : (
          <i
            className="fa-light fa-circle"
            style={{ fontSize: 19, marginRight: '0px' }}
          ></i>
        ),
      action: (value: any) => setButtonUpdate({ ...value, value: null })
    },
    {
      id: 'messenger',
      field_type: 'button',
      startIcon: ['admin', 'owner'].includes(rolePreviewEdit?.role) ? (
        'fa-solid fa-message'
      ) : (
        <SocialCutImage
          image={noti}
          item={{
            positionX: 0,
            positionY: -663
          }}
          zoom={0.6}
          style={{
            height: '35px',
            width: '36px',
            margin: '0px 10px 0px 0px'
          }}
        />
      ),
      title: 'Gửi tin nhắn',
      description: 'Nhận tin nhắn trong hộp thư trên trang',
      icon:
        pageInfo?.button_key === 'messenger' ? (
          <i
            className="fa-solid fa-check"
            style={{
              height: 21,
              width: 21,
              fontSize: 12,
              color: '#fff',
              backgroundColor: buttonColor.backgroundColor,
              borderRadius: '50%',
              padding: '5px'
            }}
          ></i>
        ) : (
          <i
            className="fa-light fa-circle"
            style={{ fontSize: 19, marginRight: '0px' }}
          ></i>
        ),
      action: (value: any) => setButtonUpdate({ ...value, value: null })
    },
    {
      id: 'register',
      field_type: 'button',
      startIcon: 'fa-solid fa-pen',
      title: 'Đăng ký',
      description:
        'Chọn trang web mà mọi người có thể đăng ký nhận thông báo của bạn',
      icon: (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => setButtonUpdate(value),
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Làm cách nào để mọi người đăng ký nhận bản tin hoặc dịch vụ của bạn?',
      validate: 'website_validate'
    },
    {
      id: 'about',
      field_type: 'button',
      startIcon: 'fa-solid fa-circle-info',
      title: 'Tìm hiểu thêm',
      description: 'Chọn trang web để mọi người có thể tìm hiểu thêm về bạn',
      icon: (
        <i
          className="fa-solid fa-angle-right"
          style={{
            marginRight: '4px'
          }}
        ></i>
      ),
      action: (value: any) => setButtonUpdate(value),
      openDialogUpdate: true,
      descriptionDialogUpdate:
        'Đâu là nơi phù hợp nhất để mọi người tìm thêm thông tin?',
      validate: 'website_validate'
    }
  ];

  const renderRightAction = () => {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center'
          // marginRight: '-40px'
        }}
      >
        {rolePreviewEdit?.role ? (
          <IconButtonOptions
            style={{
              width: '130px',
              backgroundColor: buttonColor.backgroundColor,
              '&:hover': {
                backgroundColor: 'rgb(125 114 223)'
              },
              padding: 0
            }}
            name={'Thêm mới'}
            styleNameButton={{
              color: '#e9e9e9'
            }}
            startIcon={'fa-solid fa-circle-plus'}
            startIconStyle={{
              fontSize: 16,
              margin: '0px 6px 0px 0px',
              color: '#fff'
            }}
            openPopup={true}
            stylePopup={{ marginTop: '10px' }}
            styleListMenu={{ width: '290px' }}
            options={[
              [
                {
                  id: 'moment',
                  label: 'Khoảnh khắc',
                  action: () => setOpenMoment(true)
                }
                // {
                //   id: 'delete_button',
                //   label: 'Nhật ký (Story)'
                // }
              ]
            ]}
          />
        ) : (
          isMobile &&
          !pageInfo?.page_relationship?.block_page && (
            <ButtonCustom
              label={pageInfo?.page_relationship?.like ? 'Đã thích' : 'Thích'}
              icon={
                <i
                  style={{
                    color: !pageInfo?.page_relationship?.like
                      ? buttonColor.backgroundColor
                      : theme.palette.mode === 'dark'
                      ? '#fff'
                      : '#050505'
                  }}
                  className="fa-solid fa-thumbs-up"
                ></i>
              }
              style={{
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? pageInfo?.page_relationship?.like
                      ? '#4B4B4B'
                      : '#263951'
                    : pageInfo?.page_relationship?.like
                    ? '#E4E6EB'
                    : '#E7F3FF',
                color: !pageInfo?.page_relationship?.like
                  ? buttonColor.backgroundColor
                  : theme.palette.mode === 'dark'
                  ? '#fff'
                  : '#050505',
                width: pageInfo?.page_relationship?.like ? '130px' : '110px'
              }}
              action={() =>
                handleLikeFollowPage(
                  pageInfo?.page_relationship?.like ? 'unlikes' : 'likes'
                )
              }
            />
          )
        )}

        {/* {pageInfo?.place_id ? null : (
          <IconButtonOptions
            icon={
              <i
                style={{ fontSize: 14, fontWeight: 500 }}
                className="fa-light fa-magnifying-glass"
                aria-hidden="true"
              ></i>
            }
            action={() => setOpenDialogSearch(true)}
          />
        )} */}
        <IconButtonOptions
          icon={
            <i
              style={{ fontSize: 14 }}
              className="fa fa-ellipsis-h"
              aria-hidden="true"
            ></i>
          }
          options={
            pageInfo?.page_relationship?.role !== 'admin' &&
            pageInfo?.page_relationship?.role !== 'moderator'
              ? otherAction
              : otherActionAdmin
          }
          openPopup={true}
          styleListMenu={{ maxWidth: '328px' }}
        />
        {isMobile && pageInfo?.page_relationship?.role !== '' && (
          <IconButtonOptions
            icon={
              <>
                <AvatarSocial
                  type="avatar"
                  avatarObj={
                    rolePreviewEdit?.role
                      ? pageInfo?.avatar_media
                      : meInfo?.avatar_media
                  }
                  style={{
                    width: 30,
                    height: 30,
                    margin: '0px 15px 0px 0px',
                    border: '1px solid #fff'
                  }}
                  noAction={true}
                />
                <i
                  style={{ fontSize: 14 }}
                  className="fa-solid fa-caret-down"
                  aria-hidden="true"
                ></i>
              </>
            }
            options={typeInteract}
            openPopup={true}
            styleListMenu={{ maxWidth: '328px' }}
            pageChecked={rolePreviewEdit}
            style={{
              width: '82px'
            }}
            optionCheckDefault={'page'}
          />
        )}
      </div>
    );
  };

  const handleClose = () => {
    setKeyTab({
      anchorEl: null
    });
  };

  const handleLikeFollowPage = async (action: any) => {
    try {
      let response: any = await likeFollowPage(pageInfo?.id, action);
      if (response?.status === 200) {
        dispatch(getPageDetailReq(id));
      } else {
      }
    } catch (error) {}
  };

  const handleBlockPage = async (id: any) => {
    let response = await blockPages({ page_id: id });
    if (response.status === 200) {
      dispatch(getPageDetailReq(id));
    }
    setOpenDialogBlock(false);
  };
  const handleUnBlockPage = async (id: any) => {
    let response = await unBlockPages(id);
    if (response.status === 200) {
      dispatch(getPageDetailReq(id));
    }
  };

  const updateButtonActionPage = async value => {
    try {
      let response = await updatePageApi(pageInfo?.id, {
        button_key: value.key,
        button_value: value.value
      });
      handleClose();
      if (response.status === 200) {
        setOpenDialogActionButton(false);
        dispatch(getPageDetailReq(id));
        setIsLoading(false);
        setButtonUpdate(null);
      }
    } catch (err: any) {
      console.log(err);
    }
  };

  return (
    <>
      <div className={classes.root}>
        <div id="scroll-top"></div>

        {Object.keys(imageUpload).length && imageUpload?.id ? (
          <HeaderUploadBanner />
        ) : null}
        <Box
          className={classes.headerProfile}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <ProfileCardImage
            profile={pageInfo}
            page="page"
            action={handleUpdateProfile}
            bgColor={bgColor}
            loadingCard={imageUpload?.loading ? true : false}
          />
          <div
            style={{
              display: 'flex',
              flexDirection: isButtonResolution ? 'row' : 'column',
              width: '100%',
              padding: '0px 22px 20px',
              maxWidth: '1200px'
            }}
          >
            <div className={classes.headerProfileDetail}>
              <div
                style={{
                  display: 'flex',
                  position: 'relative',
                  flexDirection: isMobile ? 'column' : 'row'
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    display: 'block'
                  }}
                >
                  <AvatarSocial
                    type="avatar-user"
                    avatarObj={
                      pageInfo?.avatar_media
                        ? pageInfo?.avatar_media
                        : {
                            frame: null,
                            show_url: avatar_default
                          }
                    }
                    style={{
                      width: 168,
                      height: 168,
                      margin: '-35px 20px 0px 0px'
                    }}
                  />

                  <div className={classes.wrapAvatarEdit}>
                    {['admin', 'owner'].includes(rolePreviewEdit?.role) && (
                      <IconButton
                        onClick={() => setOpenAvatarEdit(true)}
                        aria-label="camera"
                      >
                        <i className="fas fa-camera-alt"></i>
                      </IconButton>
                    )}
                  </div>
                </div>
              </div>
              <div
                className={classes.cardContent}
                style={{
                  width: '100%'
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography
                    className={classes.textName}
                    sx={{ fontSize: isMobile ? 32 : 24 }}
                  >
                    {pageInfo?.title ? pageInfo.title : 'Tên trang'}
                  </Typography>
                  {pageInfo.identity_verification ? (
                    <span>
                      <Tooltip
                        placement="top-start"
                        title="Emso đã xác nhận tài khoản này đã được xác minh danh tính" //Thiếu title cho page xác minh công chúng
                        arrow
                      >
                        <VerifiedIcon
                          // titleAccess="Trang này đã xác minh"
                          fontSize="small"
                          viewBox="0 -2 24 24"
                          sx={{
                            color: pageInfo.certified
                              ? '#7165E0'
                              : 'hsla(0, 0%, 50%)',
                            fontSize: '14px',

                            marginLeft: '3px'
                          }}
                        />
                      </Tooltip>
                    </span>
                  ) : null}
                </Box>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap'
                  }}
                >
                  {pageInfo?.username ? (
                    <LightTooltip
                      // followCursor
                      placement="bottom-start"
                      title={
                        <div
                          style={{
                            padding: '8px'
                          }}
                        >
                          <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                            Mọi người có thể tìm kiếm @{pageInfo?.username} để
                            dễ dàng tìm thấy trang của bạn. Bạn có thể thay đổi
                            username trong phần Thông tin Trang
                          </Typography>
                        </div>
                      }
                    >
                      <Typography className={classes.typography}>
                        @{pageInfo?.username}
                      </Typography>
                    </LightTooltip>
                  ) : rolePreviewEdit?.role ? (
                    <Link
                      onClick={() => {
                        setOpenDialogCreateUsername(true);
                      }}
                      sx={{
                        fontWeight: 600,
                        cursor: 'pointer',
                        color: buttonColor.backgroundColor,
                        '&:hover': {
                          textDecorationColor: buttonColorHover.backgroundColor
                        }
                      }}
                    >
                      Tạo @tên người dùng
                    </Link>
                  ) : null}
                  {!pageInfo?.place_id ? (
                    <Typography className={classes.typography}>
                      {pageInfo?.username || rolePreviewEdit?.role ? (
                        <span style={{ margin: '0px 5px' }}> · </span>
                      ) : null}
                    </Typography>
                  ) : (
                    <Typography className={classes.typography}>
                      Khu vực<span style={{ margin: '0px 5px' }}>·</span>Trang
                      không chính thức
                      <Tooltip title="Trang không chính thức này được tạo ra vì người dùng EMSO đã thể hiện sự quan tâm của họ đối với địa điểm hoặc doanh nghiệp này.Không ai liên quan đến  địa điểm có liên kết hay đã xác nhận Trang này.">
                        <i
                          className="fa-duotone fa-circle-info"
                          style={{
                            fontSize: 14,
                            marginLeft: '5px',
                            cursor: 'pointer'
                          }}
                        ></i>
                      </Tooltip>
                    </Typography>
                  )}
                </div>
              </div>
            </div>
            <div
              className={classes.cardContent}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: isButtonResolution ? 'center' : 'start',
                margin: isButtonResolution ? '70px 0px 0px' : '10px 20px 0px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center'
                }}
              >
                {(rolePreviewEdit?.role || pageInfo?.button_key) &&
                  !pageInfo?.page_relationship?.block_page && (
                    <IconButtonOptions
                      style={{
                        width: '271px',
                        backgroundColor: !rolePreviewEdit?.role
                          ? buttonColor.backgroundColor
                          : '#7165e0',
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: !rolePreviewEdit?.role
                            ? 'rgb(125 114 223)'
                            : '#7D72DF'
                        }
                      }}
                      name={
                        pageInfo?.place_id
                          ? 'Tìm hiểu thêm'
                          : rolePreviewEdit?.role
                          ? !pageInfo?.button_key
                            ? 'Thêm nút hành động'
                            : `Chỉnh sửa nút ${
                                optionUpdate?.find(
                                  (el: any) => el?.id === pageInfo?.button_key
                                )?.title
                              }`
                          : pageInfo?.button_key === 'follow'
                          ? pageInfo?.page_relationship?.following
                            ? 'Đang theo dõi'
                            : 'Theo dõi'
                          : pageInfo?.button_key
                          ? optionUpdate?.find(
                              (el: any) => el?.id === pageInfo?.button_key
                            )?.title
                          : 'Gửi tin nhắn'
                      }
                      styleNameButton={{
                        color: '#fff'
                      }}
                      startIcon={
                        pageInfo?.place_id ? (
                          <i
                            className="fa-solid fa-circle-info"
                            style={{ fontSize: 19, marginRight: '10px' }}
                          ></i>
                        ) : rolePreviewEdit?.role ? (
                          'fa-solid fa-pen'
                        ) : pageInfo?.button_key ? (
                          optionUpdate?.find(
                            (el: any) => el?.id === pageInfo?.button_key
                          )?.startIcon
                        ) : (
                          <SocialCutImage
                            image={noti}
                            item={{
                              positionX: 0,
                              positionY: -663
                            }}
                            zoom={0.6}
                            style={{
                              height: '35px',
                              width: '36px',
                              margin: '0px 10px 0px 0px'
                            }}
                          />
                        )
                      }
                      socialCutIcon={
                        !rolePreviewEdit?.role &&
                        (pageInfo?.button_key === 'messenger' ||
                          !pageInfo?.button_key)
                          ? true
                          : false
                      }
                      startIconStyle={{ fontSize: 16, margin: '0px 12px' }}
                      openPopup={rolePreviewEdit?.role}
                      stylePopup={{ marginTop: '10px' }}
                      styleListMenu={{ width: '290px' }}
                      options={[
                        [
                          {
                            id: 'edit_button',
                            label: 'Chỉnh sửa nút',
                            action: () =>
                              setOpenDialogActionButton('edit_button')
                          }
                        ],
                        [
                          {
                            id: 'delete_button',
                            label: 'Xóa nút',
                            action: () =>
                              updateButtonActionPage({
                                key: '',
                                value: ''
                              })
                          }
                        ]
                      ]}
                      action={() => {
                        if (pageInfo?.place_id) {
                          window.location.href = pageInfo?.website;
                        }
                        if (rolePreviewEdit?.role) {
                          return;
                        }
                        switch (pageInfo?.button_key) {
                          case 'follow':
                            handleLikeFollowPage(
                              !pageInfo?.page_relationship?.following
                                ? 'follows'
                                : 'unfollows'
                            );
                            break;
                          case 'messenger':
                            handleCreateChatPage(pageInfo);
                            break;
                          case 'about':
                          case 'register':
                            window.open(pageInfo?.button_value, '_blank');
                            break;
                          // case 'email':
                          //   window.location.href = `mailto:${pageInfo?.button_value}`;
                          //   break;
                          default:
                            handleCreateChatPage(pageInfo);
                        }
                      }}
                    />
                  )}
                {!rolePreviewEdit?.role && (
                  <Typography variant="caption" className={classes.textValue}>
                    {pageInfo?.button_value}
                  </Typography>
                )}
                {pageInfo?.place_id && (
                  <Typography sx={{ fontSize: 13 }}>
                    {pageInfo?.website}
                  </Typography>
                )}
              </div>
            </div>
            <Divider />
          </div>
          <div className={classes.boxHeader}>
            <div
              style={{
                display: 'flex',
                alignItems: 'start'
              }}
            >
              <SocialHeaderTab
                keyTab={keyTab}
                setKeyTab={setKeyTab}
                listButton={listButton.filter(el => el.disabled === false)}
              />
            </div>
            {renderRightAction()}
          </div>
        </Box>
        <Divider />
      </div>

      {openAvatarEdit && (
        <DialogLayoutProfile
          open={openAvatarEdit}
          handleClose={() => {
            setOpenAvatarEdit(false);
            setKeyTabAvatar('');
            setFiles([]);
          }}
          title="Cập nhật ảnh đại diện"
          keyTab={keyTabAvatar}
          files={files}
          type="avatar"
          frameAvatar={frameAvatar}
          setFrameAvatar={setFrameAvatar}
          children={
            <AvatarBanner
              frameAvatar={frameAvatar}
              setFrameAvatar={setFrameAvatar}
              type="avatar"
              typeForm="page"
              setKeyTabAvatar={setKeyTabAvatar}
              files={files}
              setFiles={setFiles}
              styleBox={{ marginLeft: '10px', marginBottom: '10px' }}
            />
          }
        />
      )}
      {openDialogSearch && (
        <DialogSearch
          open={openDialogSearch}
          setOpen={setOpenDialogSearch}
          avatar={pageInfo?.avatar_media}
          userDisplayName={pageInfo?.title}
          type="page"
        />
      )}
      {openDialogInvite && (
        <DialogInvite
          open={openDialogInvite}
          setOpen={setOpenDialogInvite}
          pageInfo={pageInfo}
        />
      )}

      {openDialogActionButton && (
        <DialogUpdatePage
          open={openDialogActionButton}
          handleClose={() => {
            setOpenDialogActionButton(false);
          }}
          title="Chỉnh sửa nút hành động"
          text="Chọn hành động mà bạn muốn khách truy cập Trang thực hiện."
          optionUpdate={optionUpdate}
          action={() => {
            updateButtonActionPage(buttonUpdate);
            setIsLoading(true);
          }}
          indexSelected={pageInfo?.button_key}
          loading={isLoading}
        />
      )}
      {openDialogCreateUsername && (
        <DialogUpdateInfoPage
          sx={{ maxWidth: 700 }}
          pageInfo={pageInfo}
          open={openDialogCreateUsername}
          handleClose={() => {
            setOpenDialogCreateUsername(false);
          }}
          title="Thêm tên người dùng cho Trang"
          infoUpdate={[
            {
              key: 'username',
              title: 'Tên người dùng'
            }
          ]}
          buttonUpdate={true}
        />
      )}
      {displayHeader && (
        <HeaderFixed
          type="page"
          style={{
            width:
              match.path === PATHS.MARKETPLACE_SHOP && isShopResponsive // Kiểm tra nếu là page shop và isShopResponsive = true
                ? responsiveHeader // Sử dụng giá trị từ Redux store
                : !isMobile
                ? '100%'
                : isResponsive
                ? '100%'
                : rolePreviewEdit?.role || match.path.includes('watch')
                ? isButtonResolution
                  ? 'calc(100% - 360px)'
                  : 'calc(100% - 50px)'
                : 'calc(100% - 50px)'
          }}
          renderOptions={
            <div style={{ marginRight: '-20px' }}>{renderRightAction()}</div>
          }
          styleRoot={{
            maxWidth: rolePreviewEdit?.role ? '1056px' : '1156px !important'
          }}
        />
      )}
      <CUPost
        type="header-post"
        page={pageInfo}
        openCUPost={openDialogShare}
        setOpenCUPost={setOpenDialogShare}
        sharePostInNewFeed={true}
        share={'yes'}
      />
      <DialogConfirm
        title={`Xác nhận chặn ${openDialogBlock?.title}`}
        alignText={'center'}
        contentDialog={
          <Typography sx={{ fontSize: 15, fontWeight: 500 }}>
            Bạn có chắc chắn muốn chặn {openDialogBlock?.title} không?
            <br /> {openDialogBlock?.title} sẽ không thể:
            <br /> • Tương tác với bài viết của bạn <br />• Thích hoặc phản hồi
            bình luận của bạn <br />
            Chặn {openDialogBlock?.title} sẽ: <br />• Không cho bạn nhắn tin
            hoặc đăng lên dòng thời gian của họ <br />• Bỏ thích và bỏ theo dõi
            trang
            <br /> {openDialogBlock?.title} vẫn có thể xuất hiện trong Bảng tin
            nếu bạn bè bạn chia sẻ hoặc tương tác với Trang này. Ngoài ra, Trang
            vẫn có thể tương tác với bất kỳ bài viết hoặc bình luận nào về các
            sự kiện mà họ tổ chức.
          </Typography>
        }
        open={!!openDialogBlock}
        handleClose={() => setOpenDialogBlock(null)}
        action={() => handleBlockPage(openDialogBlock?.id)}
        labelButton="Chặn"
      />
      {openMoment && (
        <DialogCUMoment
          pageOwnerId={pageInfo?.id}
          open={openMoment}
          setOpen={setOpenMoment}
          handleClose={() => setOpenMoment(false)}
        />
      )}
      {openDialogCreateCollection && (
        <DialogCreateCollectionSaved
          open={openDialogCreateCollection}
          handleClose={() => {
            setOpenDialogCreateCollection(null);
          }}
          bookmarkId={pageInfo?.id}
          entityType="Page"
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      )}
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo Trang'}
          headerSubText={'Hãy giúp chúng tôi hiểu chuyện gì đang xảy ra.'}
          listCategoriesReport={listReport}
          postReport={pageInfo}
          typeReport="page"
        />
      )}

      {openShopReportDialog && (
        <DialogShopReport
          open={openShopReportDialog}
          handleClose={() => setOpenShopReportDialog(false)}
          title={'Báo cáo'}
          headerText={'Tìm hỗ trợ hoặc báo cáo shop'}
          headerSubText={'Hãy giúp chúng tôi hiểu chuyện gì đang xảy ra.'}
          listReasons={listReasons}
          pageInfo={pageInfo}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      )}
    </>
  );
}
