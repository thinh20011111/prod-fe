import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Box, Typography, Button } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme: any) => ({
  root: { width: '100%' },
  wrapButtonSlides: {
    cursor: 'pointer',
    height: '40px',
    width: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderRadius: '50%',
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)'
  },
  buttonAll: {
    height: '30px',
    color: '#666666 !important',
    '&:hover': {
      background: 'unset',
      color: '#9900EF'
    }
  }
}));

const CarouselV3 = (props: any) => {
  const {
    data,
    component,
    slidesToShow = 1,
    slidesToScroll = 1,
    dots = false,
    infinite = false,
    styleNextButton,
    stylePrevButton,
    styleNextIcon,
    stylePrevIcon,
    styleWrapComponent,
    autoplay = false,
    autoplaySpeed = 500,
    speed = 500,
    typeItem = 'default',
    styleSlider,
    button,
    action,
    title
  } = props;
  const classes = useStyles();
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const SamplePrevArrow = props => {
    const { onClick, stylePrevButton, stylePrevIcon } = props;
    return (
      <Box
        className={classes.wrapButtonSlides}
        sx={{
          display: currentIndex === 0 ? 'none' : 'flex',
          left: '-35px',
          ...stylePrevButton
        }}
        onClick={onClick}
      >
        <i className="fas fa-chevron-left" style={{ ...stylePrevIcon }}></i>
      </Box>
    );
  };

  const SampleNextArrow = props => {
    const { onClick, styleNextButton, styleNextIcon } = props;
    return (
      <Box
        className={classes.wrapButtonSlides}
        sx={{
          display:
            currentIndex === data.length - slidesToShow ? 'none' : 'flex',
          right: '-35px',
          ...styleNextButton
        }}
        onClick={onClick}
      >
        <i className="fas fa-chevron-right" style={{ ...styleNextIcon }}></i>
      </Box>
    );
  };

  const settings = {
    dots: dots,
    infinite: infinite,
    speed: speed,
    autoplaySpeed: autoplaySpeed,
    autoplay: autoplay,
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll,
    nextArrow: (
      <SampleNextArrow
        styleNextButton={styleNextButton}
        styleNextIcon={styleNextIcon}
      />
    ),
    prevArrow: (
      <SamplePrevArrow
        stylePrevButton={stylePrevButton}
        stylePrevIcon={stylePrevIcon}
      />
    ),
    afterChange: index => setCurrentIndex(index)
  };

  return (
    <Box className={classes.root} sx={{ ...styleSlider }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        {title && (
          <div style={{ padding: '12px' }}>
            <Typography variant="h6">{title}</Typography>
          </div>
        )}
        {button && (
          <Button
            className={classes.buttonAll}
            onClick={e => {
              action && action(e);
            }}
            sx={{
              textTransform: 'none'
            }}
          >
            {button}
            <i
              className="fa-solid fa-chevron-right"
              style={{ paddingLeft: '5px' }}
            ></i>
          </Button>
        )}
      </Box>
      <Slider {...settings}>
        {data?.map((el, index) => (
          <Box key={`${el}-${index}`} sx={{ ...styleWrapComponent }}>
            {component && component(el, typeItem, index)}
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default CarouselV3;
