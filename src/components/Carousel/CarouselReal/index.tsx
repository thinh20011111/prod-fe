import { Box, Button, Grid } from '@mui/material';import { createStyles, makeStyles } from '@mui/styles';
import React, { useEffect, useState } from 'react';

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      carousel: {
        width: '100%',
        position: 'relative'
      },
      buttonAction: {
        height: '100%',
        top: '0',
        backgroundColor: 'transparent !important',
        border: '0',
        cursor: 'pointer',
        zIndex: '1',
        opacity: '0.8'
      },
      boxIcon: {
        borderRadius: '50%',
        backgroundColor: '#fff',
        border: '1px solid #ccc',
        color: '#333',
        width: '45px',
        height: '45px',
        padding: '8px'
      },
      carouselContent: {
        overflow: 'hidden'
      },
      container: {
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'transform 0.5s linear',
        position: 'relative'
      },
      carouselDots: {
        width: '100%',
        position: 'absolute',
        bottom: '-10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }
    }),
  { index: 1 }
);

const CarouselReal = (props: any) => {
  const {
    children,
    slidesToShow,
    slidesToScroll,
    infinite,
    autoplay,
    speed,
    display,
    style,
    styleIconPrev,
    styleIconNext,
    type,
    hover
  } = props;
  const [counter, setCounter] = useState<any>(0);
  const [currDot, setCurrDot] = useState(0);
  const [translateCenter, setTranslateCenter] = useState(-12);
  const [isHover, setIsHover] = React.useState(false);

  const handleMouseEnter = item => {
    if (hover) {
      setIsHover(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHover(false);
  };

  const classes = useStyles();
  const onPrev = () => {
    setTranslateCenter(prev => prev + 42);
    if (Math.abs(counter) > 0) {
      setCounter(counter + slidesToScroll);
      setCurrDot(Math.abs(counter / slidesToScroll) - 1);
    } else {
      if (infinite) {
        setCounter(slidesToScroll - children.length);
        setCurrDot(slidesToScroll - 1);
      }
    }
  };

  const onNext = () => {
    if (slidesToScroll - counter < children.length) {
      setCounter(prev => prev - slidesToScroll);
      setCurrDot(Math.abs(counter / slidesToScroll) + 1);
    } else {
      if (infinite) {
        setCounter(0);
        setCurrDot(0);
      }
    }
  };

  const onDot = index => {
    setCounter(-(index * slidesToScroll));
    setCurrDot(index);
  };

  useEffect(() => {
    if (autoplay) {
      let id = setInterval(onNext, speed * 1000);
      return () => clearInterval(id);
    }
  }, [counter, setCounter]);

  return (
    <Box
      className={classes.carousel}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {display.arrows &&
        ((counter !== 0 && type !== 'home') ||
          (type === 'home' && translateCenter !== 30)) && (
          <Button
            type="button"
            className={classes.buttonAction}
            onClick={onPrev}
            sx={{
              ...styleIconPrev,
              left: '-24px',
              position: 'absolute',
              display: !hover ? 'block' : hover && isHover ? 'block' : 'none'
            }}
          >
            <Box className={classes.boxIcon}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Box>
          </Button>
        )}

      <Box className={classes.carouselContent} id="CarouselDiv">
        <div
          className={classes.container}
          style={{
            transform: `translateX(${(100 / slidesToScroll) * counter}%)`
          }}
        >
          {children.map((child, key) => (
            <Grid
              key={key}
              item
              xs={slidesToShow}
              sx={{ flex: '0 0 auto', paddingLeft: '10px' }}
            >
              {child}
            </Grid>
          ))}
        </div>
      </Box>

      {display.arrows && slidesToShow - counter < children.length && (
        <Button
          type="button"
          className={classes.buttonAction}
          onClick={onNext}
          sx={{
            ...styleIconNext,
            right: '-30px',
            color: '#fff',
            position: 'absolute',
            display: !hover ? 'block' : hover && isHover ? 'block' : 'none'
          }}
        >
          <Box className={classes.boxIcon}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Box>
        </Button>
      )}

      {display.dots && (
        <div className={classes.carouselDots}>
          {Array(Math.ceil(children.length / slidesToShow))
            .fill(0)
            .map((_, i) => (
              <span
                style={{ opacity: currDot === i ? 1 : 0.4 }}
                key={i}
                onClick={() => onDot(i)}
              ></span>
            ))}
        </div>
      )}
    </Box>
  );
};
export default CarouselReal;
