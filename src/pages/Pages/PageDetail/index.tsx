import {
  Box,
  Card,
  Grid,
  Theme,
  Typography,
  useMediaQuery
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import React, { Suspense, lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useRouteMatch } from 'react-router-dom';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import BoxChat from 'src/pages/Chat/BoxChat/BoxChat';
import GlobalPopupChat from 'src/pages/Chat/GlobalPopupChat/GlobalPopupChat';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';
import {
  resetListPopupChat,
  selectedUserBoxChat
} from 'src/store/action/socialChatAction';
import {
  getPageDetailReq,
  getSettingPageRequest,
  resetPage,
  resetPageTarget,
  roleEditPreviewDetailPage
} from 'src/store/action/socialPageAction';
import { resetActivities } from 'src/store/action/socialPostAction';
import ProfileBody from './ProfileBody';
import ProfileHeader from './ProfileHeader';

import { useMatchMedia } from 'src/common/useMatchMedia';
import Loading from 'src/components/Loading/Loading';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { getColorGradient } from 'src/helpers/common';
import PageEditing from 'src/pages/Pages/PageCenter/PageEditing';
import { resetRequest } from 'src/store/action/settingAction';
import InfoUserChatPage from '../../Chat/FullScreenChat/InfoUserChatPage';
import PageQuality from '../PageCenter/PageQuality';
import PageSchedulePost from '../PageCenter/PageSchedulePost';
import ModerationNotificationPage from './PageNotifications/ModerationNotificationPage';
import PageAccountHolder from './PageSetting/PageAccountHolder';
import PageAdminRoles from './PageSetting/PageAdminRoles';
import PageGeneralSettings from './PageSetting/PageGeneralSetings';
import PageManagementHistory from './PageSetting/PageManagementHistory';
import PageManagementMessage from './PageSetting/PageManagementMessage';
import PageSettingNotification from './PageSetting/PageSettingNotifications';
import PeopleAndOtherPage from './PageSetting/PeopleAndOtherPage';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';
const Feed = lazy(() => import('src/components/Feed/Index'));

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
      styleRootNoChat: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222',
        fontSize: 20,
        fontWeight: 600
      },
      styleRootNoComment: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#222222'
      },
      wrapHeader: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        position: 'relative'
      },
      root_chat: {
        height: '100vh',
        // width: '100%',
        marginLeft: '10px',
        display: 'flex',
        flexDirection: 'column',
        marginTop: '0px'
        // alignItems: 'center'
      },
      root_commentChat_Nodata: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      },
      styleBoxChat: {
        display: 'flex',
        width: '100%',
        height: '100%'
      },
      styleBodyHeaderChatPage: {
        width: '100%',
        height: 'calc(100vh - 186px) !important',
        marginTop: '8px',
        boxShadow:
          'rgba(9, 30, 66, 0.25) 0px 4px 8px -2px, rgba(9, 30, 66, 0.08) 0px 0px 0px 1px'
      },
      styleButtonHeaderChatPage: {
        width: '100%',
        height: '56px',
        borderRadius: '0px',
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid rgba(9, 30, 66, 0.25)'
      }
    }),
  { index: 1 }
);
const styleRoot = {
  position: 'relative',
  paddingRight: 0,
  height: '100%',
  paddingTop: '0px',
  zIndex: '10px !important'
};
const styleBox = {
  borderRadius: '0px',
  height: '100% !important',
  maxHeight: '100%',
  width: '100%'
};
// const styleRootBoxChat = {
//   marginTop: 1,
//   marginLeft: 0,
//   height: '100%',
//   width: '100%'
// };
const styleRootHeader = {
  paddingTop: 6,
  height: 54
};

const styleBody = {};

interface Props {
  refScroll?: any;
  typePage?: String;
  type?: String;
}

export default function Page(props: Props) {
  const { refScroll, typePage, type } = props;
  const classes = useStyles();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const [paramsPath, setParamsPath] = React.useState<any>(null);
  const [keyTabChatPage, setKeyTabChatPage] = React.useState<any>('messenger');
  const [openLeftConversation, setOpenRLeftConversation] =
    React.useState<any>(true);
  const [totalMessage, setTotalMessage] = React.useState<number>(0);

  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState({
    code: 200,
    message: ''
  });

  const [keyTab, setKeyTab] = React.useState<any>({
    id: 'home',
    anchorEl: null
  });
  const [bgColor, setBgColor] = React.useState<any>({
    backgroundColor: '#fff'
  });

  const matches = useMediaQuery('(min-width:920px)');
  const match: any = useRouteMatch();
  const listPopupChat = useSelector(
    (state: any) => state.socialChatReducer.listPopupChat
  );

  const listConversationsChatPage = useSelector(
    (state: any) => state.socialChatReducer.listConversationsChatPage
  );
  const page = useSelector((state: any) => state?.pageReducer.info);
  const rolePreviewEdit: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer?.rolePreviewEdit
  );
  const imageUpload = useSelector((state: any) => state?.settingReducer);
  const isDesktopResolution = useMatchMedia(
    rolePreviewEdit.role ? '(min-width:1400px)' : '(min-width:1080px)',
    true
  );
  const settingPage = useSelector(
    (state: any) => state.pageReducer?.settingPage
  );
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }

  React.useEffect(() => {
    if (match.params.id || match.params.key !== 'chat') {
      dispatch(resetListPopupChat());
    }
  }, [match.params.id, match.params.key]);
  React.useEffect(() => {
    if (listConversationsChatPage && listConversationsChatPage.length > 0) {
      const result = listConversationsChatPage.reduce(
        (total: any, item: any) => {
          if (item.countUnreadPage > 0) {
            return total + 1;
          }
          return total;
        },
        0
      );
      setTotalMessage(result);
    } else {
      setTotalMessage(0);
    }
  }, [JSON.stringify(listConversationsChatPage)]);

  React.useEffect(() => {
    let roomId = query.get('rid');

    if (listConversationsChatPage.length > 0 && !!roomId) {
      dispatch(
        selectedUserBoxChat(
          listConversationsChatPage?.find((item: any) => item?.rid === roomId)
        )
      );
    }
  }, [
    match.params,
    JSON.stringify(listConversationsChatPage),
    query.get('rid')
  ]);

  React.useEffect(() => {
    if (
      imageUpload?.hrefCurrent &&
      imageUpload?.hrefCurrent !== window.location.href
    ) {
      dispatch(resetRequest());
    }
  }, [JSON.stringify(imageUpload?.hrefCurrent)]);

  React.useEffect(() => {
    if (page?.status === 422) {
      setOpenSnackbar(true);
      setNoti({
        code: page.status,
        message: page.data.error
      });
    }
  }, [JSON.stringify(page)]);

  const renderTabSettings = (tab: any, idPage: any) => {
    switch (tab) {
      case 'notifications':
        return <PageSettingNotification id={idPage} />;
      case 'admin_roles':
        return <PageAdminRoles id={idPage} pageInfo={page} />;
      case 'account_holder_page':
        return <PageAccountHolder id={idPage} pageInfo={page} />;
      case 'people_and_other_pages':
        return <PeopleAndOtherPage pageInfo={page} id={idPage} />;
      case 'page_management_history':
        return <PageManagementHistory id={idPage} />;
      case 'page_management_message':
        return <PageManagementMessage pageInfo={page} id={idPage} />;
      case undefined:
        return (
          <PageGeneralSettings
            id={idPage}
            pageInfo={page}
            settingPage={settingPage}
          />
        );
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

  const renderTabNotification = (tab: any, idPage: any) => {
    switch (tab) {
      case 'moderation_activity_log':
        return idPage && <ModerationNotificationPage idPage={idPage} />;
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

  const renderBaseButtonAntd = (label: any, keytab: any) => {
    return (
      <ButtonInherit
        label={label}
        style={
          keyTabChatPage === keytab ? styleAntabSelected : styleAntabDefault
        }
        action={() => {
          setKeyTabChatPage(keytab);
        }}
        styleHover={styleAntabHover}
      />
    );
  };
  const styleAntabHover = {
    opacity: 0.8
  };

  const styleAntabSelected = {
    marginRight: '0px',
    marginLeft: '5px',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.button.primary.background
  };

  const styleAntabDefault = {
    ...styleAntabSelected,
    fontWeight: '400',
    backgroundColor: theme.palette.button.default.background
  };

  const renderNoCommentPage = () => {
    return (
      <Box className={classes.root_commentChat_Nodata}>
        <Typography fontWeight="500">Không có bình luận</Typography>
        <Typography textAlign="center">
          Đánh giá và bình luận về bài viết của bạn sẽ xuất hiện ở đây.
        </Typography>
      </Box>
    );
  };

  const renderContentPageDetail = () => {
    if (
      (paramsPath?.id && paramsPath?.key) ||
      (paramsPath?.id && !paramsPath?.key)
    ) {
      if (
        !paramsPath.key ||
        [
          'group',
          'video',
          'courses',
          'event',
          'review',
          'file',
          'about',
          'community',
          'deal',
          'service',
          'store',
          'live',
          'music'
        ].includes(paramsPath.key)
      ) {
        return (
          <div className={classes.root}>
            <div className={classes.wrapHeader}>
              <ProfileHeader
                pageInfo={page}
                keyTab={keyTab}
                setKeyTab={setKeyTab}
                meInfo={meInfo}
                bgColor={bgColor}
                setOpenSnackbar={setOpenSnackbar}
                setNoti={setNoti}
                type={type}
              />
            </div>
            <ProfileBody
              refScroll={refScroll}
              idPage={page?.id}
              keyPage={
                typePage && typePage === 'watch' ? 'video' : paramsPath.key
              }
              pageInfo={page}
            />
          </div>
        );
      } else {
        if (paramsPath?.key === 'search') {
          return (
            <div
              className={classes.root}
              style={{
                backgroundColor: 'background.primary',
                height: 'calc(100vh)'
              }}
            >
              <div style={{ width: '100%', minWidth: '566px' }}>
                <SearchGlobalCenter />
              </div>
            </div>
          );
        } else {
          if (page?.page_relationship?.role === '') {
            return (
              <SocialEmptyLayout
                icon="fa-light fa-file-lock"
                primaryText="Bạn hiện không xem được nội dung này"
                secondaryText="Lỗi này thường do chủ sở hữu chỉ chia sẻ nội dung với một nhóm nhỏ,
          thay đổi người được xem hoặc đã xóa nội dung."
              />
            );
          } else {
            switch (paramsPath.key) {
              case 'news_feed':
                return (
                  <div className={classes.root}>
                    <div
                      style={{ width: 'calc(100% - 390px)', maxWidth: '730px' }}
                    >
                      <Suspense fallback={<></>}>
                        <Feed
                          style={{
                            width: 'calc(100% - 360px)',
                            maxWidth: 'none'
                          }}
                          type={'page'}
                          idPage={page.id}
                          refScroll={refScroll}
                        />
                      </Suspense>
                    </div>
                  </div>
                );
              case 'chat':
                return (
                  <Box className={classes.root_chat}>
                    <Box>
                      <Typography fontSize="20px" fontWeight="800px">
                        Hộp thư
                      </Typography>
                      <Typography fontSize="14px">
                        Trả lời tin nhắn, thiết lập tin trả lời tự động và hơn
                        thế nữa.
                      </Typography>
                    </Box>
                    <Grid className={classes.styleBodyHeaderChatPage}>
                      <Card className={classes.styleButtonHeaderChatPage}>
                        <Box sx={{ padding: '10px 16px' }}>
                          {renderBaseButtonAntd(
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between'
                              }}
                            >
                              Tất cả tin nhắn{' '}
                              <Box
                                sx={{
                                  width: totalMessage >= 10 ? '22px' : '20px',
                                  height: totalMessage >= 10 ? '22px' : '20px',
                                  backgroundColor: 'red',
                                  color: '#fff',
                                  borderRadius: '100%',
                                  fontSize:
                                    totalMessage >= 10 ? '11px' : '12px',
                                  marginLeft: '4px'
                                }}
                              >
                                {totalMessage > 99 ? '99+' : totalMessage}
                              </Box>
                            </Box>,
                            'messenger'
                          )}
                          {/* {renderBaseButtonAntd(
                            'Bình luận trên Emso',
                            'comment'
                          )} */}
                        </Box>
                      </Card>
                      <Card
                        sx={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          borderRadius: '0px'
                        }}
                      >
                        <Grid
                          sx={{
                            height: '100%',
                            borderRadius: '0px',
                            minWidth: !matches ? '100px' : '360px',
                            width: '100%'
                          }}
                          item
                          xs={1}
                        >
                          {' '}
                          {keyTabChatPage === 'comment' ? (
                            renderNoCommentPage()
                          ) : keyTabChatPage === 'messenger' ? (
                            listConversationsChatPage ? (
                              <GlobalPopupChat
                                anchorEl={true}
                                styleRoot={styleRoot}
                                styleBox={styleBox}
                                styleBody={styleBody}
                                type="chatPage"
                                pageId={page.id}
                              />
                            ) : null
                          ) : null}
                        </Grid>
                        <Grid
                          sx={{
                            height: '100%',
                            backgroundColor:
                              keyTabChatPage === 'comment' ? '#ebedf0' : '#fff',
                            borderRadius: '0px'
                          }}
                          item
                          xs={11}
                        >
                          {keyTabChatPage === 'messenger' ? (
                            listPopupChat?.length > 0 ? (
                              <>
                                {listPopupChat
                                  .filter(
                                    (item: any) =>
                                      item?.conversation?.rid ===
                                      query.get('rid')
                                  )
                                  .map((el: any, index: any) => {
                                    return (
                                      <div
                                        className={classes.styleBoxChat}
                                        key={el.conversation.rid}
                                      >
                                        <BoxChat
                                          keyRender={
                                            el.conversation.rid + 'boxchat'
                                          }
                                          isChatPage={'yes'}
                                          conversation={el}
                                          type="chatPage"
                                          styleRoot={{
                                            marginTop: '0px',
                                            marginLeft: '0px',
                                            height: '100%',
                                            width: '100%',
                                            borderRadius: '0px',
                                            zIndex: 40
                                          }}
                                          styleRootHeader={styleRootHeader}
                                          setOpenRLeftConversation={
                                            setOpenRLeftConversation
                                          }
                                          openLeftConversation={
                                            openLeftConversation
                                          }
                                          styleBodyChat={{
                                            maxHeight:
                                              keyTabChatPage === 'messenger'
                                                ? '100%'
                                                : '450px'
                                          }}
                                        />
                                        {openLeftConversation && (
                                          <InfoUserChatPage
                                            conversation={el?.conversation}
                                            setOpenRLeftConversation={
                                              setOpenRLeftConversation
                                            }
                                          />
                                        )}
                                      </div>
                                    );
                                  })}
                              </>
                            ) : (
                              <div className={classes.styleRootNoChat}>
                                Hãy chọn một đoạn chat hoặc bắt đầu cuộc trò
                                chuyện mới
                              </div>
                            )
                          ) : (
                            <div className={classes.styleRootNoComment}>
                              Chưa có bình luận nào trên trang của bạn
                            </div>
                          )}
                        </Grid>
                      </Card>
                    </Grid>
                  </Box>
                );
              case 'edit_page_info':
                return (
                  <div className={classes.root}>
                    <div style={{ width: 'calc(100% - 390px)' }}>
                      <PageEditing pageInfo={page} />
                    </div>
                  </div>
                );
              case 'notifications':
                return (
                  <div className={classes.root}>
                    <div
                      style={{
                        width: isDesktopResolution
                          ? 'calc(100% - 390px)'
                          : '85%',
                        maxWidth: '800px'
                      }}
                    >
                      {renderTabNotification(paramsPath.tab, page.id)}
                    </div>
                  </div>
                );
              case 'settings':
                return (
                  <div className={classes.root}>
                    <Box
                      sx={{
                        width: '95%',
                        maxWidth: '100%'
                      }}
                    >
                      {renderTabSettings(paramsPath.tab, page.id)}
                    </Box>
                  </div>
                );
              case 'page_quality':
                return (
                  <Box
                    className={classes.root}
                    sx={{
                      backgroundColor: 'background.default',
                      height: 'calc(100vh)'
                    }}
                  >
                    <Box style={{ width: '85%', minWidth: '566px' }}>
                      <PageQuality pageInfo={page} />
                    </Box>
                  </Box>
                );
              case 'schedule_post':
                return (
                  <Box
                    className={classes.root}
                    sx={{
                      backgroundColor: 'background.default',
                      height: 'calc(100vh)'
                    }}
                  >
                    <Box style={{ width: '85%', minWidth: '566px' }}>
                      <PageSchedulePost pageInfo={page} />
                    </Box>
                  </Box>
                );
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
          }
        }
      }
    }
  };

  React.useEffect(() => {
    if (page?.id && Object.keys(page).length) {
      // Nếu vào trang của bản thân thì đổi sang role của page đó, còn vào trang người khác thì
      // để tương tác là bản thân
      if (
        ['owner', 'admin', 'moderator'].includes(page?.page_relationship?.role)
      ) {
        dispatch(
          roleEditPreviewDetailPage({
            role: page?.page_relationship?.role,
            page_owner_id: page?.id,
            avatar_media: page?.avatar_media,
            title: page?.title
          })
        );
      }
      dispatch(getSettingPageRequest(page?.id));
    }
  }, [page.id]);
  React.useEffect(() => {
    if (JSON.stringify(theme)) {
      let colorObj = getColorGradient(
        Object.keys(imageUpload).length && imageUpload?.meta
          ? imageUpload?.meta?.original?.average_color
          : page.banner?.meta?.original?.average_color,
        theme
      );
      setBgColor(colorObj);
    }
  }, [JSON.stringify(theme), JSON.stringify(imageUpload)]);
  React.useEffect(() => {
    let { id, key, tab } = match.params;
    if (typePage && typePage === 'watch') {
      return;
    }
    if (key) {
      setKeyTab({
        id: key,
        anchorEl: null
      });
    } else {
      setKeyTab({
        id: 'home',
        anchorEl: null
      });
    }

    setParamsPath({
      id,
      key,
      tab
    });
  }, [match.path, JSON.stringify(match.params)]);

  React.useEffect(() => {
    if (
      match.params?.id &&
      page?.id !== match.params?.id &&
      page?.username !== match.params?.id
    ) {
      dispatch(resetPage());
      dispatch(resetPageTarget());
      dispatch(getPageDetailReq(match.params?.id));
      document
        .getElementById('scroll-top')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
    // return () => {
    //   dispatch(resetPage());
    //   dispatch(resetPageTarget());
    // };
  }, [match.params?.id]);

  React.useEffect(() => {
    if (typePage && typePage === 'watch') {
      let { id, key, tab } = match.params;
      setKeyTab({
        id: 'video',
        anchorEl: null
      });

      setParamsPath({
        id,
        key,
        tab
      });
    }
  }, [typePage]);

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  return (
    <React.Fragment>
      {(page?.statusApi && page?.statusApi !== 200) ||
      page?.status === 403 ||
      page?.status === 404 ? (
        <SocialEmptyLayout
          icon="fa-light fa-link"
          primaryText="Trang này không hiển thị"
          secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
    bạn đang cố mở có chính xác không."
        />
      ) : page?.id !== '' ? (
        renderContentPageDetail()
      ) : (
        <Box
          sx={{
            width: '100%',
            height: '90vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Loading />
        </Box>
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti.code}
          message={noti.message}
        />
      )}
    </React.Fragment>
  );
}
