import React from 'react';
import { Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import Feed from 'src/components/Feed/Index';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch, useSelector } from 'react-redux';
import StickyBox from 'react-sticky-box';
import ListButton from 'src/components/List/ListButton';
import { buttonColor } from 'src/constants/styles';
import ItemDetailGrowIntro from './DetailGrowIntro/ItemDetailGrowIntro';
import { convertStrings } from 'src/common/convertStrings';
const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  typography: {
    padding: '8px 12px 6px',
    fontWeight: 'bold'
  },
  rootComponent: {
    width: '100%',
    padding: '22px 0px',
    display: 'flex',
    alignItems: 'start'
  },
  wrapGuest: {
    backgroundColor: theme.palette.background?.primary,
    borderRadius: '10px',
    margin: '6px 0px',
    padding: '0px 8px 8px 8px',
    width: '100%'
  },
  wrapSpaceBetween: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  wrapColRight: {
    position: 'relative',
    width: '39%',
    marginTop: '14px'
  },
  wrapTitle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    color: buttonColor.backgroundColor,
    cursor: 'pointer',
    '&:hover': {
      textDecoration: 'underline'
    }
  },
  listGroup: {
    padding: '0px 6px'
  }
}));

const GrowDetailDiscussion = (props: any) => {
  const classes = useStyles();
  const {
    growInfo,
    refScroll,
    renderAddInfoGrow,
    listGroup,
    setShareTo,
    setOpenDialogShareToGroup
  } = props;
  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const dispatch = useDispatch();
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
  const renderGroupSuggest = () => {
    return (
      <div style={{ paddingLeft: '4px' }}>
        <div className={classes.wrapGuest}>
          <div className={classes.wrapTitle}>
            <Typography className={classes.typography} variant="h6">
              <b>Chia sẻ với nhóm</b>
            </Typography>
            <Typography
              variant="body1"
              className={classes.title}
              onClick={() => {
                setShareTo('group');
                setOpenDialogShareToGroup(true);
              }}
            >
              Xem tất cả
            </Typography>
          </div>
          <div className={classes.listGroup}>
            <ListButton
              // type="shareGrow"
              item={listGroup.filter((el: any, index: any) => index < 3 && el)}
              styleHover={{
                '&:hover': {
                  backgroundColor: 'transparent'
                },
                marginTop: '10px'
              }}
              styleTitle={{
                display: '-webkit-box',
                wordBreak: 'break-word',
                WebkitLineClamp: 1
              }}
              typeAction={'action'}
            />
          </div>
        </div>
      </div>
    );
  };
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

  const renderDiscussion = () => {
    return (
      <div id="feed">
        <Feed
          loadMoreData={loadMoreData}
          style={{ width: 'calc(100% - 360px)', maxWidth: 'none' }}
          type={'project'}
          idProject={growInfo?.id}
          refScroll={refScroll}
          hiddenCUPost={
            !(
              growInfo?.project_relationship?.host_project ||
              growInfo?.page_owner?.page_relationship?.role === 'owner' ||
              growInfo?.page_owner?.page_relationship?.role === 'admin' ||
              growInfo?.page_owner?.page_relationship?.role === 'moderator'
            )
          }
        />
      </div>
    );
  };

  React.useEffect(() => {
    return () => {
      dispatch(resetActivities());
    };
  }, []);

  return (
    <div className={classes.root}>
      <div className={classes.rootComponent}>
        {!isButtonResolution ? (
          <div>
            <div className={classes.wrapCol}>
              {renderAddInfoGrow && growInfo?.project_relationship?.host_project
                ? renderAddInfoGrow()
                : null}
              <ItemDetailGrowIntro
                title={'Mô tả dự án'}
                content={convertStrings(growInfo?.description_project)}
              />
              {renderDiscussion()}
            </div>
          </div>
        ) : (
          <div className={classes.wrapSpaceBetween}>
            <div className={classes.wrapCol} style={{ width: '60%' }}>
              {renderDiscussion()}
            </div>
            <div className={classes.wrapColRight}>
              <StickyBox offsetTop={20} offsetBottom={20}>
                <div className={classes.wrapCol}>
                  <div style={{ marginLeft: '4px' }}>
                    <ItemDetailGrowIntro
                      title={'Mô tả dự án'}
                      content={convertStrings(growInfo?.description_project)}
                    />
                  </div>
                  {renderAddInfoGrow &&
                  growInfo?.project_relationship?.host_project
                    ? renderAddInfoGrow()
                    : null}
                  {growInfo?.status === 'approved'
                    ? renderGroupSuggest()
                    : null}
                </div>
              </StickyBox>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GrowDetailDiscussion;
