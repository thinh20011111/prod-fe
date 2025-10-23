import React, { useEffect, useState } from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Typography, Button, Box, Grid } from '@mui/material';

import { boxShadow } from 'src/constants/styles';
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
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    border: '1px solid rgba(0,0,0,0.10)',
    borderBottom: '0',
    position: 'relative',
    overflowX: 'hidden'
  },
  wrapTitle: {
    padding: '12px 16px 4px',
    display: 'flex',
    alignItems: 'center'
  },
  item: {
    height: '360px',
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
    top: '50%',
    transform: 'translate(0, -50%)',
    backgroundColor: theme.palette.mode === 'dark' ? '#535353' : '#fff',
    color: theme.palette.mode === 'dark' ? '#ececec' : '#2e2e2e',
    '&:hover': {
      cursor: 'pointer',
      backgroundColor: '#d3d3d4'
    }
  }
}));

const CarouselProduct = props => {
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
    typeCarousel,
    hiddenTitle
  } = props;

  const match = useRouteMatch();
  const classes = useStyles();
  const [translate, setTranslate] = React.useState(0);
  const [step, setStep] = React.useState<number>(0);
  const [wrapContentWidth, setWrapContentWidth] = React.useState<number>(0);
  const [isFirstProduct, setIsFirstProduct] = React.useState<boolean>(true);
  const [isLastProduct, setIsLastProduct] = React.useState<boolean>(false);
  const elementCarouselDiv = document.getElementById('CarouselDiv');
  let widthCarousel: any = elementCarouselDiv?.offsetWidth;
  const rootRef = React.useRef<any>();
  const wrapContentRef = React.useRef<any>();

  useEffect(() => {
    if (data?.length) {
      setTranslate(0);
    }
  }, [JSON.stringify(match.params)]);

  useEffect(() => {
    setStep(Number(rootRef.current?.clientWidth) / 2);
    setWrapContentWidth(Number(wrapContentRef.current?.clientWidth));
  }, []);

  const handleActionLeft = () => {
    if (translate + step > 0) {
      setTranslate(0);
      setIsFirstProduct(true);
    } else {
      setTranslate(prev => prev + step);
    }
    setIsLastProduct(false);
  };

  const handleActionRight = () => {
    if (wrapContentWidth > -translate + step * 3) {
      setTranslate(prev => prev - step);
    } else {
      setTranslate(prev => prev - (wrapContentWidth - (-prev + step * 2)));
      setIsLastProduct(true);
    }
    setIsFirstProduct(false);
  };

  return (
    <Box
      ref={rootRef}
      className={classes.root}
      style={{ ...styleRoot }}
      sx={{ backgroundColor: 'background.primary' }}
    >
      {!hiddenTitle ? (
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
      ) : null}

      {data?.length > 2 ? (
        <div
          ref={wrapContentRef}
          className={classes.wrapContent}
          style={{
            width: `calc(46%*${data?.length}`,
            transform: `translate(${translate}px, 0)`
          }}
        >
          {data?.map((el: any, index) => (
            <div
              key={index}
              className={classes.item}
              style={{
                width: `calc(100% / ${data?.length})`
              }}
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
            paddingRight: '16px'
          }}
          className={classes.wrapContent}
        >
          {data.map((el: any, index) => (
            <div
              key={index}
              style={{
                height: '360px',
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
      {data?.length > 2 && !isFirstProduct && translate != 0 && (
        <div
          onClick={e => {
            e.stopPropagation();
            handleActionLeft();
          }}
          style={{ left: 25, ...styleButtonLeft }}
          className={classes.wrapIcon}
        >
          <i className="fa-light fa-angle-left fa-xl"></i>
        </div>
      )}
      {data?.length > 2 && !isLastProduct && (
        <div
          onClick={e => {
            e.stopPropagation();
            handleActionRight();
          }}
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
            bottom: 0,
            width: '100%',
            padding: 10
          }}
        >
          <Button
            onClick={() => action()}
            fullWidth
            style={{ ...buttonStyle, textTransform: 'none' }}
          >
            <Typography style={{ fontSize: 15, fontWeight: 500 }}>
              Xem thêm
            </Typography>
          </Button>
        </div>
      )}
    </Box>
  );
};

export default CarouselProduct;
