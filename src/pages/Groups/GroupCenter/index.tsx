import { Divider, ListItemText, Theme, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React, { Suspense, lazy } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getListGroupApi,
  getSuggestionGroup,
  groupCategoryApi
} from 'src/apis/socialGroup';
import { useMatchMedia } from 'src/common/useMatchMedia';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import { GROUP_TYPE } from 'src/constants/groupType';
import { PATHS } from 'src/constants/paths';
import SearchGlobalCenter from 'src/pages/SeachGlobal/SearchGlobalCenter';
import { resetActivities } from 'src/store/action/socialPostAction';
import GroupDetail from '../GroupDetail';
import GroupList from './GroupList';
import GroupListItem from './GroupListItem';
import GroupPreview from './GroupPreview';
import GroupRequest from './GroupRequest';
import GroupSearch from './GroupSearch';
import GroupActivitiesLogUser from '../GroupActivitiesLogUser';
import GroupJoins from 'src/pages/Groups/GroupJoins';

const Feed = lazy(() => import('src/components/Feed/Index'));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        display: 'flex',
        marginTop: 20,
        marginBottom: 20,
        width: '100%',
        justifyContent: 'center'
      },

      coverWidgets: {
        width: '100%',
        height: '100%'
      },
      feed: {
        height: 'calc(100vh - 90px) !important',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        [theme.breakpoints.down('xl')]: {
          width: '90%'
        }
      },
      feedGeneral: {
        maxWidth: '1100px',
        width: '95%',
        padding: '0px 6px',
        [theme.breakpoints.down('xl')]: {
          width: '95%'
        },
        display: 'flex'
      },
      groupList: {
        width: '100%',
        padding: '0px 30px',
        maxWidth: '1400px'
      },
      topVisibility: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      },
      wrapGroupRequest: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%'
      }
    }),
  { index: 1 }
);

const Home = (props: any) => {
  const { refScroll } = props;
  const match: any = useRouteMatch();
  const classes = useStyles();
  const dispatch = useDispatch();
  const groupSelected = useSelector((state: any) => state.groupReducer);
  const [groupsFriendDiscover, setGroupsFriendDiscover] = React.useState<any>(
    []
  );
  const groupRelationShip = useSelector(
    (state: any) => state.groupReducer.groupRelationShip
  );
  const isDesktopResolution = useMatchMedia('(min-width:1300px)', true);
  const isBigScreen = useMatchMedia('(min-width:1300px)', true);
  let activities =
    useSelector((state: any) => {
      return state.socialPostReducer.activities;
    }) || [];
  const [categories, setCategories] = React.useState<any>([]);
  const history = useHistory();

  const groupDetail = useSelector(
    (state: any) => state.groupReducer?.groupSelected
  );
  const fetchGroup = async (params, setStateFunction) => {
    let response = await getListGroupApi({
      ...params,
      limit: match.path.includes('discover')
        ? 8
        : match.path.includes('timeline') && 4
    });
    if (response.status === 200) {
      setStateFunction(response?.data?.data);
    }
  };

  const fetchCategories = async () => {
    let response = await groupCategoryApi();
    if (response.status === 200) {
      setCategories(response.data);
    }
  };

  const action = () => {
    history.push('/groups/discover');
  };

  const GroupItem = (item, index) => {
    return (
      <GroupListItem
        type="friend_group"
        key={index}
        group={item}
        styleCustom={{ image: 200, card: '100%' }}
        textCollapse={'collapse'}
      />
    );
  };

  const renderGroupCenter = () => {
    switch (match.path) {
      case PATHS.GROUP_DISCOVER:
        return (
          <div className={classes.groupList}>
            {groupsFriendDiscover.length > 0 ? (
              <>
                <Typography style={{ fontSize: 20, fontWeight: 700 }}>
                  Nhóm của bạn bè
                </Typography>
                <Typography style={{ fontSize: 17, color: '#65676b' }}>
                  Nhóm mà bạn bè tham gia.
                </Typography>
                {groupsFriendDiscover.length >= 6 ? (
                  <div>
                    <CarouselV2
                      component={GroupItem}
                      data={groupsFriendDiscover}
                      itemComponentStyle={{
                        minHeight: 380,
                        borderRadius: '8px'
                      }}
                      typeCarousel="friend_group"
                      styleRoot={{
                        minHeight: 460
                      }}
                      elOfPage={isBigScreen ? 4 : 3}
                    />
                  </div>
                ) : (
                  <GroupList
                    listGroups={groupsFriendDiscover}
                    classify="scrollTransverse"
                  />
                )}
                <div style={{ height: 20 }}></div>
                <Divider />
                <div style={{ height: 20 }}></div>
              </>
            ) : null}

            <Typography style={{ fontSize: 20, fontWeight: 700 }}>
              Gợi ý khác
            </Typography>
            <GroupList api={getSuggestionGroup} />
          </div>
        );

      case PATHS.GROUP_CREATE: {
        return (
          <div className={classes.feed}>
            <GroupPreview refScroll={refScroll} />
          </div>
        );
      }

      case PATHS.GROUP_REQUEST:
        return (
          <div className={classes.wrapGroupRequest}>
            <div style={{ minHeight: 400 }} className={classes.groupList}>
              <Typography variant="h6">
                Lời mời làm quản trị viên nhóm
              </Typography>
              <GroupRequest type="inviteAdmin" />
            </div>
            <Divider style={{ margin: '0px 20px' }} />
            <div style={{ minHeight: 400 }} className={classes.groupList}>
              <Typography variant="h6">Lời mời tham gia nhóm</Typography>
              <GroupRequest type="response" />
            </div>
          </div>
        );

      case PATHS.GROUP_SEARCH:
        return <GroupSearch />;

      case PATHS.GROUP_DETAIL:
      case PATHS.GROUP_POST_DETAIL: {
        if (match.params.groupName === 'user') {
          return (
            <GroupActivitiesLogUser
              groupSelected={groupSelected?.groupSelected}
              groupRelationShip={groupRelationShip}
            />
          );
        }
        if (match.params?.key === 'search') {
          return <SearchGlobalCenter />;
        } else if (
          match.params?.key === undefined &&
          match.params?.id === undefined
        ) {
          return (
            <SocialEmptyLayout
              icon="fa-light fa-link"
              primaryText="Trang này không hiển thị"
              secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
      bạn đang cố mở có chính xác không."
            />
          );
        } else {
          return groupDetail.status === 'locked' &&
            !groupDetail?.group_relationship?.admin ? (
            <SocialEmptyLayout
              icon="fa-light fa-link"
              primaryText="Trang này không hiển thị"
              secondaryText="Có thể liên kết đã hỏng hoặc trang bị gỡ. Hãy kiểm tra xem liên kết mà
        bạn đang cố mở có chính xác không."
            />
          ) : (
            groupSelected?.groupSelected?.id && (
              <GroupDetail refScroll={refScroll} />
            )
          );
        }
      }

      case PATHS.GROUP_JOINS:
        return <GroupJoins />;

      case PATHS.GROUP:
        return (
          <>
            <div
              className={classes.feedGeneral}
              style={{
                justifyContent: isDesktopResolution ? 'space-between' : 'center'
              }}
            >
              <div
                style={{
                  width: isDesktopResolution ? 'calc(100% - 390px)' : '100%',
                  maxWidth: '688px',
                  minWidth: '400px'
                }}
              >
                {activities.length ? (
                  <div className={classes.topVisibility}>
                    <Typography variant="h6">Bài viết của nhóm</Typography>
                  </div>
                ) : null}
                <Suspense fallback={<></>}>
                  <Feed type={GROUP_TYPE.allGroup} />
                </Suspense>
              </div>
              {isDesktopResolution && (
                <div
                  style={{
                    padding: '0px 16px',
                    width: '380px',
                    borderRadius: '10px',
                    position: 'sticky',
                    top: 20,
                    height: 'fit-content'
                  }}
                >
                  <CarouselV2
                    title={
                      <ListItemText
                        primary={
                          <Typography
                            style={{ fontSize: '17px', fontWeight: 600 }}
                          >
                            Cộng đồng của bạn bè
                          </Typography>
                        }
                        secondary={
                          <Typography
                            style={{
                              fontSize: '15px',
                              fontWeight: 400
                            }}
                          >
                            Cộng đồng mà bạn bè tham gia
                          </Typography>
                        }
                      />
                    }
                    component={GroupItem}
                    data={groupsFriendDiscover}
                    action={action}
                    itemComponentStyle={{
                      minHeight: '380px',
                      maxHeight: '360px'
                    }}
                    elOfPage={1}
                    styleRoot={{
                      minHeight: '520px',
                      padding: '0px -3px !important'
                    }}
                  />
                </div>
              )}
            </div>
          </>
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

  React.useEffect(() => {
    switch (match.path) {
      case PATHS.GROUP:
      case PATHS.GROUP_DISCOVER: {
        // fetchGroupDiscover({ tab: 'featured' }, setGroupsDiscover);
        fetchGroup({ tab: 'friend' }, setGroupsFriendDiscover);
        break;
      }
      case PATHS.GROUP_CATEGORY: {
        fetchCategories();
        break;
      }
    }
    return () => {
      dispatch(resetActivities());
    };
  }, [match.path]);

  return (
    <div
      className={classes.root}
      style={{
        ...(match.path === PATHS.GROUP_POST_DETAIL &&
          match.params.groupName === 'user' && {
            marginTop: 0
          })
      }}
    >
      {renderGroupCenter()}
    </div>
  );
};

export default Home;
