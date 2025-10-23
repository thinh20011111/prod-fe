import React, { useEffect } from 'react';
import { Typography, Theme, Box, Skeleton } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { boxShadow } from 'src/constants/styles';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import SocialPostAction from 'src/components/SocialPost/SocialPostAction';
import { getPopularPage } from 'src/apis/socialPages.api';
import { getPostDetailApi } from 'src/apis/socialPost.api';
import { useHistory } from 'react-router-dom';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';
import { calculateWidthHeight } from 'src/helpers/common';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 10,
    minWidth: '436px'
  },
  wrapContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: '10px',
    padding: '10px 10px 0px 10px'
  },
  wrapHeader: {
    borderRadius: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '93%',
    [theme.breakpoints.down('xl')]: {
      width: '95%'
    },
    marginTop: 20,
    ...boxShadow
  },
  wrapVideo: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    background: '#000'
  },
  title: {
    width: '100%',
    display: 'block'
  },
  typography: {
    padding: '10px',
    marginBottom: 0,
    fontWeight: 'bold'
  },
  buttonAction: {
    width: '100%'
  },
  description: {
    width: '100%',
    padding: '12px 16px'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  }
}));

interface Props {
  idPage?: String | any;
  type?: String;
  typeAction?: String;
}

const PageMostPopularVideo = (props: Props) => {
  const { idPage, type, typeAction } = props;
  const [popularData, setPopularData] = React.useState<any>({});
  const [postData, setPostData] = React.useState<any>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const history = useHistory();
  const id = popularData?.status_id;
  const [open, setOpen] = React.useState(false);
  async function getDetailPost(id) {
    let response = await getPostDetailApi(id);
    if (response.status === 200) {
      setIsLoading(false);
      setPostData(response.data);
    }
  }
  useEffect(() => {
    setPostData([]);
    if (id) {
      getDetailPost(id);
    }
  }, [id]);

  async function getPopularInfo() {
    let response = await getPopularPage(idPage);
    if (response.status === 200) {
      setIsLoading(false);
      setPopularData(response.data);
    }
  }
  useEffect(() => {
    setPopularData([]);
    if (idPage) {
      getPopularInfo();
    }
  }, [idPage]);

  const classes = useStyles();
  return (
    <Box className={classes.root}>
      {isLoading ? (
        <Box
          className={classes.wrapHeader}
          sx={{
            ...boxShadow,
            flexDirection: 'column',
            backgroundColor: 'background.primary'
          }}
        >
          <Box className={classes.title} sx={{ padding: '8px' }}>
            <Skeleton
              variant="text"
              sx={{
                width: '100px',
                height: '35px'
              }}
            />
          </Box>
          <Skeleton
            variant="rectangular"
            sx={{
              width: '100%',
              height: '300px',
              marginBottom: '20px'
            }}
          />
        </Box>
      ) : (
        Object.keys(popularData)?.length > 0 && (
          <Box
            className={classes.wrapHeader}
            sx={{
              ...boxShadow,
              flexDirection: 'column',
              backgroundColor: 'background.primary'
            }}
          >
            <div className={classes.title}>
              <Typography
                className={classes.typography}
                style={{ fontSize: 22 }}
              >
                <b>Phổ biến nhất</b>
              </Typography>
            </div>
            <Box className={classes.wrapVideo}>
              <div
                style={{
                  width: calculateWidthHeight(popularData?.meta?.small?.aspect)
                    .width,
                  height: calculateWidthHeight(popularData?.meta?.small?.aspect)
                    .height
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%'
                  }}
                >
                  <WatchPlayer
                    type={type}
                    videoPost={postData}
                    video={popularData}
                    typePage="preview-watch"
                    checkOpenDialog={false}
                    autoPlay={true}
                  />
                </div>
              </div>
            </Box>
            <div className={classes.description}>
              <Typography
                className={classes.lineClamp}
                variant="body1"
                onClick={() => {
                  if (postData?.post_type === 'default') {
                    setOpen(true);
                    history.push(
                      `?mediaId=${postData.media_attachments[0].id}`
                    );
                  } else {
                    history.push(`?v=${postData.media_attachments?.[0]?.id}`, {
                      prevPath: history.location.pathname
                    });
                  }
                }}
                sx={{
                  fontSize: '14px',
                  fontWeight: '600',
                  '&:hover': {
                    textDecoration: 'underline',
                    cursor: 'pointer'
                  }
                }}
              >
                {popularData?.description}
              </Typography>
              <Typography
                className={classes.lineClamp}
                variant="body2"
                sx={{
                  fontSize: '12px'
                }}
              >
                {popularData?.description}
              </Typography>
            </div>
            <div className={classes.buttonAction}>
              <SocialPostAction
                key={`${postData?.id}-socialAction`}
                type={type}
                post={postData}
                setPostData={setPostData}
                typeAction={typeAction}
              />
            </div>
          </Box>
        )
      )}
      {open && (
        <DialogPreviewMedia
          open={open}
          setOpen={setOpen}
          postMedia={postData}
        />
      )}
    </Box>
  );
};

export default PageMostPopularVideo;
