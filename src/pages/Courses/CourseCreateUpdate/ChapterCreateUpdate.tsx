import * as React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Typography,
  Divider,
  Box,
  CardMedia,
  CardContent,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Collapse,
  IconButton,
  Link,
  Menu,
  MenuItem
} from '@mui/material';

import ButtonInherit from 'src/components/Button/ButtonInherit';
import { useMatchMedia } from 'src/common/useMatchMedia';

import { useDispatch, useSelector } from 'react-redux';
import group_cover from 'src/assets/images/group_cover.png';
import InputText from 'src/components/Input/SocialInput/InputText';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { boxShadow, buttonColor } from 'src/constants/styles';

import ExpandMore from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import {
  CRUDChapters,
  CRUDLessons,
  sendApproval
} from 'src/apis/socialCourse.api';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogUpdateChapter from 'src/components/Dialog/DialogUpdateChapter';
import LessonCreateUpdate from './LessonCreateUpdate';
import _ from 'lodash';
import { useHistory } from 'react-router-dom';
import { getCourseDetailRequest } from 'src/store/action/socialCourseAction';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    width: '100%',
    backgroundColor: theme.palette.background.primary
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordBreak: 'break-all'
  },
  paper: {
    width: '100%',
    backgroundColor: theme.palette.background.primary,
    marginBottom: '10px',
    padding: '10px 0px 10px 10px',
    borderRadius: '8px',
    ...boxShadow
  },
  actionIcon: {
    '&:hover': {
      backgroundColor: theme.palette.button.hover,
      cursor: 'pointer'
    }
  },
  paperMenu: {
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0,0,0,0.05) 0px 0px 0px 1px, rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.05) 0px 4px 6px -2px'
  },
  divFlexAlign: {
    display: 'flex',
    alignItems: 'center'
  },
  cardMedia: {
    maxWidth: '122px',
    marginLeft: '12px',
    borderRadius: '8px'
  },
  cardContent: {
    marginTop: '12px',
    width: '100%'
  },
  wrapDragDrop: {
    marginTop: '10px',
    borderRadius: '8px'
  },
  divFullWidth: {
    width: '100%'
  },
  listItemText: {
    marginLeft: '-25px'
  },
  textChapter: {
    marginRight: '5px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordBreak: 'break-all'
  },
  wrapInput: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexGrow: 1,
    marginLeft: '5px'
  },
  iconMore: {
    backgroundColor: 'rgb(0 0 0 / 4%)',
    height: '40px',
    width: '40px'
  },
  divFlexEnd: {
    display: 'flex',
    justifyContent: 'flex-end'
  },
  buttonAdd: {
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px !important',
    '&:hover': {
      textDecoration: 'none'
    }
  },
  wrapButton: {
    height: '100%',
    display: 'flex',
    justifyContent: 'right',
    alignItems: 'center',
    margin: '12px -8px 0px 0px'
  }
}));

const ChapterCreateUpdate = props => {
  const classes = useStyles();
  const history = useHistory();
  const courseInfo = useSelector((state: any) => state.courseReducer.info);
  const isDesktopResolution = useMatchMedia('(max-width:600px)', true);
  const { setNoti, setOpenSnackbar } = props;
  const [listChapter, setListChapter] = React.useState<any>([]);
  const [listLesson, setListLesson] = React.useState<any>([]);
  const [chapterSelected, setChapterSelected] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [openDialogUpdateChapter, setOpenDialogUpdateChapter] =
    React.useState(false);
  const [countLesson, setCountLesson] = React.useState<any>(0);
  const [openChapter, setOpenChapter] = React.useState<any>([]);

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  const dispatch = useDispatch();
  const handleClose = () => {
    setOpenDialogDelete(false);
    setChapterSelected(null);
  };

  const handleClickMore = (event: any) => {
    setAnchorEl(event.currentTarget);
    return;
  };

  const fetchListChapters = async () => {
    let response = await CRUDChapters('get', courseInfo?.id, null, null);
    if (response.status === 200) {
      setListChapter(() => response.data.data);
    }
  };

  const handleDeleteChapter = async () => {
    let res = await CRUDChapters(
      'delete',
      courseInfo?.id,
      chapterSelected?.id,
      {}
    );
    if (res.status === 200) {
      handleClose();
      fetchListChapters();
    }
  };

  React.useEffect(() => {
    if (courseInfo?.id) {
      fetchListChapters();
    }
  }, [JSON.stringify(courseInfo?.id)]);

  React.useEffect(() => {
    if (listChapter?.length) {
      const totalLesson = listChapter?.reduce((total, current) => {
        return total + current.lesson_count;
      }, 0);

      setCountLesson(totalLesson);
    }
  }, [JSON.stringify(listChapter)]);

  const handleClick = item => {
    if (openChapter?.find(el => el === item.id)) {
      setOpenChapter(openChapter?.filter(el => el !== item.id));
    } else {
      setOpenChapter(prev => [...prev, item.id]);
    }
    fetchListLessons(item?.id);
  };

  const listMoreAction = [
    {
      id: 1,
      value: 'Chỉnh tiêu đề chương',
      action: () => {
        setOpenDialogUpdateChapter(true);
        handleCloseMenu();
      }
    },
    {
      id: 2,
      value: 'Xóa chương',
      action: () => {
        setOpenDialogDelete(true);
        handleCloseMenu();
      }
    }
  ];

  const fetchListLessons = async (chapterId: any) => {
    let response = await CRUDLessons(
      'get',
      null,
      { chapter_id: chapterId },
      null
    );
    if (response.status === 200) {
      setListLesson(prev =>
        _.uniqBy(
          [{ chapter_id: chapterId, lessons: response.data }, ...prev],
          'chapter_id'
        )
      );
    }
  };

  const handleSendApproval = async (courseId: any) => {
    try {
      let response = await sendApproval(courseId);
      if (response.status === 200) {
        setOpenSnackbar && setOpenSnackbar(true);
        setNoti &&
          setNoti({
            code: 200,
            message:
              'Bạn đã gửi khóa thành công, chúng tôi sẽ xem xét khóa học và sớm gửi thông báo đến bạn!'
          });
        dispatch(getCourseDetailRequest(courseId));
        history.push(`/course/${courseId}/about`);
      }
    } catch (error) {
      setOpenSnackbar && setOpenSnackbar(true);
      setNoti &&
        setNoti({
          code: 400,
          message: 'Gửi yêu cầu thất bại. Vui lòng thử lại sau!'
        });
    }
  };

  const handleUpdate = async (itemSelected, data, type, chapterId) => {
    if (type === 'chapter') {
      if (itemSelected?.id) {
        let res = await CRUDChapters(
          'patch',
          courseInfo?.id,
          itemSelected?.id,
          data
        );

        if (res.status === 200) {
          fetchListChapters();
        }
      }
    } else if (type === 'lesson') {
      if (itemSelected?.id) {
        let res = await CRUDLessons('patch', itemSelected?.id, null, data);
        if (res.status === 200) {
          fetchListLessons(chapterId);
        }
      }
    }
  };

  function onDragEnd(result) {
    const { destination, source, type } = result;
    if (!destination) {
      return;
    }
    if (
      destination.index === source.index &&
      destination.droppableId === source.droppableId
    ) {
      return;
    }
    if (type === 'chapter') {
      const dataSource: any = Array.from(listChapter);
      const dataSourceBefore: any = Array.from(listChapter);
      const dataSourceAfter: any = Array.from(listChapter);

      const [removed] = dataSource.splice(source.index, 1);
      let [chapterMoveBefore] = dataSourceBefore.splice(destination.index, 1);
      let [chapterMoveAfter] =
        destination.index + 1 <= dataSource?.length
          ? destination.index > source.index
            ? dataSourceAfter.splice(destination.index + 1, 1)
            : destination.index - 1 < 0
            ? dataSourceAfter.splice(destination.index, 1)
            : dataSourceAfter.splice(destination.index - 1, 1)
          : dataSourceAfter.splice(destination.index, 1);
      let data =
        destination.index !== 0
          ? destination.index === dataSource?.length
            ? {
                ordinal_number: (2 * chapterMoveAfter.ordinal_number + 1) / 2
              }
            : {
                ordinal_number:
                  (chapterMoveAfter.ordinal_number +
                    chapterMoveBefore.ordinal_number) /
                  2
              }
          : {
              ordinal_number: chapterMoveBefore.ordinal_number / 2
            };
      if (data) {
        handleUpdate(removed, data, type, null);
      }
      const quotes = reorder(listChapter, source.index, destination.index);
      setListChapter(quotes);
    } else if (type === 'lesson') {
      let lessonsChapter = listLesson.filter(
        item => item.chapter_id === source.droppableId
      )[0].lessons;
      const dataSource: any = Array.from(lessonsChapter);
      const dataSourceBefore: any = Array.from(lessonsChapter);
      const dataSourceAfter: any = Array.from(lessonsChapter);

      const [removed] = dataSource.splice(source.index, 1);
      let [lessonMoveBefore] = dataSourceBefore.splice(destination.index, 1);
      let [lessonMoveAfter] =
        destination.index + 1 <= dataSource?.length
          ? destination.index > source.index
            ? dataSourceAfter.splice(destination.index + 1, 1)
            : destination.index - 1 < 0
            ? dataSourceAfter.splice(destination.index, 1)
            : dataSourceAfter.splice(destination.index - 1, 1)
          : dataSourceAfter.splice(destination.index, 1);
      let data =
        destination.index !== 0
          ? destination.index === dataSource?.length
            ? {
                chapter_id: source.droppableId,
                ordinal_number: (2 * lessonMoveAfter.ordinal_number + 1) / 2
              }
            : {
                chapter_id: source.droppableId,
                ordinal_number:
                  (lessonMoveAfter.ordinal_number +
                    lessonMoveBefore.ordinal_number) /
                  2
              }
          : {
              chapter_id: source.droppableId,
              ordinal_number: lessonMoveBefore.ordinal_number / 2
            };
      if (data) {
        handleUpdate(removed, data, type, source.droppableId);
      }
      let quotes = reorder(lessonsChapter, source.index, destination.index);
      setListLesson(prev =>
        prev.map(el =>
          el.chapter_id === source.droppableId
            ? {
                ...el,
                lessons: quotes
              }
            : el
        )
      );
    }
  }

  const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
  };

  return (
    <Box className={classes.root}>
      <Box className={classes.divFlexAlign}>
        <CardMedia
          component="img"
          height="68"
          className={classes.cardMedia}
          image={
            courseInfo?.banner ? courseInfo.banner.preview_url : group_cover
          }
        />
        <CardContent className={classes.cardContent}>
          <Typography
            fontSize={20}
            variant="body2"
            fontWeight={500}
            color="text.secondary"
            className={classes.textChapter}
          >
            {courseInfo?.title}
          </Typography>
          <Typography
            gutterBottom
            component="div"
            className={classes.lineClamp}
          >
            {courseInfo?.description_course}
          </Typography>
        </CardContent>
      </Box>
      <Divider />
      <Box className={classes.wrapDragDrop}>
        <Link
          component="button"
          variant="body2"
          underline="hover"
          className={classes.buttonAdd}
          onClick={() => {
            setOpenDialogUpdateChapter(true);
          }}
        >
          <IconButton>
            <AddCircleIcon sx={{ color: buttonColor.backgroundColor }} />
          </IconButton>
          <Typography
            fontWeight={500}
            fontSize={15}
            sx={{ color: buttonColor.backgroundColor }}
          >
            Thêm chương
          </Typography>
        </Link>
        <Box
          sx={{
            height: isDesktopResolution ? 'calc(100vh - 150px )' : '63vh',
            overflowY: 'auto'
          }}
        >
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="d" type="chapter">
              {provided => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {listChapter?.length
                    ? listChapter?.map((t: any, i: any) => {
                        let lessonsOfChapter = listLesson?.length
                          ? listLesson.filter(el => el.chapter_id === t?.id)
                          : null;
                        return (
                          <Draggable
                            key={t?.id}
                            draggableId={`${t?.id}`}
                            index={i}
                          >
                            {p => (
                              <Box
                                className={classes.paper}
                                ref={p.innerRef}
                                {...p.draggableProps}
                                key={t?.id}
                              >
                                <ListItem
                                  className={classes.divFullWidth}
                                  alignItems="center"
                                  {...p.dragHandleProps}
                                >
                                  <ListItemAvatar>
                                    <i className="fas fa-grip-vertical"></i>
                                  </ListItemAvatar>
                                  <ListItemText
                                    className={classes.listItemText}
                                    primary={
                                      <div className={classes.divFlexAlign}>
                                        <Typography
                                          fontWeight="500"
                                          className={classes.textChapter}
                                        >
                                          Chương {i + 1}: {t?.title}
                                        </Typography>
                                      </div>
                                    }
                                  />
                                  <IconButton
                                    className={classes.actionIcon}
                                    onClick={() => {
                                      handleClick(t);
                                    }}
                                  >
                                    {openChapter?.find(el => el === t?.id) ? (
                                      <ExpandMore />
                                    ) : (
                                      <ChevronRightIcon />
                                    )}
                                  </IconButton>
                                  <IconButton
                                    className={classes.iconMore}
                                    onClick={e => {
                                      handleClickMore(e);
                                      setChapterSelected(t);
                                    }}
                                  >
                                    <MoreHorizIcon />
                                  </IconButton>
                                </ListItem>
                                <Collapse
                                  in={Boolean(
                                    openChapter?.find(el => el === t?.id)
                                  )}
                                  timeout="auto"
                                  unmountOnExit
                                >
                                  {lessonsOfChapter?.length ? (
                                    <LessonCreateUpdate
                                      chapter={t}
                                      listLesson={lessonsOfChapter[0].lessons}
                                      setListLesson={setListLesson}
                                      fetchListLessons={fetchListLessons}
                                      setCountLesson={setCountLesson}
                                      courseId={courseInfo?.id}
                                    />
                                  ) : null}
                                </Collapse>
                              </Box>
                            )}
                          </Draggable>
                        );
                      })
                    : null}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </Box>
        <Box className={classes.wrapButton}>
          <ButtonInherit
            label="Lưu bản nháp"
            action={() => {
              history.push(`/course/${courseInfo?.id}/about`);
            }}
          />
          <ButtonInherit
            label="Gửi phê duyệt"
            color={buttonColor.backgroundColor}
            textColor="#fff"
            action={() => handleSendApproval(courseInfo?.id)}
            disabled={countLesson < 1}
          />
        </Box>
      </Box>
      <Menu
        classes={{ paper: classes.paperMenu }}
        id="simple-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        {listMoreAction?.map((item: any) => (
          <MenuItem
            key={item.id}
            onClick={() => {
              item.action();
            }}
          >
            <Typography variant="body1">{item.value}</Typography>
          </MenuItem>
        ))}
      </Menu>

      {openDialogUpdateChapter ? (
        <DialogUpdateChapter
          chapterSelected={chapterSelected}
          setChapterSelected={setChapterSelected}
          open={openDialogUpdateChapter}
          setOpen={setOpenDialogUpdateChapter}
          courseInfo={courseInfo}
          listChapter={listChapter}
          setListChapter={setListChapter}
        />
      ) : null}
      {openDialogDelete ? (
        <DialogConfirmDelete
          open={openDialogDelete}
          handleClose={handleClose}
          title="Xóa chương"
          text="Bạn có chắc chắn muốn xóa chương này không? Nếu xóa thì bạn không thể hoàn tác nữa."
          action={handleDeleteChapter}
        />
      ) : null}
    </Box>
  );
};

export default ChapterCreateUpdate;
