import React from 'react';import { makeStyles, createStyles } from '@mui/styles';
import { Theme, Typography, Button, Grid, Box, Skeleton } from '@mui/material';
import { boxShadow, buttonColor } from 'src/constants/styles';
import DialogPreviewMedia from 'src/components/Dialog/DialogPreviewMedia';

import { getPostMediaApi } from 'src/apis/socialPost.api';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px 15px 0px',
        borderRadius: '10px !important',
        padding: 10,
        ...boxShadow,
        border: '0px !important',
        backgroundColor:
          theme.palette.mode === 'dark' ? 'rgb(36, 37, 38)' : '#fff'
      },
      listRoot: { width: '100%' },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      listItem: {
        padding: '0 16px'
      },
      wrapImage: {
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        height: 120,
        display: 'inline-block',
        '&:hover': {
          cursor: 'pointer'
        }
      },
      textShowAllPhoto: {
        textTransform: 'none',
        fontSize: '17px',
        color: buttonColor.backgroundColor
      }
    }),
  { index: 1 }
);

function Index(props) {
  const classes = useStyles();
  const { itemData, action, isLoading } = props;
  const [open, setOpen] = React.useState(false);
  const [mediaSelected, setMediaSelected] = React.useState<any>(null);
  const [indexMedia, setIndexMedia] = React.useState(0);
  const [postMedia, setPostMedia] = React.useState<any>(null);

  let dataRender = itemData;

  const renderBorderRadius = index => {
    if (!index) {
      return '12px 0 0 0';
    } else {
      if (index === 2) {
        return '0 12px 0 0';
      } else if (index === 6) {
        return '0 0 0 12px';
      } else if (index === 8) {
        return '0 0 12px 0';
      }
    }
  };

  const getPostMediaDetail = async () => {
    let res = await getPostMediaApi(mediaSelected);

    if (res.status === 200) {
      setPostMedia(res.data);
    }
  };

  React.useEffect(() => {
    if (mediaSelected) {
      setOpen(true);

      getPostMediaDetail();
    }
  }, [mediaSelected]);
  return (
    <>
      <Box>
        {isLoading ? (
          <Box className={classes.cardRoot}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingBottom: '5px',
                alignItems: 'center'
              }}
            >
              <Skeleton
                variant="text"
                sx={{ width: '100px', height: '35px' }}
              />
              <Skeleton
                variant="text"
                sx={{ width: '130px', height: '30px' }}
              />
            </Box>
            <Grid container spacing={0.5}>
              {Array.from(new Array(9)).map((el: any, index) => (
                <Grid item xs={4} key={index}>
                  <Grid container>
                    <Skeleton
                      variant="rectangular"
                      sx={{
                        width: '100%',
                        height: '120px',
                        borderRadius: renderBorderRadius(index)
                      }}
                    />
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
        ) : dataRender?.length ? (
          <Box className={classes.cardRoot}>
            <Typography className={classes.typography} variant="h6">
              <b>Ảnh</b>
              <Button
                onClick={() => {
                  action && action();
                }}
                sx={{ float: 'right' }}
              >
                <Typography className={classes.textShowAllPhoto}>
                  Xem tất cả ảnh
                </Typography>
              </Button>
            </Typography>
            <Grid container spacing={0.5}>
              {dataRender?.map((el: any, index) => (
                <Grid
                  key={index}
                  onClick={() => {
                    setOpen(true);
                    setMediaSelected(el.id);
                    setIndexMedia(index);
                  }}
                  item
                  xs={4}
                >
                  <Grid container>
                    <div
                      className={classes.wrapImage}
                      style={{
                        borderRadius: renderBorderRadius(index),
                        backgroundImage: `url(${el.preview_url})`
                      }}
                    ></div>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Box>
        ) : null}

        {open && mediaSelected && (
          <DialogPreviewMedia
            open={open}
            setOpen={setOpen}
            indexMedia={indexMedia}
            post={{
              media_attachments: itemData
            }}
            setIndexMedia={setIndexMedia}
            setMediaSelected={setMediaSelected}
            postMedia={postMedia}
            setPostMedia={setPostMedia}
          />
        )}
      </Box>
    </>
  );
}

export default Index;
