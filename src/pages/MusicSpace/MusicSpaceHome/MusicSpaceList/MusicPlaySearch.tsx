import { DeleteOutlined } from '@mui/icons-material';
import {
  Box,
  CircularProgress,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  useMediaQuery
} from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import _, { isEmpty } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { getCategoriesMusic, searchMusicApi } from 'src/apis/SocialMusic.api';
import {
  addUserSearchHistory,
  deleteUserSearchHistory,
  userSearchHistory
} from 'src/apis/socialSearch.api';
import CardMusic from '../../MusicComponent/CardMusic';
import MenuOption from '../../MusicComponent/MenuOption';
const useStyles = makeStyles((theme: any) => ({
  search: {
    // border:
    //   theme.palette.mode === 'dark'
    //     ? '1px solid transparent'
    //     : '1px solid #242424',
    background: theme.palette.mode === 'dark' ? '#373637' : '#fff',

    height: '40px',
    margin: '20px 0px ',
    '& .MuiListItemButton-root': {
      padding: '4px 16px',
      '&:hover': { borderRadius: '4px' }
    }
  },
  searchInput: {
    height: '100%',
    padding: '4px 0px',
    '&:focus': {
      outline: 'none'
    }
  },
  inputSearch: {
    borderRadius: '40px !important',
    '&:hover': {
      cursor: 'text'
    }
  },
  boxResult: {
    overflow: 'hidden',
    borderRadius: '8px',
    width: '100%',
    height: '210px',
    position: 'relative',
    cursor: 'pointer'
  },
  nameSinger: {
    textTransform: 'capitalize',
    color: '#fff',
    padding: '10px 10px 0px 10px',
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical'
  },
  imageSinger: {
    transform: 'rotate(25deg) translate(18%,-2%)',
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    position: 'absolute',
    right: 0,
    bottom: 0
  },
  searchIcon: {
    marginRight: 10
  },
  cssOutlinedInput: {
    '&$cssFocused $notchedOutline': {
      borderColor: `transparent !important`
    },
    borderRadius: '40px !important',
    width: '100%'
  },
  notchedOutline: {
    border: 'none !important',
    borderRadius: '40px'
  },
  multilineColor: {
    fontSize: 13
  },
  scrollContainer: {
    overflowY: 'auto',

    /* Custom styles for scrollbar */
    scrollbarWidth: 'thin', // 'thin', 'auto', or 'none'
    scrollbarColor: '#999 #eee', // 'auto' or 'dark'/'light'
    '&::-webkit-scrollbar': {
      width: '8px'
    },
    '&::-webkit-scrollbar-track': {
      backgroundColor: 'transparent'
    },
    '&::-webkit-scrollbar-thumb': {
      borderRadius: '10px',
      backgroundColor: theme.palette.mode === 'dark' ? '#2A2A2A' : '#CED0D4'
    }
  },
  listButton: {
    '& .MuiListItemButton-root': {
      padding: '0px !important',
      '&:hover': { borderRadius: '4px' }
    }
  }
}));

export default function MusicPlaySearch(props) {
  const { setNoti, setOpenSnackbar } = props;
  const theme: any = useTheme();
  const matches = useMediaQuery('(max-width:700px)');
  const classes = useStyles();
  const [listCategory, setListCategory] = useState<any>([]);
  const [searchMusicResult, setSearchMusicResult] = useState<any>([]);
  const [searchAlbumResult, setSearchAlbumResult] = useState<any>([]);
  const [showResult, setShowResult] = useState<any>(false);
  const [listSearchHistory, setListSearchHistory] = React.useState<any>([]);
  const [keywordSearch, setKeywordSearch] = React.useState<any>('');
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [dataMusic, setDataMusic] = React.useState<null>(null);
  const [idMusic, setIdMusic] = React.useState<any>(null);
  const [isHasNoResult, setIsHasNoResult] = React.useState<boolean>(false);

  const open = Boolean(anchorEl);

  const [isLoadingResultSearch, setIsLoadingResultSearch] =
    useState<boolean>(false);
  const history = useHistory();
  const getCategoriesMusicSpace = async () => {
    try {
      let res = await getCategoriesMusic();
      if (res.status === 200) {
        setListCategory(res.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCategoriesMusicSpace();
  }, []);

  const fetchSearchHistory = async () => {
    try {
      setIsLoadingHistory(true);
      let response = await userSearchHistory({
        entity_type: 'Music',
        limit: 5
      });
      if (response.status === 200) {
        setIsLoadingHistory(false);
        setListSearchHistory(response.data);
      }
    } catch (error) {
      setIsLoadingHistory(false);
    }
  };

  React.useEffect(() => {
    fetchSearchHistory();
  }, []);

  const postSearchHistory = async (text: any = null) => {
    let response = await addUserSearchHistory({
      entity_id: null,
      entity_type: 'Music',
      keyword: text
    });
    if (response.status === 200) {
      // setLoading(false);
    }
  };

  const handleDeleteHistory = async (id: number) => {
    let response = await deleteUserSearchHistory(id);
    if (response.status === 200) fetchSearchHistory();
  };

  const debouncedHandleChangeKeywordSearch = React.useCallback(
    _.debounce(async value => {
      try {
        if (value) {
          setIsLoadingResultSearch(true);
          let res = await searchMusicApi(value);
          if (res.status === 200) {
            setSearchAlbumResult(res.data.playlists);
            setIsLoadingResultSearch(false);
            setSearchMusicResult(res.data.musics);
            setIsHasNoResult(
              !res.data.playlists.length && !res.data.musics.length
            );
            setShowResult(true);
          }
        }
      } catch (error) {
        setIsLoadingResultSearch(false);
        console.log(error);
      }
    }, 600),
    []
  );

  React.useEffect(() => {
    if (keywordSearch !== '') {
      debouncedHandleChangeKeywordSearch(keywordSearch);
    } else {
      if (listSearchHistory.length === 0) {
        setShowResult(false);
      }
      setSearchAlbumResult([]);
      setSearchMusicResult([]);
    }
  }, [keywordSearch]);

  return (
    <Box
      sx={{ marginBottom: '120px' }}
      onClick={() => {
        setShowResult(false);
      }}
    >
      <Box
        sx={{ position: 'relative', width: matches ? '100%' : '380px' }}
        onClick={e => {
          e.stopPropagation();
          setShowResult(listSearchHistory.length > 0);
        }}
      >
        <Box
          className={classes.search}
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            borderRadius:
              showResult &&
              (listSearchHistory.length > 0 ||
                searchMusicResult.length > 0 ||
                searchAlbumResult.length > 0)
                ? '20px 20px 0 0'
                : '30px',
            boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px'
          }}
        >
          <i
            className="fa-regular fa-magnifying-glass"
            style={{ padding: '0px 10px 0px 15px' }}
          ></i>
          <input
            type="search"
            name=""
            id=""
            value={keywordSearch}
            placeholder="Tìm bài hát, album ..."
            className={classes.searchInput}
            onChange={e => {
              setKeywordSearch(e.target.value);
            }}
            onFocus={() => {
              setShowResult(listSearchHistory.length > 0);
            }}
            // onBlur={() => {
            //   setShowResult(false);
            // }}
            style={{
              background: theme.palette.mode === 'dark' ? '#373637' : '#fff',
              fontSize: '14px',
              color: theme.palette.mode === 'dark' ? '#fff' : '#000000',
              width: 'calc( 100% - 60px) '
            }}
          />
        </Box>
        {showResult &&
        (!isEmpty(keywordSearch) || listSearchHistory.length > 0) ? (
          <Box
            sx={{
              position: 'absolute',
              width: matches ? '100%' : '380px',
              height: 'auto',
              maxHeight: '500px',
              zIndex: 5,
              margin: '0px',
              top: 39,
              borderRadius: '0 0 20px 20px',
              padding: '13px 10px',
              boxShadow: 'rgba(100, 100, 111, 0.2) 0px 3px 3px 0px'
            }}
            className={`${classes.search} ${classes.scrollContainer}`}
          >
            {isHasNoResult && (
              <Typography
                sx={{
                  fontSize: 15,
                  fontWeight: 400,
                  color: '#8a8d91',
                  textAlign: 'center',
                  margin: '5px 0px'
                }}
              >
                Không có kết quả tìm kiếm
              </Typography>
            )}
            {isLoadingHistory ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  width: '100%'
                }}
              >
                <CircularProgress sx={{ color: '#b4b4b4' }} size="25px" />
              </Box>
            ) : (
              listSearchHistory.length > 0 && (
                <Box>
                  <Divider />
                  <List
                    className={classes.scrollContainer}
                    sx={{ marginRight: '5px' }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        fontSize: '14px',
                        fontWeight: 'bold',
                        padding: '0px 16px 8px'
                      }}
                    >
                      Tìm kiếm gần đây
                    </Typography>
                    {listSearchHistory.map((el: any, index: any) => {
                      return (
                        <ListItem disablePadding key={index}>
                          <ListItemButton
                            sx={{
                              '& .MuiTypography-root': {
                                fontSize: '14px'
                              }
                            }}
                          >
                            <ListItemText
                              primary={el.keyword}
                              onClick={() => {
                                setKeywordSearch(el.keyword);
                              }}
                            />
                            <DeleteOutlined
                              sx={{ fontSize: 20 }}
                              onClick={() => handleDeleteHistory(el.id)}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              )
            )}
            {isLoadingResultSearch ? (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  width: '100%'
                }}
              >
                <CircularProgress sx={{ color: '#b4b4b4' }} size="25px" />
              </Box>
            ) : searchAlbumResult.length > 0 || searchMusicResult.length > 0 ? (
              <Box>
                <Divider />
                <List sx={{ marginRight: '5px' }}>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      padding: '0px 10px 8px'
                    }}
                  >
                    Gợi ý kết quả
                  </Typography>
                  {searchMusicResult.length > 0 &&
                    searchMusicResult.map((el: any, index: any) => {
                      return (
                        <ListItem
                          disablePadding
                          key={index}
                          className={classes.listButton}
                        >
                          <ListItemButton
                            sx={{
                              '& .MuiTypography-root': {
                                fontSize: '14px',
                                padding: '0px !important'
                              }
                            }}
                          >
                            <CardMusic
                              el={el}
                              index={index}
                              arr={searchMusicResult}
                              type="searchMusic"
                              postSearchHistory={postSearchHistory}
                              setAnchorEl={setAnchorEl}
                              anchorEl={anchorEl}
                              open={Boolean(anchorEl) && el.id === idMusic}
                              setDataMusic={setDataMusic}
                              setIdMusic={setIdMusic}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  {searchAlbumResult.length > 0 &&
                    searchAlbumResult.map((el: any, index: any) => {
                      return (
                        <ListItem
                          disablePadding
                          key={index}
                          className={classes.listButton}
                        >
                          <ListItemButton
                            sx={{
                              '& .MuiTypography-root': {
                                fontSize: '14px'
                              }
                            }}
                          >
                            <CardMusic
                              setAnchorEl={setAnchorEl}
                              // anchorEl={anchorEl}
                              open={open}
                              el={el}
                              index={index}
                              arr={searchAlbumResult}
                              type="searchPlaylist"
                              postSearchHistory={postSearchHistory}
                              setDataMusic={setDataMusic}
                              setIdMusic={setIdMusic}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                </List>
              </Box>
            ) : null}
          </Box>
        ) : null}
      </Box>

      <Typography
        variant="h6"
        gutterBottom
        sx={{
          color: theme.palette.mode === 'dark' ? '#fff' : '#000000',
          marginBottom: '15px'
        }}
      >
        Duyệt Tìm Tất Cả
      </Typography>
      <Grid container columns={24} spacing={4}>
        {listCategory.map((el: any, index: any) => {
          return (
            <Grid item xs={12} sm={8} md={8} lg={6} xl={4.8} key={index}>
              <Box
                className={classes.boxResult}
                sx={{
                  backgroundColor: el.color
                }}
                onClick={() => {
                  history.push(`/music_space/search_music/${el.id}`);
                }}
              >
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  className={classes.nameSinger}
                  sx={{
                    lineHeight: 1.5,
                    fontWeight: 'bold',
                    fontSize: '1.5rem'
                  }}
                >
                  {el.text}
                </Typography>
                <Box>
                  <img
                    src={el.avatar_url}
                    alt=""
                    className={classes.imageSinger}
                  />
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
      {open && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type="home"
          dataMusic={dataMusic}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
          idMusic={idMusic}
        />
      )}
    </Box>
  );
}
