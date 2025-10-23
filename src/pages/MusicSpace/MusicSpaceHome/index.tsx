import { Box } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouteMatch } from 'react-router-dom';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { PATHS } from 'src/constants/paths';
import { resetAlbumMusic } from 'src/store/action/socialMusicAction';
import DetailPlaylist from '../DetailPlaylist';
import MusicNewRelease from '../MusicComponent/MusicNewRelease';
import SearchDetail from '../SearchDetail';
import AddMusicToAlbum from './AddMusicToAlbum';
import DetailAlbum from './DetailAlbum';
import DetailArtist from './DetailArtist';
import Invite from './Invite';
import MusicSpaceArtist from './MusicSpaceArtist';
import MusicSpaceCenter from './MusicSpaceCenter';
import MusicSpaceChart from './MusicSpaceChart';
import MusicPlaySearch from './MusicSpaceList/MusicPlaySearch';
import MusicSpaceAlbum from './MusicSpaceList/MusicSpaceAlbum';
import MusicSpaceUploaded from './MusicSpaceUploaded';
import MyPlaylist from './MyPlaylist';
import MusicRank from '../MusicComponent/MusicRank';
import MusicAuthorList from './MusicAuthorList';
import { getDetailAlbumApi } from 'src/apis/SocialMusic.api';
import MusicNewChart from '../MusicComponent/MusicNewChart';

const useStyles = makeStyles((theme: any) =>
  createStyles({
    root: {
      width: '100%'
    },
    itemFlex: {
      display: 'flex',
      alignItems: 'center'
    },
    headerBox: {
      width: '100%',
      height: '70px',
      zIndex: 99
    },
    searchInput: {
      display: 'flex',
      alignItems: 'center',
      width: '55%',
      padding: '2px 10px',
      borderRadius: '20px',
      background: theme.palette.mode === 'dark' ? '#ccc' : '#EFEFEF'
    }
  })
);

const MusicSpaceHome = (props: any) => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const theme: any = useTheme();
  const dispatch = useDispatch();
  const albumSelected = useSelector(
    (state: any) => state.musicReducer.detailAlbum
  );
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};

  const showDataPlaylist = useSelector(
    (state: any) => state.musicReducer.dataDetailPlaylist
  );

  const renderListMusic = () => {
    switch (match.path) {
      case PATHS.MUSICSPACE_CHART:
        return (
          <MusicSpaceChart
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
      case PATHS.MUSICSPACE_ALBUM:
        return (
          <MusicSpaceAlbum
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );

      case PATHS.MUSICSPACE_MUSIC_AUTHOR_LIST:
        return (
          <MusicAuthorList
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );

      case PATHS.MUSICSPACE_ARTIST:
        return <MusicSpaceArtist />;
      case PATHS.MUSICSPACE_INVITE:
        return <Invite />;
      case PATHS.MUSICSPACE_MY_PLAYLIST:
        return (
          <MyPlaylist setNoti={setNoti} setOpenSnackbar={setOpenSnackbar} />
        );
      case PATHS.MUSICSPACE_DETAIL_PLAYLIST:
        return (
          <DetailPlaylist
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
            meInfo={meInfo}
          />
        );
      case PATHS.MUSICSPACE_TRACK:
        return (
          <DetailPlaylist
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
            meInfo={meInfo}
          />
        );
      case PATHS.MUSICSPACE_UPLOADED:
        return (
          <MusicSpaceUploaded
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
      case PATHS.MUSICSPACE_DETAIL_SEARCH:
        return (
          <SearchDetail setNoti={setNoti} setOpenSnackbar={setOpenSnackbar} />
        );
      case PATHS.MUSICSPACE_NEW_RELEASE_SONG:
        return (
          <MusicNewRelease
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
        case PATHS.MUSICSPACE_NEW_CHART:
          return (
            <MusicNewChart
              setNoti={setNoti}
              setOpenSnackbar={setOpenSnackbar}
            />
          );

      case PATHS.MUSICSPACE_NEW_RELEASE_ALBUM:
        return (
          <MusicNewRelease
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
      case PATHS.MUSICSPACE_SEARCH:
        return (
          <MusicPlaySearch
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
      case PATHS.MUSICSPACE_DETAIL:
        return <DetailArtist />;
      case PATHS.MUSICSPACE_DETAIL_ALBUM:
        return (
          <DetailAlbum setNoti={setNoti} setOpenSnackbar={setOpenSnackbar} />
        );

      case PATHS.MUSICSPACE_UPDATE_ALBUM:
        return (
          <AddMusicToAlbum
            handleClose={() => {
              dispatch(resetAlbumMusic());
            }}
            itemSelected={albumSelected}
          />
        );
      case PATHS.MUSICSPACE_RANK_SONG:
        return (
          <MusicRank setNoti={setNoti} setOpenSnackbar={setOpenSnackbar} />
        );

      default:
        return (
          <MusicSpaceCenter
            setNoti={setNoti}
            setOpenSnackbar={setOpenSnackbar}
          />
        );
    }
  };

  return (
    <Box
      className={classes.root}
      sx={{
        padding:
          match.path === PATHS.MUSICSPACE_DETAIL_ALBUM ||
          match.path === PATHS.MUSICSPACE_DETAIL ||
          match.path === PATHS.MUSICSPACE_UPDATE_ALBUM
            ? 'unset'
            : '25px 60px',
        maxWidth:
          match.path === PATHS.MUSICSPACE_DETAIL ||
          match.path === PATHS.MUSICSPACE_DETAIL_ALBUM ||
          match.path === PATHS.MUSICSPACE_UPDATE_ALBUM
            ? 'unset'
            : '1500px',
        height:
          showDataPlaylist[0]?.status !== 'approved' &&
          meInfo?.id !== showDataPlaylist[0]?.account?.id &&
          match.path === PATHS.MUSICSPACE_TRACK
            ? '100vh'
            : '100%',
        margin: '0px auto',
        background:
          match.path === PATHS.MUSICSPACE_INVITE
            ? null
            : theme.palette.mode === 'dark'
            ? null
            : '#ffffff'
      }}
    >
      {renderListMusic()}
      {openSnackbar && (
        <SnackbarNotification
          style={{ marginLeft: '30px', marginBottom: '70px', zIndex: '1001' }}
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </Box>
  );
};

export default MusicSpaceHome;
