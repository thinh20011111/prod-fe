import { Button, CardMedia, Theme, Typography } from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useDropzone } from 'react-dropzone';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        height: 280,
        borderRadius: 10,
        width: 310
      },
      rootCart: {
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        position: 'relative',
        backgroundColor: 'transparent',
        border: '1px solid #f1f2f1',
        borderRadius: 10
      },
      media: {
        maxWidth: '100%',
        height: 200,
        width: '100%',
        borderRadius: 10
      },
      textHelp: {
        color: '#65676b',
        fontSize: 11,
        fontFamily: 'inherit'
      },
      rootBtnEditBanner: {
        position: 'absolute',
        bottom: 10,
        right: 10
      },
      btnEditBanner: {
        backgroundColor: 'hsla(0,0%,100%,.8) !important',
        textTransform: 'none !important' as any,
        fontWeight: 'bold !important',
        '&:hover': {
          backgroundColor: 'hsla(0,0%,100%,.5) !important'
        }
      }
    }),
  { index: 1 }
);

export default function Index(props) {
  let { formik, pageUpdate, noteText, title, id } = props;
  const classes = useStyles();
  const [preview, setPreview] = React.useState<any>(null);

  const { getRootProps, getInputProps } = useDropzone({
    accept: 'image/jpeg,image/png',
    onDrop: async (acceptedFiles: any) => {
      setPreview(
        acceptedFiles.map(file =>
          Object.assign(file, {
            preview: URL.createObjectURL(file)
          })
        )
      );
      formik.setFieldValue(id, acceptedFiles[0]);
    }
  });

  const renderBackground = () => {
    return (
      <CardMedia
        className={classes.media}
        image={
          preview
            ? preview[0].preview
            : 'https://www.facebook.com/images/pages/page_creation/page-default-cover-photo-4x.png'
        }
      />
    );
  };

  const renderUpdateBackground = () => {
    return (
      <div className={classes.rootBtnEditBanner} {...getRootProps()}>
        <Button
          size="small"
          className={classes.btnEditBanner}
          sx={{ bottom: 10 }}
        >
          <i className="fas fa-camera-alt" style={{ marginRight: '5px' }}></i>
          <Typography style={{}}>Tải lên</Typography>
          <input {...getInputProps()} />
        </Button>
      </div>
    );
  };

  React.useEffect(() => {
    if (pageUpdate && Object.keys(pageUpdate).length) {
      setPreview([{ preview: pageUpdate.cover_image_url }]);
    }
  }, [JSON.stringify(pageUpdate)]);

  return (
    <div className={classes.root}>
      <Typography className={classes.textHelp} sx={{ fontSize: 13 }}>
        <b>{title}</b> · Không bắt buộc
      </Typography>
      <div
        className={classes.rootCart}
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        {renderBackground()}
        {renderUpdateBackground()}
      </div>
      <Typography className={classes.textHelp} sx={{ fontSize: 13 }}>
        {noteText}
      </Typography>
    </div>
  );
}
