import React, { useEffect } from 'react';
import {
  Alert,
  Box,
  Collapse,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import TablePagination from '@mui/material/TablePagination';
import { makeStyles } from '@mui/styles';
import { CRUDChapters, CRUDLessons } from 'src/apis/socialCourse.api';
import Loading from 'src/components/Loading/Loading';
import DialogVideo from 'src/components/Dialog/DialogVideo';
import { useSelector } from 'react-redux';
const useStyles = makeStyles((theme: Theme) => ({
  rootLesson: {
    width: '100%',
    height: 'auto',
    padding: '20px',
    borderRadius: '10px'
  },
  titleLesson: {
    fontSize: '22px !important',
    fontWeight: '700 !important'
  },
  totalNumber: {
    fontSize: '14px !important',
    fontWeight: '600 !important'
  },
  descriptionLesson: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  detailLesson: {
    width: '100%',
    justifyContent: 'space-between !important',
    padding: '10px 20px !important',
    borderRadius: '10px !important'
  },
  detailLessonLeft: {
    width: '50% !important',
    padding: '0px !important'
  },
  textLessonLeft: {
    fontSize: '16px !important',
    fontWeight: '600 !important',
    paddingLeft: '15px !important'
  },
  listChapters: {
    marginTop: '10px !important'
  },
  numberLesson: {
    fontSize: '14px !important'
  },
  listLesson: {
    padding: '0px !important',
    marginTop: '5px'
  }
}));

const DetailCourseLesson = (props: any) => {
  const { idLesson } = props;
  const course = useSelector((state: any) => state.courseReducer) || {};

  const [listChapters, setListChapters] = React.useState<any>([]);
  const [lessonSelected, setLessonSelected] = React.useState<any>(null);
  const [notifiJoinCourse, setNotifiJoinCouse] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [openLesson, setOpenLesson] = React.useState<any>([]);
  const [openVideo, setOpenVideo] = React.useState(false);
  const [offset, setOffset] = React.useState<any>(0);
  const [pageNumber, setPageNumber] = React.useState<any>(1);
  const [totalPage, setTotalPage] = React.useState<any>(1);
  const rowsPerPageOptions = [10, 20, 50];
  const [rowsPerPage, setRowsPerPage] = React.useState(rowsPerPageOptions[0]);
  const classes = useStyles();

  async function getListChapters(idLesson: any, offset: any) {
    try {
      let response: any = await CRUDChapters('get', idLesson, null, {
        limit: rowsPerPage,
        offset: offset
      });

      if (response.status === 200) {
        setIsLoading(false);
        setListChapters(response.data.data);
        setTotalPage(Math.ceil(response.data.meta.total));
        setNotifiJoinCouse(false);
      }
    } catch (e) {
      setIsLoading(false);
      setNotifiJoinCouse(true);
    }
  }

  useEffect(() => {
    getListChapters(idLesson, offset);
  }, [
    offset,
    rowsPerPage,
    idLesson,
    course?.info?.course_relationships?.participant_course
  ]);

  const handleClickChapters = async (item: any) => {
    if (!item?.lessons) {
      let response = await CRUDLessons(
        'get',
        null,
        { chapter_id: item?.id },
        null
      );

      if (response.status === 200) {
        setIsLoading(false);
        setListChapters(prev =>
          prev.map(el =>
            el.id === item.id ? { ...el, lessons: response.data } : el
          )
        );
      }
    }

    if (openLesson?.find(el => el === item.id)) {
      setOpenLesson(openLesson?.filter(el => el !== item.id));
    } else {
      setOpenLesson(prev => [...prev, item.id]);
    }
  };

  const handleChangePage = (
    event: React.ChangeEvent<unknown>,
    newPage: number
  ) => {
    setPageNumber(newPage + 1);
    setOffset(rowsPerPage * newPage);
  };

  const totalNumberLesson = listChapters.reduce(
    (acc: any, cur: any) => acc + cur.lesson_count,
    0
  );

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setTotalPage(Math.ceil(listChapters.length / newRowsPerPage));
    setPageNumber(1);
    setOffset(0);
  };
  function formatDuration(seconds) {
    const roundedSeconds = Math.round(seconds);
    const hours = Math.floor(roundedSeconds / 3600);
    const minutes = Math.floor((roundedSeconds % 3600) / 60);
    const remainingSeconds = roundedSeconds % 60;

    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = remainingSeconds.toString().padStart(2, '0');

    if (hours > 0) {
      return `${hours}:${formattedMinutes}:${formattedSeconds}`;
    } else {
      return `${formattedMinutes}:${formattedSeconds}`;
    }
  }

  return (
    <Box
      className={classes.rootLesson}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <Typography className={classes.titleLesson}>Nội dung khóa học</Typography>
      {isLoading ? (
        <Loading style={{ marginTop: '10px' }} />
      ) : notifiJoinCourse ? (
        <Alert severity="warning">
          Bạn cần mua hoặc đăng ký khóa học để xem được nội dung này!
        </Alert>
      ) : listChapters?.length ? (
        <Grid>
          <Grid className={classes.descriptionLesson}>
            <Typography>
              <Typography component="span" className={classes.totalNumber}>
                {listChapters?.length}
              </Typography>{' '}
              chương .{' '}
              <Typography component="span" className={classes.totalNumber}>
                {totalNumberLesson !== 0 ? totalNumberLesson : null}
              </Typography>{' '}
              {totalNumberLesson !== 0 ? 'bài học' : 'chưa bài học'}
            </Typography>
          </Grid>

          {listChapters?.map((item: any, index) => {
            return (
              <Grid
                className={classes.listChapters}
                key={`${item.id}+ ${index}`}
              >
                <List key={item?.id} disablePadding>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() =>
                        item?.lesson_count !== 0 && handleClickChapters(item)
                      }
                      className={classes.detailLesson}
                      sx={{
                        backgroundColor: 'button.primary.background'
                      }}
                    >
                      <ListItem className={classes.detailLessonLeft}>
                        {openLesson?.find(el => el === item?.id) ? (
                          <i
                            className="fa-light fa-minus"
                            style={{ color: '#FF1C00' }}
                          ></i>
                        ) : (
                          <i
                            className="fa-light fa-plus"
                            style={{ color: '#FF1C00' }}
                          ></i>
                        )}
                        <ListItemText
                          primary={index + offset + 1 + '.' + item?.title}
                          sx={{
                            '.MuiListItemText-primary': {
                              fontWeight: 500,
                              marginLeft: '10px',
                              fontSize: '17px !important',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }
                          }}
                        />
                      </ListItem>
                      {item?.lesson_count > 0 && (
                        <ListItemText
                          primary={item?.lesson_count + ' bài học'}
                          sx={{ textAlign: 'right' }}
                        />
                      )}
                    </ListItemButton>
                  </ListItem>

                  <Collapse
                    in={openLesson?.find(el => el === item?.id)}
                    timeout="auto"
                    unmountOnExit
                  >
                    {item?.lessons?.length &&
                      item?.lessons
                        ?.filter(
                          (el: any) => el?.course_lesson_attachments?.length > 0
                        )
                        .map((items: any, index) => {
                          return (
                            <List
                              key={items?.id}
                              component="div"
                              disablePadding
                            >
                              <ListItem className={classes.listLesson}>
                                <ListItemButton
                                  className={classes.detailLesson}
                                  onClick={() => {
                                    setLessonSelected(items);
                                    setOpenVideo(true);
                                  }}
                                >
                                  <ListItem
                                    className={classes.detailLessonLeft}
                                  >
                                    <PlayCircleIcon sx={{ color: '#FF1C00' }} />
                                    <ListItemText
                                      primary={index + 1 + '.' + items?.title}
                                      sx={{
                                        '.MuiListItemText-primary': {
                                          fontWeight: 'normal',
                                          marginLeft: '10px',
                                          wordBreak: 'break-all',
                                        }
                                      }}
                                    />
                                  </ListItem>
                                  <ListItemText
                                    primary={
                                      items?.course_lesson_attachments[0]
                                        ?.attachment?.type === 'video'
                                        ? formatDuration(
                                            items?.course_lesson_attachments[0]
                                              ?.attachment?.meta?.original
                                              ?.duration
                                          )
                                        : null
                                    }
                                    sx={{
                                      textAlign: 'right',
                                      '.MuiListItemText-primary': {
                                        fontSize: '14px !important'
                                      }
                                    }}
                                  />
                                </ListItemButton>
                              </ListItem>
                            </List>
                          );
                        })}
                  </Collapse>
                </List>
              </Grid>
            );
          })}
          <Box
            sx={{
              display: 'flex',
              width: '100%',
              justifyContent: 'center',
              mt: 2
            }}
          >
            <TablePagination
              rowsPerPageOptions={rowsPerPageOptions}
              count={totalPage}
              rowsPerPage={rowsPerPage}
              page={pageNumber - 1}
              component="div"
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              labelRowsPerPage = ''    
            />
            {/* <Pagination
                page={pageNumber}
                count={totalPage}
                onChange={handleChangePage}
              /> */}
          </Box>
        </Grid>
      ) : (
        <Alert severity="info">
          Chưa có bài học được đăng ở trong khóa học!
        </Alert>
      )}
      {openVideo && (
        <DialogVideo
          open={openVideo}
          setOpenVideo={setOpenVideo}
          dataLesson={lessonSelected}
        />
      )}
    </Box>
  );
};

export default DetailCourseLesson;
