import {
  Box,
  CardMedia,
  Dialog,
  DialogContent,
  Grid,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import * as React from 'react';
import { lineClamp, modalBackdrop } from 'src/constants/styles';
import WatchPlayer from '../VideoPlayer/WatchPlayer';
const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      root: {
        width: '100%',
        [theme.breakpoints.up('sm')]: {
          height: '80vh'
        },
        [theme.breakpoints.down('sm')]: {
          height: '50vh'
        }
      },
      wrapSlideShow: {
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '5px',
        borderRadius: '10px 0px 0px 10px',
        position: 'relative'
      },
      wrapContent: {
        display: 'flex',
        flexDirection: 'column',
        alignItem: 'center',
        padding: '10px',
        borderRadius: '0px 10px 10px 0px'
      },
      mainMedia: {
        width: '100%',
        height: '660px',
        borderRadius: '8px'
      },
      titleProduct: {
        fontSize: '17px !important',
        ...(lineClamp(2) as any)
      },
      secondaryMedia: {
        width: '90% !important',
        height: '90%',
        borderRadius: '8px',
        margin: '5px',
        '&:hover': {
          cursor: 'pointer',
          outline: '2px solid #F6732D',
          borderRadius: '8px'
        },
        '&:first-child': {
          margin: '5px 5px 5px 0px'
        }
      },
      secondaryMediaSelected: {
        width: '90% !important',
        height: '90%',
        borderRadius: '8px',
        margin: '5px',
        outline: '2px solid #F6732D',
        '&:hover': {
          cursor: 'pointer'
        },
        '&:first-child': {
          margin: '5px 5px 5px 0px'
        }
      },
      wrapListMedia: {
        width: '100%'
      },
      wrapIconRight: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '80px',
        position: 'absolute',
        background: 'rgba(0,0,0,.54)',
        right: '5px',
        // bottom: '32px',
        color: theme.palette.button.default.background,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapIconLeft: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '40px',
        height: '80px',
        background: 'rgba(0,0,0,.54)',
        position: 'absolute',
        left: '5px',
        // bottom: '32px',
        color: theme.palette.button.default.background,
        '&:hover': {
          cursor: 'pointer'
        }
      },
      wrapItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }),
  { index: 1 }
);

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  // '& .MuiDialogContent-root': {
  //   padding: theme.spacing(2)
  // },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    width: 1800
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

export default function ScrollDialog(props) {
  const { open, handleClose, productInfo, mediaSelected, listImage } = props;

  const [imageSelected, setImageSelected] = React.useState<any>(
    mediaSelected?.id
      ? listImage[listImage.findIndex(el => el.id === mediaSelected.id)]
      : listImage[0]
  );

  const classes = useStyles();
  const renderListMedia = (item: any, index) => {
    return (
      <Grid key={index} item xs={4} className={classes.wrapItem}>
        <Box sx={{ height: '100px', width: '100px' }}>
          <CardMedia
            key={item?.id}
            src={
              item?.attachment?.preview_url ||
              item?.image?.preview_url ||
              item?.image?.url
            }
            className={
              imageSelected?.id === item?.id
                ? classes.secondaryMediaSelected
                : classes.secondaryMedia
            }
            component="img"
            onClick={() => {
              setImageSelected(() => item);
            }}
          />
        </Box>
      </Grid>
    );
  };

  const handleActionSlide = type => {
    let index = listImage?.indexOf(imageSelected);
    if (type === 'left') {
      if (index === 0) {
        setImageSelected(() => listImage?.[listImage?.length - 1]);
      } else {
        setImageSelected(() => listImage?.[index - 1]);
      }
    } else {
      if (index === listImage?.length - 1) {
        setImageSelected(() => listImage?.[0]);
      } else {
        setImageSelected(() => listImage?.[index + 1]);
      }
    }
  };

  const handleKeyDown = React.useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        const rightOrLeft = event.key === 'ArrowLeft' ? 'left' : 'right';
        handleActionSlide(rightOrLeft);
      }
    },
    [handleActionSlide]
  );

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div>
      <BootstrapDialog
        open={open}
        onClose={handleClose}
        scroll={'paper'}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        BackdropProps={modalBackdrop}
        maxWidth="lg"
      >
        <DialogContent dividers>
          <Grid
            container
            justifyContent="center"
            alignItems="start"
            className={classes.root}
          >
            <Grid item md={8} xs={12} className={classes.wrapSlideShow}>
              {imageSelected?.attachment?.type === 'video' ? (
                <WatchPlayer
                  typeWatch={'watch-selected'}
                  video={imageSelected}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '8px'
                  }}
                  styleVideo={{ maxHeight: 'auto' }}
                />
              ) : (
                <CardMedia
                  component="img"
                  className={classes.mainMedia}
                  sx={{ objectFit: 'contain' }}
                  src={
                    imageSelected?.attachment?.url ??
                    imageSelected?.attachment?.preview_url ??
                    imageSelected?.image?.preview_url ??
                    imageSelected?.image?.url
                  }
                />
              )}

              <Box
                className={classes.wrapIconRight}
                onClick={() => handleActionSlide('right')}
              >
                <i
                  className="fa-solid fa-angle-right"
                  style={{ fontSize: '40px', color: '#fff' }}
                ></i>
              </Box>

              <Box
                className={classes.wrapIconLeft}
                onClick={() => handleActionSlide('left')}
              >
                <i
                  className="fa-solid fa-angle-left"
                  style={{ fontSize: '40px', color: '#fff' }}
                ></i>
              </Box>
            </Grid>
            <Grid container item md={4} xs={12} className={classes.wrapContent}>
              <Typography
                className={classes.titleProduct}
                sx={{ width: '100%' }}
              >
                {productInfo?.title}
              </Typography>
              <Grid container item className={classes.wrapListMedia}>
                {listImage?.map((item: any, index) => {
                  return renderListMedia(item, index);
                })}
              </Grid>
            </Grid>
          </Grid>
        </DialogContent>
      </BootstrapDialog>
    </div>
  );
}
