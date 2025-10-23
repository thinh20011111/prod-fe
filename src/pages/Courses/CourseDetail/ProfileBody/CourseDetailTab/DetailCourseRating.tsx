import React, { useEffect } from 'react';
import { Alert, Box, Rating, Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useMatchMedia } from 'src/common/useMatchMedia';
import { useSelector } from 'react-redux';
import { resetActivities } from 'src/store/action/socialPostAction';
import { useDispatch } from 'react-redux';
import StickyBox from 'react-sticky-box';
import { boxShadow } from 'src/constants/styles';
import { Typography } from '@material-ui/core';
import StarIcon from '@mui/icons-material/Star';
import ButtonCustom from 'src/components/Button/Button';
import DialogRating from 'src/components/Dialog/DialogRating';
import { listRatingCourse } from 'src/apis/socialCourse.api';
import SocialPost from 'src/components/SocialPost';
import Loading from 'src/components/Loading/Loading';
import { useLocation } from 'react-router-dom';
import { getPostDetailApi } from 'src/apis/socialPost.api';

const useStyles = makeStyles((theme: any) => ({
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
    width: '60%'
  },
  wrapColRight: {
    position: 'relative',
    width: '39%'
  },
  wrapRatingBox: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    borderRadius: '8px',
    padding: '18px',
    marginTop: '30px',
    backgroundColor: theme.palette.background.primary,
    ...boxShadow
  },
  wrapRating: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '100px'
  },
  titleRating: {
    fontSize: '25px',
    fontWeight: '700'
  },
  textSecondary: {
    fontSize: '15px'
  },
  wrapFormRating: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  textRating: {
    fontSize: '20px'
  },
  desRating: {
    backgroundColor:
      theme.palette.mode === 'dark'
        ? ' #aaaaaa18 !important'
        : ' #fff !important',
    color: '#F44336 !important',
    marginBottom: '10px'
  }
}));

const CourseDetailDiscussion = (props: any) => {
  const classes = useStyles();
  const {
    courseInfo,
    refScroll,
    renderAddInfoCourse,
    setNoti,
    setOpenSnackbar,
    openSnackbar
  } = props;

  const isButtonResolution = useMatchMedia('(min-width:1247px)', true);
  const [value, setValue] = React.useState<number | null>(5);
  const [hover, setHover] = React.useState(-1);
  const [openDialogRating, setOpenDialogRating] = React.useState(false);
  const [listPostRating, setListPostRating] = React.useState<any>([]);
  const [createRating, setCreateRating] = React.useState<any>(false);
  const [updateRating, setUpdateRating] = React.useState<any>(false);
  const [ratingSelected, setRatingSelected] = React.useState<any>(null);
  const [files, setFiles] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState<any>(true);

  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const [idPostNoti, setIdPostNoti] = React.useState<any>(query.get('post'));

  const dispatch = useDispatch();

  const getListPostRating = async () => {
    let response = await listRatingCourse(courseInfo?.id);

    if (response.status === 200) {
      setIsLoading(false);
      setListPostRating(response.data);
    }
  };

  React.useEffect(() => {
    if (courseInfo?.id) {
      getListPostRating();
    }
  }, [courseInfo?.id]);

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
  const [ratingDetail, setRatingDetail] = React.useState<any>('');

  let listRatingNoti =
    listPostRating.length > 0 &&
    listPostRating?.filter((el: any) => el?.comment?.id !== ratingDetail?.id);

  const getDetailPost = async idPost => {
    let response;
    response = await getPostDetailApi(idPost);

    if (response.status === 200) {
      setRatingDetail(response.data);
    }
  };

  useEffect(() => {
    if (idPostNoti) {
      getDetailPost(idPostNoti);
    }
  }, [idPostNoti]);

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

  const labels: { [index: string]: string } = {
    1: 'Tệ',
    2: 'Không hài lòng',
    3: 'Bình thường',
    4: 'Hài lòng',
    5: 'Tuyệt vời'
  };

  function getLabelText(value: number) {
    return `${value} Star${value !== 1 ? 's' : ''}, ${labels[value]}`;
  }

  const renderRating = () => {
    return (
      <div id="feed">
        <Box className={classes.wrapRatingBox}>
          <Typography className={classes.titleRating}>
            Xếp hạng khóa học này
          </Typography>
          <Typography className={classes.textSecondary}>
            Cho chúng tôi biết suy nghĩ của bạn.
          </Typography>
          <Box className={classes.wrapRating}>
            <Box className={classes.wrapFormRating}>
              <Rating
                name="hover-feedback"
                value={value}
                getLabelText={getLabelText}
                onChange={(event, newValue) => {
                  setValue(newValue);
                }}
                onChangeActive={(event, newHover) => {
                  setHover(newHover);
                }}
                emptyIcon={
                  <StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />
                }
                size="large"
                sx={{
                  fontSize: '40px'
                }}
              />
              {value !== null && (
                <Box sx={{ ml: 2 }}>
                  <Typography className={classes.textRating}>
                    {labels[hover !== -1 ? hover : value]}
                  </Typography>
                </Box>
              )}
            </Box>
            <ButtonCustom
              label="Viết bài đánh giá"
              style={{ width: 'auto', padding: '10px 15px' }}
              action={() => {
                setHover(0);
                setOpenDialogRating(true);
                setCreateRating(true);
                setUpdateRating(false);
                setFiles([]);
              }}
            />
          </Box>
        </Box>
      </div>
    );
  };

  const renderContent = () => {
    return (
      <div id="feed">
        <Box
          className={classes.wrapRatingBox}
          sx={{
            marginTop: '8px'
          }}
        >
          <Typography className={classes.titleRating}>
            Xếp hạng và đánh giá
          </Typography>
          {isLoading ? (
            <Loading style={{ marginTop: 10 }} />
          ) : (
            <>
              {ratingDetail && idPostNoti ? (
                <SocialPost
                  key={ratingDetail.id}
                  post={ratingDetail}
                  idPost={ratingDetail?.id}
                  itemRating={ratingDetail}
                  type="rating"
                  typePost="rating"
                  stylePost={{
                    height: 'auto',
                    width: '100%',
                    marginTop: '20px'
                  }}
                  value={ratingDetail?.rating}
                  openDialogRating={openDialogRating}
                  setOpenDialogRating={setOpenDialogRating}
                  setUpdateRating={setUpdateRating}
                  setCreateRating={setCreateRating}
                  setRatingSelected={setRatingSelected}
                  setValue={setValue}
                  setFiles={setFiles}
                />
              ) : null}
              {listPostRating?.length ? (
                (idPostNoti && ratingDetail
                  ? listRatingNoti
                  : listPostRating
                )?.map((item: any, index) => {
                  return (
                    <div key={index}>
                      <SocialPost
                        key={item.id}
                        post={item?.comment}
                        idPost={item?.id}
                        itemRating={item}
                        type="rating"
                        typePost="rating"
                        typeAction="rating"
                        stylePost={{
                          height: 'auto',
                          width: '100%',
                          marginTop: '20px'
                        }}
                        value={item?.rating}
                        openDialogRating={openDialogRating}
                        setOpenDialogRating={setOpenDialogRating}
                        setUpdateRating={setUpdateRating}
                        setCreateRating={setCreateRating}
                        ratingSelected={ratingSelected}
                        setRatingSelected={setRatingSelected}
                        setListPostRating={setListPostRating}
                        setValue={setValue}
                        setFiles={setFiles}
                      />
                    </div>
                  );
                })
              ) : (
                <Typography className={classes.textSecondary}>
                  Chưa có bài đánh giá nào
                </Typography>
              )}
            </>
          )}
        </Box>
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
              {/* {renderRating()} */}
              {courseInfo?.course_relationships?.participant_course ? (
                renderRating()
              ) : !(
                  courseInfo?.course_relationships?.host_course ||
                  courseInfo?.page_owner?.page_relationship?.role === 'owner' ||
                  courseInfo?.page_owner?.page_relationship?.role === 'admin' ||
                  courseInfo?.page_owner?.page_relationship?.role ===
                    'moderator'
                ) ? (
                <Alert severity="error" className={classes.desRating}>
                  Bạn cần mua khóa học để có thể đánh giá!
                </Alert>
              ) : null}
              {renderContent()}
            </div>
          </div>
        ) : (
          <div className={classes.divSpaceBetween}>
            <div className={classes.wrapColLeft}>
              {courseInfo?.course_relationships?.participant_course ? (
                renderRating()
              ) : !(
                  courseInfo?.course_relationships?.host_course ||
                  courseInfo?.page_owner?.page_relationship?.role === 'owner' ||
                  courseInfo?.page_owner?.page_relationship?.role === 'admin' ||
                  courseInfo?.page_owner?.page_relationship?.role ===
                    'moderator'
                ) ? (
                <Alert severity="error" className={classes.desRating}>
                  Bạn cần mua khóa học để có thể đánh giá!
                </Alert>
              ) : null}
              {renderContent()}
            </div>
            <div className={classes.wrapColRight}>
              <StickyBox offsetTop={20} offsetBottom={20}>
                <div className={classes.divFlexCol}>
                  {renderAddInfoCourse && renderAddInfoCourse()}
                </div>
              </StickyBox>
            </div>
          </div>
        )}
      </div>
      {openDialogRating && (
        <DialogRating
          title="Đánh Giá Khóa Học"
          listPostRating={listPostRating}
          open={openDialogRating}
          handleClose={() => {
            setOpenDialogRating(false);
            setUpdateRating(false);
          }}
          value={value}
          setValue={setValue}
          hover={hover}
          setHover={setHover}
          data={courseInfo}
          labels={labels}
          getLabelText={getLabelText}
          setListPostRating={setListPostRating}
          createRating={createRating}
          updateRating={updateRating}
          setUpdateRating={setUpdateRating}
          idUpdate={ratingSelected?.id}
          files={files}
          setFiles={setFiles}
          idPostNoti={idPostNoti}
          setIdPostNoti={setIdPostNoti}
          typeRating="rating_courses"
          openSnackbar={openSnackbar}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
    </div>
  );
};

export default CourseDetailDiscussion;
