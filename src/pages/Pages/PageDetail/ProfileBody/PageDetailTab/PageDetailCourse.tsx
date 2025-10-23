import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';

import { useHistory, useLocation, useParams } from 'react-router-dom';
import { boxShadow, buttonColor } from 'src/constants/styles';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import {
  getCourseCategories,
  getCourseOfPageApi
} from 'src/apis/socialCourse.api';
import {
  Box,
  CardMedia,
  CardContent,
  Typography,
  Tooltip,
  Chip,
  Grid,
  Skeleton,
  Rating,
  Button,
  Menu,
  MenuItem
} from '@mui/material';
import courseCoverDefault from 'src/assets/images/group_cover.png';
import {
  formatDateTimeToStringDateTime,
  formatNumberVND
} from 'src/common/string';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import calendar from 'src/assets/images/calendar.png';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import DialogShareToGroup from 'src/components/Dialog/DialogShare/DialogShareToGroup';
import CUPost from 'src/components/CUPost';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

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
  wrapButton: {
    display: 'flex',
    // maxWidth: '30%',
    padding: '10px 5px'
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
  rootCard: {
    border: '1px solid rgba(0,0,0,0.1)',
    boxShadow: 'none !important',
    borderRadius: '10px !important',
    height: '100%',

    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer'
  },
  wrapBanner: {
    minHeight: 140,
    borderRadius: '8px 8px 0 0'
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
    padding: '0px 0px 0px 8px',
    width: '100%'
  },
  secondaryText: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  },
  divFlexCol: {
    display: 'flex',
    flexDirection: 'column'
  },
  chip: {
    width: 'fit-content'
  },
  wrapButtonInterested: {
    display: 'flex',
    justifyContent: 'center',
    margin: '8px 0px'
  },
  wrapNoContent: {
    height: '100%',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column'
  },
  imgNoContent: {
    height: '150px',
    width: '150px'
  },
  textNoContent: {
    color: '#717171 !important',
    margin: '8px !important'
  }
}));

const PageDetailCourse = (props: any) => {
  const { idPage } = props;
  const classes = useStyles();
  const theme: any = useTheme();
  const history = useHistory();
  const [filterPrice, setFilterPrice] = React.useState<any>(null);
  const [dimensions, setDimensions] = React.useState<any>(0);
  const [openCUPostToFeed, setOpenCUPostToFeed] = React.useState<any>(false);
  const [shareTo, setShareTo] = React.useState('');
  const [openDialogShareToGroup, setOpenDialogShareToGroup] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [courseSelected, setCourseSelected] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [categories, setCategories] = React.useState<any>([]);
  const [categoryIdSelected, setCategoryIdSelected] =
    React.useState<string>('all');

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelectCategory = (id: string) => {
    setCategoryIdSelected(id);
    setAnchorEl(null);
  };

  const fetchCategories = async () => {
    let response = await getCourseCategories();
    if (response.status === 200) {
      setCategories(response.data);
    }
  };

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
    fetchCategories();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  const renderCardCourse = (
    course: any,
    buttonAction: any,
    buttonMoreAction: any
  ) => {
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
                height="140"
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
                        gutterBottom
                        variant="h5"
                        component="div"
                        className={classes.lineClamp}
                        style={{
                          fontSize: 18,
                          width: '100%'
                        }}
                      >
                        {course?.title}
                      </Typography>
                    </Tooltip>
                  </div>
                  <div className={classes.divFlexCol}>
                    <Typography variant="body2" gutterBottom>
                      {`${course?.followers_count} người quan tâm`}
                    </Typography>
                  </div>
                  <Chip
                    size="small"
                    label={
                      parseInt(course?.price) === 0
                        ? 'Miễn phí'
                        : `${formatNumberVND(course?.price)}`
                    }
                    sx={{
                      fontSize: '15px',
                      color: '#F4802F',
                      backgroundColor: '#fff',
                      '& .MuiChip-label': {
                        padding: '0px 0px'
                      }
                    }}
                    className={classes.chip}
                  />
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '3px'
                    }}
                  >
                    <Rating
                      name="size-small"
                      value={course.rating}
                      size="small"
                      readOnly
                      precision={0.5}
                    />
                    <span>{`(${course?.rating_count})`}</span>
                  </div>
                </div>
              </CardContent>
            </div>
          </Box>
          <div className={classes.wrapButtonInterested}>
            {buttonAction && (
              <ButtonCustom
                action={() => handleClickBuyCourse(course.id)}
                label="Mua khóa học"
                style={{
                  backgroundColor: '#7165E0',
                  color: '#fff',
                  padding: '0 5px',
                  width: '62%',
                  marginRight: '8px',
                  whiteSpace: 'nowrap',
                  fontSize: '13px',
                  height: '33px',
                  '&:hover': {
                    backgroundColor: '#877cea'
                  }
                }}
              />
            )}
            <IconButtonOptions
              icon={
                <i className="fa-solid fa-share" style={{ fontSize: 14 }}></i>
              }
              style={{
                width: '15%',
                maxWidth: '80px',
                minWidth: '50px',
                margin: 0,
                height: '33px'
              }}
              action={buttonMoreAction.action}
              options={buttonMoreAction.options}
              openPopup={true}
              styleListMenu={buttonMoreAction.styleListMenu}
              stylePopup={{ paddingTop: '10px', zIndex: 1000 }}
              disablePortal={false}
            />
          </div>
        </div>
      </div>
    );
  };
  const handleClickBuyCourse = (courseId: string) => {
    history.push(`/course/${courseId}/about`);
  };
  const handleShareCourseNow = async (id: any) => {
    try {
      let dataShareCourse = {
        visibility: 'public',
        extra_body: {},
        life_course: null,
        poll: null,
        mention_ids: null,
        reblog_of_id: null,
        post_type: null,
        status: '',
        shared_course_id: id
      };
      const response = await createUpdatePostApi(dataShareCourse, null);
      if (response.status === 200) {
        // alert
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Chia sẻ khóa học thành công.'
        });
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Chia sẻ khóa học thất bại.Vui lòng thử lại sau!'
      });
    }
  };
  const handleCopyURL = (item, text, textError) => {
    let originLocation = window.location.origin;
    const fullURL = `${originLocation}/course/${item.id}`;

    navigator.clipboard
      .writeText(fullURL)
      .then(() => {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: text
        });
      })
      .catch(error => {
        setOpenSnackbar(true);
        setNoti({
          code: 400,
          message: textError
        });
      });
  };
  const optionShare = (course: any) => {
    return [
      [
        {
          id: 0,
          key: 'share_now',
          label: 'Chia sẻ ngay',
          icon: 'fal fa-share',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => handleShareCourseNow(course.id)
        },
        {
          id: 1,
          key: 'share',
          label: 'Chia sẻ lên bảng tin',
          icon: 'fal fa-edit',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setCourseSelected(course);
            setOpenCUPostToFeed(true);
          }
        },
        {
          id: 3,
          key: 'shareToGroup',
          label: 'Chia sẻ lên nhóm',
          icon: 'fal fa-users',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('group');
            setCourseSelected(course);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 4,
          key: 'shareToPage',
          label: 'Chia sẻ lên Trang',
          icon: 'fa-light fa-flag',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setOpenDialogShareToGroup(true);
            setShareTo('page');
            setCourseSelected(course);
          }
        },
        {
          id: 5,
          key: 'shareToFriend',
          label: 'Chia sẻ lên trang cá nhân của bạn bè',
          icon: 'fal fa-user-friends',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            setShareTo('friend');
            setCourseSelected(course);
            setOpenDialogShareToGroup(true);
          }
        },
        {
          id: 5,
          key: 'copyLink',
          label: 'Sao chép liên kết',
          icon: 'fal fa-link',
          styleIcon: {
            fontSize: '20px',
            color: theme.palette.mode === 'dark' ? '#fff' : '#050505'
          },
          action: () => {
            handleCopyURL(
              course,
              'Sao chép liên kết thành công.',
              'Sao chép liên kết thất bại!'
            );
          }
        }
      ]
    ];
  };
  const renderNoCourse = (el: any) => {
    return (
      <div className={classes.wrapNoContent}>
        <img className={classes.imgNoContent} src={calendar} alt="img" />
        <Typography className={classes.textNoContent}>{el.text}</Typography>
        <ButtonCustom
          label={el.labelButton}
          style={{
            color: '#fff',
            backgroundColor: buttonColor.backgroundColor,
            width: '200px'
          }}
          action={() => el.action()}
        />
      </div>
    );
  };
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
      {openDialogShareToGroup && (
        <DialogShareToGroup
          shareTo={shareTo}
          courseShared={courseSelected}
          open={openDialogShareToGroup}
          handleClose={() => setOpenDialogShareToGroup(false)}
          isSharePost={true}
        />
      )}
      <CUPost
        type="course"
        typePost={'only-post'}
        course={courseSelected}
        openCUPost={openCUPostToFeed}
        setOpenCUPost={setOpenCUPostToFeed}
        handleFinal={() => setOpenCUPostToFeed(false)}
      />
      <div className={classes.rootDiv}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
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
          <Button
            variant="outlined"
            onClick={handleClick}
            endIcon={<KeyboardArrowDownIcon />}
            style={{
              borderRadius: '50px',
              textTransform: 'none',
              color: 'black',
              border: '1px solid #ccc'
              // fontWeight: 'bold'
            }}
          >
            {categoryIdSelected === 'all'
              ? 'Tất cả danh mục'
              : categories.find(item => item.id === categoryIdSelected)?.text}
          </Button>
        </div>
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left'
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left'
          }}
        >
          <MenuItem onClick={() => handleSelectCategory('all')}>
            Tất cả danh mục
          </MenuItem>
          {categories.map(item => (
            <MenuItem onClick={() => handleSelectCategory(item.id)}>
              {item.text}
            </MenuItem>
          ))}
        </Menu>
        <SocialInfinityScroll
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
          apiGetData={getCourseOfPageApi}
          params={
            categoryIdSelected !== 'all'
              ? {
                  pageId: idPage,
                  status: 'approved',
                  course_category_id: categoryIdSelected,
                  visibility: 'public',
                  free: filterPrice !== null ? filterPrice : null
                }
              : {
                  pageId: idPage,
                  status: 'approved',
                  visibility: 'public',
                  free: filterPrice !== null ? filterPrice : null,
                }
          }
          sm={6}
          lg={4}
          xl={3}
          md={6}
          noData={
            renderNoCourse &&
            renderNoCourse({
              labelButton: 'Khám phá khóa học mới',
              text: 'Hạng mục này chưa có dữ liệu.',
              action: () => history.push('/courses/home')
            })
          }
          styleRoot={{ boxSizing: 'border-box' }}
          loader={loadingCategories()}
        />
      </div>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </div>
  );
};

export default PageDetailCourse;
