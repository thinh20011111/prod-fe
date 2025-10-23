import React, { useEffect } from 'react';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { useSelector } from 'react-redux';
import Feed from 'src/components/Feed/Index';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch } from 'react-redux';
import StickyBox from 'react-sticky-box';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContainer: {
    width: '100%',
    padding: '22px 0px',
    display: 'flex',
    alignItems: 'start'
  },
  divFullWidth: {
    width: '100%'
  },
  divFlexCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  divSpaceBetween: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between'
  },
  wrapColLeft: {
    display: 'flex',
    flexDirection: 'column',
    width: '60%',
    marginTop: '-4px'
  },
  wrapColRight: {
    position: 'relative',
    width: '39%',
    marginTop: '10px'
  }
}));

const CourseDetailDiscussion = (props: any) => {
  const classes = useStyles();
  const {
    courseInfo,
    refScroll,
    renderAddInfoCourse,
    renderGuest,
    renderGroupSuggest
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

  const check_admin_course = () => {
    // Check relation ship with course
    // Course create by user -> this user is admin
    // Course create by page => all admin and moderator of page is admin

    //create by user
    if (courseInfo.course_relationships?.host_course) return true;

    //create by page
    if (courseInfo?.page_owner) {
      if (courseInfo?.page_owner?.page_relationship?.role === 'owner')
        return true;
      if (courseInfo?.page_owner?.page_relationship?.role === 'admin')
        return true;
      if (courseInfo?.page_owner?.page_relationship?.role === 'moderator')
        return true;
    }

    //else client
    return false;
  };

  const renderDiscussion = () => {
    return (
      <div id="feed">
        <Feed
          loadMoreData={loadMoreData}
          style={{ width: 'calc(100% - 360px)', maxWidth: 'none' }}
          type={'course'}
          idCourse={courseInfo?.id}
          refScroll={refScroll}
          allowDiscussion={courseInfo.allow_discussion}
          hiddenCUPost={
            (check_admin_course() &&
              !courseInfo?.course_relationships?.participant_course) ||
            courseInfo?.course_relationships?.participant_course
              ? false
              : true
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
      <div className={classes.wrapContainer}>
        {!isButtonResolution ? (
          <div className={classes.divFullWidth}>
            <div className={classes.divFlexCol}>
              {renderAddInfoCourse && renderAddInfoCourse()}
              {renderDiscussion()}
              {renderGuest && renderGuest()}
              {courseInfo?.status === 'approved' ? renderGroupSuggest() : null}
            </div>
          </div>
        ) : (
          <div className={classes.divSpaceBetween}>
            <div className={classes.wrapColLeft}>{renderDiscussion()}</div>
            <div className={classes.wrapColRight}>
              <StickyBox offsetTop={20} offsetBottom={20}>
                <div className={classes.divFlexCol}>
                  {renderAddInfoCourse && renderAddInfoCourse()}
                  {renderGuest && renderGuest()}
                  {courseInfo?.status === 'approved'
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

export default CourseDetailDiscussion;
