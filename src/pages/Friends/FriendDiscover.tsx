import React from 'react';
import Carousel from 'src/components/Carousel';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';

import { useHistory } from 'react-router-dom';
import { getFriendDiscover } from 'src/apis/socialUser';

import FriendDiscoverItem from './FriendDiscoverItem';
import { useDispatch, useSelector } from 'react-redux';
import { saveFriendSuggest } from 'src/store/action/saveCacheAction';
import { Box, Skeleton } from '@mui/material';

const MomentHot = () => {
  const history = useHistory();
  const [postMoment, setPostMoment] = React.useState<any>(null);
  const [openPreview, setOpenPreview] = React.useState<any>(false);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [numberItem, setNumberItem] = React.useState<any>(0);
  const [listData, setListData] = React.useState([]);
  const dispatch = useDispatch();
  const friendSuggest = useSelector((state: any) => {
    return state.saveCacheReducer.friendSuggest;
  });

  const action = () => {
    history.push('/friends/suggestions');
  };

  const fetchDataMoment = async () => {
    let response = await getFriendDiscover({
      limit: 25
    });
    if (response.status === 200) {
      const listFriend = response.data
        ?.filter(
          (el: any) =>
            el.avatar_media &&
            el.relationships.friendship_status !== 'INCOMING_REQUEST'
        )
        ?.slice(0, 6);
      setListData(listFriend);
      dispatch(saveFriendSuggest(listFriend));
    }
  };

  React.useEffect(() => {
    if (!!friendSuggest) {
      setListData(friendSuggest);
    } else {
      fetchDataMoment();
    }
  }, [JSON.stringify(friendSuggest)]);

  React.useEffect(() => {
    function handleResize() {
      if (window.innerWidth < 400) {
        setNumberItem(1);
      } else if (window.innerWidth > 400 && window.innerWidth < 900) {
        setNumberItem(2);
      } else if (window.innerWidth > 900 && window.innerWidth < 1200) {
        setNumberItem(4);
      } else if (window.innerWidth > 1200) {
        setNumberItem(6);
      }
    }
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const FriendItem = (item, index) => {
    return <FriendDiscoverItem item={item} index={index} />;
  };

  const renderLoader = () => (
    <Box>
      <Skeleton variant="rectangular" width={'100%'} height={'300px'} />
      <Skeleton />
      <Skeleton />
    </Box>
  );

  return listData.length >= 6 ? (
    <div>
      <Carousel
        iconTitle={<i className="fa-solid fa-user-group fa-xl"></i>}
        title="Bạn bè bạn có thể biết, hãy kết bạn và làm quen"
        elOfPage={numberItem}
        component={listData.length ? FriendItem : renderLoader}
        data={
          listData?.length ? listData : Array.from(Array(numberItem).keys())
        }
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
        />
      )}
    </div>
  ) : null;
};

export default MomentHot;
