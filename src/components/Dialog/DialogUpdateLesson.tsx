import * as React from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Theme,
  Grid,
  Box,
  Tabs,
  Tab,
  Card,
  CardMedia,
  CardContent,
  LinearProgressProps,
  LinearProgress
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputText from 'src/components/Input/SocialInput/InputText';
import { useFormik } from 'formik';
import file_default_ava from 'src/assets/images/file_default_ava.svg';
import * as Yup from 'yup';
import {
  COLOR_STATE,
  buttonColor,
  buttonColorHover,
  buttonStyle,
  modalBackdrop
} from 'src/constants/styles';
import {
  CRUDLessons,
  getCourseContentLibrary
} from 'src/apis/socialCourse.api';
import { useDropzone } from 'react-dropzone';
import { uploadMediaSaga } from 'src/store/saga/socialPostSaga';
import { useSelector } from 'react-redux';
import _ from 'lodash';
import Hls from 'hls.js';
const useStyles = makeStyles((theme: Theme) => ({
  titleDialog: {
    fontWeight: 'bold !important',
    fontSize: '21px !important'
  },
  button: {
    ...buttonStyle,
    textTransform: 'none'
  },
  wrapForm: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#E5E6EB',
    padding: '10px 2px',
    borderRadius: '10px',
    marginTop: '10px'
  },
  wrapTab: {
    borderBottom: 1,
    borderColor: 'divider',
    display: 'flex',
    justifyContent: 'center'
  },
  wrapContentLibrary: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '440px',
    overflowY: 'auto',
    width: '100%',
    marginLeft: '0px!important',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    }
  },
  card: {
    height: '150px',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  note: {
    marginTop: '8px!important',
    color: theme.palette.text.secondary
  },
  loadingMedia: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    padding: '0px',
    marginBottom: '10px'
  },
  linearPro: {
    height: '6px',
    borderRadius: '10px'
  },
  selected: {
    '&.Mui-selected': {
      color: `${buttonColor.backgroundColor} !important`,
      borderBottom: `3px solid ${buttonColor.backgroundColor}`
    }
  },
  tabGroup: {
    '& .MuiTabs-indicator': {
      display: 'none'
    }
  }
}));

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function CustomizedDialogs(props) {
  const {
    open,
    setOpen,
    chapter,
    lessonSelected,
    setLessonSelected,
    fetchListLessons,
    setOpenLesson,
    openLesson,
    listLesson,
    setListLesson,
    setCountLesson,
    setOpenSnackbar,
    setNoti
  } = props;

  const classes = useStyles();
  const meInfo = useSelector((state: any) => state.meReducer.info);
  const [value, setValue] = React.useState<any>(0);
  const [files, setFiles] = React.useState<any>({
    video: [],
    files: []
  });
  const [listFile, setListFile] = React.useState<any>([]);
  const [fileSelected, setFileSelected] = React.useState<any>({
    video: [],
    document: []
  });
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [loadingDocument, setLoadingDocument] = React.useState<boolean>(true);
  const iframeRef = React.useRef();
  const excelIcon =
    'https://s3.hn-1.cloud.cmctelecom.vn/production/sn-web/default/preview-file/excel-large.png';
  const wordIcon =
    'https://s3.hn-1.cloud.cmctelecom.vn/production/sn-web/default/preview-file/word-large.png';
  const pdfIcon =
    'https://s3.hn-1.cloud.cmctelecom.vn/production/sn-web/default/preview-file/pdf-large.png';
  const powerPointIcon =
    'https://s3.hn-1.cloud.cmctelecom.vn/production/sn-web/default/preview-file/powerpoint-large.png';
  const [progress, setProgress] = React.useState<any>(0);

  const theme = useTheme();

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
    setLessonSelected && setLessonSelected(null);
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    setFileSelected({
      video: '',
      document: ''
    });
  };

  const validationSchema = Yup.object({
    title: Yup.string()
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .max(120, 'Tên chương không vượt quá 120 ký tự')
      .min(10, 'Không được để trống, tối thiểu 10 kí tự')
      .nullable()
  });

  const { getRootProps, getInputProps } = useDropzone({
    accept:
      value === 0
        ? '.mp4, .m4v, .mov'
        : '.doc, .docx, .pdf, .xlsx, .xls, .pptx, .ppt',
    multiple: false,
    onDrop: (acceptedFiles: any) => {
      let fileAccepts = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );
      if (value === 0) {
        setFiles(prev => ({
          ...prev,
          video: fileAccepts
        }));
      } else {
        setFiles(prev => ({
          ...prev,
          files: fileAccepts
        }));
      }
    }
  });

  React.useEffect(() => {
    if (files) {
      formik.setFieldValue(
        'lesson_attachments',
        files?.video.concat(files?.files)
      );
    }
  }, [files]);

  React.useEffect(() => {
    if (meInfo?.id) {
      fetchListContent();
    }
  }, []);

  const fetchListContent = async () => {
    let res = await getCourseContentLibrary();
    if (res.status === 200) {
      setListFile(res.data);
    }
  };
  const handleLoad = () => {
    setLoadingDocument(false);
  };

  const handleCreateUpdate = async data => {
    try {
      let res: any;
      if (lessonSelected && Object.keys(lessonSelected).length) {
        if (
          (files?.video?.length && files?.files?.length) ||
          files?.video?.length ||
          files.files
        ) {
          let listIdMedia = await uploadMediaSaga(
            formik.values.lesson_attachments,
            'video',
            'course'
          );
          res = await CRUDLessons('patch', lessonSelected?.id, null, {
            chapter_id: data.chapter_id,
            title: data.title,
            ordinal_number: lessonSelected?.ordinal_number,
            description_lesson: data.description_lesson,
            lesson_attachments: [
              ...(lessonSelected?.course_lesson_attachments?.flatMap(
                item => item?.attachment?.id
              ) ?? []),
              ...listIdMedia
            ]
          });
        } else {
          res = await CRUDLessons('patch', lessonSelected?.id, null, data);
        }
      } else {
        if (
          (files?.video?.length && files?.files?.length) ||
          files?.video?.length ||
          files?.files?.length
        ) {
          let listIdMedia = await uploadMediaSaga(
            formik.values.lesson_attachments,
            'video',
            'course'
          );
          res = await CRUDLessons('post', null, null, {
            chapter_id: data.chapter_id,
            title: data.title,
            ordinal_number: data.ordinal_number,
            description_lesson: data.description_lesson,
            lesson_attachments: listIdMedia
          });
        } else {
          res = await CRUDLessons('post', null, null, data);
        }
      }
      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Chỉnh sửa bài học thành công!'
        });
        if (lessonSelected && Object.keys(lessonSelected).length) {
          fetchListLessons(chapter?.id);
          setOpenLesson(openLesson?.filter(el => el !== lessonSelected.id));
        } else {
          setListLesson(prev =>
            prev.map(el =>
              el.chapter_id === data.chapter_id
                ? {
                    ...el,
                    lessons: [...el?.lessons, res.data]
                  }
                : el
            )
          );
          setCountLesson(prev => prev + 1);
        }
        setIsLoading(false);
        handleClose();
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message:
          error.response?.status === 500
            ? 'Đã có lỗi xảy ra, vui lòng thử lại sau'
            : error.response?.data?.error
      });
      setIsLoading(false);
    }
  };
  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      chapter_id: chapter?.id,
      title: '',
      ordinal_number: '',
      description_lesson: '',
      lesson_attachments: [] as any
    },
    onSubmit: values => {
      handleCreateUpdate(values);
    }
  });
  React.useEffect(() => {
    if (lessonSelected && Object.keys(lessonSelected).length) {
      formik.setValues({
        chapter_id: chapter?.id,
        title: lessonSelected?.title,
        ordinal_number: lessonSelected?.ordinal_number,
        description_lesson: lessonSelected?.description_lesson,
        lesson_attachments:
          lessonSelected?.course_lesson_attachments.length > 0
            ? [
                `${lessonSelected?.course_lesson_attachments[0]?.attachment?.id}`
              ]
            : {}
      });
    }
  }, [JSON.stringify(lessonSelected)]);

  React.useEffect(() => {
    if (files?.video?.length || files?.files?.length) {
      formik.setFieldValue(
        'lesson_attachments',
        files?.video.concat(files?.files)
      );
    }
  }, [files?.video?.length, files?.files?.length]);
  React.useEffect(() => {
    let newFiles: string[] = [];
    if (fileSelected?.video.length > 0) {
      newFiles.push(...fileSelected.video);
    }
    if (fileSelected?.document.length > 0) {
      newFiles.push(...fileSelected.document);
    }

    // Tạo một danh sách các tệp đính kèm từ lessonSelected, nếu có
    let attachedFiles: string[] = [];
    if (lessonSelected) {
      attachedFiles = lessonSelected?.course_lesson_attachments?.flatMap(
        attachment => {
          if (
            (attachment.attachment?.type === 'document' &&
              fileSelected?.document.length === 0) ||
            (attachment.attachment?.type === 'video' &&
              fileSelected?.video.length === 0)
          ) {
            return [attachment.attachment.id];
          }
          return [];
        }
      );
    }

    // Kết hợp danh sách các tệp mới và tệp đính kèm
    if (attachedFiles && attachedFiles) {
      let combinedFiles: string[] = [...newFiles, ...attachedFiles];
      formik.setFieldValue('lesson_attachments', combinedFiles);
    }
  }, [JSON.stringify(fileSelected)]);

  const handleSelectFile = (file: any, type: any) => {
    if (fileSelected[`${type}`] === file?.id) {
      setFileSelected(prev => ({
        ...prev,
        [`${type}`]: ''
      }));
    } else {
      if (type === 'video' && fileSelected?.document?.length > 0) {
        setFileSelected(prev => ({
          ...prev,
          document: [] // Clear document array
        }));
      } else if (type === 'document' && fileSelected?.video?.length > 0) {
        setFileSelected(prev => ({
          ...prev,
          video: [] // Clear video array
        }));
      }
      // Update the selected file
      setFileSelected(prev => ({
        ...prev,
        [type]: file ? [file.id] : []
      }));
    }
  };
  React.useEffect(() => {
    if (
      lessonSelected &&
      Object.keys(lessonSelected).length &&
      lessonSelected?.course_lesson_attachments[0]?.attachment.type ===
        'document'
    ) {
      setValue(1);
    }
  }, [lessonSelected]);
  const renderContentLibrary = (file: any) => {
    const type = file?.url?.slice(-5);
    return (
      <Card
        key={file?.id}
        className={classes.card}
        onClick={() => handleSelectFile(file, file?.type)}
      >
        <CardMedia
          component="img"
          height="100px"
          width="100px"
          sx={{ objectFit: 'contain' }}
          image={
            type.includes('doc')
              ? wordIcon
              : type.includes('pdf')
              ? pdfIcon
              : type.includes('xls')
              ? excelIcon
              : type.includes('ppt')
              ? powerPointIcon
              : file_default_ava
          }
          alt="content-library"
        />
        <CardContent
          sx={{
            padding: '8px 16px',
            color:
              fileSelected?.video[0] === file?.id ||
              fileSelected?.document[0] === file?.id
                ? 'white'
                : 'black',
            backgroundColor:
              fileSelected?.video[0] === file?.id ||
              fileSelected?.document[0] === file?.id
                ? buttonColor.backgroundColor
                : 'unset'
          }}
        >
          <Typography
            className={classes.lineClamp}
            style={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000'
            }}
          >
            {file?.original_file_name}
          </Typography>
        </CardContent>
      </Card>
    );
  };

  function LinearProgressWithLabel(
    props: LinearProgressProps & { value: number }
  ) {
    return (
      <Box className={classes.loadingMedia}>
        <Box sx={{ width: '100%', mr: 1 }}>
          <LinearProgress
            className={classes.linearPro}
            variant="determinate"
            {...props}
          />
        </Box>
        <Box sx={{ minWidth: 35 }}>
          <Typography variant="body2" color="text.secondary">{`${Math.round(
            props.value
          )}%`}</Typography>
        </Box>
      </Box>
    );
  }

  const renderFormData = (
    lessonSelected,
    type,
    placeholder,
    handleLoad,
    iframeRef
  ) => {
    if (value === 0) {
      return lessonSelected?.course_lesson_attachments.find(
        file => file.attachment.type === 'video'
      ) ? (
        <Box sx={{ width: '100%', textAlign: 'center', marginBottom: '10px' }}>
          <VideoJs_v2
            src={
              lessonSelected?.course_lesson_attachments[0]?.attachment?.type ===
              'video'
                ? lessonSelected?.course_lesson_attachments[0]?.attachment
                    ?.remote_url
                : lessonSelected?.course_lesson_attachments[1]?.attachment
                    ?.remote_url
            }
          />
          {lessonSelected?.course_lesson_attachments[0]?.attachment
            ?.remote_url === 'pending' ? (
            <Typography fontSize={12} color={`${COLOR_STATE.ERROR_LIGHT}`}>
              Video của bạn đang được xử lí vui lòng chờ đợi
            </Typography>
          ) : (
            <ButtonInherit
              action={() => {
                formik.setFieldValue('lesson_attachments', []);
                setLessonSelected((prevCourse: any) => ({
                  ...prevCourse,
                  ...prevCourse,
                  course_lesson_attachments:
                    prevCourse.course_lesson_attachments.map(lesson => ({
                      ...lesson,
                      attachment: {}
                    }))
                }));
              }}
              label="Hủy"
            />
          )}
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            marginBottom: '10px',
            gap: '0 12px'
          }}
        >
          <Button
            variant="contained"
            sx={{
              p: '10px',
              borderRadius: '8px',
              backgroundColor: buttonColor.backgroundColor,
              '&:hover': {
                backgroundColor: buttonColorHover.backgroundColor
              }
            }}
            {...getRootProps()}
          >
            Chọn {type}
            <input {...getInputProps()} />
          </Button>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexGrow: 1,
              backgroundColor: '#fff',
              borderRadius: '8px'
            }}
          >
            <InputText
              disabled
              style={{
                flex: 1,
                borderRadius: 'unset'
              }}
              multiline
              value={
                (value === 0 && files?.video?.length
                  ? files?.video[0]?.name
                  : null) ??
                (value === 1 && files?.files?.length
                  ? files?.files[0]?.name
                  : null)
              }
              row={2}
              placeholder={placeholder}
              inputProps={{ 'aria-label': 'upload' }}
              fullWidth
              styleInput={{ border: 'unset', padding: '0px' }}
            />
          </div>
        </Box>
      );
    }
    if (value === 1) {
      const itemFile: any = lessonSelected?.course_lesson_attachments.find(
        file => file.attachment.type === 'document'
      );
      return itemFile ? (
        <Box sx={{ width: '100%', textAlign: 'center', marginBottom: '10px' }}>
          {loadingDocument && (
            <Box
              sx={{
                width: '100%',
                textAlign: 'center'
              }}
            >
              Đang tải tài liệu...
            </Box>
          )}
          <iframe
            src={`https://docs.google.com/viewer?url=${itemFile.attachment.url}&embedded=true`}
            width="100%"
            height="200px"
            onLoad={handleLoad}
            ref={iframeRef}
            title="document"
          ></iframe>

          <ButtonInherit
            action={() => {
              formik.setFieldValue('lesson_attachments', []);
              setLessonSelected((prevCourse: any) => ({
                ...prevCourse,
                ...prevCourse,
                course_lesson_attachments:
                  prevCourse.course_lesson_attachments.map(lesson => ({
                    ...lesson,
                    attachment: {}
                  }))
              }));
            }}
            label="Hủy"
          />
        </Box>
      ) : (
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            marginBottom: '10px',
            gap: '0 12px'
          }}
        >
          <Button
            variant="contained"
            sx={{
              p: '10px',
              borderRadius: '8px',
              backgroundColor: buttonColor.backgroundColor,
              '&:hover': {
                backgroundColor: buttonColorHover.backgroundColor
              }
            }}
            {...getRootProps()}
          >
            Chọn {type}
            <input {...getInputProps()} />
          </Button>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexGrow: 1,
              backgroundColor: '#fff',
              borderRadius: '8px'
            }}
          >
            <InputText
              disabled
              style={{
                flex: 1,
                borderRadius: 'unset'
              }}
              multiline
              value={
                (value === 0 && files?.video?.length
                  ? files?.video[0]?.name
                  : null) ??
                (value === 1 && files?.files?.length
                  ? files?.files[0]?.name
                  : null)
              }
              row={2}
              placeholder={placeholder}
              inputProps={{ 'aria-label': 'upload' }}
              fullWidth
              styleInput={{ border: 'unset', padding: '0px' }}
            />
          </div>
        </Box>
      );
    }
  };
  const renderFormUpload = (type, placeholder) => {
    return (
      <Box
        component="form"
        sx={{
          p: '2px 4px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%'
        }}
      >
        {renderFormData(
          lessonSelected,
          type,
          placeholder,
          handleLoad,
          iframeRef
        )}
        {progress !== 0 && progress !== 100 && (
          <LinearProgressWithLabel value={progress} />
        )}
        <div
          style={{
            backgroundColor: '#fff',
            borderRadius: '8px',
            marginBottom: '5px',
            width: '100%'
          }}
        >
          <InputText
            field="description_lesson"
            formik={formik}
            placeholder="Thêm mô tả nội dung bài học"
            fullWidth
            multiline
            rows="4"
            styleInput={{
              color: theme.palette.mode === 'dark' ? '#fff' : '#000',
              padding: '0px',
              backgroundColor:
                theme.palette.mode === 'dark' ? '#121212' : '#fff',
              borderRadius: '10px'
            }}
          />
        </div>
        <Typography
          style={{ color: '#cc0000', width: '100%', textAlign: 'left' }}
          variant="caption"
        >
          {formik.errors.description_lesson}
        </Typography>
      </Box>
    );
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography className={classes.titleDialog} textAlign={'center'}>
            {lessonSelected && Object.keys(lessonSelected).length
              ? 'Chỉnh sửa bài học'
              : 'Thêm bài học'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <InputText
                field="title"
                formik={formik}
                required
                fullWidth
                placeholder="Tiêu đề bài học"
              />
              <Typography
                fontSize={14}
                fontWeight={400}
                className={classes.note}
              >
                Lưu ý: Chỉ upload một video và một tài liệu hoặc một video bài
                học
              </Typography>
              <Box className={classes.wrapForm}>
                <Box className={classes.wrapTab}>
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                    className={classes.tabGroup}
                  >
                    <Tab
                      label="Upload Video"
                      className={classes.selected}
                      {...a11yProps(0)}
                    />
                    <Tab
                      label="Upload Tài liệu"
                      className={classes.selected}
                      {...a11yProps(1)}
                    />
                    <Tab
                      label="Chọn từ Thư viện nội dung"
                      className={classes.selected}
                      {...a11yProps(2)}
                    />
                  </Tabs>
                </Box>
                <TabPanel value={value} index={0}>
                  {renderFormUpload(
                    'Video',
                    'Lưu ý: Chỉ Upload File dưới 2GB, định dạng Mp4'
                  )}
                </TabPanel>
                <TabPanel value={value} index={1}>
                  {renderFormUpload(
                    'File',
                    'Lưu ý: Chỉ Upload File dưới 100MB, định dạng PDF, Powerpoint'
                  )}
                </TabPanel>
                <TabPanel value={value} index={2}>
                  <Grid
                    container
                    xs={12}
                    spacing={2}
                    className={classes.wrapContentLibrary}
                  >
                    {listFile?.length ? (
                      listFile?.map((item: any, index: any) => (
                        <Grid item xs={4} key={index}>
                          {renderContentLibrary(item)}
                        </Grid>
                      ))
                    ) : (
                      <>
                        <Typography>
                          Hiện tại bạn chưa có bài học nào
                        </Typography>
                      </>
                    )}
                  </Grid>
                </TabPanel>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <ButtonInherit label="Hủy" action={handleClose} />
          <ButtonInherit
            loading={isLoading}
            disabled={
              Object.keys(formik.errors).length === 0 &&
              formik.values.lesson_attachments.length > 0 &&
              formik.values.title !== ''
                ? false
                : true
            }
            action={() => {
              setIsLoading(true);
              formik.setFieldValue(
                'ordinal_number',
                listLesson?.length
                  ? listLesson[listLesson?.length - 1]?.ordinal_number + 1
                  : 1
              );
              formik.submitForm();
            }}
            color={buttonColor.backgroundColor}
            label={
              lessonSelected && Object.keys(lessonSelected).length
                ? 'Lưu'
                : 'Tạo'
            }
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}

function VideoJs_v2(props) {
  const { src } = props;
  const videoRef: any = React.useRef(null);
  React.useEffect(() => {
    const video = videoRef.current;
    if (src?.includes('m3u8')) {
      if (Hls.isSupported()) {
        const hls = new Hls({ maxBufferSize: 1000000 });
        hls.loadSource(src);
        hls.attachMedia(video);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
      }
    }
  }, [src]);
  return (
    <div>
      <video
        ref={videoRef}
        style={{ width: '350px', height: '200px', borderRadius: '10px' }}
        controls
        id="miniVideo"
        disablePictureInPicture
      >
        <source src={src} />
      </video>
    </div>
  );
}
