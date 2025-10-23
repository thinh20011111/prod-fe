import React from 'react';import { Typography, Theme } from '@mui/material';
import { makeStyles } from '@mui/styles';

const useStyles = makeStyles((theme: Theme) => ({
  wrapMenuItem: {
    '&:hover': {
      cursor: 'pointer'
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 3
  },
  text: {
    fontSize: '13px !important',
    color: '#fff',
    fontWeight: '500 !important'
  },
  radioButton: {
    width: 14,
    height: 14,
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.4)',
    '&:hover': {
      cursor: 'pointer'
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  wrapMenuChild: {
    '&:hover': {
      cursor: 'pointer'
    },
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 3,
    width: 80
  },
  wrapChild: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    marginTop: 5
  },
  radioCheck: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    backgroundColor: 'rgba(255,255,255,0.8)'
  }
}));

const ControlSpeed = ({ resultSetting, setResultSetting }) => {
  const [menuSelected, setMenuSelected] = React.useState<any>(null);

  const listMenu: any = [
    {
      key: 'quality',
      title: 'Chất lượng',
      options: [
        {
          id: 'auto',
          title: 'Tự động'
        },
        {
          id: 2160,
          title: '2160p'
        },
        {
          id: 1440,
          title: '1440p'
        },
        {
          id: 1080,
          title: '1080p'
        },
        {
          id: 720,
          title: '720p'
        },
        {
          id: 360,
          title: '360p'
        },
        {
          id: 240,
          title: '240p'
        }
      ]
    },
    {
      id: 'speed',
      title: 'Tốc độ phát',
      options: [
        {
          id: 0.5,
          title: '0.5'
        },
        {
          id: 0.75,
          title: '0.75'
        },
        {
          id: 1,
          title: '1'
        },
        {
          id: 1.25,
          title: '1.25'
        },
        {
          id: 1.5,
          title: '1.5'
        },
        {
          id: 1.75,
          title: '1.75'
        },
        {
          id: 2,
          title: '2'
        }
      ]
    }
  ];

  const renderResult = el => {
    if (el.key === 'quality') {
      return listMenu[0].options?.find(
        (el: any) => el.id === resultSetting.quality
      )?.title;
    } else {
      return listMenu[1].options?.find(
        (el: any) => el.id === resultSetting.speed
      )?.title;
    }
  };

  const handleClick = (el, type) => {
    if (type === 'menuParent') {
      setMenuSelected(el);
    } else if (type === 'menuChild') {
      setResultSetting(prev =>
        menuSelected.key === 'quality'
          ? {
              ...prev,
              quality: el.id
            }
          : {
              ...prev,
              speed: el.id
            }
      );
      setMenuSelected(null);
    }
  };

  const classes = useStyles();

  const renderMenu = (el, type) => {
    return (
      <div
        onClick={() => handleClick(el, type)}
        className={menuSelected ? classes.wrapMenuChild : classes.wrapMenuItem}
        key={el.key ?? el.id}
      >
        {menuSelected && (
          <div className={classes.radioButton}>
            {(resultSetting.quality === el.id ||
              resultSetting.speed === el.id) && (
              <div className={classes.radioCheck}></div>
            )}
          </div>
        )}
        <Typography className={classes.text}>{el.title}</Typography>
        {!menuSelected && (
          <Typography className={classes.text}>
            {renderResult(el)} &nbsp;
            {type === 'menuParent' && (
              <i className="fa-solid fa-angle-right"></i>
            )}
          </Typography>
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        backgroundColor: 'rgba(0,0,0,0.7)',
        width: menuSelected ? 130 : 200,
        padding: 10
      }}
    >
      {menuSelected && (
        <Typography
          onClick={() => setMenuSelected(null)}
          className={classes.text}
        >
          <i className="fa-solid fa-angle-left"></i> &nbsp;
          {menuSelected.title}
        </Typography>
      )}

      {menuSelected ? (
        <div className={classes.wrapChild}>
          {menuSelected.options?.map((el: any) => renderMenu(el, 'menuChild'))}
        </div>
      ) : (
        listMenu?.map((el: any) => renderMenu(el, 'menuParent'))
      )}
    </div>
  );
};

export default ControlSpeed;
