import React, { useState, memo } from 'react';
import { Box, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles(
  (theme: any) => ({
    typography: {
      padding: '8px 12px 6px',
      fontWeight: 'bold'
    },
    wrapDescription: {
      backgroundColor: theme.palette.background.primary,
      borderRadius: '10px',
      padding: '12px',
      margin: '6px 0px 12px 0px',
      width: '100%'
    },
    wrapVideoIntro: {
      width: '100%',
      padding: '12px'
    },
    contentDescription: {
      alignItems: 'center',
      marginBottom: '12px',
      wordBreak: 'break-word',
      overflow: 'hidden'
    }
  }),
  { index: 1 }
);

const ItemDetailCourseIntro = ({ title, content }) => {
  const classes = useStyles();
  const [isExpanded, setIsExpanded] = useState(false);
  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <Box className={classes.wrapDescription}>
      <Typography className={classes.typography} variant="h6">
        {title}
      </Typography>
      <div className={classes.wrapVideoIntro}>
        {[{ type: 'private', label: '1 người đã phản hồi' }].map(el => (
          <div className={classes.contentDescription}>
            <div
              dangerouslySetInnerHTML={{
                __html: isExpanded
                  ? content
                  : `${content.slice(0, 100)}${content.length > 100 ? '...' : ''}`
              }}
            ></div>
          </div>
        ))}
        {content.length > 100 && (
          <Typography
            variant="body1"
            sx={{
              color: buttonColor.backgroundColor,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'none'
              },
              textAlign: 'right'
            }}
            onClick={toggleExpanded}
          >
            {isExpanded ? 'Thu gọn' : 'Xem thêm'}
          </Typography>
        )}
      </div>
    </Box>
  );
};

export default memo(ItemDetailCourseIntro);
