import { Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';

const useStyles = makeStyles((theme: Theme) => ({
  slideShow: {
    overflow: 'hidden',
    maxWidth: '1500px',
    maxHeight: '235px',
    marginTop: '20px',
    position: 'relative'
  },
  slideshowSlider: {
    whiteSpace: 'nowrap',
    transition: 'ease 1000ms'
  },
  slide: {
    display: 'inline-block',
    maxHeight: '235px',
    width: '100%',
    borderRadius: '40px'
  },
  slideshowDots: {
    width: '100%',
    position: 'absolute',
    top: '195px',
    textAlign: 'center'
  },
  slideshowDot: {
    display: 'inline-block',
    height: '10px',
    width: '10px',
    borderRadius: '50%',
    cursor: 'pointer',
    margin: '15px 6px 0px',
    backgroundColor: '#fff',
    '&:active': {
      background: 'orange'
    }
  },
  banner: {
    width: '100%',
    height: '235px',
    maxHeight: '235px',
    objectFit: 'cover',
    cursor: 'pointer'
  }
}));

const CarouselAutoPlay = props => {
  const { data } = props;
  const history = useHistory();
  const [index, setIndex] = React.useState(0);
  const timeoutRef = React.useRef<any>(null);
  const colors = ['#0088FE', '#00C49F', '#FFBB28'];
  const delay = 2500;
  const classes = useStyles();

  function resetTimeout() {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  }

  React.useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setIndex(prevIndex =>
          prevIndex === colors.length - 1 ? 0 : prevIndex + 1
        ),
      delay
    );

    return () => {
      resetTimeout();
    };
  }, [index]);

  return (
    <div className={classes.slideShow}>
      <div
        className={classes.slideshowSlider}
        style={{ transform: `translate3d(${-index * 100}%, 0, 0)` }}
      >
        {data?.map((item: any) => (
          <div className={classes.slide} key={item.id}>
            <img
              className={classes.banner}
              src={item?.first_banner?.show_url ?? item?.first_banner?.url}
              alt="banner"
              onClick={() => history.push(`/sales/${item.id}`)}
            />
          </div>
        ))}
      </div>

      <div className={classes.slideshowDots}>
        {colors.map((_, idx) => (
          <div
            key={idx}
            className={classes.slideshowDot}
            onClick={() => {
              setIndex(idx);
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default CarouselAutoPlay;
