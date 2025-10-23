import React from 'react';
import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import TextInput from 'src/components/Input/SocialInput/InputText';
import { boxShadow } from 'src/constants/styles';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';

const useStyles = makeStyles((theme: any) => ({
  wrapGridItem: {
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: 10,
    ...boxShadow,
    position: 'relative'
  },
  wrapIcon: {
    width: 32,
    height: 32,
    backgroundColor: theme.palette.background.primary,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
      cursor: 'pointer'
    },
    position: 'absolute',
    top: 15,
    right: 15
  }
}));

type ImageItemProps = {
  item: any;
  index: number;
  files: any;
  setFiles: React.Dispatch<React.SetStateAction<any>> | any;
  setImageSelected: React.Dispatch<React.SetStateAction<any>> | any;
  albumSelected: any;
};

const ImageItem: React.FC<ImageItemProps> = props => {
  const { item, index, files, setFiles, setImageSelected, albumSelected } =
    props;
  const classes = useStyles();
  const [text, setText] = React.useState<any>('');

  const debounceDescription = function (text, index) {
    if (text.length < 1499 && text.trim().length < 1499) {
      setText(text);
      let newFile = files[index];

      Object.defineProperty(newFile, 'description', {
        value: text,
        writable: true
      });

      setFiles([...files.slice(0, index), newFile, ...files.slice(index + 1)]);
    }
  };

  const removeFiles = index => {
    if (!albumSelected || !files[index].id) {
      setFiles([...files.slice(0, index), ...files.slice(index + 1)]);
    } else {
      setFiles(prev => [...prev.slice(0, index), ...prev.slice(index + 1)]);
      setImageSelected(prev => [...prev, files[index].id]);
    }
  };

  React.useEffect(() => {
    if (item && item.description) {
      setText(item.description);
    } else {
      setText('');
    }
  }, [JSON.stringify(item)]);

  const theme = useTheme();

  return (
    <div className={classes.wrapGridItem} key={index}>
      {item?.path?.includes('mp4') ||
      item?.path?.includes('mov') ||
      ['video', 'gifv'].includes(item.type) ? (
        <video
          style={{
            backgroundColor: 'black',
            borderRadius: '10px 10px 0px 0px'
          }}
          width="100%"
          height="273"
          src={item.preview}
          controls
        />
      ) : (
        <div
          style={{
            backgroundImage: `url(${item.preview})`,
            height: 280,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '10px 10px 0px 0px'
          }}
        ></div>
      )}
      <div style={{ padding: '0px 5px' }}>
        <TextInput
          value={text}
          action={text => debounceDescription(text, index)}
          style={{
            margin: '10px 0',
            backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff'
          }}
          placeholder="Chú thích"
        />
      </div>
      {item?.status_media?.post_type === 'account_banner' ||
      item?.status_media?.post_type === 'account_avatar' ? null : (
        <div onClick={() => removeFiles(index)} className={classes.wrapIcon}>
          <CloseIcon />
        </div>
      )}
    </div>
  );
};

export default ImageItem;
