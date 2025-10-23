import { Box, Link, Theme, Typography } from '@mui/material';
import { createStyles, makeStyles, useTheme } from '@mui/styles';
import React from 'react';
import { useHistory } from 'react-router-dom';
import { getCalendarGrowApi } from 'src/apis/socialGrow.api';
import { truncateText } from 'src/helpers/string';

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      imageProduct: {
        width: '131px',
        height: '131px',
        borderRadius: '8px',
        objectFit: 'cover'
      },
      itemFlex: {
        display: 'flex',
        alignItems: 'center'
      },
      linkTitle: {
        opacity: '0.8',
        fontSize: '14px !important'
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '3',
        WebkitBoxOrient: 'vertical',
        textOverflow: 'ellipsis',
        overflow: 'hidden'
      },
      title: {
        fontSize: '18px !important',
        fontWeight: '500 !important',
        color: theme.palette.text.primary,
        opacity: '0.8',
        padding: '10px 4px 0px'
      }
    }),
  { index: 1 }
);

const Index = () => {
  const classes = useStyles();
  const history = useHistory();
  const [topProject, setTopProject] = React.useState([]);
  const theme: any = useTheme();

  const fetchTopProject = async () => {
    let response: any = await getCalendarGrowApi({
      limit: 2,
      suggest_project: true
    });
    if (response.status === 200) {
      setTopProject(response.data);
    }
  };

  React.useEffect(() => {
    fetchTopProject();
  }, []);

  const renderSponsoredBy = (item, index) => (
    <Box
      key={index}
      className={classes.itemFlex}
      sx={{ cursor: 'pointer', paddingTop: '8px' }}
      onClick={() => {
        history.push(`/grow/${item.id}/about`);
      }}
    >
      <Box sx={{ marginRight: '12px' }}>
        <img
          src={item?.banner?.preview_url}
          alt=""
          className={classes.imageProduct}
        />
      </Box>
      <Box>
        <Typography
          className={classes.lineClamp}
          sx={{
            fontSize: '15px',
            fontWeight: '500',
            wordBreak: 'break-word'
          }}
        >
          {item.title}
        </Typography>
        <Link
          href={`/grow/${item.id}/about`}
          underline="hover"
          className={classes.linkTitle}
          sx={{
            color: theme.palette.text.primary,
            wordBreak: 'break-word'
          }}
        >
          <span>{truncateText(item?.description_project, 45)}</span>
        </Link>
      </Box>
    </Box>
  );

  return (
    <Box>
      <Typography className={classes.title}>Được tài trợ</Typography>
      {topProject.length
        ? topProject
            .slice(0, 2)
            .map((item, index) => renderSponsoredBy(item, index))
        : null}
    </Box>
  );
};

export default Index;
