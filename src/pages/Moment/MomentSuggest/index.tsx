import { Theme, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';

import Carousel from 'src/components/Carousel';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';

import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { getListMomentApi } from 'src/apis/socialPost.api';
import { shortenLargeNumber } from 'src/common/number';
import { saveMomentSuggest } from 'src/store/action/saveCacheAction';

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

const MomentHot = () => {
  const classes = useStyles();
  const history = useHistory();
  const [postMoment, setPostMoment] = React.useState<any>(null);
  const [openPreview, setOpenPreview] = React.useState<any>(false);
  const [indexMedia, setIndexMedia] = React.useState(-1);
  const [listData, setListData] = React.useState([]);
  const momentSuggest =
    useSelector((state: any) => {
      return state.saveCacheReducer.momentSuggest;
    }) || null;
  const dispatch = useDispatch();

  const action = () => {
    history.push('/moment');
  };

  const fetchDataMoment = async () => {
    let response = await getListMomentApi({
      limit: 20
    });
    if (response.status === 200) {
      setListData(response.data);
      dispatch(saveMomentSuggest(response.data));
    }
  };

  React.useEffect(() => {
    if (!!momentSuggest) {
      setListData(momentSuggest);
    } else {
      fetchDataMoment();
    }
  }, [JSON.stringify(momentSuggest)]);

  React.useEffect(() => {
    if (listData.length && postMoment?.id) {
      let indexPost = listData?.findIndex((el: any) => el.id === postMoment.id);
      setIndexMedia(indexPost);
    }
  }, [JSON.stringify(listData), postMoment?.id]);

  // Xử lý cache khi 1 thông tin trong 1 bài moment thay đổi
  // Ví dụ thay đổi số lượng react trong 1 bài moment
  React.useEffect(() => {
    if (momentSuggest && postMoment) {
      const id_change = momentSuggest?.findIndex(
        el => el.id === postMoment?.id
      );

      if (id_change !== -1) {
        momentSuggest[id_change] = postMoment;
        const new_data = [...momentSuggest];
        dispatch(saveMomentSuggest(new_data));
      }
    }
  }, [postMoment]);

  React.useEffect(() => {
    if (indexMedia + 1 > listData.length || indexMedia <= -1) {
      return;
    }
    if (indexMedia - 1 >= 0) {
      setPostMoment(listData[indexMedia]);
    }
    if (indexMedia === 0) {
      setPostMoment(listData[0]);
    }
  }, [indexMedia]);
  const VideoItem = (item, index) => {
    return (
      <div
        onClick={() => {
          setPostMoment(item);
          setOpenPreview(true);
        }}
        style={{ width: '100%', height: '100%', position: 'relative' }}
      >
        <img
          className={classes.wrapImg}
          alt=""
          src={
            item.media_attachments[0]?.show_url ??
            item.media_attachments[0]?.preview_url
          }
        />
        <div className={classes.wrapOverlay}></div>

        <div
          onClick={() => {
            postMoment?.id !== item.id && setPostMoment(item);
            postMoment?.id !== item.id && setOpenPreview(true);
          }}
          className={classes.wrapBlockText}
        >
          <Typography className={classes.wrapText}>
            {item?.page?.title ? item?.page?.title : item.account.display_name}
          </Typography>
          <Typography className={classes.wrapText}>
            <i className="fa-solid fa-play"></i> &nbsp;
            {shortenLargeNumber(item.view_3s)}
          </Typography>
        </div>
      </div>
    );
  };

  return listData.length >= 6 ? (
    <div>
      <Carousel
        iconTitle={<i className="fa-solid fa-clapperboard-play fa-xl"></i>}
        title="Khoảnh khắc"
        component={VideoItem}
        data={listData?.slice(0, 6)}
        style={{ cursor: 'pointer' }}
        action={action}
      />

      {openPreview && postMoment && (
        <DialogPreviewMedia
          open={openPreview}
          setOpen={setOpenPreview}
          indexMedia={indexMedia}
          post={{
            media_attachments: postMoment.media_attachments
          }}
          setIndexMedia={setIndexMedia}
          setMediaSelected={index => {}}
          postMedia={postMoment}
          setPostMedia={setPostMoment}
          listMoments={listData}
          typeMomentVideo={'suggestMoment'}
        />
      )}
    </div>
  ) : null;
};

export default MomentHot;
