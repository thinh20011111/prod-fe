import {
  Box,
  Card,
  CardContent,
  CardHeader,
  Skeleton,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useRouteMatch } from 'react-router-dom';

import { getListPostTagApi } from 'src/apis/socialPost.api';

import { getListCategoriesReport } from 'src/apis/socialUser';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogReport from 'src/components/Dialog/DialogReport';
import offersBackground from 'src/assets/images/offers_background.png';
import produce from 'immer';
import SocialPost from 'src/components/SocialPost';

const _ = require('lodash');

const useStyles = makeStyles((theme: any) => ({
  root: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    flexDirection: 'column',
    marginBottom: 20
  },
  header: {
    backgroundColor: theme.palette.background.primary,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    boxShadow: '0px 1px 2px rgba(0,0,0,0.1)',
    zIndex: '10',
    height: 145
  },
  headerWrap: {
    width: '60%',
    [theme.breakpoints.down('xl')]: {
      width: '65%'
    }
    // display: 'flex',
    // alignItems: 'center',
    // justifyContent: 'center',
    // flexDirection: 'column'
  },
  textHashtag: {
    fontSize: '32px !important',

    fontWeight: '700 !important'
  },
  textChild: {
    fontSize: '17px !important',
    color: '#65676b'
  },
  content: {
    width: '45%',
    [theme.breakpoints.down('xl')]: {
      width: '50%'
    }
  }
}));

const PageHashtag = React.memo(props => {
  const classes = useStyles();
  const match: any = useRouteMatch();
  const [openDialogReport, setOpenDialogReport] = React.useState(false);
  const [hashTag, setHashTag] = React.useState<any>(null);
  const [listReportHashTag, setListReportHashTag] = React.useState<any>(null);
  const [listPost, setListPost] = React.useState<any>({
    data: [],
    meta: { total: 0 }
  });
  const [hasMore, setHasMore] = React.useState<any>(true);

  const getReportHashTag = async () => {
    let response = await getListCategoriesReport();
    if (response.status === 200) {
      setListReportHashTag(response.data);
    }
  };

  const report = [
    [
      {
        id: 'report',
        label: 'Đóng góp ý kiến hoặc báo cáo chủ đề',
        icon: 'fa-light fa-square-info',
        styleIcon: { fontSize: '20px' },
        action: () => {
          setOpenDialogReport(true);
        }
      }
    ]
  ];

  const getListPostTag = async (tag, params) => {
    let res = await getListPostTagApi(tag, params);
    if (res.status === 200) {
      if (res.data?.data?.length) {
        setListPost(prev =>
          produce(prev, draft => {
            draft.data.push(...res.data.data);
            draft.data = _.uniqBy(draft.data, 'id');
            draft.meta.total = res.data.meta.total;
          })
        );
      } else {
        setHasMore(false);
      }
    }
  };

  const funcLoad = () => {
    if (listPost.data.length) {
      let postLast = [...listPost.data].pop();
      let maxId = postLast?.id;

      getListPostTag(hashTag, {
        max_id: maxId,
        limit: 3
      });
    }
  };

  React.useEffect(() => {
    if (match.params && Object.keys(match.params).length) {
      setHashTag(match.params.tag);
      if (!listPost.length) {
        getListPostTag(match.params.tag, { limit: 3 });
      }
    }
  }, [match.params.tag]);

  return (
    <div className={classes.root}>
      <div className={classes.header}>
        <div className={classes.headerWrap}>
          <Typography className={classes.textHashtag}>#{hashTag}</Typography>
          <Typography className={classes.textChild}>
            Có {listPost.meta.total} bài viết về hashtag này
          </Typography>
        </div>
        {/*<div> //chưa có chức năng này
          <IconButtonOptions
            icon={
              <i
                style={{ fontSize: '16px', fontWeight: '500' }}
                className="fa-solid fa-ellipsis"
              ></i>
            }
            openPopup={true}
            options={report}
            action={() => {
              getReportHashTag();
            }}
          />
        </div> */}
      </div>

      <div className={classes.content}>
        {(listPost.data.length === 0 && hasMore === false ? true : false) && (
          <Typography
            style={{
              margin: 20,
              color: '#65676b',
              fontSize: 20,
              fontWeight: 700,
              textAlign: 'center'
            }}
          >
            Chưa có bài viết nào
          </Typography>
        )}

        <div>
          <InfiniteScroll
            dataLength={listPost.data.length}
            next={funcLoad}
            hasMore={hasMore}
            loader={
              listPost.data.length > 0 ? (
                <Card sx={{ width: '100%', marginTop: '15px' }}>
                  <CardHeader
                    avatar={
                      <Skeleton
                        animation="wave"
                        variant="circular"
                        width={40}
                        height={40}
                      />
                    }
                    title={
                      <Skeleton animation="wave" height={20} width="80%" />
                    }
                    subheader={
                      <Skeleton animation="wave" height={20} width="40%" />
                    }
                  />
                  <Skeleton
                    sx={{ height: '380px' }}
                    animation="wave"
                    variant="rectangular"
                  />
                  <CardContent>
                    <React.Fragment>
                      <Skeleton
                        animation="wave"
                        height={20}
                        style={{ marginBottom: 6 }}
                      />
                      <Skeleton animation="wave" height={20} width="80%" />
                    </React.Fragment>
                  </CardContent>
                </Card>
              ) : (
                ''
              )
            }
            endMessage={
              listPost.data.length ? (
                <Box
                  sx={{
                    backgroundColor: 'background.primary',
                    borderRadius: 10,
                    width: '100%',
                    padding: '10px',
                    margin: '20px 0px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                  }}
                >
                  <div style={{ marginRight: '20px' }}>
                    <Typography style={{ fontSize: 20 }}>
                      <b>Không còn dữ liệu cũ hơn</b>
                    </Typography>
                  </div>
                  <img
                    alt=""
                    src={offersBackground}
                    style={{ width: '50px' }}
                  ></img>
                </Box>
              ) : null
            }
            style={{ overflow: 'hidden' }}
            scrollThreshold={0.8}
          >
            {listPost.data.length
              ? listPost.data?.map((el: any) => (
                  // <FeedMoment
                  //   key={el.id}
                  //   moment={el}
                  //   type="page_hashtag"
                  // />
                  <SocialPost key={el.id} post={el} type={'page_hashtag'} />
                ))
              : null}
          </InfiniteScroll>
        </div>
      </div>
      {openDialogReport && (
        <DialogReport
          open={openDialogReport}
          handleClose={() => setOpenDialogReport(false)}
          title={'Báo cáo'}
          headerText={'Đóng góp ý kiến về chủ đề này'}
          headerSubText={
            'Ý kiến đóng góp của bạn sẽ giúp chúng tôi biết khi có điều gì đó không ổn.'
          }
          listCategoriesReport={listReportHashTag}
          typeReport="reportHashTag"
          tagId={listPost.meta.tag_id}
        />
      )}
    </div>
  );
});

export default PageHashtag;
