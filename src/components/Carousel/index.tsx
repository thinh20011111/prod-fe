import React, { useEffect, useState } from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Typography, Button, Box } from '@mui/material';

import { boxShadow, buttonColor } from 'src/constants/styles';
import { buttonStyle } from 'src/constants/styles';
import { useRouteMatch } from 'react-router-dom';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    height: 'calc(40vh + 125px)',
    minHeight: '480px',
    maxHeight: '600px',
    width: '100%',
    margin: '20px 0px',
    borderRadius: 10,
    ...boxShadow,
    border: 0,
    position: 'relative',
    overflowX: 'hidden'
  },
  wrapTitle: {
    padding: '12px 16px 4px',
    display: 'flex',
    alignItems: 'center'
  },
  item: {
    height: '40vh',
    minHeight: '360px',
    maxHeight: '460px',
    width: 'calc(100% / 2.5) !important',
    borderRadius: 12,
    display: 'inline-block',
    margin: '10px 5px'
  },
  wrapContent: {
    display: 'flex',
    width: 'calc((100%/2)*6 - 150px)',
    position: 'absolute',
    transition: 'ease-in-out 0.3s',
    marginLeft: 3,
    marginTop: 10
  },
  wrapIcon: {
    position: 'absolute',
    height: 44,
    width: 44,
    borderRadius: '50%',
    border: '1px solid rgba(0,0,0,0.12)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    top: '220px',
    backgroundColor: theme.palette.mode === 'dark' ? '#535353' : '#fff',
    color: theme.palette.mode === 'dark' ? '#ececec' : '#2e2e2e',
    '&:hover': {
      cursor: 'pointer'
    }
  }
}));

const Carousel = props => {
  const {
    iconTitle,
    title,
    component,
    data,
    action,
    hiddenAction,
    styleRoot,
    styleComponent,
    itemComponentStyle,
    styleTitle,
    ratioTranslate,
    widthChildrenCarousel,
    styleButtonLeft,
    styleButtonRight,
    typeCarousel
  } = props;

  const match = useRouteMatch();
  const classes = useStyles();
  const [translate, setTranslate] = React.useState(0);
  const elementCarouselDiv = document.getElementById('CarouselDiv');
  let widthCarousel: any = elementCarouselDiv?.offsetWidth;
  const [lengthPreData, setLengthPreData] = useState(0);
  useEffect(() => {
    if (data?.length) {
      setTranslate(0);
    }
  }, [JSON.stringify(match.params)]);

  useEffect(() => {
    if (data?.length > 2 && data?.length !== lengthPreData) {
      setTranslate(prev => 0);
      setLengthPreData(data?.length);
    } else {
      setLengthPreData(data?.length);
    }
  }, [data?.length]);

  const handleActionSlide = type => {
    if (type === 'left') {
      setTranslate(
        prev =>
          prev +
          (ratioTranslate
            ? ratioTranslate
            : typeCarousel === 'groupFriendDiscoverFeed'
            ? 24
            : typeCarousel === 'groupFriendDiscover'
            ? 50
            : 32.1)
      );
    } else {
      setTranslate(
        prev =>
          prev -
          (ratioTranslate
            ? ratioTranslate
            : typeCarousel === 'groupFriendDiscoverFeed'
            ? 24
            : typeCarousel === 'groupFriendDiscover'
            ? 50
            : 32.1)
      );
    }
  };

  return (
    <Box
      className={classes.root}
      style={{ ...styleRoot }}
      sx={{ backgroundColor: 'background.primary' }}
    >
      <div
        className={classes.wrapTitle}
        style={{
          display:
            typeCarousel === 'groupFriendDiscoverFeed' ? 'block' : 'flex',
          padding:
            typeCarousel === 'groupFriendDiscoverFeed'
              ? '6px 16px 0px'
              : '12px 16px 4px'
        }}
      >
        {iconTitle}
        <Typography
          style={{
            fontSize: 17,
            fontWeight: 500,
            marginLeft: 10,
            ...styleTitle
          }}
        >
          {title}
        </Typography>
      </div>

      {data?.length > 2 ? (
        <div
          className={classes.wrapContent}
          style={{
            transform: `translate(${translate}%, 0)`,
            ...styleComponent
          }}
        >
          {data?.map((el: any, index) => (
            <div
              key={index}
              className={classes.item}
              style={{ ...itemComponentStyle }}
            >
              {component(el, index)}
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            width: '100%',
            marginTop: 10,
            transform: `translate(${translate}%, 0)`,
            paddingRight: '16px'
          }}
          className={classes.wrapContent}
        >
          {data.map((el: any, index) => (
            <div
              key={index}
              style={{
                height: '100%',
                minHeight: 360,
                width: '100%',
                borderRadius: 12,
                display: 'inline-block',
                paddingLeft: '10px'
              }}
            >
              {component(el, index)}
            </div>
          ))}
        </div>
      )}
      {data?.length > 2 && translate < -2 && (
        <div
          onClick={() => handleActionSlide('left')}
          style={{ left: 25, ...styleButtonLeft }}
          className={classes.wrapIcon}
        >
          <i className="fa-light fa-angle-left fa-xl"></i>
        </div>
      )}
      {data?.length > 2 &&
        translate >
          (ratioTranslate
            ? -(ratioTranslate * data.length) /
                (widthCarousel / widthChildrenCarousel) +
              ratioTranslate
            : typeCarousel === 'groupFriendDiscover'
            ? -49
            : -52) && (
          <div
            onClick={() => handleActionSlide('right')}
            style={{ right: 25, ...styleButtonRight }}
            className={classes.wrapIcon}
          >
            <i className="fa-light fa-angle-right fa-xl"></i>
          </div>
        )}
      {hiddenAction || typeCarousel === 'market_rating' ? null : (
        <div
          style={{
            position: 'absolute',
            bottom: 10,
            width: '100%'
          }}
        >
          <Button
            onClick={() => action()}
            fullWidth
            style={{
              ...buttonStyle,
              textTransform: 'none'
            }}
          >
            <Typography
              style={{
                fontSize: 15,
                fontWeight: 500,
                color: buttonColor.backgroundColor
              }}
            >
              Xem thêm
            </Typography>
          </Button>
        </div>
      )}
    </Box>
  );
};

export default Carousel;
