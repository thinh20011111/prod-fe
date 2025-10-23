import { Box, Card, CardContent, IconButton, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import imageDefault from 'src/assets/images/group_cover.png';
import MenuOption from './MenuOption';
import { detailAlbum } from 'src/store/action/socialMusicAction';
import { limitText } from 'src/common/limitText';
const useStyles = makeStyles((theme: any) => ({
  card: {
    backgroundColor:
      theme.palette.mode === 'dark'
        ? '#181818 !important'
        : 'transparent !important',
    boxShadow: 'unset !important',
    margin: '0px 2px 10px 2px',
    backgroundImage: 'unset !important',
    '&:hover': {
      backgroundColor:
        theme.palette.mode === 'dark' ? '#282828 !important' : 'unset',
      '& #showAction': {
        opacity: 1
      }
    }
  },
  boxMedia: {
    position: 'relative',
    transition: 'transform 0.4s ease-in-out',
    '&:hover': {
      transform: 'scale(1.04)',
      cursor: 'pointer'
    }
  },
  rootContent: {
    padding: '10px 0px !important',
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  titleCustom: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',

    '&:hover': {
      cursor: 'pointer',
      color: '#9900EF'
    }
  },
  nameSinger: {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitLineClamp: 1,
    WebkitBoxOrient: 'vertical',
    wordBreak: 'break-word'
  },
  showIconAction: {
    opacity: 0
  },
  editAlbum: {
    position: 'absolute',
    top: '4px',
    right: '6px',
    backgroundColor: '#333',
    borderRadius: '50%',
    padding: '2px',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center'
  },
  boxStatus: {
    position: 'absolute',
    bottom: '6px',
    right: '10px',
    padding: '2px 10px',
    borderRadius: '10px',
    backgroundColor: '#000'
  }
}));

interface Props {
  items: any;
  type?: string;
  typeItem?: string;
  setNoti?: () => void;
  setOpenSnackbar?: () => void;
}

export default function MediaCard(props: Props) {
  const { items, type, setNoti, setOpenSnackbar, typeItem } = props;
  const classes = useStyles();
  const history = useHistory();
  const albumSelected = useSelector(
    (state: any) => state.musicReducer.detailAlbum
  );
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const dispatch = useDispatch();
  const open = Boolean(anchorEl);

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
  return (
    <>
      <Card
        className={classes.card}
        sx={{
          padding: '10px'
        }}
      >
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          className={classes.boxMedia}
          onClick={() => {
            history.push(`/music_space/album/${items.id}`);
          }}
        >
          <img
            src={items?.banner?.preview_url ?? items.img}
            alt="preview_image"
            style={{
              width: '100%',
              height: '180px',
              maxHeight: '200px',
              objectFit: 'cover',
              borderRadius: '4px'
            }}
            onError={(e: any) => (e.target.src = imageDefault)}
          />
          {(type !== 'home' &&
            items?.page_owner?.page_relationship?.role === 'admin') ||
          typeItem === 'uploadted' ? (
            <>
              <Box
                onClick={event => {
                  event.stopPropagation();
                  dispatch(detailAlbum(items));
                  history.push(
                    `/music_space/album/album_detail/${items.id}?type=${typeItem}`
                  );
                }}
                className={classes.editAlbum}
              >
                <IconButton size="small">
                  <i
                    className="fa-solid fa-pen"
                    style={{ color: '#fff', fontSize: '14px' }}
                  ></i>
                </IconButton>
              </Box>
              <Box className={classes.boxStatus}>
                <Typography
                  sx={{ fontSize: '8px', fontWeight: '500', color: '#fff' }}
                >
                  {renderText(items)}
                </Typography>
              </Box>
            </>
          ) : null}
        </Box>

        <CardContent className={classes.rootContent}>
          <Box>
            <Typography
              className={classes.titleCustom}
              sx={{
                fontSize: 16,
                fontWeight: 700
              }}
            >
              {limitText(items?.name?.trim(), 23)}
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: type === 'popular' ? 600 : 400,
                fontSize: type === 'popular' ? 16 : 13,
                WebkitLineClamp: type === 'popular' ? 2 : 1,
                padding: type === 'popular' ? '0px   10px' : '0px'
              }}
              className={classes.nameSinger}
            >
              {limitText(items?.description?.trim(), 27)}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {anchorEl && (
        <MenuOption
          setAnchorEl={setAnchorEl}
          anchorEl={anchorEl}
          open={open}
          type="Album"
          dataAlbum={albumSelected}
          setNoti={setNoti}
          setOpenSnackbar={setOpenSnackbar}
        />
      )}
    </>
  );
}
