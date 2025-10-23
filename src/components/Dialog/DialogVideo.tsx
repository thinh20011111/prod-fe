import * as React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Tab,
  Tabs,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { styled } from '@mui/material/styles';
import WatchPlayer from '../VideoPlayer/WatchPlayer';
import ButtonInherit from '../Button/ButtonInherit';
import { buttonColor } from 'src/constants/styles';
const useStyles = makeStyles((theme: Theme) => ({
  icon: {
    fontSize: '20px !important',
    color:
      theme.palette.mode === 'light' ? '#333 !important' : '#9E9E9E !important',
    right: '8px',
    top: '8px',
    cursor: 'pointer'
  },
  nameCourse: {
    fontSize: '18px !important',
    fontWeight: '700 !important',
    wordBreak: 'break-all',
    [theme.breakpoints.down('sm')]: {
      fontSize: '14px !important'
    }
  },
  viewDocument: {}
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    overflow: 'unset !important',
    padding: '20px'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
    justifyContent: 'center'
  },
  '& .MuiPaper-root ': {
    maxWidth: '1200px !important',
    height: '1200px ',
    padding: '10px',
    borderRadius: '15px !important',
    overflow: 'unset !important'
  },
  '& .MuiDialogTitle-root': {
    paddingBottom: '0px !important'
  },
  // '& .MuiBox-root': {
  //   width: '100%'
  // }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}
interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function BootstrapDialogTitle(props) {
  const { children, onClose, ...other } = props;
  const classes = useStyles();
  return (
    <DialogTitle sx={{ marginBottom: 2, padding: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          className={classes.icon}
          sx={{
            position: 'absolute'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      style={{
        width: '100%',
        height: '100%'
      }}
      aria-labelledby={`simple-tab-${index}`}
    >
      {value === index && children}
    </div>
  );
}

export default function DialogVideo(props: any) {
  const { open, setOpenVideo, dataLesson } = props;
  const classes = useStyles();
  const [indexTabs, setIndexTabs] = React.useState<number>(0);
  const handleClose = () => {
    setOpenVideo(false);
  };
  let dataVideo = dataLesson?.course_lesson_attachments?.filter(
    item => item?.attachment?.type === 'video'
  );

  const [openDocument, setOpenDocument] = React.useState(
    dataVideo.length > 0 ? false : true
  );
  let dataDocument = dataLesson?.course_lesson_attachments?.filter(
    item => item?.attachment?.type === 'document'
  );
  const src = dataDocument?.[0]?.attachment?.url;
  const typeFile = src?.slice(-5);

  const showVideo = (dataVideo: any) => {
    if (dataVideo[0].attachment?.remote_url === 'pending') {
      return (
        <Box
          style={{
            width: '100%',
            height: '500px',
            backgroundColor: '#000'
          }}
        >
          <Box
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%'
            }}
          >
            <i
              className="fa-solid fa-circle-exclamation"
              style={{ color: '#fff', fontSize: '35px' }}
            ></i>
            <Typography style={{ color: '#fff', marginLeft: '10px' }}>
              Chúng tôi đang xử lý video này. Bạn vui lòng quay lại sau!
            </Typography>
          </Box>
        </Box>
      );
    } else {
      return (
        <WatchPlayer
          type="video"
          video={dataVideo[0]?.attachment}
          typePage="video_course"
          style={{
            height: '500px'
          }}
          styleVideo={{
            objectFit: 'contain'
          }}
        />
      );
    }
  };

  const renderContentDialog = () => {
    if (openDocument && dataDocument?.length) {
      return typeFile.includes('pdf') ? (
        <embed src={src} type="application/pdf" width="100%" height="100%" />
      ) : (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${src}`}
          style={{ pointerEvents: 'inherit' }}
          width="100%"
          height="100%"
          title={dataLesson?.title}
          className={classes.viewDocument}
        ></iframe>
      );
    } else if (!openDocument && dataVideo.length) {
      return showVideo(dataVideo);
    } else {
      return (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
            height: '100%'
          }}
        >
          Không có dữ liệu
        </Box>
      );
    }
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-video"
      open={open}
      fullWidth
      sx={{ position: 'fixed' }}
    >
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={indexTabs}
          sx={{
            '& .MuiTabs-indicator': {
              backgroundColor: `${buttonColor.backgroundColor} !important`
            },
            '& .Mui-selected': {
              color: buttonColor.backgroundColor
            }
          }}
          onChange={(event: React.SyntheticEvent, newIndexTabs: number) =>
            setIndexTabs(newIndexTabs)
          }
          aria-label="basic tabs example"
        >
          <Tab label="Mô tả" {...a11yProps(0)} sx={{ textTransform: 'none' }} />
          <Tab
            label="Bài học"
            {...a11yProps(1)}
            sx={{ textTransform: 'none' }}
          />
        </Tabs>
      </Box>
      <BootstrapDialogTitle id="customized-dialog-video" onClose={handleClose}>
        <Typography className={classes.nameCourse}>
          {dataLesson?.title}
        </Typography>
      </BootstrapDialogTitle>
      <DialogContent
        sx={{
          height: '500px',
          width: '100%'
        }}
      >
        <CustomTabPanel value={indexTabs} index={0}>
          <Typography
            style={{
              fontSize: '16px',
              display: 'flex',
              justifyContent: 'center',
              marginTop: '15px',
              wordBreak : 'break-all'
            }}
            variant="caption"
          >
            {dataLesson?.description_lesson?.length
              ? dataLesson?.description_lesson
              : 'Chưa có mô tả'}
          </Typography>
        </CustomTabPanel>
        <CustomTabPanel value={indexTabs} index={1}>
          {renderContentDialog()}

          <DialogActions
            sx={{
              position: 'absolute',
              top: '95%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            {dataLesson?.course_lesson_attachments?.length === 2 ? (
              <ButtonInherit
                label={
                  !openDocument
                    ? 'Xem tài liệu'
                    : openDocument && dataVideo?.length
                    ? 'Xem video'
                    : 'Đóng tài liệu'
                }
                action={() => {
                  !openDocument
                    ? setOpenDocument(true)
                    : setOpenDocument(false);
                }}
              />
            ) : null}
          </DialogActions>
        </CustomTabPanel>
      </DialogContent>
    </BootstrapDialog>
  );
}
