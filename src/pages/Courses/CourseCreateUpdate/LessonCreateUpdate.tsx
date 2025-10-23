import * as React from 'react';
import { makeStyles } from '@mui/styles';
import {
  Theme,
  Typography,
  Box,
  Card,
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
import { Droppable, Draggable } from 'react-beautiful-dnd';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';

import ExpandMore from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { CRUDLessons, getDetailLesson } from 'src/apis/socialCourse.api';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import DialogUpdateLesson from 'src/components/Dialog/DialogUpdateLesson';
import _ from 'lodash';
import { useTheme } from 'styled-components';
import { buttonColor } from 'src/constants/styles';
import IconWord from 'src/assets/images/marketPlace/icon-word.png';
import IconExcel from 'src/assets/images/marketPlace/icon-excel.png';
import IconPdf from 'src/assets/images/marketPlace/icon-pdf.png';
import IconPowerpoint from 'src/assets/images/marketPlace/icon-powerpoint.png';
import IconVideo from 'src/assets/images/marketPlace/icon-video.png';
import { useDispatch } from 'react-redux';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '0px 20px 10px 48px',
    marginTop: '10px'
  },
  actionIcon: {
    '&:hover': {
      backgroundColor: theme.palette.button.hover,
      cursor: 'pointer'
    },
    color: theme.palette.mode === 'dark' ? '#fff' : '#000 !important'
  },
  paperMenu: {
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0,0,0,0.05) 0px 0px 0px 1px, rgba(0,0,0,0.1) 0px 10px 15px -3px, rgba(0,0,0,0.05) 0px 4px 6px -2px'
  },
  wrapFormUpload: {
    padding: '2px 4px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%'
  },
  wrapContainer: {
    display: 'flex',
    width: '100%',
    marginBottom: '10px'
  },
  buttonChoose: {
    padding: '10px'
  },
  wrapInput: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexGrow: 1,
    backgroundColor: theme.palette.background.primary,
    borderRadius: '8px',
    margin: '0px 0px 0px 5px'
  },
  wrapDescription: {
    backgroundColor: theme.palette.background.primary,
    borderRadius: '8px',
    marginBottom: '10px',
    width: '100%'
  },
  wrapButton: {
    display: 'flex',
    justifyContent: 'flex-end',
    width: '100%'
  },
  loadingButton: {
    margin: '0px 0px 0px 1px'
  },
  wrapList: {
    width: '100%',
    marginTop: '10px'
  },
  listItem: {
    width: '100%',
    borderRadius: '8px',
    backgroundColor: theme.palette.mode === 'dark' ? '#383838' : '#E5E6EB',
    marginBottom: '10px'
  },
  listItemText: {
    marginLeft: '-25px'
  },
  divFlexAlign: {
    display: 'flex',
    alignItems: 'center'
  },
  textLesson: {
    marginRight: '5px',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    wordBreak: 'break-all'
  },
  iconMore: {
    backgroundColor: 'rgb(0 0 0 / 4%)',
    height: '40px',
    width: '40px',
    color: theme.palette.mode === 'dark' ? '#fff' : '#000 !important'
  },
  cardMedia: {
    width: '80px !important'
  },
  wrapHeader: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    height: 'auto',
    backgroundColor: '#E5E6EB',
    padding: '10px 30px',
    borderRadius: '10px'
  },
  wrapTabs: {
    borderBottom: '1px',
    borderColor: 'divider'
  },
  buttonAdd: {
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    '&:hover': {
      textDecoration: 'none'
    }
  }
}));

const LessonCreateUpdate = props => {
  const {
    courseId,
    chapter,
    listLesson,
    setListLesson,
    fetchListLessons,
    setCountLesson
  } = props;
  const classes = useStyles();
  const [lessonSelected, setLessonSelected] = React.useState<any>(null);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openDialogDelete, setOpenDialogDelete] = React.useState(false);
  const [openDialogUpdateLesson, setOpenDialogUpdateLesson] =
    React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openLesson, setOpenLesson] = React.useState<any>([]);
  const [listDetailLessons, setListDetailLessons] = React.useState<any>([]);
  const dispatch = useDispatch();
  const excelIcon =
    'https://trial103.easyedu.vn/sites/all/themes/easyedu/images/excel-large.png';
  const wordIcon =
    'https://trial103.easyedu.vn/sites/all/themes/easyedu/images/word-large.png';
  const pdfIcon =
    'https://trial103.easyedu.vn/sites/all/themes/easyedu/images/pdf-large.png';
  const powerPointIcon =
    'https://trial103.easyedu.vn/sites/all/themes/easyedu/images/powerpoint-large.png';
  const videoIcon =
    'https://s3.hn-1.cloud.cmctelecom.vn/sn-web/media_attachments/files/111/480/447/034/330/226/original/34c19b4025248f6f.png';
  const fetchDetailLesson = async (idLesson: any) => {
    let response = await getDetailLesson(idLesson, courseId);
    if (response.status === 200) {
      setListDetailLessons(prev => _.uniqBy([response.data, ...prev], 'id'));
    }
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleClose = () => {
    setOpenDialogDelete(false);
    setLessonSelected(null);
  };

  const handleClickMore = (event: any) => {
    setAnchorEl(event.currentTarget);
    return;
  };

  const handleDeleteLesson = async () => {
    let res = await CRUDLessons('delete', lessonSelected?.id, null, {
      chapter_id: chapter?.id
    });
    if (res.status === 200) {
      setListLesson(prev =>
        prev.map(el =>
          el?.chapter_id === chapter?.id
            ? {
                ...el,
                lessons: listLesson?.filter(
                  item => item.id !== lessonSelected?.id
                )
              }
            : el
        )
      );
      setCountLesson(prev => prev - 1);
      handleClose();
    }
  };

  const handleClick = item => {
    if (openLesson?.find(el => el === item.id)) {
      setOpenLesson(openLesson?.filter(el => el !== item.id));
    } else {
      setOpenLesson(prev => [...prev, item.id]);
    }
  };

  const listMoreAction = [
    {
      id: 1,
      value: 'Chỉnh sửa bài học',
      action: () => {
        setOpenDialogUpdateLesson(true);
        handleCloseMenu();
      }
    },
    {
      id: 2,
      value: 'Xóa bài học',
      action: () => {
        setOpenDialogDelete(true);
        handleCloseMenu();
      }
    }
  ];
  const showIconImage = (file: any, typeDoc: string) => {
    if (file?.attachment?.preview_url) {
      return file?.attachment?.preview_url;
    } else if (typeDoc.includes('doc')) {
      return IconWord;
    } else if (typeDoc.includes('pdf')) {
      return IconPdf;
    } else if (typeDoc.includes('xls')) {
      return IconExcel;
    } else if (file?.attachment.type === 'video') {
      return IconVideo;
    } else {
      return IconPowerpoint;
    }
  };

  return (
    <Box className={classes.root}>
      <Droppable droppableId={chapter?.id} type="lesson">
        {provided1 => (
          <div ref={provided1.innerRef} {...provided1.droppableProps}>
            {listLesson?.length
              ? listLesson?.map((item: any, index: any) => {
                  let detailLesson = listDetailLessons?.filter(
                    lesson => lesson?.id === item?.id
                  )[0];
                  return (
                    <Draggable
                      key={`${item?.id}`}
                      draggableId={`${item?.id}`}
                      index={index}
                    >
                      {p1 => (
                        <Box
                          className={classes.wrapList}
                          ref={p1.innerRef}
                          {...p1.draggableProps}
                          {...p1.dragHandleProps}
                          key={item?.id}
                        >
                          <ListItem
                            className={classes.listItem}
                            alignItems="center"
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
                                    className={classes.textLesson}
                                  >
                                    Bài {index + 1}:{' '}
                                    {item?.title ? item?.title : null}
                                  </Typography>
                                </div>
                              }
                            />

                            <IconButton
                              className={classes.actionIcon}
                              onClick={() => {
                                handleClick(item);
                                fetchDetailLesson(item?.id);
                              }}
                            >
                              {openLesson?.find(el => el === item?.id) ? (
                                <ExpandMore />
                              ) : (
                                <ChevronRightIcon />
                              )}
                            </IconButton>

                            <IconButton
                              className={classes.iconMore}
                              onClick={e => {
                                handleClickMore(e);
                                setLessonSelected(item);
                              }}
                            >
                              <MoreHorizIcon />
                            </IconButton>
                          </ListItem>
                          <Collapse
                            in={Boolean(
                              openLesson?.find(el => el === item?.id)
                            )}
                            component="div"
                            timeout="auto"
                            unmountOnExit
                          >
                            {detailLesson?.course_lesson_attachments?.length
                              ? detailLesson?.course_lesson_attachments?.map(
                                  (file: any) => {
                                    let typeDoc =
                                      file?.attachment?.url?.slice(-4);
                                    return (
                                      <Card
                                        key={file?.id}
                                        className={classes.divFlexAlign}
                                      >
                                        <CardMedia
                                          component="img"
                                          height="80px"
                                          className={classes.cardMedia}
                                          src={showIconImage(file, typeDoc)}
                                          alt="thumbnails"
                                        />
                                        <CardContent>
                                          <Typography
                                            gutterBottom
                                            variant="h6"
                                            component="div"
                                            className={classes.textLesson}
                                          >
                                            {detailLesson?.description_lesson}
                                          </Typography>
                                        </CardContent>
                                      </Card>
                                    );
                                  }
                                )
                              : null}
                          </Collapse>
                        </Box>
                      )}
                    </Draggable>
                  );
                })
              : null}
            {provided1.placeholder}
          </div>
        )}
      </Droppable>
      <Link
        component="button"
        variant="body2"
        underline="hover"
        className={classes.buttonAdd}
        onClick={() => {
          setOpenDialogUpdateLesson(true);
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
          Thêm bài học
        </Typography>
      </Link>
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
      {openDialogUpdateLesson ? (
        <DialogUpdateLesson
          lessonSelected={lessonSelected}
          setLessonSelected={setLessonSelected}
          chapter={chapter}
          open={openDialogUpdateLesson}
          setOpen={setOpenDialogUpdateLesson}
          fetchListLessons={fetchListLessons}
          listLesson={listLesson}
          setListLesson={setListLesson}
          setOpenLesson={setOpenLesson}
          openLesson={openLesson}
          setCountLesson={setCountLesson}
          setOpenSnackbar={setOpenSnackbar}
          setNoti={setNoti}
        />
      ) : null}
      {openDialogDelete ? (
        <DialogConfirmDelete
          open={openDialogDelete}
          handleClose={handleClose}
          title="Xóa bài học"
          text="Bạn có chắc chắn muốn xóa bài học này không? Nếu xóa thì bạn không thể hoàn tác nữa."
          action={handleDeleteLesson}
        />
      ) : null}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        ></SnackbarNotification>
      )}
    </Box>
  );
};

export default LessonCreateUpdate;
