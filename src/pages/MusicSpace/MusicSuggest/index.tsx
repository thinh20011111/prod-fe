import { Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import Carousel from 'src/components/Carousel';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import { getListMusic } from 'src/store/action/socialMusicAction';
import logoEmso from 'src/assets/images/LogoEmso.svg';
const useStyles = makeStyles((theme: Theme) => ({
  wrapImg: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    objectFit: 'cover',
    objectPosition: 'center'
  },
  wrapText: {
    fontSize: '15px !important',
    color: '#fff',
    fontWeight: '500 !important'
  },
  wrapBlockText: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 10,
    borderRadius: '0px 0px 10px 10px',
    zIndex: 2
  },
  wrapOverlay: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.15)',
    zIndex: 1,
    bottom: 0,
    left: 0,
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const MusicHot = () => {
  const classes = useStyles();
  const history = useHistory();
  const [newMusic, setNewMusic] = React.useState<any>(null);
  const [openPreview, setOpenPreview] = React.useState<any>(false);
  const [indexMedia, setIndexMedia] = React.useState(-1);
  const [listData, setListData] = React.useState([]);
  const [activeEmsoChart, setActiveEmsoChart] = React.useState(null);

  const musicData = useSelector((state: any) => state.musicReducer);
  const dispatch = useDispatch();

  const action = () => {
    history.push('/music_space');
  };

  React.useEffect(() => {
    setListData(musicData.listMusic);
  }, [JSON.stringify(musicData)]);

  const MusicItem = (item, index) => {
    return (
      <div
        onClick={() => {
          history.push(`/music_space/track/${item?.id}`);
          dispatch(
            getListMusic({
              data: listData?.slice(0, 6),
              index: index,
              playAudio: true
            })
          );
        }}
        style={{ width: '100%', height: '100%', position: 'relative' }}
      >
        <div className={classes.wrapOverlay}>
          <img
            src={item.banner?.preview_url || logoEmso}
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '4px'
            }}
          />
        </div>

        <div
          onClick={() => {
            setActiveEmsoChart(index);
          }}
          className={classes.wrapBlockText}
        >
          <Typography className={classes.wrapText}>{item?.name}</Typography>
        </div>
      </div>
    );
  };

  return listData.length >= 6 ? (
    <div>
      <Carousel
        iconTitle={<i className="fa-solid fa-music"></i>}
        title="Âm nhạc"
        component={MusicItem}
        data={listData?.slice(0, 6)}
        style={{ cursor: 'pointer' }}
        action={action}
      />

      {openPreview && newMusic && (
        <DialogPreviewMedia
          open={openPreview}
          setOpen={setOpenPreview}
          indexMedia={indexMedia}
          post={{
            media_attachments: newMusic.media_attachments
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={index => {}}
          postMedia={newMusic}
          setPostMedia={newMusic}
          listMoments={listData}
          typeMomentVideo={'suggestMoment'}
        />
      )}
    </div>
  ) : null;
};

export default MusicHot;
