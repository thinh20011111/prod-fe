import React from 'react';import { Grid, Typography, Box, useTheme } from '@mui/material';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import TextInput from 'src/components/Input/SocialInput/InputText';

import { boxShadow } from 'src/constants/styles';
import { useDrop, useDrag } from 'react-dnd';

import DialogEditDetail from './DialogEditImageVideo';

const GridItem = props => {
  const {
    item,
    classes,
    files,
    setFiles,
    moveCard,
    index,
    setOpenCropAndRotation,
    handleClose,
    setIndexEditImage
  } = props;

  const [openEdit, setOpenEdit] = React.useState(false);
  const [text, setText] = React.useState<any>('');
  const theme = useTheme();

  let idMedia = item.idMedia;
  const debounceDescription = function (text) {
    setText(text);
    let indexMedia = files.findIndex((el: any) => el.id === item.id);
    let newFile = files[indexMedia];
    Object.defineProperty(newFile, 'description', {
      value: text,
      writable: true
    });

    setFiles((prev: any) => [
      ...prev.slice(0, index),
      newFile,
      ...prev.slice(index + 1)
    ]);
  };

  const ref: any = React.useRef(null);
  const [{ handlerId }, drop] = useDrop({
    accept: 'card',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId()
      };
    },
    hover(item: any, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.idMedia;
      const hoverIndex = index;
      if (dragIndex === hoverIndex) {
        return;
      }
      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset: any = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }
      moveCard(dragIndex, hoverIndex);
      setFiles(prev =>
        prev.map((file, index) =>
          Object.assign(file, {
            position: index + 1
          })
        )
      );
      item.index = hoverIndex;
    }
  });
  const [{ isDragging }, drag] = useDrag({
    type: 'card',
    item: () => {
      return { idMedia, index };
    },
    collect: monitor => ({
      isDragging: monitor.isDragging()
    })
  });
  const opacity = isDragging ? 0 : 1;
  const zIndex = isDragging ? 2 : 1;
  drag(drop(ref));

  const editImage = (image, done) => {};

  const handleClickEditImage = (file, index) => {
    setIndexEditImage(index);
    handleClose();
    setOpenCropAndRotation(true);
    // if (
    //   files[index].path?.includes('mp4') ||
    //   files[index].path?.includes('mov')
    // ) {
    //   // setOpenEdit(true);
    // } else {
    //   editImage(files[index], output => {
    //     const updatedFiles = [...files];
    //     updatedFiles[index] = output;
    //     if (files[index].preview) URL.revokeObjectURL(files[index].preview);
    //     Object.assign(output, {
    //       preview: URL.createObjectURL(output)
    //     });
    //     setFiles(updatedFiles);
    //   });
    // }
  };

  const renderSize = () => {
    if (files.length <= 2) {
      return 12;
    } else if (files.length >= 3 && files.length <= 4) {
      return 6;
    } else {
      return 4;
    }
  };

  const removeFiles = () => {
    setFiles((prev: any) => [
      ...prev.slice(0, index),
      ...prev.slice(index + 1)
    ]);
  };

  React.useEffect(() => {
    if (Object.keys(item).length && item?.description) {
      setText(item.description);
    }
  }, [item?.description]);

  return (
    <>
      <Grid
        ref={ref}
        style={{
          padding: 3,
          ...boxShadow,
          border: '0px !important',
          borderTop: '0px',
          borderBottom: '0px',
          zIndex,
          opacity,
          position: 'relative',
          height: 363
        }}
        item
        xs={renderSize()}
        data-handler-id={handlerId}
      >
        <div className={classes.wrapAction}>
          <div className={classes.buttonArea}>
            <div>
              {files[index]?.path?.includes('mp4') ||
              files[index]?.path?.includes('mov') ? null : (
                <ButtonInherit
                  style={{
                    backgroundColor:
                      theme.palette.mode === 'dark' ? '#4b4b4b' : '#e4e6eb'
                  }}
                  action={() => handleClickEditImage(item, index)}
                  label={
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        color: 'background.primary'
                      }}
                    >
                      <Typography
                        sx={{ color: 'text.primary', fontWeight: 500 }}
                      >
                        <i className="fas fa-pen fa-sm"></i> &nbsp; Chỉnh sửa
                      </Typography>
                    </Box>
                  }
                  color="#fff"
                />
              )}
            </div>
            <div className={classes.iconClose} onClick={() => removeFiles()}>
              <i className="far fa-times"></i>
            </div>
          </div>

          {item?.path?.includes('mp4') || item?.path?.includes('mov') ? (
            <video
              style={{
                backgroundColor: 'black',
                borderRadius: '10px 10px 0px 0px'
              }}
              width="100%"
              height="280"
              src={item.preview}
              controls
            />
          ) : (
            <>
              <div
                style={{
                  height: 280,
                  backgroundImage: `url(${item.preview})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '10px 10px 0px 0px',
                  backgroundColor: '#8A8D91',
                  filter: 'opacity(0.5)'
                }}
              ></div>
              <img
                style={{
                  position: 'absolute',
                  top: 3,
                  left: 4,
                  height: 280,
                  width: '98%',
                  borderRadius: '10px 10px 0px 0px',
                  zIndex: 1800,
                  objectFit: 'contain'
                }}
                src={item.preview}
                alt="images"
              />
            </>
          )}
          <Box
            style={{
              paddingTop: '5px'
            }}
          >
            <TextInput
              value={text}
              action={debounceDescription}
              style={{ height: 72 }}
              placeholder="Chú thích"
            />
          </Box>
        </div>
      </Grid>

      <DialogEditDetail
        open={openEdit}
        handleClose={() => setOpenEdit(false)}
        files={files}
        setFiles={setFiles}
      />
    </>
  );
};

export default GridItem;
