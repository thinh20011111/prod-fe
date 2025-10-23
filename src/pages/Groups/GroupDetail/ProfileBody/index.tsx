import { Box, ListItemText, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { Suspense, lazy } from 'react';
import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import StickyBox from 'react-sticky-box';
import { CUDRuleGroupApi } from 'src/apis/socialGroup';
import { getPostDetailApi } from 'src/apis/socialPost.api';
import { useMatchMedia } from 'src/common/useMatchMedia';
import SocialPost from 'src/components/SocialPost';
import { PAGE_TYPE } from 'src/constants/pageType';
import DetailIntro from './DetailIntro';
import GroupFile from './GroupFile';
import Intro from './Intro/Index';
import Members from './Members';

const Feed = lazy(() => import('src/components/Feed/Index'));

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      rootRight: {
        height: '100%'
      },
      feed: {
        width: '100%'
      },
      grid: {
        height: '100%'
      },
      gridItem: {
        height: '100%'
      },
      root: {
        display: 'flex',
        width: '95%',
        maxWidth: 1200,
        marginBottom: 20
      },
      boxNoti: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        border: '2px solid #cccccc6b',
        marginTop: '22px',
        padding: '80px 0px',
        textAlign: 'center'
      },
      boxRule: {
        backgroundColor: theme.palette.background.primary,
        borderRadius: '10px',
        border: '2px solid #cccccc6b',
        marginTop: '22px'
      },
      imageNoti: {
        width: '120px',
        height: '120px'
      },
      textNoti: {
        fontSize: '20px !important',
        fontWeight: '700 !important',
        color: theme.palette.text.primary
      }
    }),
  { index: 1 }
);

function Index(props, idGroup: any) {
  const { refScroll, idPostDetail, keyTab, type, mediaFiles, isLoadingFile } =
    props;

  const classes = useStyles();

  const match: any = useRouteMatch();
  const [postDetail, setPostDetail] = React.useState<any>({});
  const [listRule, setListRule] = React.useState<any>([]);

  const groupInfo = useSelector(
    (state: any) => state.groupReducer.groupSelected
  );
  const groupRelationShip =
    useSelector((state: any) => state.groupReducer.groupRelationShip) || {};
  const isDesktopResolution = useMatchMedia(
    groupRelationShip?.admin ? '(min-width:1250px)' : '(min-width:947px)',
    true
  );
  const hasScroll = useSelector(
    (state: any) => state.settingReducer?.hasScroll
  );
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  let hasMore = useSelector((state: any) => {
    return state.socialPostReducer?.hasMore;
  });
  let checkLoadMore = useSelector((state: any) => {
    return state.socialPostReducer?.checkLoadMore;
  });
  const [loadMoreData, setLoadMoreData] = React.useState(false as any);

  React.useEffect(() => {
    let heightClient = document.body.clientHeight;
    let heightFeed: any = document.getElementById('feed')?.offsetHeight;
    if (
      heightClient > heightFeed &&
      hasMore &&
      hasScroll !== true &&
      activities?.length
    ) {
      setLoadMoreData(pre => !pre);
    }
  }, [hasMore, activities?.length, hasScroll, checkLoadMore]);
  const getRule = async () => {
    let res = await CUDRuleGroupApi('get', groupInfo.id, null, null);
    if (res.status === 200) {
      setListRule(res.data);
    }
  };
  React.useEffect(() => {
    getRule();
  }, []);
  const renderBody = (keyTab: string, groupInfo: any) => {
    const shouldHideMembers =
      !groupRelationShip?.member && groupInfo?.is_private;

    let result: any = null;
    switch (keyTab) {
      case 'post': {
        if ((match.params?.id && !idPostDetail) || type === 'preview') {
          result = shouldHideMembers ? (
            <Box>
              <Box className={classes.boxNoti}>
                <img
                  src={
                    'https://www.facebook.com/images/comet/empty_states_icons/permissions/permissions_gray_wash.svg'
                  }
                  alt="images"
                  className={classes.imageNoti}
                />
                <Box>
                  <Typography className={classes.textNoti}>
                    Đây là nhóm riêng tư
                  </Typography>
                  <Typography>
                    Hãy tham gia nhóm này để xem hoặc cùng thảo luận nhé.
                  </Typography>
                </Box>
              </Box>
              {listRule.length > 0 && (
                <Box className={classes.boxRule}>
                  <Box sx={{ padding: '20px 30px 30px 30px' }}>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        paddingBottom: '28px',
                        borderBottom: '1px solid #bdc3c7',
                        marginBottom: '20px'
                      }}
                    >
                      Quy tắc nhóm của quản trị viên
                    </Typography>
                    {listRule.map((ru, index) => (
                      <ListItemText
                        style={{ marginLeft: '-25px' }}
                        primary={
                          <div
                            style={{
                              display: 'flex',
                              marginBottom: 10,
                              alignItems: 'flex-start'
                            }}
                          >
                            <Typography
                              style={{
                                fontWeight: 500,
                                marginRight: 10,
                                marginLeft: 25
                              }}
                            >
                              {index + 1}.
                            </Typography>
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                flexGrow: 1
                              }}
                            >
                              <Typography style={{ fontWeight: 500 }}>
                                {ru.title}
                              </Typography>
                            </div>
                          </div>
                        }
                        secondary={
                          <div style={{ marginLeft: 48 }}>
                            <Typography
                              component="span"
                              variant="body2"
                              color="text.primary"
                            >
                              {ru.description}
                            </Typography>
                          </div>
                        }
                      />
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          ) : (
            <div id="feed">
              <Suspense fallback={<></>}>
                <Feed
                  loadMoreData={loadMoreData}
                  style={{ width: 'calc(100% - 360px)', maxWidth: 'none' }}
                  type={PAGE_TYPE.group}
                  typeCheck={type}
                  uuid={groupInfo.id}
                  refScroll={refScroll}
                  infoData={groupInfo}
                />
              </Suspense>
            </div>
          );
        } else if (idPostDetail && !shouldHideMembers) {
          result = <SocialPost post={postDetail} />;
        }
        break;
      }
      case 'intro': {
        result = <DetailIntro />;
        break;
      }
      case 'member': {
        result = <Members refScroll={refScroll} />;
        break;
      }
      case 'file': {
        result = <GroupFile />;
        break;
      }

      default:
        break;
    }
    return result;
  };

  const fetchPostDetail = async id => {
    let res = await getPostDetailApi(id);
    if (res.status === 200) {
      setPostDetail(res.data);
    }
  };

  React.useEffect(() => {
    if (idPostDetail) {
      fetchPostDetail(idPostDetail);
    }

    return () => {
      setPostDetail({});
    };
  }, [idPostDetail]);

  const renderStickyBox = () => {
    return (
      <StickyBox offsetTop={50} offsetBottom={10}>
        <div className={classes.rootRight}>
          <Intro
            isLoadingFile={isLoadingFile}
            type={type}
            mediaFiles={mediaFiles}
            isDesktopResolution={isDesktopResolution}
          />
        </div>
      </StickyBox>
    );
  };
  return (
    <Box
      className={classes.root}
      sx={{
        display: 'flex',
        alignItems: isDesktopResolution ? 'start' : 'center',
        flexDirection: isDesktopResolution ? 'row' : 'column-reverse',
        width: type === 'preview' ? '100%' : undefined
      }}
    >
      <Box
        className={classes.feed}
        sx={{
          width:
            isDesktopResolution && keyTab?.id === 'post'
              ? 'calc(100% - 470px)'
              : '100%'
        }}
      >
        {renderBody(keyTab?.id, groupInfo)}
      </Box>
      {isDesktopResolution && keyTab?.id === 'post' ? renderStickyBox() : null}
    </Box>
  );
}

export default Index;
