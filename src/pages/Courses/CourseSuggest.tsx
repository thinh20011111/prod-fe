import { default as React } from 'react';
import { useHistory } from 'react-router-dom';
import { getSuggestionsCourse } from 'src/apis/socialCourse.api';
import Carousel from 'src/components/Carousel';

import {
  Box,
  CardContent,
  CardMedia,
  Chip,
  Rating,
  Tooltip,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import courseCoverDefault from 'src/assets/images/group_cover.png';
import {
  formatDateTimeToStringDateTime,
  formatNumberVND
} from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      rootCard: {
        border: '1px solid rgba(0,0,0,0.1)',
        boxShadow: 'none !important',
        borderRadius: '10px !important',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      },
      divFlexCol: {
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 10
      },
      wrapItem: {
        width: '100%',
        height: '100%'
      },
      divBox: {
        height: '82%'
      },
      divWrap: {
        paddingBottom: '8px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
      },
      wrapBanner: {
        minHeight: 180,
        borderRadius: '8px'
      },
      cardContent: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0px 10px 0px 10px',
        '&:hover': {
          backgroundColor: 'background.hover'
        },
        '& .MuiCardContent-root': {
          height: '100%'
        },
        height: '100%',
        width: '100%'
      },
      wrapContent: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%'
      },
      secondaryText: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%'
      },
      wrapButtonInterested: {
        display: 'flex',
        justifyContent: 'center',
        margin: '8px 0px'
      },
      chip: {
        width: 'fit-content',
        borderRadius: '5px !important'
      }
    }),
  { index: 1 }
);

const buttonActionStyle = {
  padding: '0 10px',
  width: '100%',
  borderRadius: '5px !important',
  marginTop: '15px'
};

const CourseSuggest = () => {
  const history = useHistory();
  const [listData, setListData] = React.useState([]);
  const classes = useStyles();

  const action = () => {
    history.push('/courses/home');
  };

  const fetchCourse = async () => {
    let response: any = await getSuggestionsCourse({
      limit: 6,
      status: 'approved'
    });
    if (response.status === 200) {
      setListData(response?.data);
    }
  };

  React.useEffect(() => {
    fetchCourse();
  }, []);
  const CourseItemRender = (course, index) => {
    return (
      <div className={classes.wrapItem}>
        <div className={classes.rootCard}>
          <Box className={classes.divBox}>
            <div
              className={classes.divWrap}
              onClick={() => history.push(`/course/${course.id}/about`)}
            >
              <CardMedia
                component="img"
                height={180}
                image={
                  course?.banner
                    ? course.banner.preview_url
                    : courseCoverDefault
                }
                className={classes.wrapBanner}
              />
              <CardContent className={classes.cardContent}>
                <div className={classes.wrapContent}>
                  <div className={classes.secondaryText}>
                    <Typography
                      variant="body2"
                      fontWeight={500}
                      color="text.secondary"
                    >
                      {!!course?.start_time &&
                        formatDateTimeToStringDateTime(
                          course?.start_time,
                          true
                        )}
                    </Typography>
                    <Tooltip title={course?.title}>
                      <Typography
                        variant="h5"
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: 22,
                          width: '100%',
                          marginBottom: '16px',
                          wordBreak: 'break-all'
                        }}
                      >
                        {course?.title}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div className={classes.divFlexCol}>
                    <Typography variant="body2" gutterBottom>
                      {course?.page?.title ?? course?.account?.display_name}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      {`${course?.followers_count} người quan tâm`}
                    </Typography>
                  </div>
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Rating
                      name="read-only"
                      value={course.rating}
                      size="small"
                      readOnly
                      precision={0.5}
                    />
                    {parseInt(course?.price) === 0 ? (
                      <Chip
                        size="small"
                        label="Miễn phí"
                        sx={{
                          backgroundColor: buttonColor.newTextColor,
                          color: '#ffffff'
                        }}
                        className={classes.chip}
                      />
                    ) : (
                      formatNumberVND(course?.price)
                    )}
                  </Box>
                  <ButtonCustom
                    action={() => history.push(`/course/${course.id}/about`)}
                    label={
                      parseInt(course?.price) !== 0 ? 'Mua ngay' : 'Đăng ký'
                    }
                    style={buttonActionStyle}
                  />
                </div>
              </CardContent>
            </div>
          </Box>
        </div>
      </div>
    );
  };
  return (
    <div>
      {listData.length > 3 ? (
        <Carousel
          iconTitle={<i className="fa-solid fa-book"></i>}
          title="Khóa học nổi bật gợi ý cho bạn"
          component={CourseItemRender}
          data={listData}
          action={action}
          itemComponentStyle={{ minHeight: 390 }}
          styleRoot={{ minHeight: 500 }}
        />
      ) : null}
    </div>
  );
};

export default CourseSuggest;
