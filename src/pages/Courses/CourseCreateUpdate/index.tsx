import * as React from 'react';
import { makeStyles } from '@mui/styles';

import { useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import SocialEmptyLayout from 'src/components/SocialEmptyLayout';
import CoursePreview from './CoursePreview';
import ChapterCreateUpdate from './ChapterCreateUpdate';

const useStyles = makeStyles((theme: any) => ({
  root: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
    height: '100%'
  },
  feedPreview: {
    width: '100%',
    padding: '10px',
    background: theme.palette.background.primary,
    borderRadius: '10px',
    minHeight: '90vh'
  }
}));

const CourseCreateUpdate = props => {
  const { setOpenSnackbar, setNoti } = props;
  const classes = useStyles();
  const courseInfo = useSelector((state: any) => state.courseReducer.info);
  const match: any = useRouteMatch();

  const renderPreviewCreateCourse = () => {
    let { key } = match.params;
    if (key === 'offline') {
      return (
        <div className={classes.feedPreview}>
          {courseInfo?.id ? (
            <ChapterCreateUpdate
              setOpenSnackbar={setOpenSnackbar}
              setNoti={setNoti}
            />
          ) : (
            <CoursePreview />
          )}
        </div>
      );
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
  };

  return <div className={classes.root}>{renderPreviewCreateCourse()}</div>;
};

export default CourseCreateUpdate;
