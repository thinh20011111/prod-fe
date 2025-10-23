import { Box, CardMedia, Stack, Typography } from '@mui/material';
import { makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import WatchPlayer from 'src/components/VideoPlayer/WatchPlayer';
import { boxShadow } from 'src/constants/styles';
import { determineFileType } from 'src/helpers/common';
import { handleTimeShow } from 'src/helpers/string';

interface CommentProps {
  comment: any;
  handleOpenDialogPreview: any;
}
const useStyles = makeStyles((theme: any) => ({
  wrapMediaComment: {
    backgroundPosition: 'center',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    borderRadius: 15,
    marginTop: -5,
    '&:hover': {
      cursor: 'pointer'
    },
    border: '1px solid rgba(0,0,0,0.1)'
  },
  comment: {
    display: 'flex',
    gap: 10,
    alignItems: 'start'
  },
  wrapCommentItem: {
    backgroundColor: theme.palette.mode === 'light' ? '#e7e7e7' : '#3a3b3c',
    padding: '4px 8px',
    borderRadius: '10px'
  },
  titleComment: {
    wordBreak: 'break-word'
  }
}));

const Comment: React.FC<CommentProps> = ({
  comment,
  handleOpenDialogPreview
}) => {
  const classes = useStyles();
  const theme = useTheme();
  const showImage = data => {
    let aspect = data.meta?.original?.aspect ?? 1;
    return (
      <div
        style={{
          maxWidth: '80%',
          margin: '8px 0px 0px 0px',
          display: 'flex'
        }}
      >
        <div
          style={{
            backgroundImage: `url(${data.preview_url})`,
            width: aspect === 1 ? 210 : aspect > 1 ? 260 : 260 * aspect,
            height: aspect === 1 ? 210 : aspect > 1 ? 260 / aspect : 210
          }}
          className={classes.wrapMediaComment}
          onClick={() => {
            handleOpenDialogPreview(comment.media_attachments, 'comment');
          }}
        ></div>
      </div>
    );
  };

  const showVideo = data => {
    let aspectVideo = data.meta?.small?.aspect ?? 1;
    return (
      <WatchPlayer
        typeWatch={'watch-selected'}
        video={data}
        style={{
          width: '100%',
          borderRadius: '8px',
          maxWidth:
            aspectVideo === 1 || aspectVideo > 1.5
              ? 300
              : aspectVideo > 1
              ? 300
              : 404 * aspectVideo,
          height:
            aspectVideo === 1 ? 300 : aspectVideo > 1 ? 324 / aspectVideo : 324,
          backgroundColor: '#000'
        }}
        styleVideo={{ maxHeight: '305px' }}
        action={() => {
          handleOpenDialogPreview(comment.media_attachments, 'comment');
        }}
      />
    );
  };
  return (
    <Box className={classes.comment}>
      <AvatarSocial
        type="feed"
        avatarObj={
          comment?.page?.id
            ? comment?.page?.avatar_url
            : comment?.account?.avatar_url
        }
        style={{
          width: '40px',
          height: '40px'
        }}
        isPopup
        object={comment?.page?.id ? comment?.page : comment?.account}
      />
      <Stack gap="2px">
        <Box className={classes.wrapCommentItem}>
          <NameSocial
            name={
              comment?.page?.id
                ? comment?.page?.title
                : comment?.account?.display_name
            }
            object={comment?.page?.id ? comment?.page : comment?.account}
            isPopup
            post={true}
          />
          <Typography className={classes.titleComment}>
            {comment?.content}
          </Typography>
        </Box>
        {comment?.media_attachments?.length
          ? comment.media_attachments.map((attachment, index) => {
              return (
                <Box
                  sx={{
                    height: '100%',
                    maxWidth: '280px',
                    borderRadius: '10px',
                    // boxShadow: boxShadow,
                    cursor: 'pointer'
                  }}
                >
                  {determineFileType(attachment.type) === 'img'
                    ? showImage(attachment)
                    : showVideo(attachment)}
                </Box>
              );
            })
          : null}
        <Typography
          fontSize={12}
          fontWeight={500}
          alignSelf="end"
          color={theme.palette.text.secondary}
        >
          {handleTimeShow(comment?.created_at)}
        </Typography>
      </Stack>
    </Box>
  );
};

export default Comment;
