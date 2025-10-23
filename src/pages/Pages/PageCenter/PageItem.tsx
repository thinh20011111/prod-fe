import React from 'react';
import {
  CardActionArea,
  CardActions,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Theme,
  Avatar,
  Box,
  Tooltip
} from '@mui/material';
import { useHistory } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import { useTheme } from '@mui/material/styles';
import ButtonCustom from 'src/components/Button/Button';
import { likeFollowPage } from 'src/apis/socialPages.api';
import { buttonColor } from 'src/constants/styles';
import imageDefault from 'src/assets/images/pages_profile.png';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 20px 20px 20px',
    borderRadius: 10,
    marginTop: 10,
    marginLeft: 0,
    width: '100%'
  },
  rootCard: {
    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
    borderRadius: '8px !important',
    height: '350px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '1',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden'
  },
  wrapImg: {
    minHeight: 200,
    borderRadius: 8
  }
}));

const PageItem = props => {
  const { page, stylePage } = props;
  const history = useHistory();
  const theme = useTheme();
  const classes = useStyles();
  const [isLikedPage, setIsLikePage] = React.useState<any>(false);

  const handleLikeFollowPage = async (id: any, type: any) => {
    setIsLikePage(prev => !prev);
    try {
      let response = await likeFollowPage(id, type);
      if (response.status !== 200) {
        setIsLikePage(prev => !prev);
      }
    } catch (error) {
      setIsLikePage(prev => !prev);
    }
  };
  return (
    <Card classes={{ root: classes.rootCard }} style={{ ...stylePage }}>
      <Box sx={{ height: '82%' }}>
        <CardActionArea
          onClick={() =>
            history.push(`/page/${page?.username ? page.username : page.id}`)
          }
        >
          <CardMedia
            component="img"
            height="140"
            image={
              page?.banner?.preview_url
                ? page?.banner.preview_url
                : 'https://www.facebook.com/images/pages/page_creation/page-default-cover-photo-4x.png'
            }
            alt="banner"
            className={classes.wrapImg}
          />
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'row',
              padding: '0px 10px 0px 10px',
              marginTop: 2
            }}
          >
            <Avatar
              aria-label="recipe"
              src={
                page?.avatar_media
                  ? page.avatar_media.preview_url
                  : imageDefault
              }
              style={{ marginTop: '10px' }}
            ></Avatar>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '0px 0px 0px 8px'
              }}
            >
              <Tooltip title={page?.title}>
                <Typography
                  gutterBottom
                  variant="h6"
                  fontSize={17}
                  sx={{ fontWeight: '700', marginBottom: 0 }}
                  className={classes.lineClamp}
                >
                  {page?.title}
                </Typography>
              </Tooltip>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight="600"
                fontSize={15}
                className={classes.lineClamp}
              >
                {page?.page_categories?.length
                  ? page.page_categories[0]?.text
                  : 'Danh mục chưa xác định'}
              </Typography>
              <Typography fontSize={15} variant="body2">
                {page?.like_count ?? 0} người thích trang này
              </Typography>
            </div>
          </CardContent>
        </CardActionArea>
      </Box>
      <Box sx={{ margin: '8px 0px' }}>
        <CardActions sx={{ display: 'flex', justifyContent: 'center' }}>
          <ButtonCustom
            disabled={isLikedPage}
            action={() => {
              isLikedPage
                ? handleLikeFollowPage(page?.id, 'unlikes')
                : handleLikeFollowPage(page?.id, 'likes');
            }}
            icon={<i className="fa-solid fa-thumbs-up"></i>}
            label={!isLikedPage ? 'Thích' : 'Đã thích'}
            style={
              isLikedPage
                ? {
                    color: buttonColor.inheritText,
                    cursor: 'not-allowed',
                    pointerEvents: 'all',
                    borderRadius: '5px'
                  }
                : {
                    color: theme.palette.mode === 'light' ? '#050505' : '#fff',
                    fontWeight: '500',
                    width: '95%',
                    borderRadius: '5px'
                  }
            }
          />
        </CardActions>
      </Box>
    </Card>
  );
};

export default PageItem;
