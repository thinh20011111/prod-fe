import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import SearchIcon from '@mui/icons-material/Search';
import {
  Avatar,
  AvatarGroup,
  Box,
  Checkbox,
  CircularProgress,
  DialogActions,
  DialogTitle,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  SelectChangeEvent,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField
} from '@mui/material';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import {
  addVideoToPlaylist,
  deletePlaylistPage,
  deleteVideoPlaylistPage,
  getListPlaylistPage
} from 'src/apis/socialPages.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import like from 'src/assets/images/iconEmojiStatic/like.png';
import love from 'src/assets/images/iconEmojiStatic/love.png';
import wow from 'src/assets/images/iconEmojiStatic/wow.png';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import MenuAction from 'src/components/Menu';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import HeaderContainer from 'src/containers/HeaderContainer/Index';
import { handleTimeShow } from 'src/helpers/string';
import { scrollSocial } from 'src/store/action/socialScrollAction';
import DialogPlaylist from './DialogPlaylist';

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    height: '100%',
    overflow: 'hidden auto'
  },
  select: {
    '& .MuiSelect-select': {
      padding: '5px 32px 5px 14px !important',
      fontSize: '12px'
    }
  },
  dialogAddVideo: {
    '& .MuiPaper-root': {
      maxWidth: '850px'
    }
  },
  search: {
    '& .MuiOutlinedInput-input': {
      padding: '8px 0px'
    }
  },
  btnAddVideo: {
    '&:hover': {
      backgroundColor: `${buttonColor.backgroundColor} !important`
    }
  },
  save: {
    '&:hover': {
      backgroundColor: `${buttonColor.backgroundColor} !important`
    },
    '& .MuiLoadingButton-loadingIndicator': {
      color: '#fff'
    }
  },
  dot: {
    '& .MuiButton-root': {
      padding: '0px !important'
    }
  },
  boxLeft: {
    width: '310px',
    height: '100%',
    background: theme.palette.mode === 'dark' ? '#1E1E1E' : '#fff',
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    marginTop: '55px',
    position: 'fixed'
  },
  boxItem: {
    width: 'calc(100% - 330px)',
    float: 'right',
    padding: '0px 20px',
    marginTop: '50px',
    background: theme.palette.mode === 'dark' ? '#000000' : '#fff',
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    borderRadius: '8px'
  },
  notItem: {
    width: '100%',
    height: 'auto',
    backgroundColor: theme.palette.mode === 'dark' ? '#121212' : '#ebebeb',
    margin: '25px 0px',
    padding: '30px 10px',
    border: '1px solid #ccc',
    borderRadius: '6px'
  },
  titleItem: {
    fontSize: '16px !important',
    fontWeight: 'bold !important',
    color: theme.palette.mode === 'dark' ? '#fff ' : '#050505'
  },
  itemText: {
    fontSize: '12px !important',
    opacity: '0.8'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  }
}));

interface Props {
  setOpenDialogDetailPlaylist: React.Dispatch<React.SetStateAction<boolean>>;
  openDialogDetailPlaylist: boolean;
  dataDetail?: any;
  pageInfo?: any;
  videoData?: any;
  setVideoData?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataPlaylist?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataDetail?: React.Dispatch<React.SetStateAction<any>> | any;
  setDataPostPlaylist?: React.Dispatch<React.SetStateAction<any>> | any;
}

export default function DialogDetailPlaylist(props: Props) {
  const classes = useStyles();
  const {
    setOpenDialogDetailPlaylist,
    openDialogDetailPlaylist,
    dataDetail,
    pageInfo,
    videoData,
    setVideoData,
    setDataPlaylist,
    setDataDetail,
    setDataPostPlaylist
  } = props;
  const [privacy, setPrivacy] = React.useState<any>('public');
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [playlistInfo, setPlaylistInfo] = React.useState<any>([]);
  const [openDialogPlaylist, setOpenDialogPlaylist] =
    React.useState<any>(false);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [loadingDelete, setLoadingDelete] = React.useState<any>(false);
  const [openDelete, setOpenDelete] = React.useState<any>(false);
  const [openDeleteVideoPlaylist, setOpenDeleteVideoPlaylist] =
    React.useState<any>(false);
  const [loadingAddVideo, setLoadingAddVideo] = React.useState<any>(false);
  const [loadingListVideo, setLoadingListVideo] = React.useState<any>(false);
  const [showOptionChangeVideo, setShowOptionChangeVideo] =
    React.useState<null | HTMLElement>(null);
  const [deleteVideo, setDeleteVideo] = React.useState<any>(false);
  const [idVideo, setIdVideo] = React.useState<any>('');
  const [pageNumber, setPageNumber] = React.useState<any>(1);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [hasMore, setHasMore] = React.useState<any>(true);
  const dispatch = useDispatch();
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [listAddVideo, setListAddVideo] = React.useState<any>([]);
  let filterVideo =
    videoData?.filter(
      el =>
        !playlistInfo?.some(item =>
          item?.status?.media_attachments?.some(media => media.id === el.id)
        )
    ) || [];

  const handleClose = () => {
    setOpenDialogDetailPlaylist(false);
    dispatch(scrollSocial('static'));
  };

  const [selectedRows, setSelectedRows] = React.useState<any>([]);
  const handleChange = (event: SelectChangeEvent) => {
    setPrivacy(event.target.value as string);
  };

  async function getListPlaylistInfo(type: any, params: any) {
    try {
      if (dataDetail?.id) {
        let response = await getListPlaylistPage(
          pageInfo.id,
          dataDetail?.id,
          params
        );
        if (response.status === 200) {
          const data: any = response.data;

          if (data.length) {
            if (data.length <= 10) {
              setHasMore(false);
            }
            setPlaylistInfo(prev => [...prev, ...data]);
            setDataPostPlaylist(prev => [...prev, data]);

            if (type === 'addVideo') {
              setDataPlaylist((prev: any) =>
                prev.map(el => {
                  if (el.id === dataDetail?.id) {
                    return {
                      ...el,
                      status_series: [...data]
                    };
                  } else {
                    return el;
                  }
                })
              );
            }
          } else {
            setHasMore(false);
          }
          setLoadingListVideo(false);
        }
      }
    } catch (error) {
      setLoadingListVideo(false);
    }
  }

  async function handleDeletePlaylist() {
    try {
      if (dataDetail?.id) {
        setLoadingDelete(true);
        let response = await deletePlaylistPage(pageInfo.id, dataDetail?.id);
        if (response.status === 200) {
          setLoadingDelete(false);
          setDataPlaylist(prev => prev.filter(e => e.id !== dataDetail.id));
          handleClose();
          handleCloseMenu();
          setOpenDelete(false);
        }
      }
    } catch (error) {
      setOpenDelete(false);
      handleClose();
      handleCloseMenu();
      setLoadingDelete(false);
      console.log(error);
    }
  }

  async function handleDeleteVideoPlaylist() {
    try {
      let idStatus = {
        status_ids: idVideo
      };
      let response = await deleteVideoPlaylistPage(
        pageInfo.id,
        dataDetail.id,
        idStatus
      );
      if (response.status === 200) {
      }
      setOpenDeleteVideoPlaylist(null);
      setPlaylistInfo(prev => prev.filter(e => e.status.id !== idVideo));
      setOpenSnackbar(true);
      setNoti({
        code: 200,
        message: 'Xoá video thành công'
      });
    } catch (error) {
      setOpenDeleteVideoPlaylist(null);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Xoá video thất bại'
      });
    }
  }

  const handleSearchVideo = event => {
    const keyword = event.target.value;
    if (keyword !== '') {
      const filteredResults = videoData?.filter(item =>
        item?.description?.toLowerCase().includes(keyword.toLowerCase())
      );
      setListAddVideo(filteredResults);
    } else {
      setListAddVideo(filterVideo);
    }
  };

  const handleCloseAddVideo = () => {
    setOpen(false);
    setSelectedRows([]);
  };

  const funcLoad = () => {
    let pageNumberCurrent = pageNumber + 1;
    setPageNumber(pageNumberCurrent);
    let params = {
      limit: 10,
      page: pageNumberCurrent
    };
    getListPlaylistInfo('', params);
  };

  const handleRowSelect = (event: any, name: any) => {
    const selectedIndex = selectedRows.indexOf(name);

    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, name);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1)
      );
    }

    setSelectedRows(newSelected);
  };

  let listMenu = [
    {
      key: 'deleteVideo',
      icon: '',
      label: 'Xoá video',
      action: () => {
        setOpenDeleteVideoPlaylist(true);
        handleCloseMenu();
      }
    }
  ];
  let listMenuChangePlaylist = [
    {
      key: 'changePlaylist',
      icon: '',
      label: ' Chỉnh sửa danh sách phát',
      action: () => {
        setOpenDialogPlaylist(true);
      }
    },
    {
      key: 'deletePlaylist',
      icon: '',
      label: 'Xoá',
      action: () => {
        setOpenDelete(true);
      }
    },
    {
      key: 'copyID',
      icon: '',
      label: 'Sao chép ID danh sách phát',
      action: () => {
        navigator.clipboard.writeText(dataDetail?.id);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Sao chép id thành công'
        });
      }
    }
  ];

  const handleChangOptionVideo = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setShowOptionChangeVideo(event.currentTarget);
    setDeleteVideo(true);
  };

  const renderList = (check: any) => {
    let listVideoPlaylist;
    if (check === 'addVideo') {
      listVideoPlaylist = listAddVideo;
    } else {
      listVideoPlaylist = playlistInfo;
    }

    const convertDate = (inputDate: any) => {
      const dateObject = new Date(inputDate);
      const day = dateObject.getDate();
      const month = dateObject.getMonth() + 1;
      const year = dateObject.getFullYear();

      return `${day} tháng ${month}, ${year}`;
    };

    const renderLoader = () => {
      return (
        <Box className={classes.itemFlex} sx={{ marginTop: '10px' }}>
          <Skeleton variant="circular" width={40} height={40} />
          <Skeleton
            variant="text"
            sx={{ fontSize: '1rem', width: '100%', marginLeft: '10px' }}
          />
        </Box>
      );
    };

    return (
      <>
        <InfiniteScroll
          dataLength={listVideoPlaylist.length}
          next={funcLoad}
          hasMore={hasMore}
          loader={Array.from(Array(10).keys())?.map(el => renderLoader())}
          style={{ overflow: 'hidden' }}
          scrollableTarget="scrollDivPlaylist"
          scrollThreshold={0.8}
        >
          {listVideoPlaylist.length ? (
            <TableContainer sx={{ height: '100%' }}>
              <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                  <TableRow sx={{ width: '100%' }}>
                    {check === 'addVideo' ? (
                      <>
                        <TableCell sx={{ width: '4%' }}></TableCell>
                        <TableCell sx={{ width: '30%' }}>Tiêu đề</TableCell>
                        <TableCell align="left" sx={{ width: '11%' }}>
                          Trạng thái
                        </TableCell>
                        <TableCell align="left" sx={{ width: '11%' }}>
                          Ngày
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell sx={{ width: '25%' }}>Tiêu đề</TableCell>
                        <TableCell align="left" sx={{ width: 'auto' }}>
                          Trạng thái
                        </TableCell>
                        <TableCell align="left" sx={{ width: 'auto' }}>
                          Ngày
                        </TableCell>
                        <TableCell align="left" sx={{ width: 'auto' }}>
                          Người tạo
                        </TableCell>
                        <TableCell align="left" sx={{ width: 'auto' }}>
                          <span
                            style={{
                              overflow: 'hidden',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical'
                            }}
                          >
                            Lượt xem video
                          </span>
                        </TableCell>
                        <TableCell align="left" sx={{ width: '15%' }}>
                          <span
                            style={{
                              overflow: 'hidden',
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical'
                            }}
                          >
                            Cảm xúc , bình luận và lượt chia sẻ
                          </span>
                        </TableCell>
                      </>
                    )}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {listVideoPlaylist.map((row: any) => {
                    return (
                      <TableRow
                        key={row.id}
                        sx={{
                          '&:last-child td, &:last-child th': { border: 0 },
                          width: '100%'
                        }}
                      >
                        {check === 'addVideo' ? (
                          <>
                            <TableCell
                              align="left"
                              sx={{ width: '20px', padding: '0px 5px' }}
                              onClick={event =>
                                handleRowSelect(event, row.status_id)
                              }
                            >
                              <Checkbox
                                color="secondary"
                                checked={
                                  selectedRows?.indexOf(row.status_id) !== -1
                                }
                                style={{ padding: '0px 4px' }}
                                onChange={event =>
                                  handleRowSelect(event, row.status_id)
                                }
                              />
                            </TableCell>
                            <TableCell
                              component="th"
                              scope="row"
                              sx={{ width: '30%' }}
                              onClick={event =>
                                handleRowSelect(event, row.status_id)
                              }
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  width: '100%',
                                  alignItems: 'center'
                                }}
                              >
                                <Box sx={{ position: 'relative' }}>
                                  <img
                                    src={row?.preview_url ?? logoEmso}
                                    alt=""
                                    style={{
                                      width: '100px',
                                      height: '60px',
                                      objectFit: 'cover',
                                      marginRight: '10px'
                                    }}
                                  />
                                  <Box
                                    sx={{
                                      position: 'absolute',
                                      bottom: '-5px',
                                      right: '-5px'
                                    }}
                                  >
                                    <img
                                      src={logoEmso}
                                      alt=""
                                      style={{
                                        width: '20px',
                                        height: '20px',
                                        objectFit: 'cover',
                                        marginRight: '10px',
                                        borderRadius: '100%'
                                      }}
                                    />
                                  </Box>
                                </Box>

                                <Box>
                                  {row?.description}

                                  <Box
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      marginTop: '5px'
                                    }}
                                  >
                                    <Avatar
                                      alt="Remy Sharp"
                                      src={pageInfo?.avatar_media?.preview_url}
                                      sx={{
                                        width: 19,
                                        height: 19,
                                        marginRight: '8px'
                                      }}
                                    />
                                    {pageInfo?.title}
                                  </Box>
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%' }}
                              onClick={event => handleRowSelect(event, row.id)}
                            >
                              Đã đăng
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%' }}
                              onClick={event => handleRowSelect(event, row.id)}
                            >
                              {convertDate(`${row?.created_at}`)}
                            </TableCell>
                          </>
                        ) : (
                          <>
                            <TableCell
                              component="th"
                              scope="row"
                              sx={{ width: '30%', fontSize: 12 }}
                            >
                              <Box
                                sx={{
                                  display: 'flex',
                                  width: '100%',
                                  alignItems: 'center',
                                  justifyContent: 'space-between'
                                }}
                              >
                                <Box
                                  sx={{
                                    display: 'flex',
                                    width: '100%',
                                    alignItems: 'center'
                                  }}
                                >
                                  <Box sx={{ position: 'relative' }}>
                                    <img
                                      src={
                                        row?.status?.media_attachments[0]
                                          ?.preview_url
                                      }
                                      alt=""
                                      style={{
                                        width: '100px',
                                        height: '60px',
                                        objectFit: 'cover',
                                        marginRight: '10px'
                                      }}
                                    />
                                    <Box
                                      sx={{
                                        position: 'absolute',
                                        bottom: '-5px',
                                        right: '-5px'
                                      }}
                                    >
                                      <img
                                        src={logoEmso}
                                        alt=""
                                        style={{
                                          width: '20px',
                                          height: '20px',
                                          objectFit: 'cover',
                                          marginRight: '10px',
                                          borderRadius: '100%'
                                        }}
                                      />
                                    </Box>
                                  </Box>

                                  <Box>
                                    <span
                                      style={{
                                        display: '-webkit-box',
                                        overflow: 'hidden',
                                        WebkitLineClamp: 1,
                                        WebkitBoxOrient: 'vertical'
                                      }}
                                    >
                                      {row?.status?.content}
                                    </span>
                                    <Box
                                      sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        marginTop: '5px'
                                      }}
                                    >
                                      <Avatar
                                        alt="Remy Sharp"
                                        src={pageInfo?.avatar_media?.url}
                                        sx={{
                                          width: 19,
                                          height: 19,
                                          marginRight: '8px'
                                        }}
                                      />
                                      <span
                                        style={{
                                          display: '-webkit-box',
                                          overflow: 'hidden',
                                          WebkitLineClamp: 1,
                                          WebkitBoxOrient: 'vertical'
                                        }}
                                      >
                                        {pageInfo?.title}
                                      </span>
                                    </Box>
                                  </Box>
                                </Box>

                                <Button
                                  sx={{
                                    border: '1px solid #dfe2e4',
                                    fontWeight: 300,
                                    minWidth: 'unset',
                                    padding: '2px 8px',
                                    color: 'unset'
                                  }}
                                  id="basic-button"
                                  className={classes.dot}
                                  aria-controls={
                                    openMenu ? 'basic-menu' : undefined
                                  }
                                  aria-haspopup="true"
                                  aria-expanded={openMenu ? 'true' : undefined}
                                  onClick={(el: any) => {
                                    setIdVideo(row.status.id);

                                    handleChangOptionVideo(el);
                                  }}
                                >
                                  <MoreHorizIcon />
                                </Button>
                              </Box>
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%', fontSize: '0.75 rem' }}
                            >
                              Đã đăng
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%', fontSize: '0.75 rem' }}
                            >
                              {convertDate(
                                `${row?.status?.media_attachments[0]?.created_at}`
                              )}
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%', fontSize: '0.75 rem' }}
                            >
                              {row?.status?.account?.display_name
                                ? row?.status?.account?.display_name
                                : row?.status?.account?.username}
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%', fontSize: '0.75 rem' }}
                            >
                              {row?.status?.view_3s} lượt xem
                            </TableCell>
                            <TableCell
                              align="left"
                              sx={{ width: '11%', fontSize: '0.75 rem' }}
                            >
                              <Box
                                sx={{ display: 'flex', alignItems: 'center' }}
                              >
                                <span
                                  style={{
                                    marginRight: '5px'
                                  }}
                                >
                                  {row?.status?.favourites_count}
                                </span>

                                <AvatarGroup max={3}>
                                  <Avatar
                                    alt=""
                                    src={like}
                                    sx={{
                                      width: '18px',
                                      height: '18px'
                                    }}
                                  />
                                  <Avatar
                                    alt=""
                                    src={wow}
                                    sx={{
                                      width: '18px',
                                      height: '18px'
                                    }}
                                  />
                                  <Avatar
                                    alt=""
                                    src={love}
                                    sx={{
                                      width: '18px',
                                      height: '18px'
                                    }}
                                  />
                                </AvatarGroup>
                              </Box>
                            </TableCell>
                          </>
                        )}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            !listVideoPlaylist.length &&
            !hasMore && (
              <Box className={classes.notItem}>
                <Typography className={classes.titleItem}>
                  Chưa có video nào được thêm
                </Typography>
                <Typography className={classes.itemText}>
                  Khi bạn tạo danh sách và thêm vide của bạn sẽ hiển thị tại
                  đây.
                </Typography>
              </Box>
            )
          )}
        </InfiniteScroll>
        {showOptionChangeVideo && (
          <MenuAction
            openPopper={deleteVideo}
            setOpenPopper={setDeleteVideo}
            anchorEl={showOptionChangeVideo}
            handleCloseMenu={handleCloseMenu}
            listMenu={listMenu}
          />
        )}
      </>
    );
  };

  const handleClickMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
    setShowOptionChangeVideo(null);
  };
  const handleAddVideo = async () => {
    try {
      let idStatus = {
        status_ids: selectedRows
      };
      let response = await addVideoToPlaylist(
        pageInfo.id,
        dataDetail.id,
        idStatus
      );
      if (response.status === 200) {
        const data: any = response.data;
        setPlaylistInfo(prev => {
          return [...data, ...prev];
        });
      }
      setOpenSnackbar(true);

      setNoti({
        code: 200,
        message: 'Thêm video vào danh sách phát thành công'
      });
      handleCloseAddVideo();
    } catch (error) {
      setOpenSnackbar(true);
      handleCloseAddVideo();
      setNoti({
        code: 400,
        message: 'Video này đã nằm trong dánh sách phát'
      });
    }
  };

  React.useEffect(() => {
    if (!playlistInfo.length) {
      getListPlaylistInfo('', {
        limit: 10,
        page: 1
      });
    }
  }, []);

  const openMenu = Boolean(anchorEl);
  return (
    <div>
      <Dialog
        fullScreen
        open={openDialogDetailPlaylist}
        onClose={handleClose}
        id="dialogPlaylist"
        sx={{
          '& .MuiPaper-root': {
            overflow: 'hidden !important'
          }
        }}
      >
        <HeaderContainer />
        <Box id="scrollDivPlaylist" className={classes.root}>
          <Box className={classes.boxLeft}>
            <Toolbar>
              <IconButton edge="start" onClick={handleClose} aria-label="close">
                <CloseIcon />
              </IconButton>
            </Toolbar>
            <Box sx={{ padding: '16px' }}>
              <Box sx={{ width: '100%' }}>
                <img
                  src={dataDetail?.banner_url}
                  alt=""
                  style={{
                    width: '100%',
                    height: '170px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    wordBreak: 'break-word'
                  }}
                >
                  {dataDetail?.title}
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '10px'
                  }}
                >
                  <Typography variant="subtitle1" gutterBottom noWrap>
                    {handleTimeShow(dataDetail?.created_at)}
                  </Typography>
                  <Box sx={{ minWidth: 100, marginLeft: '15px' }}>
                    <FormControl fullWidth>
                      <Select
                        labelId="demo-simple-select-label"
                        id="demo-simple-select"
                        value={privacy}
                        onChange={handleChange}
                        className={classes.select}
                      >
                        <MenuItem value={'public'}>Công khai</MenuItem>
                        {/* <MenuItem value={'private'}>Riêng tư</MenuItem> */}
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
                <Typography
                  gutterBottom
                  sx={{
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 10,
                    WebkitBoxOrient: 'vertical'
                  }}
                >
                  {dataDetail?.description}
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box className={classes.boxItem}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'end',
                padding: '25px 0px 15px 0px '
              }}
            >
              <Button
                sx={{
                  border: '1px solid #dfe2e4',
                  fontWeight: 300,
                  textTransform: 'none',
                  color: 'unset'
                }}
                onClick={() => {
                  setListAddVideo(filterVideo);
                  setOpen(true);
                }}
              >
                <AddIcon /> Thêm video
              </Button>

              <Box sx={{ marginLeft: '3px' }}>
                <Button
                  sx={{
                    border: '1px solid #dfe2e4',
                    fontWeight: 300,
                    color: 'unset'
                  }}
                  id="basic-button"
                  aria-controls={openMenu ? 'basic-menu' : undefined}
                  aria-haspopup="true"
                  aria-expanded={openMenu ? 'true' : undefined}
                  onClick={handleClickMenu}
                >
                  <MoreHorizIcon />
                </Button>
                {openPopper && (
                  <MenuAction
                    setOpenPopper={setOpenPopper}
                    openPopper={openPopper}
                    anchorEl={anchorEl}
                    handleCloseMenu={handleCloseMenu}
                    listMenu={listMenuChangePlaylist}
                  />
                )}
              </Box>
            </Box>
            {loadingListVideo ? (
              <Box
                sx={{
                  width: '100%',
                  height: '85%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <CircularProgress color="inherit" />
              </Box>
            ) : (
              renderList('')
            )}
          </Box>
        </Box>
      </Dialog>

      <Dialog
        className={classes.dialogAddVideo}
        open={open}
        onClose={handleCloseAddVideo}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        id="dialogAddPlaylist"
      >
        <DialogTitle id="alert-dialog-title">
          Thêm video từ thư viện của bạn
        </DialogTitle>
        <Box sx={{ padding: '0px 15px 15px 15px' }}>
          <Box sx={{ width: '100%' }}>
            <TextField
              id="outlined-basic"
              label="Tìm theo tên"
              variant="outlined"
              className={classes.search}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                )
              }}
              sx={{ width: '40%', marginBottom: '15px' }}
              onChange={e => {
                handleSearchVideo(e);
              }}
            />
            {renderList('addVideo')}
          </Box>
          <DialogActions sx={{ marginTop: '20px' }}>
            <Button
              onClick={handleCloseAddVideo}
              sx={{ border: '1px solid #dfe2e4', color: 'unset' }}
            >
              Huỷ
            </Button>
            <ButtonInherit
              loading={loadingAddVideo}
              label="Lưu"
              color={buttonColor.backgroundColor}
              textColor="#fff"
              style={{ marginTop: '0px', padding: '0px 40px', height: '38px' }}
              action={() => {
                handleAddVideo();
              }}
              disabled={selectedRows.length === 0}
            />
          </DialogActions>
        </Box>
      </Dialog>
      <DialogPlaylist
        setOpenDialogPlaylist={setOpenDialogPlaylist}
        openDialogPlaylist={openDialogPlaylist}
        pageInfo={pageInfo}
        setDataPlaylist={setDataPlaylist}
        videoData={videoData}
        type="update"
        setDataDetail={setDataDetail}
        dataDetail={dataDetail}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti.message}
      />
      <DialogConfirm
        title="Xóa file"
        text="Bạn có chắc chắn muốn xóa không? Hành động này sẽ không thể hoàn tác."
        open={openDelete}
        handleClose={() => setOpenDelete(false)}
        action={handleDeletePlaylist}
        loading={loadingDelete}
      />
      <DialogConfirm
        title="Xóa video"
        text="Bạn có chắc chắn muốn xóa video? Hành động này sẽ không thể hoàn tác."
        open={openDeleteVideoPlaylist}
        handleClose={() => setOpenDeleteVideoPlaylist(false)}
        action={handleDeleteVideoPlaylist}
        loading={loadingDelete}
      />
    </div>
  );
}
