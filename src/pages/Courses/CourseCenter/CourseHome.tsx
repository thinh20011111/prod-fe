import * as React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { Box, Grid, Skeleton, Theme, Typography } from '@mui/material';
import { useHistory } from 'react-router-dom';
import ButtonCustom from 'src/components/Button/Button';
import InfinityScrollv2 from 'src/components/SocialInfinityScroll/InfinityScrollv2';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import {
  getCalendarCourseApi,
  getSuggestionsCourse
} from 'src/apis/socialCourse.api';
import { boxShadow, buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: any) => ({
  root: {
    display: 'flex',
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'column',
    height: '90vh'
  },
  rootDiv: {
    border: '1px solid rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px !important',
    margin: '10px',
    width: '100%',
    minWidth: '400px',
    padding: '0 10px 12px 10px',
    maxWidth: '1200px',
    ...boxShadow
  },
  wrapTitle: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  typography: {
    fontWeight: '700 !important',
    margin: '12px 10px !important',
    fontSize: '20px !important'
  },
  wrapContentCard: {
    display: 'flex',
    flexDirection: 'column',
    border: 'solid 1px #bebebe',
    borderRadius: '12px'
  },
  wrapButton: {
    display: 'flex',
    // maxWidth: '30%',
    padding: '10px 5px'
  }
}));

const CourseHome = props => {
  const classes = useStyles();
  const theme: any = useTheme();
  const {
    courseList,
    renderListCourse,
    optionsButtonMoreAction,
    renderCardCourse,
    optionShare,
    setAllDataInfinity,
    type,
    category_id,
    categories,
    renderNoCourse
  } = props;
  const history = useHistory();
  const [filterPrice, setFilterPrice] = React.useState<any>(null);
  const [dimensions, setDimensions] = React.useState<any>(0);
  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1200 && window.innerWidth < 1536) {
        setDimensions(3);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setDimensions(2);
      } else if (window.innerWidth > 600 && window.innerWidth < 900) {
        setDimensions(2);
      } else if (window.innerWidth < 600) {
        setDimensions(1);
      } else {
        setDimensions(4);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const loadingCategories = () => {
    return (
      <Box
        sx={{
          width: '100%',
          marginTop: '10px',
          backgroundColor: 'background.primary'
        }}
      >
        <Grid container spacing={1}>
          {Array.from(Array(dimensions).keys()).map((e: any, index) => (
            <Grid
              key={index + 'courseHome'}
              item
              sm={6}
              lg={4}
              xl={3}
              md={6}
              gap={10}
            >
              <Box
                sx={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '10px 5px 0px 5px',
                  borderRadius: '8px',
                  height: '350px'
                }}
              >
                <Box>
                  <Skeleton
                    variant="rectangular"
                    height={140}
                    sx={{ borderRadius: '8px' }}
                  />
                </Box>
                <Box sx={{ marginTop: '35px', paddingBottom: '35px' }}>
                  <Skeleton width="60%" />
                  <Skeleton width="80%" />
                  <Skeleton />
                </Box>
                <Box
                  sx={{
                    marginTop: '10px',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <Skeleton variant="rectangular" width={200} height={36} />
                  <Skeleton variant="rectangular" width={50} height={36} />
                </Box>
              </Box>
              <Box
                sx={{
                  border: '1px solid rgba(0,0,0,0.1)',
                  padding: '10px 5px 0px 5px',
                  borderRadius: '8px',
                  height: '350px',
                  marginTop: '8px'
                }}
              >
                <Box>
                  <Skeleton
                    variant="rectangular"
                    height={140}
                    sx={{ borderRadius: '8px' }}
                  />
                </Box>
                <Box sx={{ marginTop: '35px', paddingBottom: '35px' }}>
                  <Skeleton width="60%" />
                  <Skeleton width="80%" />
                  <Skeleton />
                </Box>
                <Box
                  sx={{
                    marginTop: '10px',
                    display: 'flex',
                    justifyContent: 'space-between'
                  }}
                >
                  <Skeleton variant="rectangular" width={200} height={36} />
                  <Skeleton variant="rectangular" width={50} height={36} />
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  };

  return (
    <div className={classes.root}>
      {courseList?.length > 0 && !type && (
        <div className={classes.rootDiv}>
          <div className={classes.wrapTitle}>
            <Typography className={classes.typography}>
              Khóa học của bạn
            </Typography>
            <ButtonCustom
              label="Xem tất cả"
              style={{
                width: '130px',
                color: buttonColor.backgroundColor
              }}
              action={() => history.push('/courses/interested')}
            />
          </div>
          <div className={classes.wrapContentCard}>
            {courseList?.length
              ? courseList.slice(0, 3).map((el: any) =>
                  renderListCourse(el, true, {
                    options: optionsButtonMoreAction(el),
                    styleListMenu: { width: '328px' }
                  })
                )
              : null}
          </div>
        </div>
      )}
      <div className={classes.rootDiv}>
        <div className={classes.wrapTitle}>
          <Typography className={classes.typography}>
            {type === 'categories'
              ? categories?.filter(item => item?.id === category_id)[0]?.text
              : 'Khám phá Khóa học'}
          </Typography>
        </div>
        <div className={classes.wrapButton}>
          <ButtonCustom
            style={{
              margin: '0px 5px',
              width: 'fit-content',
              padding: '0px 10px',
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? filterPrice !== null
                    ? '#4B4B4B'
                    : '#263951'
                  : filterPrice !== null
                  ? '#E4E6EB'
                  : '#E7F3FF',
              color:
                filterPrice !== null
                  ? theme.palette.mode === 'dark'
                    ? '#fff'
                    : '#050505'
                  : buttonColor.backgroundColor
            }}
            label="Tất cả"
            action={() => setFilterPrice(null)}
          />
          <ButtonCustom
            style={{
              margin: '0px 5px',
              width: 'fit-content',
              padding: '0px 10px',
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? filterPrice !== false
                    ? '#4B4B4B'
                    : '#263951'
                  : filterPrice !== false
                  ? '#E4E6EB'
                  : '#E7F3FF',
              color:
                filterPrice !== false
                  ? theme.palette.mode === 'dark'
                    ? '#fff'
                    : '#050505'
                  : buttonColor.backgroundColor
            }}
            label="Trả phí"
            action={() => setFilterPrice(false)}
          />
          <ButtonCustom
            style={{
              margin: '0px 5px',
              width: 'fit-content',
              padding: '0px 10px',
              backgroundColor:
                theme.palette.mode === 'dark'
                  ? filterPrice !== true
                    ? '#4B4B4B'
                    : '#263951'
                  : filterPrice !== true
                  ? '#E4E6EB'
                  : '#E7F3FF',
              color:
                filterPrice !== true
                  ? theme.palette.mode === 'dark'
                    ? '#fff'
                    : '#050505'
                  : buttonColor.backgroundColor
            }}
            label="Miễn phí"
            action={() => setFilterPrice(true)}
          />
        </div>
        <SocialInfinityScroll
          setAllDataInfinity={setAllDataInfinity}
          reLoadData={filterPrice}
          renderItem={(course: any) =>
            renderCardCourse(
              course,
              { style: { width: '68%', margin: '0px 8px' } },
              {
                options: optionShare(course),
                styleListMenu: { width: '328px' }
              }
            )
          }
          typeLoadMore="maxId"
          limit={10}
          apiGetData={
            category_id || filterPrice !== null
              ? getCalendarCourseApi
              : getSuggestionsCourse
          }
          params={
            type === 'categories'
              ? {
                  status: 'approved',
                  course_category_id: category_id,
                  visibility: 'public',
                  free: filterPrice !== null ? filterPrice : null
                }
              : {
                  status: 'approved',
                  exclude_current_user: 'true',
                  visibility: 'public',
                  free: filterPrice !== null ? filterPrice : null,
                  exclude_paticipant: true,
                  unfollow: true
                }
          }
          sm={6}
          lg={4}
          xl={3}
          md={6}
          xs={3}
          noData={
            renderNoCourse &&
            renderNoCourse({
              labelButton: 'Khám phá khóa học mới',
              text: 'Hạng mục này chưa có dữ liệu.',
              action: () => history.push('/courses/home')
            })
          }
          styleRoot={{ boxSizing: 'border-box' }}
          loaderLength={4}
          loader={loadingCategories()}
        />
      </div>
    </div>
  );
};

export default CourseHome;
