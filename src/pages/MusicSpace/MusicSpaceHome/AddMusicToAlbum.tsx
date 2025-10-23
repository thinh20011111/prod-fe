import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import {
  Avatar,
  Box,
  Checkbox,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import { useHistory, useLocation, useRouteMatch } from 'react-router-dom';
import {
  addMusicToAlbum,
  getAlbumMusicApi,
  getCategoriesMusic,
  getDetailAlbumApi,
  getListMusicUploadted,
  removeAlbumApi,
  removeMusicInAlbum
} from 'src/apis/SocialMusic.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import MenuAction from 'src/components/Menu';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import { detailAlbum } from 'src/store/action/socialMusicAction';
import CreateAlbum from './CreateAlbum';
import DialogAddMusic from './DialogAddMusic';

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
    position: 'fixed'
  },
  boxItem: {
    width: 'calc(100% - 330px)',
    height: '100%',
    float: 'right',
    padding: '0px 20px',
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
  },
  imageMusic: {
    width: '100px',
    height: '60px',
    objectFit: 'cover',
    marginRight: '10px',
    borderRadius: '6px'
  },
  imageLogo: {
    width: '20px',
    height: '20px',
    objectFit: 'cover',
    marginRight: '10px',
    borderRadius: '100%'
  }
}));

interface Props {
  handleClose: () => void;
  itemSelected: any;
}

export default function AddMusicToAlbum(props: Props) {
  const classes = useStyles();
  const { handleClose, itemSelected } = props;
  const dispatch = useDispatch();
  const history = useHistory();
  const match: any = useRouteMatch();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openSnackbar, setOpenSnackbar] = React.useState<any>(false);
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [hasMore, setHasMore] = React.useState<any>(true);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [listMusicAlbum, setListMusicAlbum] = React.useState<any>([]);
  const [listMusicUploadted, setListMusicUploadted] = React.useState<any>([]);
  const [selectedRows, setSelectedRows] = React.useState<any>([]);
  const [listRows, setListRows] = React.useState<any>([]);
  const [isLoadingMusic, setIsLoadingMusic] = React.useState<boolean>(false);
  const [pageNumber, setPageNumber] = React.useState<any>(1);
  const [openDialogAdd, setOpenDialogAdd] = React.useState<boolean>(false);
  const [openDialogUpdate, setOpenDialogUpdate] =
    React.useState<boolean>(false);
  const [openDialogDelete, setOpenDialogDelete] =
    React.useState<boolean>(false);
  const [isLoadingDelete, setIsLoadingDelete] = React.useState<boolean>(false);
  const [showOptionChangeAlbum, setShowOptionChangeAlbum] =
    React.useState<null | HTMLElement>(null);
  const [openPopperAlbum, setOpenPopperAlbum] = React.useState<any>(false);
  const [typeConfirm, setTypeConfirm] = React.useState<string>('');
  const [itemMusicSelected, setItemMusicSeleted] = React.useState<any>(null);
  let filterMusic =
    listMusicUploadted?.filter(
      el => !listMusicAlbum?.some(item => item.media.id === el.media.id)
    ) || [];
  let query = useQuery();
  function useQuery() {
    const { search } = useLocation();

    return React.useMemo(() => new URLSearchParams(search), [search]);
  }
  const type = query.get('type');
  const openMenu = Boolean(anchorEl);

  let listMenuChangeAlbum = [
    {
      key: 'changeAlbum',
      label: ' Chỉnh sửa album',
      action: () => {
        setOpenDialogUpdate(true);
        history.push(`?update_album=${itemSelected.name}`);
      }
    },
    {
      key: 'deleteAlbum',
      label: 'Xoá',
      action: () => {
        setOpenDialogDelete(true);
        setOpenPopperAlbum(false);
        setTypeConfirm('delete_album');
        setShowOptionChangeAlbum(null);
      }
    }
  ];

  let listMenu = [
    {
      key: 'deleteMusic',
      label: 'Xoá bài hát',
      action: () => {
        setOpenDialogDelete(true);
        setTypeConfirm('delete_music');
        setOpenPopper(false);
        setAnchorEl(null);
      }
    }
  ];

  const getDetailAlbum = async id => {
    try {
      let res = await getDetailAlbumApi(id);
      if (res.status === 200) {
        dispatch(detailAlbum(res.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleClickMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleChangOptionAlbum = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    setShowOptionChangeAlbum(event.currentTarget);
    setOpenPopperAlbum(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setShowOptionChangeAlbum(null);
  };

  const handleCloseAddMusic = () => {
    setOpenDialogAdd(false);
    setIsLoadingMusic(false);
    setSelectedRows([]);
  };
  const handleAddMusicToAlbum = async (id: any, select) => {
    try {
      let res = await addMusicToAlbum(id, {
        music_ids: select.map(item => item.id)
      });
      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({ code: 200, message: 'Thêm bài hát vào Album thành công' });
        handleCloseAddMusic();
        setListMusicAlbum(prev => [...select, ...prev]);
      }
    } catch (error) {
      setOpenSnackbar(true);
      setNoti({ code: 400, message: 'Thêm bài hát vào Album thất bại' });
    } finally {
      setIsLoadingMusic(false);
    }
  };

  const handleRowSelect = (item, name: any) => {
    const selectedIndex = selectedRows.indexOf(name);

    let newSelected = [];
    let itemSelected = [];
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedRows, name);
      itemSelected = itemSelected.concat(listRows, item);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedRows.slice(1));
      itemSelected = itemSelected.concat(listRows.slice(1));
    } else if (selectedIndex === selectedRows.length - 1) {
      newSelected = newSelected.concat(selectedRows.slice(0, -1));
      itemSelected = itemSelected.concat(listRows.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedRows.slice(0, selectedIndex),
        selectedRows.slice(selectedIndex + 1)
      );
      itemSelected = itemSelected.concat(
        listRows.slice(0, selectedIndex),
        listRows.slice(selectedIndex + 1)
      );
    }

    setSelectedRows(newSelected);
    setListRows(itemSelected);
  };

  const handleDelete = async () => {
    try {
      let checkCallApi;
      if (typeConfirm === 'delete_album') {
        checkCallApi = removeAlbumApi(itemSelected.id);
      } else {
        checkCallApi = removeMusicInAlbum(itemSelected.id, {
          music_ids: [itemMusicSelected.id]
        });
      }
      let res = await checkCallApi;
      if (res.status === 200) {
        setOpenDialogDelete(false);
        setIsLoadingDelete(false);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            typeConfirm === 'delete_album'
              ? 'Xoá album thành công.'
              : 'Đã xoá bài hát ra khỏi danh sách phát.'
        });
        if (typeConfirm === 'delete_album') {
          handleClose();
          if (type === 'album_me') {
            history.push('/music_space/album');
          } else {
            history.push('/music_space/music/album');
          }
        } else {
          setListMusicAlbum(prev =>
            prev.filter(item => item.id !== itemMusicSelected.id)
          );
          setItemMusicSeleted(null);
        }
      }
    } catch (error) {
      setIsLoadingDelete(false);
      setOpenDialogDelete(false);
      setOpenSnackbar(true);
      setNoti({
        code: 400,
        message: 'Có lỗi xảy ra trong quá trình xử lý.Vui lòng thử lại sau!'
      });
    }
  };

  const handleSearchVideo = event => {
    const keyword = event.target.value;
    if (keyword !== '') {
      const filteredResults = listMusicUploadted?.filter(item =>
        item?.name?.toLowerCase().includes(keyword.toLowerCase())
      );
      setListMusicUploadted(filteredResults);
    } else {
      setListMusicUploadted(filterMusic);
    }
  };

  const fetchListMusicAlbum = async params => {
    let response;
    response = await getAlbumMusicApi(params, itemSelected.id);
    if (response.status === 200) {
      let data = response.data;
      if (data.length) {
        if (data.length <= 20) {
          setHasMore(false);
        }
        setListMusicAlbum(response.data);
      } else {
        setHasMore(false);
      }
      setIsLoading(false);
    }
  };

  const fetchListMusicUploadted = async params => {
    let res;
    res = await getListMusicUploadted(params);
    if (res.status === 200) {
      let data = res.data;
      let dataMusicPage = data.filter(
        item => item?.page_owner?.id === itemSelected?.page_owner?.id
      );
      setListMusicUploadted(
        dataMusicPage?.filter(
          el => !listMusicAlbum?.some(item => item.media.id === el.media.id)
        )
      );
    }
  };

  const funcLoad = () => {
    let pageNumberCurrent = pageNumber + 1;
    setPageNumber(pageNumberCurrent);
    let params = {
      limit: 10,
      page: pageNumberCurrent
    };
    fetchListMusicAlbum(params);
  };

  React.useEffect(() => {
    if (itemSelected?.id) {
      fetchListMusicAlbum({ limit: 10, page: 1 });
      fetchListMusicUploadted({ limit: 50 });
      setIsLoading(true);
    }
  }, [itemSelected?.id]);

  React.useEffect(() => {
    const id = match?.params?.key;
    if (id && !itemSelected) {
      getDetailAlbum(id);
    }
  }, []);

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

  const renderText = item => {
    switch (item.status) {
      case 'pending':
        return 'Đang chờ duyệt';
      case 'approved':
        return 'Đã duyệt';
      default:
        return 'Bị từ chối';
    }
  };

  const renderListMusic = (data, type) => {
    return (
      <TableContainer sx={{ height: '100%' }}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow sx={{ width: '100%' }}>
              {type === 'addSong' ? (
                <>
                  <TableCell sx={{ width: '4%' }}></TableCell>
                  <TableCell sx={{ width: '30%' }}>Tiêu đề</TableCell>
                  <TableCell align="left" sx={{ width: '11%' }}>
                    Trạng thái
                  </TableCell>
                </>
              ) : (
                <>
                  <TableCell sx={{ width: '25%' }}>Tiêu đề</TableCell>
                  <TableCell align="left" sx={{ width: 'auto' }}>
                    Trạng thái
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
                </>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row: any) => {
              return (
                <TableRow
                  key={row.id}
                  sx={{
                    '&:last-child td, &:last-child th': {
                      border: 0
                    },
                    width: '100%'
                  }}
                >
                  {type === 'addSong' ? (
                    <>
                      <TableCell
                        align="left"
                        sx={{ width: '20px', padding: '0px 5px' }}
                        onClick={() => handleRowSelect(row, row.id)}
                      >
                        <Checkbox
                          color="secondary"
                          checked={selectedRows?.indexOf(row.id) !== -1}
                          style={{ padding: '0px 4px' }}
                          onChange={() => handleRowSelect(row, row.id)}
                        />
                      </TableCell>
                      <TableCell
                        component="th"
                        scope="row"
                        sx={{ width: '30%' }}
                        onClick={() => handleRowSelect(row, row.id)}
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
                              src={row?.banner?.preview_url ?? logoEmso}
                              alt="image_music"
                              className={classes.imageMusic}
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
                                alt="logo"
                                className={classes.imageLogo}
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
                              {row?.name}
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
                                src={
                                  itemSelected?.page_owner?.avatar_media
                                    ?.preview_url
                                }
                                sx={{
                                  width: 19,
                                  height: 19,
                                  marginRight: '8px'
                                }}
                              />
                              {itemSelected?.page_owner?.title}
                            </Box>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell
                        align="left"
                        sx={{ width: '11%' }}
                        onClick={() => handleRowSelect(row, row.id)}
                      >
                        {renderText(row)}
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
                                src={row?.banner?.preview_url ?? logoEmso}
                                alt="imageMusic"
                                className={classes.imageMusic}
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
                                  alt="logo"
                                  className={classes.imageLogo}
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
                                {row?.name}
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
                                  src={row?.page_owner?.avatar_media?.url}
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
                                  {row?.page_owner?.title}
                                </span>
                              </Box>
                            </Box>
                          </Box>

                          {itemSelected?.status === 'pending' ||
                          itemSelected?.status === 'rejected' ? (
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
                              onClick={event => {
                                handleClickMenu(event);
                                setItemMusicSeleted(row);
                              }}
                            >
                              <MoreHorizIcon />
                            </Button>
                          ) : null}
                        </Box>
                      </TableCell>
                      <TableCell align="left" sx={{ width: '11%' }}>
                        {renderText(row)}
                      </TableCell>
                      <TableCell
                        align="left"
                        sx={{
                          width: '11%',
                          fontSize: '0.75 rem'
                        }}
                      >
                        {row?.account?.display_name
                          ? row?.account?.display_name
                          : row?.account?.username}
                      </TableCell>
                      <TableCell
                        align="left"
                        sx={{
                          width: '11%',
                          fontSize: '0.75 rem'
                        }}
                      >
                        {row?.views_count} lượt xem
                      </TableCell>
                    </>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  const DialogConfirmAlbum = () => {
    const renderTextConfirm = () => {
      return (
        <>
          <Typography component="span">
            Bạn có chắc chắn muốn xóa
            {typeConfirm === 'delete_album' ? ' album ' : ' bài hát '}
            <Typography component="span" sx={{ fontWeight: '500' }}>
              {typeConfirm === 'delete_album'
                ? itemSelected.name
                : itemMusicSelected.name}
            </Typography>{' '}
            ? Hành động này sẽ không thể hoàn tác.
          </Typography>
        </>
      );
    };
    return (
      <DialogConfirm
        title={typeConfirm === 'delete_album' ? 'Xóa album' : 'Xóa bài hát'}
        text={renderTextConfirm()}
        open={openDialogDelete}
        handleClose={() => setOpenDialogDelete(false)}
        action={() => {
          if (listMusicAlbum.length === 1 && typeConfirm !== 'delete_album') {
            setOpenDialogDelete(false);
            setIsLoadingDelete(false);
            setOpenSnackbar(true);
            setNoti({
              code: 400,
              message: 'Album phải có tối thiểu ít nhất 1 bài hát của bạn.'
            });
          } else {
            handleDelete();
          }
        }}
        loading={isLoadingDelete}
        labelButton="Xóa"
      />
    );
  };

  return (
    <div className={classes.root}>
      <Box id="scrollDivPlaylist" className={classes.root}>
        <Box className={classes.boxLeft}>
          <Toolbar>
            <IconButton
              edge="start"
              onClick={() => {
                handleClose();
                history.goBack();
              }}
              aria-label="close"
            >
              <CloseIcon />
            </IconButton>
          </Toolbar>
          <Box sx={{ padding: '16px' }}>
            <Box sx={{ width: '100%' }}>
              <img
                src={itemSelected?.banner?.preview_url ?? logoEmso}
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
                  // overflow: 'hidden',
                  // display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  wordBreak: 'break-all'
                }}
              >
                {itemSelected?.name}
              </Typography>

              <Typography
                gutterBottom
                sx={{
                  // overflow: 'hidden',
                  // display: '-webkit-box',
                  WebkitLineClamp: 10,
                  WebkitBoxOrient: 'vertical',
                  wordBreak: 'break-all'
                }}
              >
                {itemSelected?.description}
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
                setOpenDialogAdd(true);
                setListMusicUploadted(filterMusic);
              }}
            >
              <AddIcon /> Thêm bài hát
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
                onClick={handleChangOptionAlbum}
              >
                <MoreHorizIcon />
              </Button>
              {openPopperAlbum && (
                <MenuAction
                  setOpenPopper={setOpenPopperAlbum}
                  openPopper={openPopperAlbum}
                  anchorEl={showOptionChangeAlbum}
                  handleCloseMenu={handleCloseMenu}
                  listMenu={listMenuChangeAlbum}
                />
              )}
            </Box>
          </Box>
          {isLoading ? (
            renderLoader()
          ) : (
            <>
              <InfiniteScroll
                dataLength={listMusicAlbum.length}
                next={funcLoad}
                hasMore={hasMore}
                loader={Array.from(Array(10).keys())?.map(el => renderLoader())}
                style={{ overflow: 'hidden' }}
                scrollableTarget="scrollDivPlaylist"
                scrollThreshold={0.8}
              >
                {listMusicAlbum.length
                  ? renderListMusic(listMusicAlbum, 'listMusic')
                  : !listMusicAlbum.length &&
                    !hasMore && (
                      <Box className={classes.notItem}>
                        <Typography className={classes.titleItem}>
                          Chưa có bài hát nào được thêm
                        </Typography>
                        <Typography className={classes.itemText}>
                          Khi bạn tạo album và thêm video của bạn sẽ hiển thị
                          tại đây.
                        </Typography>
                      </Box>
                    )}
              </InfiniteScroll>

              {openPopper && (
                <MenuAction
                  openPopper={openPopper}
                  setOpenPopper={setOpenPopper}
                  anchorEl={anchorEl}
                  handleCloseMenu={handleCloseMenu}
                  listMenu={listMenu}
                />
              )}
            </>
          )}
        </Box>
      </Box>
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti.message}
        />
      )}

      {openDialogAdd && (
        <DialogAddMusic
          open={openDialogAdd}
          handleClose={() => {
            setOpenDialogAdd(false);
          }}
          action={handleSearchVideo}
          listMusic={listMusicUploadted}
          renderBody={renderListMusic}
          isLoadingMusic={isLoadingMusic}
          setIsLoadingMusic={setIsLoadingMusic}
          handleAddMusicToAlbum={handleAddMusicToAlbum}
          itemSelected={itemSelected}
          selectedRows={selectedRows}
          id={match?.params?.key}
          renderText={renderText}
        />
      )}

      {openDialogUpdate && (
        <CreateAlbum
          type="updateAlbum"
          valueTab="album"
          setOpenDialogCreate={setOpenDialogUpdate}
          openDialogCreate={openDialogUpdate}
          setListMusicAlbum={setListMusicAlbum}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          dataAlbum={itemSelected}
        />
      )}

      {openDialogDelete && <DialogConfirmAlbum />}
    </div>
  );
}
