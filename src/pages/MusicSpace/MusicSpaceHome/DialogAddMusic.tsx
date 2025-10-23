import SearchIcon from '@mui/icons-material/Search';
import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogTitle,
  InputAdornment,
  PaginationItem,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDebounce } from 'react-use';
import { getListMusicUploadtedHasTotal } from 'src/apis/SocialMusic.api';
import logoEmso from 'src/assets/images/LogoEmso.svg';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import SocialPagination from 'src/components/Pagination/SocialPagination';
import { buttonColor } from 'src/constants/styles';
import noData from 'src/assets/images/no-data.png';
import { durationToTime } from 'src/helpers/common';
const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    height: '100%',
    overflow: 'hidden auto'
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
  notItem: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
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
  open: boolean;
  handleClose: () => void;
  action: (item1) => void;
  listMusic: any;
  renderBody: (item1, item2) => void;
  isLoadingMusic: boolean;
  setIsLoadingMusic: (boolean) => void;
  handleAddMusicToAlbum: (item1, item2) => void;
  selectedRows: any;
  itemSelected: any;
  id: any;
  renderText: any;
}

export default function DialogAddMusic(props: Props) {
  const {
    open,
    handleClose,
    action,
    listMusic,
    renderBody,
    isLoadingMusic,
    setIsLoadingMusic,
    handleAddMusicToAlbum,
    itemSelected,
    selectedRows,
    id,
    renderText
  } = props;
  const classes = useStyles();
  const [loadingData, setLoadingData] = React.useState(false);
  const [selected, setSelected] = React.useState<any>([]);
  const [total, setTotal] = React.useState(0);
  const [data, setData] = React.useState<any>([]);
  const [filters, setFilters] = React.useState({
    page: 1,
    limit: 5,
    q: ''
  });

  const [valueKeyword, setValueKeyword] = React.useState('');
  useDebounce(
    () => {
      setFilters(prev => ({
        ...prev,
        page: 1,
        q: valueKeyword
      }));
    },
    500,
    [valueKeyword]
  );
  const fetchMusic = async () => {
    setLoadingData(true);
    try {
      const res = await getListMusicUploadtedHasTotal({
        ...filters,
        exclude_playlist_id: id,
        status: 'approved',
        q: filters.q || null
      });

      setData(() => res.data?.data);
      setTotal(() => res.data?.meta?.total || 0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingData(false);
    }
  };
  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelected(data);
      return;
    }
    setSelected([]);
  };

  const handleSelectItem = (e, item) => {
    if (e.target.checked) {
      setSelected(prev => [...prev, item]);
      return;
    }
    setSelected(prev => prev.filter(prevItem => prevItem.id !== item.id));
  };
  const handleChangeRowsPerPage = event => {
    setFilters(prev => ({
      ...prev,
      page: 1,
      limit: parseInt(event.target.value, 10)
    }));
  };
  const handleChangePage = (event, value) => {
    setFilters(prev => ({
      ...prev,
      page: parseInt(value)
    }));
  };
  const renderData = () => {
    return (
      <div>
        <TableContainer
          sx={{
            border: '1px solid #ccc'
          }}
        >
          <Table sx={{ minWidth: 650 }}>
            <TableHead
              sx={{
                background: '#f1f2f5'
              }}
            >
              <TableRow>
                <TableCell sx={{ width: '4%' }}>
                  <Checkbox
                    indeterminate={
                      selected.length > 0 && selected.length < data.length
                    }
                    checked={data.length > 0 && selected.length === data.length}
                    onChange={handleSelectAllClick}
                  />
                </TableCell>
                <TableCell sx={{ width: '30%' }}>Tên bài hát</TableCell>
                <TableCell align="left" sx={{ width: '11%' }}>
                  Trạng thái
                </TableCell>
                <TableCell align="left" sx={{ width: '11%' }}>
                  Thời lượng
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loadingData ? (
                Array.from(Array(filters.limit)).map((_, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ width: '4%' }}>
                      <Skeleton variant="rectangular" width={40} height={40} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="rectangular" />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
                    </TableCell>
                    <TableCell>
                      <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
                    </TableCell>
                  </TableRow>
                ))
              ) : data?.length > 0 ? (
                data?.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell sx={{ width: '4%' }}>
                      <Checkbox
                        checked={!!selected.find(item => item.id === row.id)}
                        onChange={e => handleSelectItem(e, row)}
                      />
                    </TableCell>
                    <TableCell sx={{ width: '30%' }}>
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
                    <TableCell align="left" sx={{ width: '11%' }}>
                      {renderText(row)}
                    </TableCell>
                    <TableCell align="left" sx={{ width: '11%' }}>
                      {durationToTime(row?.media?.meta?.original?.duration)}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3}>
                    <Box className={classes.notItem}>
                      <img src={noData} alt="noData" height={200} />
                    </Box>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <SocialPagination
            count={Math.ceil(total / filters.limit)}
            page={filters.page}
            rowsPerPage={filters.limit}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            onChange={handleChangePage}
            renderItem={item => <PaginationItem {...item} />}
          />
        </TableContainer>
      </div>
    );
  };

  React.useEffect(() => {
    fetchMusic();
    setSelected(() => []);
  }, [JSON.stringify(filters)]);
  return (
    <Dialog
      className={classes.dialogAddVideo}
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      id="dialogAddPlaylist"
    >
      <DialogTitle id="alert-dialog-title">
        Thêm bài hát từ thư viện của bạn
      </DialogTitle>

      <Box sx={{ padding: '0px 15px 15px 15px' }}>
        <Box sx={{ width: '100%' }}>
          <TextField
            id="outlined-basic"
            label="Tìm theo tên"
            variant="outlined"
            className={classes.search}
            value={valueKeyword}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
            fullWidth
            sx={{ marginBottom: '15px' }}
            onChange={e => {
              setValueKeyword(e.target.value);
            }}
          />
          {renderData()}
        </Box>
        <DialogActions sx={{ marginTop: '20px' }}>
          <ButtonInherit label="Huỷ" action={handleClose} />
          <ButtonInherit
            label="Thêm bài hát"
            action={() => {
              handleAddMusicToAlbum(id, selected);
              setIsLoadingMusic(true);
            }}
            style={{
              background: buttonColor.backgroundColor,
              color: '#fff'
            }}
            loading={isLoadingMusic}
            disabled={selected.length === 0}
          />
        </DialogActions>
      </Box>
    </Dialog>
  );
}
